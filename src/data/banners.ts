import type { CategoryId } from './categories';

import heroLinoImg from '../assets/images/hero_lino_eyewear_1796803480296.jpg';
import catEyeNoirImg from '../assets/images/product_cat_eye_noir_1796803480823.jpg';
import ovalTortoiseImg from '../assets/images/product_oval_tortoise_1796803481116.jpg';
import metalAviatorImg from '../assets/images/product_metal_aviator_1796803481248.jpg';
import clearBluelightImg from '../assets/images/product_clear_bluelight_1796803482866.jpg';
import oversizeSquareImg from '../assets/images/product_oversize_square_1796803481904.jpg';
import pearlChainSvg from '../assets/images/eyewear_pearl_chain.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleShowcaseItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lino-pinterest',
    eyebrow: 'کالکشن پینترستی لینو عینک',
    title: 'قاب نگاه تو، امضای استایل تو',
    subtitle:
      'انواع عینک آفتابی گربه‌ای، بیضی لاک‌پشتی و مدل‌های خاص برای تکمیل استایل روزمره بانوان، آقایان و جوانان',
    ctaLabel: 'مشاهده مدل Noir 90s',
    targetProductId: 'lino-cat-eye-noir',
    image: heroLinoImg,
    gradientBg: 'from-[#EBE6DF] via-[#F4E6E8] to-[#FAF7F2]',
  },
  {
    id: 'slide-lino-tortoise',
    eyebrow: 'استایل وینتیج و کژوال',
    title: 'عینک‌های بیضی و لاک‌پشتی Sienna',
    subtitle:
      'طراحی سبک با تناژ گرم کهربایی و قهوه‌ای؛ هماهنگ با استایل‌های مینیمال و پاییزی',
    ctaLabel: 'بررسی سری بیضی',
    targetProductId: 'lino-oval-tortoise',
    image: ovalTortoiseImg,
    gradientBg: 'from-[#EFE9E1] via-[#F7EBE6] to-[#FAF7F2]',
  },
  {
    id: 'slide-lino-aviator',
    eyebrow: 'ظرافت فریم‌های فلزی',
    title: 'خلبانی‌های هندسی رزگلد و شامپاینی',
    subtitle:
      'فریم‌های فوق‌سبک با عدسی گرادیانت ملایم برای استفاده راحت در طول روز',
    ctaLabel: 'مشاهده عینک‌های آفتابی',
    targetCategory: 'sunglasses',
    image: metalAviatorImg,
    gradientBg: 'from-[#EBE6DF] via-[#F7E0E4] to-[#FAF7F2]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-pinterest',
    tag: 'ترندهای روز',
    title: 'عینک‌های پینترستی',
    subtitle: 'مدل‌های گربه‌ای و بیضی باریک',
    categoryId: 'pinterest',
    image: catEyeNoirImg,
    surfaceGradient: 'from-[#F7E4E8] via-[#F2ECE4] to-[#EBE6DF]',
  },
  {
    id: 'quad-sunglasses',
    tag: 'استایل روزمره',
    title: 'آفتابی‌های UV400',
    subtitle: 'خلبانی و کلاسیک یونی‌سکس',
    categoryId: 'sunglasses',
    image: metalAviatorImg,
    surfaceGradient: 'from-[#EFE9E1] via-[#F6EFE7] to-[#EBE6DF]',
  },
  {
    id: 'quad-fashion',
    tag: 'طراحی متفاوت',
    title: 'فشن و اورسایز',
    subtitle: 'فریم‌های شاخص و خاص',
    categoryId: 'fashion',
    image: oversizeSquareImg,
    surfaceGradient: 'from-[#F6DCE1] via-[#F4E9E6] to-[#EBE6DF]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'طبی‌نما و اکسسوری',
    subtitle: 'بلوکات شفاف و بند مرواریدی',
    categoryId: 'accessories',
    image: pearlChainSvg,
    surfaceGradient: 'from-[#F2ECE4] via-[#F8E7EA] to-[#EBE6DF]',
  },
];

export const STYLE_SHOWCASE_ROW_1: StyleShowcaseItem[] = [
  { id: 'st-cateye', name: 'Slim Cat-Eye', subtitle: 'فریم گربه‌ای کشیده دهه ۹۰' },
  { id: 'st-oval', name: 'Vintage Oval', subtitle: 'بیضی‌های پینترستی سبک' },
  { id: 'st-tortoise', name: 'Tortoise Shell', subtitle: 'طرح لاک‌پشتی گرم و کلاسیک' },
  { id: 'st-rimless', name: 'Y2K Rimless', subtitle: 'عدسی‌های تینت بدون فریم' },
  { id: 'st-aviator', name: 'Geo Aviator', subtitle: 'خلبانی هندسی رزگلد' },
  { id: 'st-bluelight', name: 'Clear Optical', subtitle: 'فریم‌های شفاف بلوکات' },
];

export const STYLE_SHOWCASE_ROW_2: StyleShowcaseItem[] = [
  { id: 'st-oversize', name: 'Mocha Bold', subtitle: 'عینک‌های مربعی اورسایز' },
  { id: 'st-chunky', name: 'Butter Cream', subtitle: 'استات کرم شیری ترند' },
  { id: 'st-round', name: 'Soho Round', subtitle: 'مدل گرد یونی‌سکس کلاسیک' },
  { id: 'st-pearl', name: 'Pearl Chains', subtitle: 'بند عینک مرواریدی ظریف' },
  { id: 'st-gradient', name: 'Tea Gradient', subtitle: 'عدسی‌های دوطیف ملایم' },
  { id: 'st-cases', name: 'Cream Cases', subtitle: 'کاور تاشو و میکروفایبر' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-pinterest',
    title: 'مدل‌های پینترستی و گربه‌ای',
    subtitle: 'فریم‌های سبک و ترند برای استایل‌های روز و عکاسی',
    categoryId: 'pinterest',
    image: ovalTortoiseImg,
  },
  {
    id: 'spot-bluelight',
    title: 'فریم‌های شفاف بلوکات و طبی‌نما',
    subtitle: 'شامپاینی، نود و فلزی باریک مناسب محیط کار و دانشگاه',
    categoryId: 'optical-style',
    image: clearBluelightImg,
  },
];
