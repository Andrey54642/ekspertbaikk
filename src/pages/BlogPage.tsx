const articles = [
  {
    icon: 'fa-cart-shopping',
    tag: 'Выбор байка',
    title: 'Как выбрать электровелосипед для города',
    excerpt: 'Разбираемся в мощности мотора, ёмкости батареи и типах рам, чтобы не переплатить за лишнее.',
    date: '12 мая 2025',
    read: '5 мин',
  },
  {
    icon: 'fa-battery-full',
    tag: 'Эксплуатация',
    title: 'Сколько реально едет электровелосипед на одном заряде',
    excerpt: 'Почему заявленные 60 км превращаются в 40: вес, температура, стиль езды и давление в шинах.',
    date: '28 апреля 2025',
    read: '4 мин',
  },
  {
    icon: 'fa-heart-pulse',
    tag: 'Уход',
    title: '7 правил ухода за аккумулятором',
    excerpt: 'Как заряжать, где хранить и почему нельзя оставлять байк на морозе — продлеваем жизнь батарее.',
    date: '15 апреля 2025',
    read: '6 мин',
  },
  {
    icon: 'fa-road',
    tag: 'ПДД',
    title: 'Правила дорожного движения для электровелосипедистов',
    excerpt: 'Где можно ехать, какая скорость разрешена и нужны ли права на электробайк в 2025 году.',
    date: '2 апреля 2025',
    read: '7 мин',
  },
  {
    icon: 'fa-motorcycle',
    tag: 'Для курьеров',
    title: 'Почему электровелосипед лучше самоката для доставки',
    excerpt: 'Сравниваем запас хода, стоимость аренды, комфорт и скорость на маршрутах по Краснодару.',
    date: '20 марта 2025',
    read: '4 мин',
  },
  {
    icon: 'fa-triangle-exclamation',
    tag: 'Ремонт',
    title: 'Что делать, если перестал работать мотор',
    excerpt: 'Простая диагностика своими руками: от перегоревшего предохранителя до датчиков Холла.',
    date: '5 марта 2025',
    read: '5 мин',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block bg-volt text-ink text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 -rotate-1">
            Блог
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase leading-[1.15] mb-4">
            Полезное про <span className="hl">электробайки</span>
          </h1>
          <p className="text-ink/60 text-lg">
            Пишем о том, что знаем сами: аренда, ремонт, аккумуляторы и жизнь на двух колёсах.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article
              key={a.title}
              className="group bg-white rounded-[2rem] border border-ink/8 overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(19,23,16,0.3)] cursor-pointer"
            >
              <div className="m-3 mb-0 rounded-3xl bg-ink aspect-[16/9] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #d9f524 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}></div>
                <i className={`fas ${a.icon} text-volt text-5xl group-hover:scale-110 transition-transform duration-300`}></i>
                <span className="absolute top-3 left-3 bg-volt text-ink text-xs font-bold px-3 py-1 rounded-full">
                  {a.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-ink/40 mb-3">
                  <span><i className="fas fa-calendar mr-1"></i>{a.date}</span>
                  <span><i className="fas fa-clock mr-1"></i>{a.read}</span>
                </div>
                <h2 className="font-display font-bold text-base mb-2 leading-snug group-hover:text-volt-dark transition-colors">
                  {a.title}
                </h2>
                <p className="text-ink/50 text-sm line-clamp-2">{a.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
