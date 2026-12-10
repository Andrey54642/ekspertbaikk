const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const crypto = require('crypto');
const { fetchChannelPosts, cachePostsPhotos } = require('./telegram');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '../dist')));

const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DATA_FILE = path.join(__dirname, 'data.json');

fs.ensureDirSync(UPLOADS_DIR);

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  try {
    const [salt, hash] = stored.split(':');
    const candidate = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), candidate);
  } catch {
    return false;
  }
}

function readData() {
  return fs.readJsonSync(DATA_FILE);
}

function writeData(data) {
  fs.writeJsonSync(DATA_FILE, data);
}

if (!fs.existsSync(DATA_FILE)) {
  writeData({
    bikes: [],
    content: {},
    auth: { passwordHash: hashPassword('admin') },
    settings: {
      phone: '+7 (900) 123-45-67',
      address: 'г. Краснодар, ул. Снесарева, 3',
      workHours: 'Ежедневно с 9:00 до 21:00',
      whatsapp: '79001234567',
      telegram: '',
      instagram: '',
      vk: '',
      youtube: '',
      telegramChannel: 'expertbike',
      yandexMetrikaId: '',
      siteName: 'ЭКСПЕРТ БАЙК',
      siteTitle: 'Эксперт Байк — аренда и ремонт электровелосипедов в Краснодаре',
      siteDescription: 'Аренда электровелосипедов в Краснодаре от 4000₽/неделя и ремонт любой сложности за 1 день. Курьерские тарифы. Адрес: ул. Снесарева 3',
      footerText: 'Аренда и ремонт электровелосипедов в Краснодаре. Берите байк — покоряйте город.',
      mapLat: 45.035470,
      mapLng: 38.975310,
      mapZoom: 16,
    }
  });
} else {
  const data = readData();
  let changed = false;
  if (!data.auth || !data.auth.passwordHash) {
    data.auth = { passwordHash: hashPassword('admin') };
    changed = true;
  }
  if (!data.content) {
    data.content = {};
    changed = true;
  }
  if (changed) writeData(data);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) return cb(null, true);
    cb(new Error('Только изображения разрешены!'));
  }
});

app.get('/api/data', (req, res) => {
  try {
    const data = fs.readJsonSync(DATA_FILE);
    const { auth, ...publicData } = data;
    res.json(publicData);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка чтения данных' });
  }
});

app.post('/api/upload', (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'Файл не загружен' });
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ success: true, url: imageUrl });
  });
});

app.post('/api/bikes', (req, res) => {
  try {
    const data = fs.readJsonSync(DATA_FILE);
    const newBike = { ...req.body, id: Date.now().toString() };
    data.bikes.push(newBike);
    fs.writeJsonSync(DATA_FILE, data);
    res.json({ success: true, bike: newBike });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления' });
  }
});

app.put('/api/bikes/:id', (req, res) => {
  try {
    const data = fs.readJsonSync(DATA_FILE);
    const index = data.bikes.findIndex(b => b.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Не найдено' });
    data.bikes[index] = { ...data.bikes[index], ...req.body };
    fs.writeJsonSync(DATA_FILE, data);
    res.json({ success: true, bike: data.bikes[index] });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления' });
  }
});

app.delete('/api/bikes/:id', (req, res) => {
  try {
    const data = fs.readJsonSync(DATA_FILE);
    data.bikes = data.bikes.filter(b => b.id !== req.params.id);
    fs.writeJsonSync(DATA_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления' });
  }
});

app.put('/api/settings', (req, res) => {
  try {
    const data = fs.readJsonSync(DATA_FILE);
    data.settings = { ...data.settings, ...req.body };
    fs.writeJsonSync(DATA_FILE, data);
    res.json({ success: true, settings: data.settings });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления настроек' });
  }
});

app.get('/api/content', (req, res) => {
  try {
    const data = readData();
    res.json({ success: true, content: data.content || {} });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка чтения контента' });
  }
});

app.put('/api/content', (req, res) => {
  try {
    const data = readData();
    data.content = req.body;
    writeData(data);
    res.json({ success: true, content: data.content });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка сохранения контента' });
  }
});

app.post('/api/login', (req, res) => {
  try {
    const { password } = req.body;
    const data = readData();
    if (password && data.auth && verifyPassword(password, data.auth.passwordHash)) {
      return res.json({ success: true });
    }
    res.status(401).json({ success: false, error: 'Неверный пароль' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка авторизации' });
  }
});

app.put('/api/password', (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const data = readData();
    if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 4) {
      return res.status(400).json({ success: false, error: 'Новый пароль должен быть не короче 4 символов' });
    }
    if (!data.auth || !verifyPassword(currentPassword || '', data.auth.passwordHash)) {
      return res.status(401).json({ success: false, error: 'Текущий пароль указан неверно' });
    }
    data.auth.passwordHash = hashPassword(newPassword);
    writeData(data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка смены пароля' });
  }
});

async function syncTelegramPosts() {
  const data = readData();
  const username = (data.settings?.telegramUsername || '').trim();
  if (!username) return { success: false, error: 'Не указан username Telegram-канала' };

  const posts = await fetchChannelPosts(username);
  const prevViews = new Map((data.telegramPosts || []).map((p) => [p.id, p.views || 0]));
  const cachedPosts = await cachePostsPhotos(posts, { uploadsDir: UPLOADS_DIR });
  data.telegramPosts = cachedPosts.map((p) => ({ ...p, views: prevViews.get(p.id) || 0 }));
  data.telegramLastSync = new Date().toISOString();
  writeData(data);
  return { success: true, count: posts.length, lastSync: data.telegramLastSync };
}

app.post('/api/news/:channel/:msgId/view', (req, res) => {
  try {
    const data = readData();
    const id = `${req.params.channel}/${req.params.msgId}`;
    const post = (data.telegramPosts || []).find((p) => p.id === id);
    if (!post) return res.status(404).json({ success: false, error: 'Новость не найдена' });
    post.views = (post.views || 0) + 1;
    writeData(data);
    res.json({ success: true, views: post.views });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Ошибка учёта просмотра' });
  }
});

app.post('/api/telegram/sync', async (req, res) => {
  try {
    const result = await syncTelegramPosts();
    if (!result.success) return res.status(400).json(result);
    res.json(result);
  } catch (error) {
    res.status(502).json({ success: false, error: `Не удалось загрузить посты: ${error.message}` });
  }
});

const TELEGRAM_SYNC_INTERVAL = 3 * 60 * 60 * 1000;
async function autoSyncTelegram() {
  try {
    const data = readData();
    if (data.settings?.telegramEnabled && (data.settings?.telegramUsername || '').trim()) {
      const result = await syncTelegramPosts();
      if (result.success) console.log(`📨 Telegram: синхронизировано ${result.count} постов`);
    }
  } catch (error) {
    console.warn(`⚠️ Telegram-синхронизация не удалась: ${error.message}`);
  }
}
setInterval(autoSyncTelegram, TELEGRAM_SYNC_INTERVAL);
setTimeout(autoSyncTelegram, 5000);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
});
