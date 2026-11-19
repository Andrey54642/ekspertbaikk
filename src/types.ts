export interface Bike {
  id: string;
  name: string;
  description: string;
  pricePerWeek: number;
  deposit: number;
  image: string;
  features: string[];
  badge?: string;
  badgeColor?: string;
  accentColor: string;
}

export interface SiteSettings {
  phone: string;
  address: string;
  workHours: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  vk: string;
  youtube: string;
  telegramChannel: string;
  telegramEnabled: boolean;
  telegramUsername: string;
  yandexMetrikaId: string;
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  footerText: string;
  mapLat: number;
  mapLng: number;
  mapZoom: number;
}

export interface TelegramPost {
  id: string;
  text: string;
  photo: string;
  photos: string[];
  date: string;
  link: string;
  hashtags: string[];
  views?: number;
}

export interface IconItem {
  icon: string;
  title: string;
  text: string;
}

export interface HomeContent {
  heroBadge: string;
  heroTitleTop: string;
  heroTitleAccent: string;
  heroTitleBottom: string;
  heroSubtitle: string;
  heroButtonPrimary: string;
  heroButtonSecondary: string;
  statRange: string;
  statRangeLabel: string;
  statSpeed: string;
  statSpeedLabel: string;
  statRepair: string;
  statRepairLabel: string;
  statModelsLabel: string;
  statPriceLabel: string;
  marquee: string[];
  bikesTag: string;
  bikesTitle: string;
  bikesSubtitle: string;
  stepsTag: string;
  stepsTitle: string;
  steps: IconItem[];
  repairTag: string;
  repairTitleTop: string;
  repairTitleAccent: string;
  repairText: string;
  repairButton: string;
  repairServices: { icon: string; title: string; price: string }[];
  advantagesTitle: string;
  advantagesSubtitle: string;
  advantages: IconItem[];
  contactsTitle: string;
  contactsSubtitle: string;
}

export interface RepairService {
  name: string;
  price: string;
  time: string;
}

export interface RepairContent {
  tag: string;
  titleTop: string;
  titleAccent: string;
  subtitle: string;
  buttonPrimary: string;
  buttonSecondary: string;
  stats: { value: string; label: string }[];
  priceTag: string;
  priceTitle: string;
  priceSubtitle: string;
  services: RepairService[];
  fixesTitle: string;
  fixesSubtitle: string;
  fixes: IconItem[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaButtonRent: string;
}

export interface CourierTariff {
  name: string;
  price: string;
  unit: string;
  features: string[];
  highlight: boolean;
  highlightBadge: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CouriersContent {
  tag: string;
  titleTop: string;
  titleAccent: string;
  subtitle: string;
  buttonPrimary: string;
  tariffsTitle: string;
  tariffsSubtitle: string;
  tariffs: CourierTariff[];
  benefitsTitle: string;
  benefits: IconItem[];
  requirementsTitle: string;
  requirements: { icon: string; text: string }[];
  faqTitle: string;
  faqs: FaqItem[];
}

export interface BlogArticle {
  icon: string;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
}

export interface BlogContent {
  tag: string;
  titleTop: string;
  titleAccent: string;
  subtitle: string;
  articles: BlogArticle[];
}

export interface SiteContent {
  home: HomeContent;
  repair: RepairContent;
  couriers: CouriersContent;
  blog: BlogContent;
}
