import { Card, TextField, TextAreaField, IconPicker, ItemCard, AddButton, SaveRow, useContentSection } from './fields';

export default function RepairTab() {
  const { data, setData, saving, saved, save } = useContentSection('repair');

  const set = (field: string, value: string) => setData(prev => ({ ...prev, [field]: value }));

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Первый экран (Hero)">
        <TextField label="Бейдж" value={data.tag} onChange={(v) => set('tag', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Заголовок — основной" value={data.titleTop} onChange={(v) => set('titleTop', v)} />
          <TextField label="Заголовок — акцент" value={data.titleAccent} onChange={(v) => set('titleAccent', v)} />
        </div>
        <TextAreaField label="Подзаголовок" value={data.subtitle} onChange={(v) => set('subtitle', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Кнопка — записаться" value={data.buttonPrimary} onChange={(v) => set('buttonPrimary', v)} />
          <TextField label="Кнопка — прайс-лист" value={data.buttonSecondary} onChange={(v) => set('buttonSecondary', v)} />
        </div>
        <div className="space-y-3 pt-2">
          {data.stats.map((stat, i) => (
            <div key={i} className="grid grid-cols-2 gap-4">
              <TextField label={`Цифра ${i + 1}`} value={stat.value} onChange={(v) =>
                setData(prev => ({ ...prev, stats: prev.stats.map((s, idx) => (idx === i ? { ...s, value: v } : s)) }))} />
              <TextField label="Подпись" value={stat.label} onChange={(v) =>
                setData(prev => ({ ...prev, stats: prev.stats.map((s, idx) => (idx === i ? { ...s, label: v } : s)) }))} />
            </div>
          ))}
        </div>
      </Card>

      <Card title="Прайс-лист">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Бейдж" value={data.priceTag} onChange={(v) => set('priceTag', v)} />
          <TextField label="Заголовок" value={data.priceTitle} onChange={(v) => set('priceTitle', v)} />
        </div>
        <TextAreaField label="Подзаголовок" value={data.priceSubtitle} onChange={(v) => set('priceSubtitle', v)} rows={2} />
        <div className="space-y-3 pt-2">
          {data.services.map((service, i) => (
            <ItemCard key={i} title={service.name || `Услуга ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, services: prev.services.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-3 gap-4">
                <TextField label="Название" value={service.name} onChange={(v) =>
                  setData(prev => ({ ...prev, services: prev.services.map((s, idx) => (idx === i ? { ...s, name: v } : s)) }))} />
                <TextField label="Цена" value={service.price} onChange={(v) =>
                  setData(prev => ({ ...prev, services: prev.services.map((s, idx) => (idx === i ? { ...s, price: v } : s)) }))} />
                <TextField label="Время" value={service.time} onChange={(v) =>
                  setData(prev => ({ ...prev, services: prev.services.map((s, idx) => (idx === i ? { ...s, time: v } : s)) }))} />
              </div>
            </ItemCard>
          ))}
          <AddButton label="Добавить услугу" onClick={() =>
            setData(prev => ({ ...prev, services: [...prev.services, { name: '', price: '', time: '' }] }))} />
        </div>
      </Card>

      <Card title="Что мы чиним">
        <TextField label="Заголовок" value={data.fixesTitle} onChange={(v) => set('fixesTitle', v)} />
        <TextAreaField label="Подзаголовок" value={data.fixesSubtitle} onChange={(v) => set('fixesSubtitle', v)} rows={2} />
        <div className="space-y-3 pt-2">
          {data.fixes.map((fix, i) => (
            <ItemCard key={i} title={fix.title || `Пункт ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, fixes: prev.fixes.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={fix.icon} onChange={(v) =>
                  setData(prev => ({ ...prev, fixes: prev.fixes.map((f, idx) => (idx === i ? { ...f, icon: v } : f)) }))} />
                <TextField label="Название" value={fix.title} onChange={(v) =>
                  setData(prev => ({ ...prev, fixes: prev.fixes.map((f, idx) => (idx === i ? { ...f, title: v } : f)) }))} />
              </div>
              <TextAreaField label="Текст" value={fix.text} onChange={(v) =>
                setData(prev => ({ ...prev, fixes: prev.fixes.map((f, idx) => (idx === i ? { ...f, text: v } : f)) }))} rows={2} />
            </ItemCard>
          ))}
          <AddButton label="Добавить пункт" onClick={() =>
            setData(prev => ({ ...prev, fixes: [...prev.fixes, { icon: 'fa-wrench', title: '', text: '' }] }))} />
        </div>
      </Card>

      <Card title="Как проходит ремонт">
        <TextField label="Заголовок" value={data.stepsTitle} onChange={(v) => set('stepsTitle', v)} />
        <div className="space-y-3 pt-2">
          {data.steps.map((step, i) => (
            <ItemCard key={i} title={step.title || `Этап ${i + 1}`} onRemove={() =>
              setData(prev => ({ ...prev, steps: prev.steps.filter((_, idx) => idx !== i) }))}>
              <div className="grid md:grid-cols-2 gap-4">
                <TextField label="Название" value={step.title} onChange={(v) =>
                  setData(prev => ({ ...prev, steps: prev.steps.map((s, idx) => (idx === i ? { ...s, title: v } : s)) }))} />
                <TextAreaField label="Текст" value={step.text} onChange={(v) =>
                  setData(prev => ({ ...prev, steps: prev.steps.map((s, idx) => (idx === i ? { ...s, text: v } : s)) }))} rows={2} />
              </div>
            </ItemCard>
          ))}
          <AddButton label="Добавить этап" onClick={() =>
            setData(prev => ({ ...prev, steps: [...prev.steps, { title: '', text: '' }] }))} />
        </div>
      </Card>

      <Card title="Призыв внизу страницы">
        <TextField label="Заголовок" value={data.ctaTitle} onChange={(v) => set('ctaTitle', v)} />
        <TextAreaField label="Текст" value={data.ctaText} onChange={(v) => set('ctaText', v)} />
        <TextField label="Кнопка «Арендовать байк»" value={data.ctaButtonRent} onChange={(v) => set('ctaButtonRent', v)} />
      </Card>

      <SaveRow onSave={save} saving={saving} saved={saved} />
    </div>
  );
}
