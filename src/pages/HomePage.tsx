import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBikes } from '../context/BikeContext';
import { getImageUrl } from '../services/apiService';

export default function HomePage() {
  const { bikes, settings, isLoading } = useBikes();
  const location = useLocation();

  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target) {
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const phoneClean = settings.phone.replace(/[^0-9+]/g, '');
  const minPrice = bikes.length > 0 ? Math.min(...bikes.map(b => b.pricePerWeek)).toLocaleString() : '4 000';

  if (isLoading) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-volt rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse -rotate-3">
            <i className="fas fa-bolt text-ink text-2xl"></i>
          </div>
          <p className="text-ink/50 font-medium">Загружаем байки…</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-volt/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-volt/25 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white border border-ink/10 rounded-full px-4 py-2 mb-6 shadow-sm">
                <span className="w-2 h-2 bg-volt-dark rounded-full animate-pulse"></span>
                <span className="text-xs font-semibold uppercase tracking-wide text-ink/70">
                  Краснодар · {settings.address.replace('г. Краснодар, ', '')}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] leading-[1.15] uppercase mb-6">
                Электровелосипеды<br />
                <span className="hl">в аренду</span> и<br />
                <span className="text-ink/80">ремонт за 1 день</span>
              </h1>

              <p className="text-ink/60 text-lg mb-8 max-w-md">
                Мощные электробайки для города, парков и работы курьером.
                Забронируй по телефону — заберёшь сегодня же.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <a
                  href="#bikes"
                  onClick={(e) => { e.preventDefault(); document.getElementById('bikes')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="inline-flex items-center justify-center gap-2 bg-volt text-ink px-7 py-4 rounded-full font-bold transition-all hover:bg-volt-dark min-h-[52px]"
                >
                  <i className="fas fa-bicycle"></i>
                  Выбрать байк
                </a>
                <Link
                  to="/repair"
                  className="inline-flex items-center justify-center gap-2 border-2 border-ink/15 hover:border-ink px-7 py-4 rounded-full font-bold transition-all min-h-[52px]"
                >
                  <i className="fas fa-wrench"></i>
                  Ремонт
                </Link>
              </div>

              <div className="flex gap-8 sm:gap-12">
                <div>
                  <div className="font-display font-bold text-2xl sm:text-3xl">{bikes.length}</div>
                  <div className="text-ink/50 text-sm">моделей в парке</div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl sm:text-3xl">{minPrice}₽</div>
                  <div className="text-ink/50 text-sm">аренда в неделю</div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl sm:text-3xl">24 ч</div>
                  <div className="text-ink/50 text-sm">срочный ремонт</div>
                </div>
              </div>
            </div>

            {/* Визуал */}
            <div className="relative hidden lg:block">
              <div className="relative bg-ink rounded-[2.5rem] p-10 rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-volt rounded-[2rem] aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #131710 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }}></div>
                  <i className="fas fa-bicycle text-ink text-[10rem]"></i>
                </div>
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-4 shadow-xl -rotate-3">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-battery-three-quarters text-volt-dark text-xl"></i>
                    <div>
                      <div className="font-display font-bold text-sm">60 км</div>
                      <div className="text-ink/50 text-xs">запас хода</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-5 -right-3 bg-white rounded-2xl px-5 py-4 shadow-xl rotate-3">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-gauge-high text-volt-dark text-xl"></i>
                    <div>
                      <div className="font-display font-bold text-sm">45 км/ч</div>
                      <div className="text-ink/50 text-xs">макс. скорость</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Бегущая строка */}
      <div className="bg-ink text-volt py-4 overflow-hidden -rotate-1 scale-[1.02]">
        <div className="marquee-track font-display font-semibold text-sm uppercase tracking-wider">
          {[0, 1].map((i) => (
            <div key={i} className="flex shrink-0">
              {['Аренда электровелосипедов', 'Ремонт любой сложности', 'Тарифы для курьеров', 'Краснодар', 'Залог возвратный'].map((text) => (
                <span key={text} className="mx-6 flex items-center gap-6">
                  {text} <i className="fas fa-bolt text-xs"></i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Велосипеды */}
      <section id="bikes" className="py-20 md:py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 -rotate-1">
                Наш автопарк
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase">Выбери свой байк</h2>
            </div>
            <p className="text-ink/50 max-w-sm">
              Все велосипеды обслужены и заряжены. Аренда от недели — чем дольше, тем выгоднее.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <article key={bike.id} className="group bg-white rounded-[2rem] border border-ink/8 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.3)]">
                <div className="relative m-3 mb-0 rounded-3xl bg-paper aspect-[4/3] flex items-center justify-center overflow-hidden">
                  {bike.image ? (
                    <img
                      src={getImageUrl(bike.image)}
                      alt={`Электровелосипед ${bike.name} в аренду, Краснодар`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <i className="fas fa-bicycle text-7xl text-ink/15"></i>
                  )}
                  {bike.badge && (
                    <span className="absolute top-3 left-3 bg-volt text-ink text-xs font-bold px-3 py-1.5 rounded-full -rotate-2">
                      {bike.badge}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-display font-bold text-lg mb-2">{bike.name}</h3>
                  <p className="text-ink/50 text-sm mb-5 line-clamp-2">{bike.description}</p>

                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="font-display font-bold text-2xl">{bike.pricePerWeek.toLocaleString()}₽</span>
                    <span className="text-ink/40 text-sm">/ неделя</span>
                    <span className="ml-auto text-ink/40 text-xs bg-paper px-2.5 py-1 rounded-full">
                      залог {bike.deposit.toLocaleString()}₽
                    </span>
                  </div>

                  <div className="space-y-2 mb-6">
                    {bike.features.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm text-ink/70">
                        <span className="w-5 h-5 bg-volt/30 rounded-full flex items-center justify-center shrink-0">
                          <i className="fas fa-check text-[10px] text-volt-dark"></i>
                        </span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <a
                    href={`tel:${phoneClean}`}
                    className="flex items-center justify-center gap-2 bg-ink text-volt py-3.5 rounded-full font-bold transition-colors hover:bg-ink-soft"
                  >
                    <i className="fas fa-phone text-xs"></i>
                    Забронировать
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Как арендовать */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 rotate-1">
              Просто как раз-два-три
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase">Как взять байк в аренду</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'fa-phone', title: 'Звонок', text: 'Позвоните или напишите — подберём модель под ваши задачи' },
              { icon: 'fa-id-card', title: 'Документы', text: 'Нужен только паспорт. Залог возвращается при сдаче байка' },
              { icon: 'fa-key', title: 'Выдача', text: 'Покажем, как управлять, выдадим заряженный байк и замок' },
              { icon: 'fa-face-grin-stars', title: 'Катайтесь', text: 'Наслаждайтесь поездками, а обслуживание — наша забота' },
            ].map((step, i) => (
              <div key={step.title} className="relative bg-paper rounded-[2rem] p-7">
                <span className="font-display font-bold text-5xl text-volt absolute top-5 right-6">0{i + 1}</span>
                <div className="w-12 h-12 bg-ink text-volt rounded-2xl flex items-center justify-center mb-5 -rotate-3">
                  <i className={`fas ${step.icon}`}></i>
                </div>
                <h3 className="font-display font-bold mb-2">{step.title}</h3>
                <p className="text-ink/50 text-sm">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Тизер ремонта */}
      <section className="py-20 md:py-28 bg-ink text-white relative overflow-hidden">
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-volt/15 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 -rotate-1">
                Сервис
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-6">
                Байк сломался?<br />Починим <span className="text-volt">за день</span>
              </h2>
              <p className="text-white/60 text-lg mb-8 max-w-md">
                Ремонтируем моторы, аккумуляторы, контроллеры и проводку любых электровелосипедов.
                Диагностика — бесплатно.
              </p>
              <Link
                to="/repair"
                className="inline-flex items-center gap-2 bg-volt text-ink px-7 py-4 rounded-full font-bold transition-colors hover:bg-volt-dark"
              >
                Услуги и цены
                <i className="fas fa-arrow-right text-sm"></i>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'fa-screwdriver-wrench', title: 'Мотор-колесо', price: 'от 2 000₽' },
                { icon: 'fa-car-battery', title: 'Аккумулятор', price: 'от 2 500₽' },
                { icon: 'fa-microchip', title: 'Контроллер', price: 'от 1 500₽' },
                { icon: 'fa-plug', title: 'Проводка', price: 'от 800₽' },
              ].map((s) => (
                <div key={s.title} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-volt/40 transition-colors">
                  <i className={`fas ${s.icon} text-volt text-2xl mb-4`}></i>
                  <div className="font-bold mb-1">{s.title}</div>
                  <div className="text-white/50 text-sm">{s.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-4">Почему «Эксперт Байк»</h2>
            <p className="text-ink/50 max-w-xl mx-auto">Мы сами катаемся на этих байках и знаем о них всё</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'fa-screwdriver-wrench', title: 'Свой сервис', text: 'Обслуживаем каждый байк перед выдачей' },
              { icon: 'fa-shield-halved', title: 'Возвратный залог', text: 'Деньги за байк вернём сразу при сдаче' },
              { icon: 'fa-bolt', title: 'Выдача за 15 минут', text: 'Оформление быстрое, без лишних бумаг' },
              { icon: 'fa-handshake', title: 'Честные условия', text: 'Никаких скрытых платежей и мелкого шрифта' },
            ].map((a) => (
              <div key={a.title} className="bg-white rounded-[2rem] border border-ink/8 p-7 text-center transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.25)]">
                <div className="w-14 h-14 bg-volt rounded-2xl flex items-center justify-center mx-auto mb-5 -rotate-3">
                  <i className={`fas ${a.icon} text-ink text-xl`}></i>
                </div>
                <h3 className="font-display font-bold mb-2">{a.title}</h3>
                <p className="text-ink/50 text-sm">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section id="contacts" className="py-20 md:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-4">Как нас найти</h2>
            <p className="text-ink/50">Приезжайте в гости или свяжитесь любым удобным способом</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <div className="bg-paper rounded-[2rem] p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-volt rounded-2xl flex items-center justify-center shrink-0 -rotate-3">
                    <i className="fas fa-location-dot text-ink"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-ink/40 mb-1">Адрес</div>
                    <div className="font-semibold">{settings.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-volt rounded-2xl flex items-center justify-center shrink-0 rotate-3">
                    <i className="fas fa-phone text-ink"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-ink/40 mb-1">Телефон</div>
                    <a href={`tel:${phoneClean}`} className="font-semibold hover:text-volt-dark transition-colors">
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-volt rounded-2xl flex items-center justify-center shrink-0 -rotate-3">
                    <i className="fas fa-clock text-ink"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-ink/40 mb-1">Режим работы</div>
                    <div className="font-semibold">{settings.workHours}</div>
                  </div>
                </div>
              </div>

              <a
                href={`tel:${phoneClean}`}
                className="flex items-center justify-center gap-2 bg-ink text-volt py-4 rounded-full font-bold mt-8 transition-colors hover:bg-ink-soft"
              >
                <i className="fas fa-phone text-xs"></i>
                Позвонить сейчас
              </a>
            </div>

            <div className="bg-paper rounded-[2rem] overflow-hidden flex flex-col">
              <div className="p-5 flex items-center justify-between border-b border-ink/8">
                <div>
                  <div className="font-display font-bold text-sm">Эксперт Байк</div>
                  <div className="text-ink/50 text-xs">{settings.address}</div>
                </div>
                <a
                  href={`https://yandex.ru/maps/?text=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-volt text-ink px-4 py-2.5 rounded-full text-sm font-bold transition-colors hover:bg-volt-dark"
                >
                  <i className="fas fa-route mr-1"></i>
                  Маршрут
                </a>
              </div>
              <div className="flex-1 min-h-[320px]">
                <iframe
                  src={`https://yandex.ru/map-widget/v1/?ll=${settings.mapLng}%2C${settings.mapLat}&z=${settings.mapZoom}&pt=${settings.mapLng},${settings.mapLat},pm2rdm`}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '320px' }}
                  allowFullScreen
                  title="Карта — Эксперт Байк, Краснодар"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
