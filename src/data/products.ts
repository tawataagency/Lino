import type { CategoryId } from './categories';

import catEyeNoirImg from '../assets/images/product_cat_eye_noir_1796803480823.jpg';
import ovalTortoiseImg from '../assets/images/product_oval_tortoise_1796803481116.jpg';
import metalAviatorImg from '../assets/images/product_metal_aviator_1796803481248.jpg';
import clearBluelightImg from '../assets/images/product_clear_bluelight_1796803482866.jpg';
import oversizeSquareImg from '../assets/images/product_oversize_square_1796803481904.jpg';
import rimlessY2kSvg from '../assets/images/eyewear_rimless_y2k.svg';
import chunkyCreamSvg from '../assets/images/eyewear_chunky_cream.svg';
import roundRetroSvg from '../assets/images/eyewear_round_retro.svg';
import pearlChainSvg from '../assets/images/eyewear_pearl_chain.svg';
import leatherCaseSvg from '../assets/images/eyewear_leather_case.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lino-cat-eye-noir',
    title: 'عینک آفتابی گربه‌ای باریک لینو مدل Noir 90s',
    englishModel: 'LINO Noir Slim Cat-Eye',
    brandName: 'LINO. EYNAK',
    categoryId: 'pinterest',
    categoryLabel: 'پینترستی و ترند',
    image: catEyeNoirImg,
    gallery: [catEyeNoirImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند پینترست',
    bestSellerRank: 1,
    shortDescription:
      'فریم گربه‌ای باریک با الهام از استایل مینیمال دهه ۹۰، مناسب استایل‌های کژوال و مونوکروم.',
    fullDescription:
      'مدل نمونه Noir 90s با خط ابروی کشیده و وزن سبک برای ست‌شدن با استایل‌های روزمره، کت‌های اورسایز و استایل خیابانی طراحی شده است. مشخصات و قیمت این کالا جهت نمایش نمونه در پیش‌نمایش فروشگاه لینو عینک درج شده‌اند.',
    variants: [
      {
        id: 'noir-black-uv',
        label: 'مشکی براق · عدسی دودی UV400',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'UV400 دودی کلاسیک',
        price: 1180000,
        originalPrice: 1390000,
        stock: 9,
        image: catEyeNoirImg,
      },
      {
        id: 'noir-espresso-uv',
        label: 'قهوه‌ای اسپرسو · عدسی دودی UV400',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4a3228',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'UV400 دودی کلاسیک',
        price: 1180000,
        originalPrice: 1390000,
        stock: 6,
        image: catEyeNoirImg,
      },
      {
        id: 'noir-black-pol',
        label: 'مشکی براق · عدسی پلاریزه',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'UV400 پلاریزه ضدبازتاب',
        price: 1420000,
        stock: 0,
        image: catEyeNoirImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'گربه‌ای باریک (Slim Cat-Eye)' },
      { label: 'جنس فریم (نمونه)', value: 'استات براق سبک با لولای فلزی' },
      { label: 'پوشش عدسی', value: 'UV400 نمایشی (کاهش تابش آفتاب)' },
      { label: 'ابعاد فریم (نمونه)', value: 'عرض عدسی ۵۲ · پل ۱۹ · دسته ۱۴۲ میلی‌متر' },
      { label: 'پیشنهاد فرم چهره', value: 'مناسب صورت‌های گرد، بیضی و قلبی' },
    ],
    faqs: [
      {
        question: 'این مدل برای چه فرم صورتی مناسب‌تر است؟',
        answer: 'زاویه رو به بالای گوشه فریم گربه‌ای به کشیده‌تر دیده‌شدن صورت‌های گرد و بیضی کمک می‌کند.',
      },
      {
        question: 'آیا اطلاعات و قیمت‌های این صفحه قطعی هستند؟',
        answer: 'خیر، این صفحه یک پیش‌نمایش فروشگاهی است و تنوع رنگ، عدسی و قیمت‌ها به‌صورت نمونه نمایش داده می‌شوند.',
      },
    ],
  },
  {
    id: 'lino-oval-tortoise',
    title: 'عینک آفتابی بیضی لاک‌پشتی لینو مدل Sienna Amber',
    englishModel: 'LINO Sienna Oval Tortoise',
    brandName: 'LINO. EYNAK',
    categoryId: 'pinterest',
    categoryLabel: 'پینترستی و ترند',
    image: ovalTortoiseImg,
    gallery: [ovalTortoiseImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 2,
    shortDescription:
      'عینک بیضی وینتیج با طرح لاک‌پشتی گرم و عدسی کهربایی ملایم برای استایل‌های کافه‌ای و پاییزی.',
    fullDescription:
      'Sienna Amber یکی از پرفروش‌ترین سبک‌های پینترستی است که با تناژ گرم قهوه‌ای و عدسی عسلی، هماهنگی چشم‌نوازی با پالت‌های کرم، بژ و قهوه‌ای ایجاد می‌کند.',
    variants: [
      {
        id: 'sienna-tortoise-amber',
        label: 'لاک‌پشتی گرم · عدسی کهربایی',
        colorName: 'لاک‌پشتی گرم',
        colorHex: '#6b3f23',
        optionGroupLabel: 'سایز فریم',
        optionValue: 'فیت استاندارد (عرض ۱۴۱mm)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 11,
        image: ovalTortoiseImg,
      },
      {
        id: 'sienna-honey-brown',
        label: 'عسلی کاراملی · عدسی قهوه‌ای ملایم',
        colorName: 'عسلی کاراملی',
        colorHex: '#b47844',
        optionGroupLabel: 'سایز فریم',
        optionValue: 'فیت ظریف (عرض ۱۳۶mm)',
        price: 1250000,
        stock: 5,
        image: ovalTortoiseImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'بیضی کوچک وینتیج (Vintage Oval)' },
      { label: 'جنس فریم (نمونه)', value: 'استات طرح لاک‌پشتی با پرچ فلزی کناری' },
      { label: 'رنگ عدسی', value: 'کهربایی نیمه‌شفاف UV400 (نمونه)' },
      { label: 'پیشنهاد فرم چهره', value: 'مناسب صورت‌های مربعی، کشیده و بیضی' },
    ],
    faqs: [
      {
        question: 'آیا عدسی کهربایی در فضای باز دید راحتی دارد؟',
        answer: 'عدسی‌های کهربایی ملایم علاوه بر ظاهر فشن، کنتراست محیط را گرم‌تر نشان می‌دهند (اطلاعات نمایشی).',
      },
    ],
  },
  {
    id: 'lino-metal-aviator',
    title: 'عینک آفتابی خلبانی هندسی رزگلد لینو مدل Aura',
    englishModel: 'LINO Aura Geometric Aviator',
    brandName: 'LINO. EYNAK',
    categoryId: 'sunglasses',
    categoryLabel: 'آفتابی UV400',
    image: metalAviatorImg,
    gallery: [metalAviatorImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'فریم فلزی ظریف با برش چندضلعی مدرن، پل دوگانه و عدسی گرادیانت رز-شامپاینی.',
    fullDescription:
      'مدل Aura بازخوانی مدرن فرم کلاسیک خلبانی با خطوط هندسی ظریف و پد بینی سیلیکونی تنظیم‌پذیر است که برای استفاده روزانه بانوان و آقایان طراحی شده است.',
    variants: [
      {
        id: 'aura-rosegold',
        label: 'رزگلد مات · عدسی گرادیانت رز',
        colorName: 'رزگلد مات',
        colorHex: '#c78d86',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'گرادیانت UV400',
        price: 1450000,
        originalPrice: 1680000,
        stock: 8,
        image: metalAviatorImg,
      },
      {
        id: 'aura-champagne',
        label: 'طلایی شامپاینی · عدسی دودی روشن',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c5a880',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'گرادیانت UV400',
        price: 1450000,
        stock: 4,
        image: metalAviatorImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'خلبانی چندضلعی (Geometric Aviator)' },
      { label: 'جنس فریم (نمونه)', value: 'آلیاژ فلزی سبک با پد بینی نرم' },
      { label: 'وزن تقریبی', value: '۲۲ گرم (فوق سبک)' },
      { label: 'پیشنهاد فرم چهره', value: 'مناسب اکثر فرم‌های چهره به‌ویژه بیضی و قلبی' },
    ],
    faqs: [
      {
        question: 'آیا پد بینی قابل تنظیم است؟',
        answer: 'بله، پدهای بینی سیلیکونی امکان تنظیم دقیق روی پل بینی را فراهم می‌کنند.',
      },
    ],
  },
  {
    id: 'lino-oversize-espresso',
    title: 'عینک آفتابی فشن اورسایز لینو مدل Mocha Bold',
    englishModel: 'LINO Mocha Oversize Square',
    brandName: 'LINO. EYNAK',
    categoryId: 'fashion',
    categoryLabel: 'فشن و فریم خاص',
    image: oversizeSquareImg,
    gallery: [oversizeSquareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'عینک مربعی اورسایز با حجم استات براق اسپرسویی و عدسی گرادیانت کاکائویی.',
    fullDescription:
      'Mocha Bold برای استایل‌های شاخص و جسورانه طراحی شده است؛ فریم پهن با برش نرم گوشه‌ها پوشش کامل اطراف چشم را در روزهای آفتابی فراهم می‌کند.',
    variants: [
      {
        id: 'mocha-espresso',
        label: 'قهوه‌ای موکا · عدسی گرادیانت',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#3f281e',
        optionGroupLabel: 'بسته‌بندی همراه',
        optionValue: 'کاور سخت و دستمال لینو',
        price: 1580000,
        originalPrice: 1850000,
        stock: 7,
        image: oversizeSquareImg,
      },
      {
        id: 'mocha-noir',
        label: 'مشکی پیانویی · عدسی دودی تیره',
        colorName: 'مشکی پیانویی',
        colorHex: '#171615',
        optionGroupLabel: 'بسته‌بندی همراه',
        optionValue: 'کاور سخت و دستمال لینو',
        price: 1580000,
        stock: 10,
        image: oversizeSquareImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'مربعی اورسایز (Oversize Square)' },
      { label: 'جنس فریم (نمونه)', value: 'استات ضخیم تراش‌خورده' },
      { label: 'عدسی', value: 'گرادیانت دوطیف UV400 (نمونه)' },
      { label: 'پیشنهاد فرم چهره', value: 'مناسب صورت‌های کشیده، قلبی و بیضی' },
    ],
    faqs: [
      {
        question: 'آیا برای صورت‌های کوچک مناسب است؟',
        answer: 'این مدل با عرض پهن طراحی شده و جلوه شاخص‌تری روی صورت‌های متوسط تا پهن دارد.',
      },
    ],
  },
  {
    id: 'lino-clear-bluelight',
    title: 'عینک فشن و بلوکات شفاف لینو مدل Champagne Clear',
    englishModel: 'LINO Champagne Clear Optical',
    brandName: 'LINO. EYNAK',
    categoryId: 'optical-style',
    categoryLabel: 'طبی‌نما و بلوکات',
    image: clearBluelightImg,
    gallery: [clearBluelightImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'فریم کریستالی شامپاینی با عدسی شفاف نمایشی بلوکات، مناسب استایل دانشگاهی و محیط کار.',
    fullDescription:
      'مدل Champagne Clear برای علاقه‌مندان به فریم‌های سبک و شفاف طراحی شده تا هم استایل مینیمال روزمره را کامل کند و هم هنگام کار با نمایشگر حس سبکی داشته باشد.',
    variants: [
      {
        id: 'clear-champagne',
        label: 'شامپاینی شفاف · عدسی بلوکات',
        colorName: 'شامپاینی شفاف',
        colorHex: '#d8c3a5',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'بلوکات بدون نمره (نمایشی)',
        price: 980000,
        originalPrice: 1150000,
        stock: 15,
        image: clearBluelightImg,
      },
      {
        id: 'clear-blush',
        label: 'صورتی نود شفاف · عدسی بلوکات',
        colorName: 'صورتی نود شفاف',
        colorHex: '#e6b8c0',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'بلوکات بدون نمره (نمایشی)',
        price: 980000,
        stock: 9,
        image: clearBluelightImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'مربعی کلاسیک (Classic Square)' },
      { label: 'جنس فریم (نمونه)', value: 'استات شفاف کریستالی با هسته فلزی دسته' },
      { label: 'نوع عدسی', value: 'شفاف بدون نمره با پوشش ضدبازتاب نمونه' },
      { label: 'قابلیت تعویض عدسی', value: 'فریم دارای ساختار استاندارد جهت نمونه‌سازی' },
    ],
    faqs: [
      {
        question: 'آیا عدسی این مدل نمره چشم دارد؟',
        answer: 'در این پیش‌نمایش، محصول با عدسی شفاف بدون نمره (فشن/بلوکات نمونه) معرفی شده است.',
      },
    ],
  },
  {
    id: 'lino-rimless-y2k',
    title: 'عینک فشن بدون فریم لینو مدل Blush Y2K',
    englishModel: 'LINO Blush Rimless Y2K',
    brandName: 'LINO. EYNAK',
    categoryId: 'fashion',
    categoryLabel: 'فشن و فریم خاص',
    image: rimlessY2kSvg,
    gallery: [rimlessY2kSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'عینک مستطیلی بدون فریم با عدسی رنگی رز ملایم و دسته‌های فلزی ظریف.',
    fullDescription:
      'Blush Y2K با عدسی رنگی نیمه‌شفاف و طراحی بدون قاب دور عدسی، حال‌وهوای ترندهای ۲۰۰۰ و استایل‌های عکاسی پینترستی را زنده می‌کند.',
    variants: [
      {
        id: 'y2k-rose',
        label: 'رز ملایم · دسته طلایی رز',
        colorName: 'رز ملایم',
        colorHex: '#d97a8c',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'رز شفاف فشن',
        price: 1090000,
        originalPrice: 1280000,
        stock: 8,
        image: rimlessY2kSvg,
      },
      {
        id: 'y2k-amber',
        label: 'شامپاینی عسلی · دسته طلایی',
        colorName: 'شامپاینی عسلی',
        colorHex: '#c89e64',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'عسلی شفاف فشن',
        price: 1090000,
        stock: 6,
        image: rimlessY2kSvg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'مستطیلی بدون قاب (Rimless)' },
      { label: 'رنگ عدسی', value: 'تینت ملایم فشن (UV400 نمونه)' },
      { label: 'وزن تقریبی', value: '۱۸ گرم' },
    ],
    faqs: [
      {
        question: 'آیا برای عکاسی و استایل‌های کژوال داخل فضای بسته مناسب است؟',
        answer: 'بله، عدسی‌های تینت روشن علاوه بر فضای باز، برای استایل‌های فشن و عکاسی بسیار محبوب هستند.',
      },
    ],
  },
  {
    id: 'lino-chunky-cream',
    title: 'عینک آفتابی فریم کرم پینترستی لینو مدل Butter Oval',
    englishModel: 'LINO Butter Cream Oval',
    brandName: 'LINO. EYNAK',
    categoryId: 'pinterest',
    categoryLabel: 'پینترستی و ترند',
    image: chunkyCreamSvg,
    gallery: [chunkyCreamSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'فریم استات پهن کرم شیری با عدسی سبز زیتونی تیره؛ ترکیب محبوب استایل‌های مینیمال.',
    fullDescription:
      'Butter Oval با تضاد جذاب رنگ کرم روشن فریم و عدسی زیتونی تیره، جلوه‌ای امروزی و متفاوت به استایل‌های بهاری و تابستانی می‌بخشد.',
    variants: [
      {
        id: 'butter-olive',
        label: 'کرم شیری · عدسی زیتونی',
        colorName: 'کرم شیری',
        colorHex: '#efe7d6',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'زیتونی تیره UV400',
        price: 1320000,
        originalPrice: 1520000,
        stock: 10,
        image: chunkyCreamSvg,
      },
      {
        id: 'butter-cocoa',
        label: 'کرم شیری · عدسی قهوه‌ای',
        colorName: 'قهوه‌ای کاکائویی',
        colorHex: '#6a4c3b',
        optionGroupLabel: 'رنگ عدسی',
        optionValue: 'قهوه‌ای تیره UV400',
        price: 1320000,
        stock: 5,
        image: chunkyCreamSvg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'بیضی پهن (Chunky Oval)' },
      { label: 'جنس فریم (نمونه)', value: 'استات براق کرم با پین طلایی' },
      { label: 'پیشنهاد فرم چهره', value: 'مناسب صورت‌های بیضی، قلبی و زاویه‌دار' },
    ],
    faqs: [],
  },
  {
    id: 'lino-round-retro',
    title: 'عینک آفتابی گرد کلاسیک لینو مدل Soho Round',
    englishModel: 'LINO Soho Retro Round',
    brandName: 'LINO. EYNAK',
    categoryId: 'sunglasses',
    categoryLabel: 'آفتابی UV400',
    image: roundRetroSvg,
    gallery: [roundRetroSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'فریم گرد باریک با پل سوراخ‌کلیدی و عدسی دودی سبز، مناسب استایل یونی‌سکس بانوان و آقایان.',
    fullDescription:
      'Soho Round یک طراحی همیشه‌مد و یونی‌سکس برای علاقه‌مندان به استایل‌های هنری، کژوال و مینیمال است.',
    variants: [
      {
        id: 'soho-charcoal',
        label: 'نوک‌مدادی مات · عدسی سبز دودی',
        colorName: 'نوک‌مدادی مات',
        colorHex: '#474440',
        optionGroupLabel: 'سایز فریم',
        optionValue: '۴۹ میلی‌متر (استاندارد یونی‌سکس)',
        price: 1120000,
        stock: 14,
        image: roundRetroSvg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'گرد کلاسیک (Retro Round)' },
      { label: 'نوع طراحی', value: 'یونی‌سکس (مناسب بانوان و آقایان)' },
      { label: 'محافظت عدسی', value: 'UV400 نمونه' },
    ],
    faqs: [],
  },
  {
    id: 'lino-pearl-chain',
    title: 'بند عینک مرواریدی ظریف لینو مدل Pearl Touch',
    englishModel: 'LINO Pearl Eyewear Chain',
    brandName: 'LINO. EYNAK',
    categoryId: 'accessories',
    categoryLabel: 'بند و کاور عینک',
    image: pearlChainSvg,
    gallery: [pearlChainSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'بند عینک سبک با مرواریدهای ظریف و مهره میانی صورتی نود همراه قلاب سیلیکونی ضدلغزش.',
    fullDescription:
      'برای نگهداری ایمن عینک و افزودن یک جزئیات ظریف به استایل، بند Pearl Touch با حلقه‌های سیلیکونی قابل تنظیم روی تمام دسته‌های عینک قرار می‌گیرد.',
    variants: [
      {
        id: 'pearl-blush-std',
        label: 'مروارید شیری و مهره صورتی نود',
        colorName: 'مروارید شیری',
        colorHex: '#f6d2d8',
        optionGroupLabel: 'طول بند',
        optionValue: '۷۰ سانتی‌متر استاندارد',
        price: 420000,
        originalPrice: 490000,
        stock: 22,
        image: pearlChainSvg,
      },
    ],
    specs: [
      { label: 'جنس حلقه‌ها', value: 'سیلیکون نرم با حلقه فلزی قابل تنظیم' },
      { label: 'طول بند', value: 'حدود ۷۰ سانتی‌متر' },
      { label: 'کاربرد', value: 'سازگار با عینک آفتابی و فریم طبی‌نما' },
    ],
    faqs: [
      {
        question: 'آیا روی دسته‌های ضخیم عینک هم بسته می‌شود؟',
        answer: 'بله، حلقه فنری فلزی روی بند امکان تنظیم قطر سری سیلیکونی را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'lino-leather-case',
    title: 'ست کاور تاشو و دستمال میکروفایبر لینو مدل Cream Fold',
    englishModel: 'LINO Cream Fold Case Set',
    brandName: 'LINO. EYNAK',
    categoryId: 'accessories',
    categoryLabel: 'بند و کاور عینک',
    image: leatherCaseSvg,
    gallery: [leatherCaseSvg],
    hasVariants: false,
    shortDescription:
      'کیف محافظ مثلثی کرم و صورتی با آستر مخملی نرم و دستمال میکروفایبر هم‌رنگ.',
    fullDescription:
      'کیف محافظ با بدنه نیمه‌سخت و درب آهن‌ربایی از خط‌افتادن عدسی داخل کیف جلوگیری می‌کند و فضای کمی اشغال می‌کند.',
    variants: [
      {
        id: 'case-cream-blush',
        label: 'کرم شنی و صورتی پاستلی',
        colorName: 'کرم شنی',
        colorHex: '#e6ddd1',
        optionGroupLabel: 'اقلام ست',
        optionValue: 'کاور محافظ + دستمال میکروفایبر',
        price: 480000,
        stock: 18,
        image: leatherCaseSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی لطیف با قفل دکمه‌ای' },
      { label: 'آستر داخلی', value: 'مخمل نرم ضدخش' },
      { label: 'اقلام همراه', value: 'یک عدد دستمال تمیزکننده میکروفایبر' },
    ],
    faqs: [],
  },
  {
    id: 'lino-minimal-metal-clear',
    title: 'فریم طبی‌نما و بلوکات فلزی مینیمال لینو مدل Fine Line',
    englishModel: 'LINO Fine Line Optical',
    brandName: 'LINO. EYNAK',
    categoryId: 'optical-style',
    categoryLabel: 'طبی‌نما و بلوکات',
    image: metalAviatorImg,
    gallery: [metalAviatorImg, clearBluelightImg],
    hasVariants: true,
    shortDescription:
      'فریم باریک طلایی-رز با طراحی هندسی سبک و عدسی شفاف بلوکات برای استایل کژوال.',
    fullDescription:
      'Fine Line با فریم فوق‌باریک فلزی برای افرادی طراحی شده که طرفدار عینک‌های سبک و ظریف هستند.',
    variants: [
      {
        id: 'fineline-rosegold',
        label: 'رزگلد براق · عدسی شفاف',
        colorName: 'رزگلد براق',
        colorHex: '#c78d86',
        optionGroupLabel: 'سایز فریم',
        optionValue: '۵۰ میلی‌متر (فیت متوسط)',
        price: 1050000,
        stock: 7,
        image: metalAviatorImg,
      },
      {
        id: 'fineline-champagne',
        label: 'شامپاینی · عدسی شفاف',
        colorName: 'شامپاینی',
        colorHex: '#d4be9e',
        optionGroupLabel: 'سایز فریم',
        optionValue: '۵۲ میلی‌متر (فیت استاندارد)',
        price: 1050000,
        stock: 9,
        image: clearBluelightImg,
      },
    ],
    specs: [
      { label: 'فرم فریم', value: 'چندضلعی باریک مینیمال' },
      { label: 'نوع عدسی', value: 'شفاف بدون نمره (نمونه)' },
      { label: 'وزن تقریبی', value: '۱۹ گرم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
