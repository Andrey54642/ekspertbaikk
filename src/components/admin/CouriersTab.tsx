import { Card, TextField, TextAreaField, IconPicker, ItemCard, AddButton, SaveRow, useContentSection } from './fields';

export default function CouriersTab() {
  const { data, setData, saving, saved, save } = useContentSection('couriers');

  const set = (field: string, value: string) => setData(prev => ({ ...prev, [field]: value }));

  const patchTariff = (i: number, field: string, value: string | boolean | string[]) =>
    setData(prev => ({ ...prev, tariffs: prev.tariffs.map((t, idx) => (idx === i ? { ...t, [field]: value } : t)) }));

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Первый экран (Hero)">
        <TextField label="Бейдж" value={data.tag} onChange={(v) => set('tag', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Заголовок — основной" value={data.titleTop} onChange={(v) => set('titleTop', v)} />
          <TextField label="Заголовок — акцент" value={data.titleAccent} onChange={(v) => set('titleAccent', v)} />
        </div>
        <TextAreaField label="Подзаголовок" value={data.subtitle} onChange={(v) => set('subtitle', v)} />
        <TextField label="Кнопка" value={data.buttonPrimary} onChange={(v) => set('buttonPrimary', v)} />
      </Card>

      <Card title="Тарифы">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Заголовок" value={data.tariffsTitle} onChange={(v) => set('tariffsTitle', v)} />
          <TextField label="Подзаголовок" value={data.tariffsSubtitle} onChange={(v) => set('tariffsSubtitle', v)} />
        </div>
        <div className="space-y-3 pt-2">
          {data.tariffs.map((tariff, i) => (
            <ItemCard key={i} title={`Тариф «${tariff.name || i + 1}»`} onRemove={() =>
              setData(prev => ({ ...prev, tariffs: prev.tariffs.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-3 gap-4">
                <TextField label="Название" value={tariff.name} onChange={(v) => patchTariff(i, 'name', v)} />
                <TextField label="Цена (число)" value={tariff.price} onChange={(v) => patchTariff(i, 'price', v)} />
                <TextField label="Единица" value={tariff.unit} onChange={(v) => patchTariff(i, 'unit', v)} placeholder="₽ / 7 дней" />
              </div>
              <TextAreaField
                label="Возможности (каждая с новой строки)"
                value={tariff.features.join('\n')}
                onChange={(v) => patchTariff(i, 'features', v.split('\n').filter(f => f.trim()))}
                rows={5}
              />
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-white/60 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tariff.highlight}
                    onChange={(e) => patchTariff(i, 'highlight', e.target.checked)}
                    className="w-4 h-4 accent-[#d9f524]"
                  />
                  Выделить тариф (тёмный фон)
                </label>
              </div>
              {tariff.highlight && (
                <TextField label="Бейдж на выделенном тарифе" value={tariff.highlightBadge} onChange={(v) => patchTariff(i, 'highlightBadge', v)} />
              )}
            </ItemCard>
          ))}
          <AddButton label="Добавить тариф" onClick={() =>
            setData(prev => ({ ...prev, tariffs: [...prev.tariffs, { name: '', price: '', unit: '', features: [], highlight: false, highlightBadge: '' }] }))} />
        </div>
      </Card>

      <Card title="Преимущества">
        <TextField label="Заголовок" value={data.benefitsTitle} onChange={(v) => set('benefitsTitle', v)} />
        <div className="space-y-3 pt-2">
          {data.benefits.map((benefit, i) => (
            <ItemCard key={i} title={benefit.title || `Пункт ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, benefits: prev.benefits.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={benefit.icon} onChange={(v) =>
                  setData(prev => ({ ...prev, benefits: prev.benefits.map((b, idx) => (idx === i ? { ...b, icon: v } : b)) }))} />
                <TextField label="Название" value={benefit.title} onChange={(v) =>
                  setData(prev => ({ ...prev, benefits: prev.benefits.map((b, idx) => (idx === i ? { ...b, title: v } : b)) }))} />
              </div>
              <TextAreaField label="Текст" value={benefit.text} onChange={(v) =>
                setData(prev => ({ ...prev, benefits: prev.benefits.map((b, idx) => (idx === i ? { ...b, text: v } : b)) }))} rows={2} />
            </ItemCard>
          ))}
          <AddButton label="Добавить преимущество" onClick={() =>
            setData(prev => ({ ...prev, benefits: [...prev.benefits, { icon: 'fa-bolt', title: '', text: '' }] }))} />
        </div>
      </Card>

      <Card title="Что нужно для аренды">
        <TextField label="Заголовок" value={data.requirementsTitle} onChange={(v) => set('requirementsTitle', v)} />
        <div className="space-y-3 pt-2">
          {data.requirements.map((req, i) => (
            <ItemCard key={i} title={req.text || `Условие ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, requirements: prev.requirements.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={req.icon} onChange={(v) =>
                  setData(prev => ({ ...prev, requirements: prev.requirements.map((r, idx) => (idx === i ? { ...r, icon: v } : r)) }))} />
                <TextField label="Текст" value={req.text} onChange={(v) =>
                  setData(prev => ({ ...prev, requirements: prev.requirements.map((r, idx) => (idx === i ? { ...r, text: v } : r)) }))} />
              </div>
            </ItemCard>
          ))}
          <AddButton label="Добавить условие" onClick={() =>
            setData(prev => ({ ...prev, requirements: [...prev.requirements, { icon: 'fa-id-card', text: '' }] }))} />
        </div>
      </Card>

      <Card title="Частые вопросы (FAQ)">
        <TextField label="Заголовок" value={data.faqTitle} onChange={(v) => set('faqTitle', v)} />
        <div className="space-y-3 pt-2">
          {data.faqs.map((faq, i) => (
            <ItemCard key={i} title={faq.q || `Вопрос ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, faqs: prev.faqs.filter((_, idx) => idx !== i) }))}>
              <TextField label="Вопрос" value={faq.q} onChange={(v) =>
                setData(prev => ({ ...prev, faqs: prev.faqs.map((f, idx) => (idx === i ? { ...f, q: v } : f)) }))} />
              <TextAreaField label="Ответ" value={faq.a} onChange={(v) =>
                setData(prev => ({ ...prev, faqs: prev.faqs.map((f, idx) => (idx === i ? { ...f, a: v } : f)) }))} rows={3} />
            </ItemCard>
          ))}
          <AddButton label="Добавить вопрос" onClick={() =>
            setData(prev => ({ ...prev, faqs: [...prev.faqs, { q: '', a: '' }] }))} />
        </div>
      </Card>

      <SaveRow onSave={save} saving={saving} saved={saved} />
    </div>
  );
}
