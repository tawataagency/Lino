import linoLogoSvg from '../assets/images/lino_logo.svg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lino_eynak',
  persianName: 'لینو عینک',
  latinName: 'LINO. EYNAK',
  domainTitle: 'عینک آفتابی، فشن و مدل‌های پینترستی',
  slogan: 'قاب نگاه تو، امضای استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لینو عینک برای معرفی انواع عینک آفتابی، عینک فشن، مدل‌های پینترستی و اکسسوری‌های تکمیل‌کننده استایل روزمره برای بانوان، آقایان و جوانان.',
  previewNotice:
    'این یک پیش‌نمایش طراحی فروشگاه است؛ محصولات، قیمت‌ها، مشخصات و موجودی‌ها صرفاً جهت نمایش نمونه هستند.',
  logoUrl: linoLogoSvg,
  palette: {
    primary: '#b85469',
    primaryHover: '#9e4256',
    primarySoft: '#f9e3e7',
    secondary: '#4a6b5c',
    background: '#faf7f2',
    surface: '#ffffff',
    surfaceAlt: '#ebe6df',
    text: '#171615',
    muted: '#635c55',
    border: '#dfd7cd',
    dark: '#ebe6df',
    darkElevated: '#faf7f2',
  },
  searchKeywords: [
    'عینک گربه‌ای',
    'عینک بیضی پینترستی',
    'عینک آفتابی UV400',
    'فریم بلوکات شفاف',
    'عینک خلبانی فلزی',
    'بند مرواریدی عینک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
