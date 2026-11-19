import { useState } from 'react';
import { useBikes } from '../../context/BikeContext';
import { Card, TextField, TextAreaField, IconPicker, ItemCard, AddButton, SaveRow, useContentSection } from './fields';

export default function BlogTab() {
  const { data, setData, saving, saved, save } = useContentSection('blog');
  const { settings, updateSettings, telegramPosts, telegramLastSync, syncTelegramNow } = useBikes();

  const [tgEnabled, setTgEnabled] = useState(settings.telegramEnabled);
  const [tgUsername, setTgUsername] = useState(settings.telegramUsername);
  const [tgSaving, setTgSaving] = useState(false);
  const [tgSaved, setTgSaved] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState('');

  const set = (field: string, value: string) => setData(prev => ({ ...prev, [field]: value }));

  const patchArticle = (i: number, field: string, value: string) =>
    setData(prev => ({ ...prev, articles: prev.articles.map((a, idx) => (idx === i ? { ...a, [field]: value } : a)) }));

  const handleSaveTelegram = async () => {
    setTgSaving(true);
    setSyncResult('');
    try {
      await updateSettings({ telegramEnabled: tgEnabled, telegramUsername: tgUsername.trim() });
      setTgSaved(true);
      setTimeout(() => setTgSaved(false), 2000);
    } catch (error) {
      console.error(error);
      alert('Ошибка сохранения');
    }
    setTgSaving(false);
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncResult('');
    try {
      const count = await syncTelegramNow();
      setSyncResult(`Загружено постов: ${count}`);
    } catch (err) {
      setSyncResult(err instanceof Error ? err.message : 'Ошибка синхронизации');
    }
    setSyncing(false);
  };

  const lastSyncText = telegramLastSync
    ? new Date(telegramLastSync).toLocaleString('ru-RU')
    : 'ещё не выполнялась';

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Telegram-канал (новости с фото и хештегами)">
        <p className="text-white/40 text-sm">
          Когда включено, на странице блога вместо статей вручную показываются посты из Telegram-канала.
          Канал должен быть публичным. Синхронизация происходит автоматически каждые 15 минут и по кнопке ниже.
        </p>
        <label className="flex items-center gap-2 text-white/60 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={tgEnabled}
            onChange={(e) => setTgEnabled(e.target.checked)}
            className="w-4 h-4 accent-[#d9f524]"
          />
          Показывать посты Telegram-канала на странице блога
        </label>
        <TextField
          label="Username канала"
          value={tgUsername}
          onChange={setTgUsername}
          placeholder="например, expertbike (без @)"
        />
        <SaveRow onSave={handleSaveTelegram} saving={tgSaving} saved={tgSaved} />

        <div className="border-t border-white/10 pt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSync}
              disabled={syncing || !tgUsername.trim()}
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-40"
            >
              <i className={`fas ${syncing ? 'fa-spinner fa-spin' : 'fa-rotate'} mr-2`}></i>
              {syncing ? 'Загрузка...' : 'Синхронизировать сейчас'}
            </button>
            <span className="text-white/40 text-sm">
              Постов в базе: <span className="text-white/70 font-semibold">{telegramPosts.length}</span>
              {' · '}Последняя синхронизация: <span className="text-white/70">{lastSyncText}</span>
            </span>
          </div>
          {syncResult && (
            <div className={`border rounded-xl px-4 py-3 text-sm ${syncResult.startsWith('Загружено') ? 'bg-volt/10 border-volt/30 text-volt' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
              <i className={`fas ${syncResult.startsWith('Загружено') ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2`}></i>
              {syncResult}
            </div>
          )}
        </div>
      </Card>

      <Card title="Первый экран (Hero)">
        <TextField label="Бейдж" value={data.tag} onChange={(v) => set('tag', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Заголовок — основной" value={data.titleTop} onChange={(v) => set('titleTop', v)} />
          <TextField label="Заголовок — акцент" value={data.titleAccent} onChange={(v) => set('titleAccent', v)} />
        </div>
        <TextAreaField label="Подзаголовок" value={data.subtitle} onChange={(v) => set('subtitle', v)} />
      </Card>

      <Card title="Статьи (показываются, когда Telegram-интеграция выключена)">
        <div className="space-y-3 pt-2">
          {data.articles.map((article, i) => (
            <ItemCard key={i} title={article.title || `Статья ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, articles: prev.articles.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={article.icon} onChange={(v) => patchArticle(i, 'icon', v)} />
                <TextField label="Тег" value={article.tag} onChange={(v) => patchArticle(i, 'tag', v)} />
              </div>
              <TextField label="Заголовок" value={article.title} onChange={(v) => patchArticle(i, 'title', v)} />
              <TextAreaField label="Краткое описание" value={article.excerpt} onChange={(v) => patchArticle(i, 'excerpt', v)} rows={2} />
              <div className="grid grid-cols-2 gap-4">
                <TextField label="Дата" value={article.date} onChange={(v) => patchArticle(i, 'date', v)} placeholder="12 мая 2025" />
                <TextField label="Время чтения" value={article.read} onChange={(v) => patchArticle(i, 'read', v)} placeholder="5 мин" />
              </div>
            </ItemCard>
          ))}
          <AddButton label="Добавить статью" onClick={() =>
            setData(prev => ({ ...prev, articles: [...prev.articles, { icon: 'fa-bolt', tag: '', title: '', excerpt: '', date: '', read: '' }] }))} />
        </div>
      </Card>

      <SaveRow onSave={save} saving={saving} saved={saved} />
    </div>
  );
}
