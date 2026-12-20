export type CategoryId =
  | 'all'
  | 'women'
  | 'men'
  | 'couple'
  | 'sport'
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
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ساعت‌های مچی و اکسسوری‌های منتخب الیماه اکسسوری',
  },
  {
    id: 'women',
    title: 'ساعت مچی زنانه',
    shortTitle: 'زنانه',
    description: 'مدل‌های ظریف، کلاسیک، صفحه صدفی و بند حصیری یا چرم',
  },
  {
    id: 'men',
    title: 'ساعت مچی مردانه',
    shortTitle: 'مردانه',
    description: 'ساعت‌های کرنوگراف، کلاسیک رسمی و استیل ماندگار',
  },
  {
    id: 'couple',
    title: 'ساعت‌های ست',
    shortTitle: 'ست زوج',
    description: 'ست‌های هماهنگ زنانه و مردانه مناسب هدیه و استایل مشترک',
  },
  {
    id: 'sport',
    title: 'اسپرت و مدرن',
    shortTitle: 'اسپرت',
    description: 'مدل‌های روزمره، دایور و مینیمال تمام‌مشکی',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و بند',
    shortTitle: 'اکسسوری',
    description: 'بند چرم و استیل، دستبندهای ظریف و جعبه هدیه مخملی',
  },
];
