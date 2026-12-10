const path = require('path');
const fs = require('fs-extra');
const crypto = require('crypto');

const TME_HISTORY_URL = (username) => `https://t.me/s/${encodeURIComponent(username.replace(/^@/, ''))}`;

function decodeEntities(html) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return html
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (m, name) => named[name] ?? m)
    .replace(/&#(\d+);/g, (m, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (m, code) => String.fromCodePoint(parseInt(code, 16)));
}

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<a [^>]*class="tgme_widget_message_hashtag"[^>]*>([\s\S]*?)<\/a>/gi, '$1')
      .replace(/<[^>]+>/g, '')
  ).trim();
}

function extractHashtags(text) {
  const tags = [];
  const re = /(^|[\s(\[«])#([^\s#.,!?;:()"'\][]+)/gu;
  let m;
  while ((m = re.exec(text)) !== null) {
    const tag = '#' + m[2];
    if (!tags.includes(tag)) tags.push(tag);
  }
  return tags;
}

function parseHistoryPage(html) {
  const posts = [];
  const chunks = html.split('tgme_widget_message_wrap');

  for (const chunk of chunks) {
    const postMatch = chunk.match(/data-post="([^"]+)"/);
    if (!postMatch) continue;

    const timeMatch = chunk.match(/<time datetime="([^"]+)"/);
    // Фото — все background-image внутри блока сообщения (без аватара, он вне
    // tgme_widget_message_bubble), но без картинок эмодзи telegram.org/img/emoji
    const bubbleIdx = chunk.indexOf('tgme_widget_message_bubble');
    const bubble = bubbleIdx >= 0 ? chunk.slice(bubbleIdx) : chunk;
    const photos = [];
    const photoRe = /background-image\s*:\s*url\('([^']+)'\)/g;
    let pm;
    while ((pm = photoRe.exec(bubble)) !== null) {
      const url = pm[1];
      if (!/^https?:/i.test(url)) continue;
      if (url.includes('/img/emoji/')) continue;
      if (!photos.includes(url)) photos.push(url);
    }

    const textMatch = chunk.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    const text = textMatch ? htmlToText(textMatch[1]) : '';

    if (!text && photos.length === 0) continue;

    posts.push({
      id: postMatch[1],
      text,
      photo: photos[0] || '',
      photos,
      date: timeMatch ? timeMatch[1] : '',
      link: `https://t.me/${postMatch[1]}`,
      hashtags: extractHashtags(text),
    });
  }

  return posts;
}

async function fetchChannelPosts(username, { limit = 20, timeoutMs = 15000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(TME_HISTORY_URL(username), {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' },
    });
    if (!response.ok) {
      throw new Error(`t.me вернул ошибку ${response.status} — проверьте, что канал публичный`);
    }
    const html = await response.text();
    if (html.includes('tgme_page_extra') && html.includes('channel not found') === false && !html.includes('tgme_channel_history')) {
      // страница существует, но истории нет — канал приватный
    }
    if (!html.includes('tgme_channel_history')) {
      throw new Error('Канал не найден или не публичный');
    }
    return parseHistoryPage(html).slice(0, limit);
  } finally {
    clearTimeout(timer);
  }
}

async function cachePostsPhotos(posts, { uploadsDir, maxBytes = 8 * 1024 * 1024, timeoutMs = 15000, concurrency = 4 } = {}) {
  const dir = path.join(uploadsDir, 'tg');
  await fs.ensureDir(dir);

  const cacheOne = async (url) => {
    if (!/^https?:\/\//i.test(url)) return url;
    const filename = crypto.createHash('md5').update(url).digest('hex') + '.jpg';
    const localPath = path.join(dir, filename);
    const publicPath = `/uploads/tg/${filename}`;
    if (await fs.pathExists(localPath)) return publicPath;
    let timer;
    try {
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), timeoutMs);
      const resp = await fetch(url, { signal: controller.signal });
      if (!resp.ok) return url;
      const buf = Buffer.from(await resp.arrayBuffer());
      if (buf.length === 0 || buf.length > maxBytes) return url;
      await fs.writeFile(localPath, buf);
      return publicPath;
    } catch {
      return url; // при сбое скачивания оставляем исходный URL
    } finally {
      clearTimeout(timer);
    }
  };

  const urls = [...new Set(posts.flatMap((p) => (p.photos.length ? p.photos : p.photo ? [p.photo] : [])))];
  const resolved = new Map();
  let index = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (index < urls.length) {
      const url = urls[index++];
      resolved.set(url, await cacheOne(url));
    }
  });
  await Promise.all(workers);

  return posts.map((p) => ({
    ...p,
    photos: p.photos.map((u) => resolved.get(u) || u),
    photo: p.photo ? resolved.get(p.photo) || p.photo : p.photo,
  }));
}

module.exports = { fetchChannelPosts, parseHistoryPage, cachePostsPhotos };
