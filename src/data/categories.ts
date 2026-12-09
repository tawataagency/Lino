export type CategoryId =
  | 'all'
  | 'pinterest'
  | 'sunglasses'
  | 'fashion'
  | 'optical-style'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام عینک‌های آفتابی، فشن، پینترستی و اکسسوری‌های نمونه لینو عینک',
  },
  {
    id: 'pinterest',
    title: 'پینترستی و ترند',
    shortTitle: 'پینترستی',
    description: 'مدل‌های بیضی باریک، گربه‌ای ۹۰s و فریم‌های خاص محبوب در استایل‌های روز',
  },
  {
    id: 'sunglasses',
    title: 'آفتابی UV400',
    shortTitle: 'آفتابی',
    description: 'عینک‌های آفتابی روزمره و خلبانی با پوشش محافظ نور آفتاب',
  },
  {
    id: 'fashion',
    title: 'فشن و فریم خاص',
    shortTitle: 'فشن',
    description: 'طراحی‌های اورسایز، بدون فریم Y2K و فرم‌های متمایز برای تکمیل استایل',
  },
  {
    id: 'optical-style',
    title: 'طبی‌نما و بلوکات',
    shortTitle: 'بلوکات',
    description: 'فریم‌های شفاف و فلزی سبک با عدسی‌های نمایشی ضد نور آبی و استایل کژوال',
  },
  {
    id: 'accessories',
    title: 'بند و کاور عینک',
    shortTitle: 'اکسسوری',
    description: 'بند مرواریدی، کیف محافظ و دستمال میکروفایبر برای نگهداری و استایل‌دهی',
  },
];
