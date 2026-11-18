import { useBikes } from '../context/BikeContext';

const tariffs = [
  {
    name: 'Неделя',
    price: '4 000',
    unit: '₽ / 7 дней',
    features: ['Заряженный электробайк', 'Замок и зарядное устройство', 'ТО включено', 'Возвратный залог'],
    highlight: false,
  },
  {
    name: 'Месяц',
    price: '13 000',
    unit: '₽ / 30 дней',
    features: ['Всё из тарифа «Неделя»', 'Приоритетная замена при поломке', 'Скидка на ремонт 20%', 'Первым кругом сдаём новые модели'],
    highlight: true,
  },
];

const benefits = [
  { icon: 'fa-gears', title: 'Обслуживание включено', text: 'Тормоза, спицы, давление — всё это наша забота, а не ваша' },
  { icon: 'fa-arrow-right-arrow-left', title: 'Байк подменим', text: 'Если техника сломалась — быстро дадим другую, простой минимальный' },
  { icon: 'fa-bolt', title: 'Оформление 15 минут', text: 'Паспорт и залог — больше ничего не нужно' },
  { icon: 'fa-sack-dollar', title: 'Выгоднее, чем покупка', text: 'Не думаешь про износ, сезонность и продажу — просто зарабатывай' },
];

const faqs = [
  { q: 'Подойдёт ли байк для работы в Яндекс Еде, Достависте и других сервисах?', a: 'Да, наши электровелосипеды проходят требования всех популярных сервисов доставки по Краснодару: запас хода до 60 км и багажник под тепло-сумку.' },
  { q: 'Что будет, если байк сломается в рейсе?', a: 'Привози — починим бесплатно по тарифу, а если ремонт затянется, выдадим подменный байк, чтобы ты не терял заработок.' },
  { q: 'Какой залог и когда его вернут?', a: 'Залог возвратный и зависит от модели — уточни по телефону. Возвращаем сразу при сдаче байка в хорошем состоянии.' },
  { q: 'Можно ли продлить аренду?', a: 'Конечно. Просто позвони или напиши заранее — продлим на любой срок по действующему тарифу.' },
];

export default function CouriersPage() {
  const { settings } = useBikes();
  const phoneClean = settings.phone.replace(/[^0-9+]/g, '');

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 md:pt-40 pb-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-volt/40 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 rotate-1">
              Для курьеров
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase leading-[1.15] mb-6">
              Зарабатывай на доставке — <span className="hl">байк наш</span>
            </h1>
            <p className="text-ink/60 text-lg mb-8 max-w-lg">
              Электровелосипед, обслуживание и подмена при поломке — всё включено.
              Ты просто катаешься и получаешь деньги.
            </p>
            <a
              href={`tel:${phoneClean}`}
              className="inline-flex items-center justify-center gap-2 bg-ink text-volt px-7 py-4 rounded-full font-bold transition-colors hover:bg-ink-soft"
            >
              <i className="fas fa-phone text-sm"></i>
              Взять байк в аренду
            </a>
          </div>
        </div>
      </section>

      {/* Тарифы */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-3">Тарифы для курьеров</h2>
            <p className="text-ink/50">Чем дольше срок — тем выгоднее неделя</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {tariffs.map((t) => (
              <div
                key={t.name}
                className={`rounded-[2rem] p-8 relative ${
                  t.highlight
                    ? 'bg-ink text-white shadow-[0_30px_60px_-25px_rgba(19,23,16,0.5)]'
                    : 'bg-white border border-ink/8'
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 right-6 bg-volt text-ink text-xs font-bold px-3 py-1.5 rounded-full rotate-2">
                    Выгоднее всего
                  </span>
                )}
                <div className={`text-xs font-bold uppercase tracking-wider mb-4 ${t.highlight ? 'text-volt' : 'text-ink/40'}`}>
                  {t.name}
                </div>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-display font-bold text-4xl">{t.price}</span>
                  <span className={t.highlight ? 'text-white/50' : 'text-ink/40'}>{t.unit}</span>
                </div>
                <div className="space-y-3 mb-8">
                  {t.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-sm">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${t.highlight ? 'bg-volt/20' : 'bg-volt/40'}`}>
                        <i className="fas fa-check text-[10px] text-volt-dark"></i>
                      </span>
                      <span className={t.highlight ? 'text-white/80' : 'text-ink/70'}>{f}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={`tel:${phoneClean}`}
                  className={`flex items-center justify-center gap-2 py-3.5 rounded-full font-bold transition-colors ${
                    t.highlight ? 'bg-volt text-ink hover:bg-volt-dark' : 'bg-ink text-volt hover:bg-ink-soft'
                  }`}
                >
                  <i className="fas fa-phone text-xs"></i>
                  Забронировать
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-4">Почему курьеры выбирают нас</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-paper rounded-[2rem] p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.25)]">
                <div className="w-12 h-12 bg-ink text-volt rounded-2xl flex items-center justify-center mb-5 -rotate-3">
                  <i className={`fas ${b.icon} text-lg`}></i>
                </div>
                <h3 className="font-display font-bold mb-2">{b.title}</h3>
                <p className="text-ink/50 text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Требования */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ink text-white rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-volt/15 rounded-full blur-3xl"></div>
            <div className="relative">
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase mb-8">Что нужно для аренды</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { icon: 'fa-id-card', text: 'Паспорт' },
                  { icon: 'fa-user-check', text: 'Возраст от 18 лет' },
                  { icon: 'fa-money-bill-wave', text: 'Возвратный залог' },
                ].map((r) => (
                  <div key={r.text} className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center">
                    <i className={`fas ${r.icon} text-volt text-2xl mb-3`}></i>
                    <div className="font-semibold">{r.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-3">Частые вопросы</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white rounded-3xl border border-ink/8 overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-semibold list-none">
                  {f.q}
                  <span className="w-8 h-8 bg-volt rounded-full flex items-center justify-center shrink-0 transition-transform group-open:rotate-45">
                    <i className="fas fa-plus text-ink text-xs"></i>
                  </span>
                </summary>
                <p className="px-6 pb-5 text-ink/60 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
