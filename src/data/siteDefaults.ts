import { SiteContent, SiteSettings } from '../types';

export const defaultSettings: SiteSettings = {
  phone: '+7 (900) 123-45-67',
  address: 'г. Краснодар, ул. Снесарева, 3',
  workHours: 'Ежедневно с 9:00 до 21:00',
  whatsapp: '79001234567',
  telegram: '',
  instagram: '',
  vk: '',
  youtube: '',
  telegramChannel: 'expertbike',
  telegramEnabled: false,
  telegramUsername: '',
  yandexMetrikaId: '',
  siteName: 'ЭКСПЕРТ БАЙК',
  siteTitle: 'Эксперт Байк — аренда и ремонт электровелосипедов в Краснодаре',
  siteDescription: 'Аренда электровелосипедов в Краснодаре от 4000₽/неделя и ремонт любой сложности за 1 день. Курьерские тарифы. Адрес: ул. Снесарева 3',
  footerText: 'Аренда и ремонт электровелосипедов в Краснодаре. Берите байк — покоряйте город.',
  mapLat: 45.03547,
  mapLng: 38.97531,
  mapZoom: 16,
};

export const defaultContent: SiteContent = {
  home: {
    heroBadge: 'Краснодар',
    heroTitleTop: 'Электровелосипеды',
    heroTitleAccent: 'в аренду',
    heroTitleBottom: 'ремонт за 1 день',
    heroSubtitle: 'Мощные электробайки для города, парков и работы курьером. Забронируй по телефону — заберёшь сегодня же.',
    heroButtonPrimary: 'Выбрать байк',
    heroButtonSecondary: 'Ремонт',
    statRange: '60 км',
    statRangeLabel: 'запас хода',
    statSpeed: '45 км/ч',
    statSpeedLabel: 'макс. скорость',
    statRepair: '24 ч',
    statRepairLabel: 'срочный ремонт',
    statModelsLabel: 'моделей в парке',
    statPriceLabel: 'аренда в неделю',
    marquee: ['Аренда электровелосипедов', 'Ремонт любой сложности', 'Тарифы для курьеров', 'Краснодар', 'Залог возвратный'],
    bikesTag: 'Наш автопарк',
    bikesTitle: 'Выбери свой байк',
    bikesSubtitle: 'Все велосипеды обслужены и заряжены. Аренда от недели — чем дольше, тем выгоднее.',
    stepsTag: 'Просто как раз-два-три',
    stepsTitle: 'Как взять байк в аренду',
    steps: [
      { icon: 'fa-phone', title: 'Звонок', text: 'Позвоните или напишите — подберём модель под ваши задачи' },
      { icon: 'fa-id-card', title: 'Документы', text: 'Нужен только паспорт. Залог возвращается при сдаче байка' },
      { icon: 'fa-key', title: 'Выдача', text: 'Покажем, как управлять, выдадим заряженный байк и замок' },
      { icon: 'fa-face-grin-stars', title: 'Катайтесь', text: 'Наслаждайтесь поездками, а обслуживание — наша забота' },
    ],
    repairTag: 'Сервис',
    repairTitleTop: 'Байк сломался? Починим',
    repairTitleAccent: 'за день',
    repairText: 'Ремонтируем моторы, аккумуляторы, контроллеры и проводку любых электровелосипедов. Диагностика — бесплатно.',
    repairButton: 'Услуги и цены',
    repairServices: [
      { icon: 'fa-screwdriver-wrench', title: 'Мотор-колесо', price: 'от 2 000₽' },
      { icon: 'fa-car-battery', title: 'Аккумулятор', price: 'от 2 500₽' },
      { icon: 'fa-microchip', title: 'Контроллер', price: 'от 1 500₽' },
      { icon: 'fa-plug', title: 'Проводка', price: 'от 800₽' },
    ],
    advantagesTitle: 'Почему «Эксперт Байк»',
    advantagesSubtitle: 'Мы сами катаемся на этих байках и знаем о них всё',
    advantages: [
      { icon: 'fa-screwdriver-wrench', title: 'Свой сервис', text: 'Обслуживаем каждый байк перед выдачей' },
      { icon: 'fa-shield-halved', title: 'Возвратный залог', text: 'Деньги за байк вернём сразу при сдаче' },
      { icon: 'fa-bolt', title: 'Выдача за 15 минут', text: 'Оформление быстрое, без лишних бумаг' },
      { icon: 'fa-handshake', title: 'Честные условия', text: 'Никаких скрытых платежей и мелкого шрифта' },
    ],
    contactsTitle: 'Как нас найти',
    contactsSubtitle: 'Приезжайте в гости или свяжитесь любым удобным способом',
  },
  repair: {
    tag: 'Сервисный центр',
    titleTop: 'Ремонт электровелосипедов',
    titleAccent: 'любой сложности',
    subtitle: 'От прокола колеса до перемотки мотора. Диагностика — бесплатно, большинство работ делаем за один день.',
    buttonPrimary: 'Записаться на ремонт',
    buttonSecondary: 'Прайс-лист',
    stats: [
      { value: '0 ₽', label: 'диагностика' },
      { value: '24 ч', label: 'срочный ремонт' },
      { value: '30 дн', label: 'гарантия на работы' },
    ],
    priceTag: 'Прайс-лист',
    priceTitle: 'Услуги и цены',
    priceSubtitle: 'Точную стоимость назовём после бесплатной диагностики',
    services: [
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
    ],
    fixesTitle: 'Что мы чиним',
    fixesSubtitle: 'Работаем с любыми брендами: Kugoo, Maxxmoto, Майкалин, Iconbit и другими',
    fixes: [
      { icon: 'fa-fan', title: 'Мотор-колесо', text: 'Перемотка, замена датчиков Холла, подшипников' },
      { icon: 'fa-car-battery', title: 'Аккумуляторы', text: 'Замена ячеек, восстановление ёмкости, BMS' },
      { icon: 'fa-microchip', title: 'Контроллеры', text: 'Ремонт и замена контроллеров любой мощности' },
      { icon: 'fa-display', title: 'Дисплеи и пульты', text: 'Замена экранов, кнопок, ручек газа' },
      { icon: 'fa-plug', title: 'Проводка', text: 'Поиск коротких замыканий, ремонт разъёмов' },
      { icon: 'fa-circle-stop', title: 'Тормоза', text: 'Настройка, замена колодок, прокачка гидравлики' },
    ],
    stepsTitle: 'Как проходит ремонт',
    steps: [
      { title: 'Приём', text: 'Забираем байк или ждём вас в мастерской на Снесарева, 3' },
      { title: 'Диагностика', text: 'Проверяем всё железо и электрику, находим причину' },
      { title: 'Согласование', text: 'Называем точную цену и срок — без навязанных услуг' },
      { title: 'Ремонт и выдача', text: 'Чиним, тестируем, выдаём с гарантией 30 дней' },
    ],
    ctaTitle: 'Байк ждать не любит',
    ctaText: 'Позвоните — проконсультируем по поломке и подскажем стоимость ещё до визита.',
    ctaButtonRent: 'Арендовать байк',
  },
  couriers: {
    tag: 'Для курьеров',
    titleTop: 'Зарабатывай на доставке —',
    titleAccent: 'байк наш',
    subtitle: 'Электровелосипед, обслуживание и подмена при поломке — всё включено. Ты просто катаешься и получаешь деньги.',
    buttonPrimary: 'Взять байк в аренду',
    tariffsTitle: 'Тарифы для курьеров',
    tariffsSubtitle: 'Чем дольше срок — тем выгоднее неделя',
    tariffs: [
      {
        name: 'Неделя',
        price: '4 000',
        unit: '₽ / 7 дней',
        features: ['Заряженный электробайк', 'Замок и зарядное устройство', 'ТО включено', 'Возвратный залог'],
        highlight: false,
        highlightBadge: '',
      },
      {
        name: 'Месяц',
        price: '13 000',
        unit: '₽ / 30 дней',
        features: ['Всё из тарифа «Неделя»', 'Приоритетная замена при поломке', 'Скидка на ремонт 20%', 'Первым кругом сдаём новые модели'],
        highlight: true,
        highlightBadge: 'Выгоднее всего',
      },
    ],
    benefitsTitle: 'Почему курьеры выбирают нас',
    benefits: [
      { icon: 'fa-gears', title: 'Обслуживание включено', text: 'Тормоза, спицы, давление — всё это наша забота, а не ваша' },
      { icon: 'fa-arrow-right-arrow-left', title: 'Байк подменим', text: 'Если техника сломалась — быстро дадим другую, простой минимальный' },
      { icon: 'fa-bolt', title: 'Оформление 15 минут', text: 'Паспорт и залог — больше ничего не нужно' },
      { icon: 'fa-sack-dollar', title: 'Выгоднее, чем покупка', text: 'Не думаешь про износ, сезонность и продажу — просто зарабатывай' },
    ],
    requirementsTitle: 'Что нужно для аренды',
    requirements: [
      { icon: 'fa-id-card', text: 'Паспорт' },
      { icon: 'fa-user-check', text: 'Возраст от 18 лет' },
      { icon: 'fa-money-bill-wave', text: 'Возвратный залог' },
    ],
    faqTitle: 'Частые вопросы',
    faqs: [
      { q: 'Подойдёт ли байк для работы в Яндекс Еде, Достависте и других сервисах?', a: 'Да, наши электровелосипеды проходят требования всех популярных сервисов доставки по Краснодару: запас хода до 60 км и багажник под тепло-сумку.' },
      { q: 'Что будет, если байк сломается в рейсе?', a: 'Привози — починим бесплатно по тарифу, а если ремонт затянется, выдадим подменный байк, чтобы ты не терял заработок.' },
      { q: 'Какой залог и когда его вернут?', a: 'Залог возвратный и зависит от модели — уточни по телефону. Возвращаем сразу при сдаче байка в хорошем состоянии.' },
      { q: 'Можно ли продлить аренду?', a: 'Конечно. Просто позвони или напиши заранее — продлим на любой срок по действующему тарифу.' },
    ],
  },
  blog: {
    tag: 'Блог',
    titleTop: 'Полезное про',
    titleAccent: 'электробайки',
    subtitle: 'Пишем о том, что знаем сами: аренда, ремонт, аккумуляторы и жизнь на двух колёсах.',
    articles: [
      { icon: 'fa-cart-shopping', tag: 'Выбор байка', title: 'Как выбрать электровелосипед для города', excerpt: 'Разбираемся в мощности мотора, ёмкости батареи и типах рам, чтобы не переплатить за лишнее.', date: '12 мая 2025', read: '5 мин' },
      { icon: 'fa-battery-full', tag: 'Эксплуатация', title: 'Сколько реально едет электровелосипед на одном заряде', excerpt: 'Почему заявленные 60 км превращаются в 40: вес, температура, стиль езды и давление в шинах.', date: '28 апреля 2025', read: '4 мин' },
      { icon: 'fa-heart-pulse', tag: 'Уход', title: '7 правил ухода за аккумулятором', excerpt: 'Как заряжать, где хранить и почему нельзя оставлять байк на морозе — продлеваем жизнь батарее.', date: '15 апреля 2025', read: '6 мин' },
      { icon: 'fa-road', tag: 'ПДД', title: 'Правила дорожного движения для электровелосипедистов', excerpt: 'Где можно ехать, какая скорость разрешена и нужны ли права на электробайк в 2025 году.', date: '2 апреля 2025', read: '7 мин' },
      { icon: 'fa-motorcycle', tag: 'Для курьеров', title: 'Почему электровелосипед лучше самоката для доставки', excerpt: 'Сравниваем запас хода, стоимость аренды, комфорт и скорость на маршрутах по Краснодару.', date: '20 марта 2025', read: '4 мин' },
      { icon: 'fa-triangle-exclamation', tag: 'Ремонт', title: 'Что делать, если перестал работать мотор', excerpt: 'Простая диагностика своими руками: от перегоревшего предохранителя до датчиков Холла.', date: '5 марта 2025', read: '5 мин' },
    ],
  },
};

export function deepMerge<T>(defaults: T, value: unknown): T {
  if (value === undefined || value === null) return defaults;
  if (Array.isArray(defaults) || Array.isArray(value) || typeof defaults !== 'object' || typeof value !== 'object') {
    return (value as T) ?? defaults;
  }
  const result: Record<string, unknown> = { ...(defaults as Record<string, unknown>) };
  for (const key of Object.keys(value as Record<string, unknown>)) {
    const defVal = (defaults as Record<string, unknown>)[key];
    const newVal = (value as Record<string, unknown>)[key];
    result[key] = defVal !== undefined && typeof defVal === 'object' && !Array.isArray(defVal) && newVal !== undefined && typeof newVal === 'object' && !Array.isArray(newVal)
      ? deepMerge(defVal, newVal)
      : (newVal !== undefined ? newVal : defVal);
  }
  return result as T;
}
