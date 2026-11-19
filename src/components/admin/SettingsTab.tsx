import { useState, useEffect } from 'react';
import { useBikes } from '../../context/BikeContext';
import { Card, TextField, TextAreaField, SaveRow } from './fields';

export default function SettingsTab() {
  const { settings, updateSettings } = useBikes();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const set = (field: string, value: string | number) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error(error);
      alert('Ошибка сохранения');
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Контакты">
        <TextField label="Телефон" value={form.phone} onChange={(v) => set('phone', v)} />
        <TextField label="Адрес" value={form.address} onChange={(v) => set('address', v)} />
        <TextField label="Режим работы" value={form.workHours} onChange={(v) => set('workHours', v)} />
      </Card>

      <Card title="Сайт">
        <TextField label="Название (шапка и подвал)" value={form.siteName} onChange={(v) => set('siteName', v)} />
        <TextField label="Заголовок вкладки браузера (title)" value={form.siteTitle} onChange={(v) => set('siteTitle', v)} />
        <TextAreaField label="Описание для поисковиков (description)" value={form.siteDescription} onChange={(v) => set('siteDescription', v)} rows={2} />
        <TextAreaField label="Текст в подвале" value={form.footerText} onChange={(v) => set('footerText', v)} rows={2} />
      </Card>

      <Card title="Соцсети и мессенджеры">
        <TextField label="WhatsApp (номер)" value={form.whatsapp} onChange={(v) => set('whatsapp', v)} />
        <TextField label="Telegram (username или ссылка)" value={form.telegram} onChange={(v) => set('telegram', v)} />
        <TextField label="Instagram (ссылка)" value={form.instagram} onChange={(v) => set('instagram', v)} />
        <TextField label="ВКонтакте (ссылка)" value={form.vk} onChange={(v) => set('vk', v)} />
        <TextField label="YouTube (ссылка)" value={form.youtube} onChange={(v) => set('youtube', v)} />
        <TextField label="Telegram канал (username)" value={form.telegramChannel} onChange={(v) => set('telegramChannel', v)} />
      </Card>

      <Card title="Аналитика">
        <TextField label="Яндекс.Метрика ID" value={form.yandexMetrikaId} onChange={(v) => set('yandexMetrikaId', v)} placeholder="12345678" />
      </Card>

      <Card title="Карта">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Широта" value={form.mapLat} onChange={(v) => set('mapLat', parseFloat(v) || 0)} type="number" />
          <TextField label="Долгота" value={form.mapLng} onChange={(v) => set('mapLng', parseFloat(v) || 0)} type="number" />
        </div>
        <TextField label="Масштаб (1–20)" value={form.mapZoom} onChange={(v) => set('mapZoom', parseInt(v) || 16)} type="number" />
      </Card>

      <SaveRow onSave={handleSave} saving={saving} saved={saved} />
    </div>
  );
}
