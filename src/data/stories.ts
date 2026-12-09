import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'glasses'
  | 'sparkles'
  | 'sun'
  | 'eye'
  | 'gem'
  | 'layers'
  | 'heart'
  | 'palette';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cateye',
    title: 'گربه‌ای ۹۰s',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'عینک گربه‌ای باریک Noir 90s',
        caption: 'فرم کشیده و مینیمال مناسب استایل‌های روزمره، مونوکروم و خیابانی.',
        accentLabel: 'استایل پینترستی',
        targetProductId: 'lino-cat-eye-noir',
        gradientClass: 'from-[#EBE6DF] via-[#F7E1E5] to-[#FAF7F2]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ مشکی براق و قهوه‌ای اسپرسو',
        caption: 'امکان بررسی رنگ‌بندی، نوع عدسی و جزئیات ابعاد در صفحه اختصاصی محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'lino-cat-eye-noir',
        gradientClass: 'from-[#F5EAE6] via-[#F8D7DE] to-[#EBE6DF]',
      },
    ],
  },
  {
    id: 'story-oval',
    title: 'بیضی لاک‌پشتی',
    icon: 'glasses',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'مدل Sienna با تناژ کهربایی گرم',
        caption: 'ترکیب فریم لاک‌پشتی کلاسیک و عدسی عسلی برای علاقه‌مندان به سبک وینتیج.',
        accentLabel: 'کالکشن پینترست',
        targetProductId: 'lino-oval-tortoise',
        gradientClass: 'from-[#EFE9E1] via-[#F4E6DC] to-[#FAF7F2]',
      },
    ],
  },
  {
    id: 'story-aviator',
    title: 'خلبانی رزگلد',
    icon: 'sun',
    slides: [
      {
        id: 'st-3-1',
        headline: 'فریم هندسی Aura با وزن فوق سبک',
        caption: 'طراحی ظریف با پل دوگانه و عدسی گرادیانت رز-شامپاینی.',
        accentLabel: 'آفتابی مدرن',
        targetProductId: 'lino-metal-aviator',
        gradientClass: 'from-[#EBE6DF] via-[#F8DFE4] to-[#FAF7F2]',
      },
    ],
  },
  {
    id: 'story-oversize',
    title: 'اورسایز موکا',
    icon: 'layers',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'استایل شاخص با مدل Mocha Bold',
        caption: 'فریم مربعی استات ضخیم با عدسی گرادیانت کاکائویی برای روزهای آفتابی.',
        accentLabel: 'فشن و خاص',
        targetProductId: 'lino-oversize-espresso',
        gradientClass: 'from-[#F2ECE4] via-[#EFE3D9] to-[#FAF7F2]',
      },
    ],
  },
  {
    id: 'story-bluelight',
    title: 'فریم شفاف',
    icon: 'eye',
    slides: [
      {
        id: 'st-5-1',
        headline: 'مدل شامپاینی Champagne Clear',
        caption: 'فریم کریستالی سبک با عدسی شفاف نمایشی مناسب محیط کار و دانشگاه.',
        accentLabel: 'طبی‌نما و بلوکات',
        targetProductId: 'lino-clear-bluelight',
        gradientClass: 'from-[#FAF7F2] via-[#EBE6DF] to-[#F7E6E9]',
      },
    ],
  },
  {
    id: 'story-y2k',
    title: 'بدون فریم Y2K',
    icon: 'palette',
    slides: [
      {
        id: 'st-6-1',
        headline: 'عدسی تینت رز ملایم Blush Y2K',
        caption: 'سبکی و جسارت دهه ۲۰۰۰ برای ست‌کردن با اکسسوری‌های ترند.',
        accentLabel: 'استایل خاص',
        targetProductId: 'lino-rimless-y2k',
        gradientClass: 'from-[#F9E3E7] via-[#F5EAE8] to-[#EBE6DF]',
      },
    ],
  },
  {
    id: 'story-cream',
    title: 'فریم کرم',
    icon: 'heart',
    slides: [
      {
        id: 'st-7-1',
        headline: 'بیضی کرم شیری Butter Oval',
        caption: 'هارمونی فریم کرم پاستلی و عدسی زیتونی برای استایل‌های روشن و مینیمال.',
        accentLabel: 'انتخاب استایلیست‌ها',
        targetProductId: 'lino-chunky-cream',
        gradientClass: 'from-[#F3EFE8] via-[#EBE6DF] to-[#FAF7F2]',
      },
    ],
  },
  {
    id: 'story-pearl',
    title: 'بند مروارید',
    icon: 'gem',
    slides: [
      {
        id: 'st-8-1',
        headline: 'بند عینک ظریف Pearl Touch',
        caption: 'تکمیل‌کننده استایل عینک با مروارید شیری و مهره صورتی نود.',
        accentLabel: 'اکسسوری لینو',
        targetProductId: 'lino-pearl-chain',
        gradientClass: 'from-[#F7E5E8] via-[#EBE6DF] to-[#FAF7F2]',
      },
    ],
  },
];
