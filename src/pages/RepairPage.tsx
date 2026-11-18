import { Link } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';

const services = [
  { name: 'Диагностика', price: '0 ₽', time: '15 минут' },
  { name: 'Регулировка тормозов', price: '300 ₽', time: '30 минут' },
  { name: 'Протяжка спиц', price: '500 ₽', time: '40 минут' },
  { name: 'Замена покрышки / камеры', price: '400 ₽', time: '30 минут' },
  { name: 'Ремонт электропроводки', price: 'от 800 ₽', time: '1–2 часа' },
  { name: 'Замена контроллера', price: 'от 1 500 ₽', time: '1 день' },
  { name: 'Ремонт мотор-колеса', price: 'от 2 000 ₽', time: '1–2 дня' },
  { name: 'Восстановление аккумулятора', price: 'от 2 500 ₽', time: '2–3 дня' },
  { name: 'Замена дисплея / пульта', price: 'от 1 200 ₽', time: '1 день' },
  { name: 'Комплексное ТО', price: '1 500 ₽', time: '1 день' },
];

const fixes = [
  { icon: 'fa-fan', title: 'Мотор-колесо', text: 'Перемотка, замена датчиков Холла, подшипников' },
  { icon: 'fa-car-battery', title: 'Аккумуляторы', text: 'Замена ячеек, восстановление ёмкости, BMS' },
  { icon: 'fa-microchip', title: 'Контроллеры', text: 'Ремонт и замена контроллеров любой мощности' },
  { icon: 'fa-display', title: 'Дисплеи и пульты', text: 'Замена экранов, кнопок, ручек газа' },
  { icon: 'fa-plug', title: 'Проводка', text: 'Поиск коротких замыканий, ремонт разъёмов' },
  { icon: 'fa-circle-stop', title: 'Тормоза', text: 'Настройка, замена колодок, прокачка гидравлики' },
];

export default function RepairPage() {
  const { settings } = useBikes();
  const phoneClean = settings.phone.replace(/[^0-9+]/g, '');

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink text-white overflow-hidden pt-32 md:pt-40 pb-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-volt/15 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 -rotate-1">
              Сервисный центр
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase leading-[1.15] mb-6">
              Ремонт электровелосипедов <span className="text-volt">любой сложности</span>
            </h1>
            <p className="text-white/60 text-lg mb-8 max-w-lg">
              От прокола колеса до перемотки мотора. Диагностика — бесплатно,
              большинство работ делаем за один день.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 bg-volt text-ink px-7 py-4 rounded-full font-bold transition-colors hover:bg-volt-dark"
              >
                <i className="fas fa-phone text-sm"></i>
                Записаться на ремонт
              </a>
              <a
                href="#prices"
                onClick={(e) => { e.preventDefault(); document.getElementById('prices')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-volt px-7 py-4 rounded-full font-bold transition-colors"
              >
                <i className="fas fa-list text-sm"></i>
                Прайс-лист
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-14 max-w-lg">
            {[
              { value: '0 ₽', label: 'диагностика' },
              { value: '24 ч', label: 'срочный ремонт' },
              { value: '30 дн', label: 'гарантия на работы' },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-3xl p-4 text-center">
                <div className="font-display font-bold text-xl text-volt">{s.value}</div>
                <div className="text-white/50 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Прайс */}
      <section id="prices" className="py-20 md:py-28 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 rotate-1">
              Прайс-лист
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase">Услуги и цены</h2>
            <p className="text-ink/50 mt-3">Точную стоимость назовём после бесплатной диагностики</p>
          </div>

          <div className="bg-white rounded-[2rem] border border-ink/8 overflow-hidden">
            {services.map((s, i) => (
              <div
                key={s.name}
                className={`flex items-center justify-between gap-4 px-6 py-4 ${i !== services.length - 1 ? 'border-b border-ink/5' : ''} hover:bg-paper transition-colors`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-display font-bold text-volt-dark text-sm w-7 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-semibold truncate">{s.name}</span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:block text-ink/40 text-sm">{s.time}</span>
                  <span className="font-display font-bold bg-volt px-3 py-1 rounded-full text-sm">{s.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Что чиним */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-4">Что мы чиним</h2>
            <p className="text-ink/50 max-w-xl mx-auto">Работаем с любыми брендами: Kugoo, Maxxmoto, Майкалин, Iconbit и другими</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fixes.map((f) => (
              <div key={f.title} className="bg-paper rounded-[2rem] p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.25)]">
                <div className="w-12 h-12 bg-ink text-volt rounded-2xl flex items-center justify-center mb-5 -rotate-3">
                  <i className={`fas ${f.icon} text-lg`}></i>
                </div>
                <h3 className="font-display font-bold mb-2">{f.title}</h3>
                <p className="text-ink/50 text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Этапы */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-4">Как проходит ремонт</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Приём', text: 'Забираем байк или ждём вас в мастерской на Снесарева, 3' },
              { title: 'Диагностика', text: 'Проверяем всё железо и электрику, находим причину' },
              { title: 'Согласование', text: 'Называем точную цену и срок — без навязанных услуг' },
              { title: 'Ремонт и выдача', text: 'Чиним, тестируем, выдаём с гарантией 30 дней' },
            ].map((step, i) => (
              <div key={step.title} className="relative bg-white rounded-[2rem] border border-ink/8 p-7">
                <span className="font-display font-bold text-5xl text-volt absolute top-5 right-6">0{i + 1}</span>
                <div className="w-12 h-12 bg-volt rounded-2xl flex items-center justify-center mb-5 rotate-3">
                  <i className="fas fa-check text-ink"></i>
                </div>
                <h3 className="font-display font-bold mb-2">{step.title}</h3>
                <p className="text-ink/50 text-sm">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ink text-white rounded-[2.5rem] p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-volt/15 rounded-full blur-3xl"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-volt rounded-3xl flex items-center justify-center mx-auto mb-6 -rotate-3">
                <i className="fas fa-wrench text-ink text-2xl"></i>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase mb-4">
                Байк ждать не любит
              </h2>
              <p className="text-white/60 mb-8 max-w-md mx-auto">
                Позвоните — проконсультируем по поломке и подскажем стоимость ещё до визита.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center justify-center gap-2 bg-volt text-ink px-7 py-4 rounded-full font-bold transition-colors hover:bg-volt-dark"
                >
                  <i className="fas fa-phone text-sm"></i>
                  {settings.phone}
                </a>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-volt px-7 py-4 rounded-full font-bold transition-colors"
                >
                  <i className="fas fa-bicycle text-sm"></i>
                  Арендовать байк
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
