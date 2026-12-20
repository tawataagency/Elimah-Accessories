export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentLight: string;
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
  id: 'elimah_accessories',
  persianName: 'الیماه اکسسوری',
  latinName: 'Elimah Accessories',
  domainTitle: 'ساعت مچی زنانه، مردانه، ست و اکسسوری‌های خاص',
  slogan: 'زمان را با اصالت و درخشش استایل خود ثبت کنید',
  description:
    'پیش‌نمایش فروشگاه اینترنتی الیماه اکسسوری برای معرفی و انتخاب انواع ساعت مچی زنانه، مردانه، ساعت‌های ست زوجین و اکسسوری‌های خاص در سبک‌های کلاسیک، اسپرت و مدرن.',
  previewNotice:
    'پیش‌نمایش طراحی اختصاصی؛ محصولات، قیمت‌ها، موجودی و مشخصات نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/423277902_730244625733518_7522691188616588388_n_c736c4c2.jpg`,
  palette: {
    primary: '#1e2b8f',
    primaryHover: '#141e6b',
    primarySoft: 'rgba(30, 43, 143, 0.1)',
    secondary: '#0f4c81',
    accentLight: '#c7d2fe',
    background: '#f6f7fb',
    surface: '#ffffff',
    surfaceAlt: '#eef0f8',
    text: '#0b1033',
    muted: '#5b6280',
    border: '#dfe3f0',
    dark: '#0b1259',
    darkElevated: '#131d73',
  },
  searchKeywords: [
    'ساعت مچی زنانه',
    'ساعت مردانه کرنوگراف',
    'ساعت ست زوجین',
    'ساعت اسپرت مدرن',
    'بند چرم سرمه‌ای',
    'دستبند استیل و جعبه هدیه',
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
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
