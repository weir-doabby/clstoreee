import { LookbookSet } from '@/types/store';

export const ANNOUNCEMENT_CONFIG = {
  bg: '#000000',
  color: '#ffffff',
  size: 12,
  speed: 4,
  messages: [
    'ارسال رایگان سفارش بالای ۸ م.ت',
    'تضمین بازگشت کالا',
    'Made with ♥ by Shiksho',
  ],
};

export const FREE_SHIPPING_THRESHOLD = 8_000_000;
export const STANDARD_SHIPPING_FEE = 249_000;

export interface NavItem {
  id: number;
  label: string;
  href: string;
  children?: { id: number; label: string; href: string }[];
}

export const HEADER_NAV_ITEMS: NavItem[] = [
  {
    id: 59,
    label: 'فروشگاه',
    href: '/shop/',
    children: [
      { id: 63, label: 'خانم ها', href: '/product-category/women/' },
      { id: 66, label: 'تاپ ها', href: '/product-category/women/cloths/tops/' },
      { id: 69, label: 'بلوز آستین بلند', href: '/product-category/women/cloths/longsleeves/' },
      { id: 72, label: 'ست ها', href: '/product-category/women/cloths/sets/' },
      { id: 64, label: 'یقه اسکی', href: '/product-category/women/cloths/turtleneck/' },
      { id: 67, label: 'تی شرت ها', href: '/product-category/women/cloths/wtshirt/' },
      { id: 70, label: 'هودی و پلیور', href: '/product-category/women/cloths/hoodie-pullover/' },
      { id: 73, label: 'بهداشت و زیبایی', href: '/product-category/healthandbeauty/' },
      { id: 65, label: 'بلوز زنانه', href: '/product-category/women/cloths/long-sleeve-women/' },
      { id: 68, label: 'شلوار و لگ', href: '/product-category/women/cloths/trousers-leggings/' },
      { id: 71, label: 'پوشاک ورزشی', href: '/product-category/women/sportwaer/' },
      { id: 74, label: 'اکسسوری', href: '/product-category/accessories-women/' },
    ],
  },
  { id: 60, label: 'پشتیبانی', href: '/contactus/' },
  { id: 61, label: 'داستان ما', href: '/our-story/' },
  {
    id: 62,
    label: 'راهنما',
    href: '#guide',
    children: [
      { id: 75, label: 'بازگشت کالا', href: '/rp/' },
      { id: 76, label: 'قوانین و مقررات', href: '/terms/' },
      { id: 77, label: 'راهنمای شستشو و نگهداری', href: '/care-guide/' },
      { id: 78, label: 'مجله شیک شو', href: '/mag/' },
    ],
  },
  { id: 97, label: 'گردونه شانس', href: '/game/' },
];

export const HERO_BANNERS = {
  mobile: {
    href: '/product-category/women/',
    image: 'https://api.shiksho.co/media/content/2026/09/banner_ada.jpg',
    alt: 'شیک شو',
  },
  desktop: {
    href: '/product-category/women/',
    image: 'https://api.shiksho.co/media/content/2026/08/2560x1440-desktop-copy_banner_ttne-1.jpg',
    alt: 'یقه اسکی شیک شو مشاهده محصول',
  },
};

export const HOME_CATEGORY_PILLS = [
  { key: 'new', label: 'تازه ترین ها', href: '/product-category/women/' },
  { key: 'blouse', label: 'بلوزها', href: '/product-category/women/cloths/long-sleeve-women/' },
  { key: 'tops', label: 'ترند تاپ ها', href: '/product-category/women/cloths/tops/' },
  { key: 'sport', label: 'ورزشی ها', href: '/product-category/women/sportwaer/' },
  { key: 'pants', label: 'شلوار ها', href: '/product-category/women/cloths/trousers-leggings/' },
  { key: 'accessory', label: 'اکسسوری', href: '/product-category/accessories-women/' },
  { key: 'skirt', label: 'دامن و شلوارک', href: '/product-category/women/cloths/shorts_and_skirt/' },
  { key: 'beauty', label: 'بهداشت و زیبایی', href: '/product-category/healthandbeauty/' },
] as const;

export const TRENDING_SLUGS = [
  'women-turtleneck',
  'amilia',
  'nelly_jean',
  'rebeca_top',
  'top10-2022atumn',
  'top9-2022autumn',
];

export const LOOKBOOK_SETS: LookbookSet[] = [
  {
    id: 'look-1',
    label: 'ست ۰۱',
    figureImage: 'https://api.shiksho.co/media/file_upload/style_11_fe78addb.png',
    items: ['amilia', 'trnch-kht-znnh-alice'],
  },
  {
    id: 'look-2',
    label: 'ست ۰۲',
    figureImage: 'https://api.shiksho.co/media/file_upload/set_02_bffe5adb.png',
    items: ['kht-khrp-violet', 'rira'],
  },
  {
    id: 'look-3',
    label: 'ست ۰۳',
    figureImage: 'https://api.shiksho.co/media/file_upload/style_10_635e11f6.png',
    items: ['catherine', 'sargol'],
  },
  {
    id: 'look-4',
    label: 'ست ۰۴',
    figureImage: 'https://api.shiksho.co/media/file_upload/style13_3b2d4ca9.png',
    items: ['blwz-yqh-skhy-znnh-milano', 'trnch-kht-znnh-alice', 'sargol'],
  },
  {
    id: 'look-5',
    label: 'ست ۰۵',
    figureImage: 'https://api.shiksho.co/media/file_upload/set_01_85a7c293.png',
    items: ['women-turtleneck', 'kht-khrp-violet'],
  },
];

export const LATEST_TILE_SLUGS = [
  'blwz-wldmny-znnh-diana',
  'trnch-kht-znnh-alice',
  'penny_jean',
  'monika',
  'blwz-yqh-skhy-znnh-milano',
  'clara_shirt',
  'nelly_jean',
  'kht-khrp-violet',
  'gracie_coat',
  'women-turtleneck',
  'rira',
  'amilia',
];

export const SHOP_CATEGORY_CARDS = [
  {
    href: '/product-category/women/',
    name: 'خانم ها',
    image: 'https://api.shiksho.co/media/category-backgrounds/women_cat_55c44d5e.jpg',
  },
  {
    href: '/product-category/accessories-women/',
    name: 'اکسسوری',
    image: 'https://api.shiksho.co/media/category-backgrounds/accessories_cat_f4bee884.jpg',
  },
  {
    href: '/product-category/women/cloths/tops/',
    name: 'تاپ ها',
    image: 'https://api.shiksho.co/media/category-backgrounds/tops_cat_864de5f0.jpg',
  },
  {
    href: '/product-category/women/cloths/trousers-leggings/',
    name: 'شلوار و لگ',
    image: 'https://api.shiksho.co/media/category-backgrounds/pants_cat_67b480bb.jpg',
  },
  {
    href: '/product-category/women/sportwaer/',
    name: 'پوشاک ورزشی',
    image: 'https://api.shiksho.co/media/category-backgrounds/sports_cat_9dda47da.jpg',
  },
  {
    href: '/product-category/women/cloths/wtshirt/',
    name: 'تی شرت ها',
    image: 'https://api.shiksho.co/media/category-backgrounds/shirts_cat_f9196ed1.jpg',
  },
  {
    href: '/product-category/healthandbeauty/',
    name: 'بهداشت و زیبایی',
    image: 'https://api.shiksho.co/media/category-backgrounds/beauty_cat_b4b3e102.jpg',
  },
];

export const COLLECTION_META: Record<string, { title: string; subtitle: string }> = {
  basicminimal: {
    title: 'بیسیک و مینیمال',
    subtitle: 'مدل‌های پایه و همیشه مد با برش تمیز و رنگ‌های خنثی',
  },
  black_lovers: {
    title: 'عاشقان رنگ مشکی',
    subtitle: 'انتخاب‌های یکدست مشکی برای استایل مونوکروم و شیک',
  },
  new_in: {
    title: 'جدیدترین‌های شیک‌شو',
    subtitle: 'تازه‌ترین رنگ‌ها و مدل‌های فصل',
  },
  summertrends: {
    title: 'ترندهای تابستان',
    subtitle: 'خنک، سبک و آماده استایل روزمره تابستانی',
  },
};

export const BRAND_META: Record<string, { name: string; title: string; desc: string }> = {
  shiksho: {
    name: 'شیک‌شو',
    title: 'پوشاک زنانه شیک‌شو',
    desc: 'تولید اختصاصی لباس زنانه با پارچه‌های سفارش‌سازی شده از سال ۱۳۹۲.',
  },
  bee_beauty: {
    name: 'Bee Beauty',
    title: 'محصولات بهداشتی Bee Beauty',
    desc: 'بادی اسپلش، مام رول، میست و محصولات مراقبت روزانه پوست.',
  },
  claderm: {
    name: 'Claderm',
    title: 'ماسک و مراقبت پوست Claderm',
    desc: 'ماسک‌های تخصصی صورت و پاک‌کننده‌های پوست.',
  },
  morfose: {
    name: 'Morfose',
    title: 'محصولات مو Morfose',
    desc: 'اسپری دو فاز و سرم‌های تخصصی مراقبت و درخشش مو.',
  },
  pure_korean: {
    name: 'Pure Korean',
    title: 'مراقبت پوست Pure Korean',
    desc: 'محصولات آبرسان و جوانساز برگرفته از روتین پوستی کره‌ای.',
  },
  somebymi: {
    name: 'Some By Mi',
    title: 'محصولات درمانی Some By Mi',
    desc: 'سرم‌ها و تونرهای تخصصی مراقبت پوست.',
  },
};

export const POPULAR_SEARCH_TERMS = [
  'یقه اسکی',
  'شومیز',
  'شلوار جین',
  'ترنچ کت',
  'تاپ',
  'آمیلیا',
  'کت کراپ',
];

export interface MagArticle {
  slug: string;
  href: string;
  title: string;
  dateFa: string;
  updatedFa: string;
  image: string;
  excerpt: string;
  readTime: string;
}

export const MAG_ARTICLES: MagArticle[] = [
  {
    slug: 'shiksho_blog',
    href: '/shiksho_blog/',
    title: 'رابطه ی سلامت و پوشاک',
    dateFa: '۱۴۰۲/۰۳/۰۳',
    updatedFa: '۱۴۰۵/۰۶/۱۰',
    image: 'https://api.shiksho.co/media/file_upload/post01_2fe205ed.png',
    excerpt:
      'در این مقاله می خواهیم تاثیرات مستقیم کیفیت پوشاک بر سلامت انسان و عوارض پوشیدن لباس پلاستیکی و الیاف مصنوعی را بررسی کنیم.',
    readTime: '۴ دقیقه مطالعه',
  },
  {
    slug: 'layering-turtleneck-guide',
    href: '/mag/layering-turtleneck-guide/',
    title: 'راهنمای لایه‌بندی استایل پاییزی با یقه اسکی',
    dateFa: '۱۴۰۵/۰۷/۱۴',
    updatedFa: '۱۴۰۵/۰۸/۰۲',
    image: 'https://api.shiksho.co/media/content/2026/08/2560x1440-desktop-copy_banner_ttne-1.jpg',
    excerpt:
      'چطور با انتخاب هوشمند رنگ‌های نود، زرشکی و سرمه‌ای در کنار ترنچ کت و شومیز، یک استایل مینیمال و گرم بسازید.',
    readTime: '۳ دقیقه مطالعه',
  },
  {
    slug: 'cotton-care-secrets',
    href: '/mag/cotton-care-secrets/',
    title: 'چرا الیاف نخ‌پنبه و ویسکوز عمر بیشتری دارند؟',
    dateFa: '۱۴۰۵/۰۶/۱۸',
    updatedFa: '۱۴۰۵/۰۷/۰۱',
    image: 'https://api.shiksho.co/media/category-backgrounds/women_cat_55c44d5e.jpg',
    excerpt:
      'راز حفظ نرمی و فرم لباس‌های روزمره در شستشو با آب سرد و خشک‌کردن افقی بدون تغییر حالت یقه.',
    readTime: '۵ دقیقه مطالعه',
  },
];

export const IRAN_PROVINCES = [
  'تهران',
  'البرز',
  'اصفهان',
  'خراسان رضوی',
  'فارس',
  'آذربایجان شرقی',
  'مازندران',
  'گیلان',
  'خوزستان',
  'قم',
  'یزد',
  'کرمان',
  'کرمانشاه',
  'آذربایجان غربی',
  'گلستان',
  'همدان',
  'زنجان',
  'قزوین',
  'مرکزی',
  'هرمزگان',
  'بوشهر',
  'اردبیل',
  'لرستان',
  'سیستان و بلوچستان',
  'کردستان',
  'سمنان',
  'چهارمحال و بختیاری',
  'خراسان شمالی',
  'خراسان جنوبی',
  'ایلام',
  'کهگیلویه و بویراحمد',
];
