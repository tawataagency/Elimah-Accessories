import type { CategoryId } from './categories';

import heroElimahImg from '../assets/images/hero_elimah_watches_1797751643571.jpg';
import watchWomenPearlImg from '../assets/images/watch_women_pearl_1797751644104.jpg';
import watchMenChronoImg from '../assets/images/watch_men_chrono_1797751646468.jpg';
import watchCoupleSetImg from '../assets/images/watch_couple_set_1797751646720.jpg';
import watchSportModernImg from '../assets/images/watch_sport_modern_1797751646805.jpg';
import accessoryWatchSetImg from '../assets/images/accessory_watch_set_1797751645140.jpg';
import accessoryGiftBoxSvg from '../assets/images/accessory_gift_box.svg';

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

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن ویژه الیماه اکسسوری',
    title: 'شکوه زمان در استایل شما',
    subtitle: 'ساعت‌های مچی زنانه، مردانه و ست‌های هماهنگ زوجین با طراحی کلاسیک، مدرن و خاص',
    ctaLabel: 'مشاهده ست‌های زوجین',
    targetProductId: 'elimah-couple-midnight-steel',
    image: heroElimahImg,
    gradientBg: 'from-[#070b33] via-[#0b1259] to-[#131d73]',
  },
  {
    id: 'slide-women',
    eyebrow: 'ظرافت و درخشش',
    title: 'ساعت‌های مچی زنانه کلاسیک',
    subtitle: 'صفحه صدفی، بند حصیری نقره‌ای و مدل‌های رزگلد مینیمال برای هر مناسبت',
    ctaLabel: 'مشاهده ساعت‌های زنانه',
    targetCategory: 'women',
    image: watchWomenPearlImg,
    gradientBg: 'from-[#0b1259] via-[#17226e] to-[#23328a]',
  },
  {
    id: 'slide-men',
    eyebrow: 'اصالت و دقت',
    title: 'کرنوگراف‌های مردانه سرمه‌ای',
    subtitle: 'ترکیب استیل برس‌خورده و بند چرم دوخت‌دار برای استایل رسمی و ماندگار',
    ctaLabel: 'بررسی مدل‌های مردانه',
    targetCategory: 'men',
    image: watchMenChronoImg,
    gradientBg: 'from-[#060926] via-[#0e195f] to-[#1e2b8f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-women',
    tag: 'استایل بانوان',
    title: 'ساعت مچی زنانه',
    subtitle: 'ظریف، صدفی و مدرن',
    categoryId: 'women',
    image: watchWomenPearlImg,
    surfaceGradient: 'from-[#0b1259] via-[#15206b] to-[#24328f]',
  },
  {
    id: 'quad-men',
    tag: 'استایل آقایان',
    title: 'ساعت مچی مردانه',
    subtitle: 'کرنوگراف و رسمی',
    categoryId: 'men',
    image: watchMenChronoImg,
    surfaceGradient: 'from-[#070b38] via-[#0f1c5e] to-[#1e2b8f]',
  },
  {
    id: 'quad-couple',
    tag: 'انتخاب هدیه',
    title: 'ساعت‌های ست',
    subtitle: 'هماهنگی بی‌نظیر زوجین',
    categoryId: 'couple',
    image: watchCoupleSetImg,
    surfaceGradient: 'from-[#0b1033] via-[#172554] to-[#0f4c81]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'اکسسوری و بند',
    subtitle: 'دستبند، بند چرم و جعبه',
    categoryId: 'accessories',
    image: accessoryWatchSetImg,
    surfaceGradient: 'from-[#0f172a] via-[#131d73] to-[#0b1259]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-seiko', name: 'Aurora', subtitle: 'ست‌های کلاسیک زوجین' },
  { id: 'b-lumiere', name: 'Lumière', subtitle: 'ساعت‌های ظریف زنانه' },
  { id: 'b-atelier', name: 'Atelier', subtitle: 'کرنوگراف و رسمی' },
  { id: 'b-oceanicus', name: 'Oceanicus', subtitle: 'اسپرت و مدرن' },
  { id: 'b-elimah', name: 'Elimah Select', subtitle: 'اکسسوری و جعبه هدیه' },
  { id: 'b-velor', name: 'Velor Time', subtitle: 'مینیمال روزمره' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-nord', name: 'Nordic Dial', subtitle: 'بند حصیری و استیل' },
  { id: 'b-luxe', name: 'Silver Crest', subtitle: 'دستبند و اکسسوری' },
  { id: 'b-meridian', name: 'Meridian', subtitle: 'صفحه‌های سرمه‌ای شب' },
  { id: 'b-solstice', name: 'Solstice', subtitle: 'کالکشن هدیه' },
  { id: 'b-celeste', name: 'Celeste', subtitle: 'ساعت‌های رزگلد' },
  { id: 'b-vanguard', name: 'Vanguard', subtitle: 'مقاوم و روزمره' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-sport',
    title: 'ساعت‌های اسپرت و مدرن',
    subtitle: 'بند سیلیکون، مشکی مات و استایل پرتحرک روزانه',
    categoryId: 'sport',
    image: watchSportModernImg,
  },
  {
    id: 'spot-gift',
    title: 'اکسسوری و جعبه هدیه مخملی',
    subtitle: 'تکمیل بسته‌بندی خاص برای هدیه‌های ماندگار',
    categoryId: 'accessories',
    image: accessoryGiftBoxSvg,
  },
];
