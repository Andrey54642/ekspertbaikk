import { Card, TextField, TextAreaField, IconPicker, ItemCard, AddButton, SaveRow, useContentSection } from './fields';

export default function HomeTab() {
  const { data, setData, saving, saved, save } = useContentSection('home');

  const set = (field: string, value: string) => setData(prev => ({ ...prev, [field]: value }));

  const setItem = (list: 'steps' | 'repairServices' | 'advantages', index: number, field: string, value: string) =>
    setData(prev => ({
      ...prev,
      [list]: (prev[list] as { icon: string; title: string; text: string }[]).map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));

  const removeItem = (list: 'steps' | 'repairServices' | 'advantages', index: number) =>
    setData(prev => ({ ...prev, [list]: prev[list].filter((_, i) => i !== index) }));

  const addItem = (list: 'steps' | 'repairServices' | 'advantages') =>
    setData(prev => ({
      ...prev,
      [list]: [...prev[list], { icon: 'fa-bolt', title: '', text: '', ...(list === 'repairServices' ? { price: '' } : {}) }],
    }));

  const setMarquee = (index: number, value: string) =>
    setData(prev => ({ ...prev, marquee: prev.marquee.map((m, i) => (i === index ? value : m)) }));

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Первый экран (Hero)">
        <TextField label="Бейдж над заголовком (город)" value={data.heroBadge} onChange={(v) => set('heroBadge', v)} />
        <TextField label="Заголовок — строка 1" value={data.heroTitleTop} onChange={(v) => set('heroTitleTop', v)} />
        <TextField label="Заголовок — строка 2 (акцент)" value={data.heroTitleAccent} onChange={(v) => set('heroTitleAccent', v)} />
        <TextField label="Заголовок — строка 3" value={data.heroTitleBottom} onChange={(v) => set('heroTitleBottom', v)} />
        <TextAreaField label="Подзаголовок" value={data.heroSubtitle} onChange={(v) => set('heroSubtitle', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Кнопка — выбрать байк" value={data.heroButtonPrimary} onChange={(v) => set('heroButtonPrimary', v)} />
          <TextField label="Кнопка — ремонт" value={data.heroButtonSecondary} onChange={(v) => set('heroButtonSecondary', v)} />
        </div>
      </Card>

      <Card title="Цифры в Hero">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Запас хода (значение)" value={data.statRange} onChange={(v) => set('statRange', v)} />
          <TextField label="Подпись" value={data.statRangeLabel} onChange={(v) => set('statRangeLabel', v)} />
          <TextField label="Скорость (значение)" value={data.statSpeed} onChange={(v) => set('statSpeed', v)} />
          <TextField label="Подпись" value={data.statSpeedLabel} onChange={(v) => set('statSpeedLabel', v)} />
          <TextField label="Ремонт (значение)" value={data.statRepair} onChange={(v) => set('statRepair', v)} />
          <TextField label="Подпись" value={data.statRepairLabel} onChange={(v) => set('statRepairLabel', v)} />
          <TextField label="Подпись «моделей в парке»" value={data.statModelsLabel} onChange={(v) => set('statModelsLabel', v)} />
          <TextField label="Подпись «аренда в неделю»" value={data.statPriceLabel} onChange={(v) => set('statPriceLabel', v)} />
        </div>
      </Card>

      <Card title="Бегущая строка">
        <div className="space-y-3">
          {data.marquee.map((text, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-white/30 text-sm w-6">{i + 1}.</span>
              <input
                type="text"
                value={text}
                onChange={(e) => setMarquee(i, e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all"
              />
              <button type="button" onClick={() => setData(prev => ({ ...prev, marquee: prev.marquee.filter((_, idx) => idx !== i) }))} className="text-red-400/70 hover:text-red-400 transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
          ))}
          <AddButton label="Добавить строку" onClick={() => setData(prev => ({ ...prev, marquee: [...prev.marquee, ''] }))} />
        </div>
      </Card>

      <Card title="Секция велосипедов">
        <TextField label="Бейдж" value={data.bikesTag} onChange={(v) => set('bikesTag', v)} />
        <TextField label="Заголовок" value={data.bikesTitle} onChange={(v) => set('bikesTitle', v)} />
        <TextAreaField label="Описание" value={data.bikesSubtitle} onChange={(v) => set('bikesSubtitle', v)} />
      </Card>

      <Card title="Как взять байк в аренду">
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Бейдж" value={data.stepsTag} onChange={(v) => set('stepsTag', v)} />
          <TextField label="Заголовок" value={data.stepsTitle} onChange={(v) => set('stepsTitle', v)} />
        </div>
        <div className="space-y-3 pt-2">
          {data.steps.map((step, i) => (
            <ItemCard key={i} title={`Шаг ${i + 1}`} onRemove={() => removeItem('steps', i)}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={step.icon} onChange={(v) => setItem('steps', i, 'icon', v)} />
                <TextField label="Название" value={step.title} onChange={(v) => setItem('steps', i, 'title', v)} />
              </div>
              <TextAreaField label="Текст" value={step.text} onChange={(v) => setItem('steps', i, 'text', v)} rows={2} />
            </ItemCard>
          ))}
          <AddButton label="Добавить шаг" onClick={() => addItem('steps')} />
        </div>
      </Card>

      <Card title="Тизер ремонта">
        <TextField label="Бейдж" value={data.repairTag} onChange={(v) => set('repairTag', v)} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Заголовок — основной" value={data.repairTitleTop} onChange={(v) => set('repairTitleTop', v)} />
          <TextField label="Заголовок — акцент" value={data.repairTitleAccent} onChange={(v) => set('repairTitleAccent', v)} />
        </div>
        <TextAreaField label="Текст" value={data.repairText} onChange={(v) => set('repairText', v)} />
        <TextField label="Кнопка" value={data.repairButton} onChange={(v) => set('repairButton', v)} />
        <div className="space-y-3 pt-2">
          {data.repairServices.map((service, i) => (
            <ItemCard key={i} title={`Услуга ${i + 1}`} onRemove={() => removeItem('repairServices', i)}>
              <div className="grid md:grid-cols-3 gap-4">
                <IconPicker label="Иконка" value={service.icon} onChange={(v) => setItem('repairServices', i, 'icon', v)} />
                <TextField label="Название" value={service.title} onChange={(v) => setItem('repairServices', i, 'title', v)} />
                <TextField label="Цена" value={service.price} onChange={(v) => setItem('repairServices', i, 'price', v)} />
              </div>
            </ItemCard>
          ))}
          <AddButton label="Добавить услугу" onClick={() => addItem('repairServices')} />
        </div>
      </Card>

      <Card title="Преимущества">
        <TextField label="Заголовок" value={data.advantagesTitle} onChange={(v) => set('advantagesTitle', v)} />
        <TextAreaField label="Подзаголовок" value={data.advantagesSubtitle} onChange={(v) => set('advantagesSubtitle', v)} rows={2} />
        <div className="space-y-3 pt-2">
          {data.advantages.map((adv, i) => (
            <ItemCard key={i} title={`Преимущество ${i + 1}`} onRemove={() => removeItem('advantages', i)}>
              <div className="grid md:grid-cols-2 gap-4">
                <IconPicker label="Иконка" value={adv.icon} onChange={(v) => setItem('advantages', i, 'icon', v)} />
                <TextField label="Название" value={adv.title} onChange={(v) => setItem('advantages', i, 'title', v)} />
              </div>
              <TextAreaField label="Текст" value={adv.text} onChange={(v) => setItem('advantages', i, 'text', v)} rows={2} />
            </ItemCard>
          ))}
          <AddButton label="Добавить преимущество" onClick={() => addItem('advantages')} />
        </div>
      </Card>

      <Card title="Контакты">
        <TextField label="Заголовок" value={data.contactsTitle} onChange={(v) => set('contactsTitle', v)} />
        <TextAreaField label="Подзаголовок" value={data.contactsSubtitle} onChange={(v) => set('contactsSubtitle', v)} rows={2} />
      </Card>

      <SaveRow onSave={save} saving={saving} saved={saved} hint="Контакты, телефон и карта настраиваются во вкладке «Настройки»" />
    </div>
  );
}
