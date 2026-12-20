import type { CategoryId } from './categories';

import watchCoupleSetImg from '../assets/images/watch_couple_set_1797751646720.jpg';
import watchWomenPearlImg from '../assets/images/watch_women_pearl_1797751644104.jpg';
import watchMenChronoImg from '../assets/images/watch_men_chrono_1797751646468.jpg';
import watchSportModernImg from '../assets/images/watch_sport_modern_1797751646805.jpg';
import accessoryWatchSetImg from '../assets/images/accessory_watch_set_1797751645140.jpg';
import watchWomenRosegoldSvg from '../assets/images/watch_women_rosegold.svg';
import watchModernMatteBlackSvg from '../assets/images/watch_modern_matte_black.svg';
import accessoryGiftBoxSvg from '../assets/images/accessory_gift_box.svg';

export type StoryIconKey =
  | 'gem'
  | 'watch'
  | 'heart'
  | 'clock'
  | 'gift'
  | 'shield'
  | 'sparkles'
  | 'box';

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
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-couple',
    title: 'ست زوجین',
    icon: 'heart',
    coverImage: watchCoupleSetImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-couple-1',
        headline: 'ست ساعت مچی صفحه سرمه‌ای',
        caption: 'هماهنگی طراحی زنانه ۳۲ میلی‌متری و مردانه ۴۰ میلی‌متری با بند استیل نقره‌ای.',
        accentLabel: 'پیشنهاد هدیه',
        targetProductId: 'elimah-couple-midnight-steel',
        gradientClass: 'from-[#070b33] via-[#0b1259] to-[#1e2b8f]',
      },
      {
        id: 'st-couple-2',
        headline: 'قابل سفارش با جعبه مخملی هدیه',
        caption: 'امکان مشاهده تنوع ترکیب و بررسی مشخصات هر نسخه در صفحه محصول.',
        accentLabel: 'بسته‌بندی شیک',
        targetProductId: 'elimah-gift-box-velvet',
        gradientClass: 'from-[#0b1033] via-[#131d73] to-[#0b1259]',
      },
    ],
  },
  {
    id: 'story-women',
    title: 'زنانه صدفی',
    icon: 'gem',
    coverImage: watchWomenPearlImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-women-1',
        headline: 'درخشش ظریف صفحه صدفی',
        caption: 'بند استیل حصیری سبک با قابلیت تنظیم آسان اندازه برای استفاده روزمره و مجلسی.',
        accentLabel: 'کالکشن بانوان',
        targetProductId: 'elimah-women-pearl-mesh',
        gradientClass: 'from-[#0b1259] via-[#1d2e8a] to-[#0f172a]',
      },
    ],
  },
  {
    id: 'story-men',
    title: 'کرنوگراف',
    icon: 'clock',
    coverImage: watchMenChronoImg,
    slides: [
      {
        id: 'st-men-1',
        headline: 'سرمه‌ای عمیق با بند چرم دوخت‌دار',
        caption: 'سه‌موتور کرنوگراف و تاریخ‌شمار در قاب استیل ۴۲ میلی‌متری برس‌خورده.',
        accentLabel: 'کالکشن آقایان',
        targetProductId: 'elimah-men-chrono-navy',
        gradientClass: 'from-[#060926] via-[#0b1259] to-[#1e293b]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'اسپرت مدرن',
    icon: 'shield',
    coverImage: watchSportModernImg,
    slides: [
      {
        id: 'st-sport-1',
        headline: 'دایور مقاوم برای استایل روزمره',
        caption: 'زه مدرج ذغالی، عقربه‌های شب‌تاب و بند سیلیکونی بافت‌دار راحت.',
        accentLabel: 'مدل اسپرت',
        targetProductId: 'elimah-sport-diver-obsidian',
        gradientClass: 'from-[#0f172a] via-[#131d73] to-[#0b1259]',
      },
    ],
  },
  {
    id: 'story-accessories',
    title: 'اکسسوری',
    icon: 'sparkles',
    coverImage: accessoryWatchSetImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-acc-1',
        headline: 'ست دستبند و بند چرم سرمه‌ای',
        caption: 'با یک دستبند ظریف نقره‌ای و بند چرمی شیک، استایل ساعت خود را کامل کنید.',
        accentLabel: 'تکمیل استایل',
        targetProductId: 'elimah-set-accessories-navy',
        gradientClass: 'from-[#0b1259] via-[#0f4c81] to-[#0b1033]',
      },
    ],
  },
  {
    id: 'story-rosegold',
    title: 'رزگلد ظریف',
    icon: 'watch',
    coverImage: watchWomenRosegoldSvg,
    slides: [
      {
        id: 'st-rg-1',
        headline: 'طراحی مینیمال با رنگ رزگلد ملایم',
        caption: 'قاب باریک ۷ میلی‌متری همراه با بند چرم کرم نرم.',
        accentLabel: 'سبک مینیمال',
        targetProductId: 'elimah-women-rosegold-slim',
        gradientClass: 'from-[#2e1e26] via-[#0b1259] to-[#131d73]',
      },
    ],
  },
  {
    id: 'story-black',
    title: 'مشکی مات',
    icon: 'watch',
    coverImage: watchModernMatteBlackSvg,
    slides: [
      {
        id: 'st-blk-1',
        headline: 'استایل مونوکروم تمام‌مشکی',
        caption: 'جزئیات آبی آسمانی روی ثانیه‌شمار در کنار بدنه استیل مشکی مات.',
        accentLabel: 'ترند روز',
        targetProductId: 'elimah-sport-chronograph-black',
        gradientClass: 'from-[#090d16] via-[#0b1259] to-[#1e293b]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'جعبه هدیه',
    icon: 'gift',
    coverImage: accessoryGiftBoxSvg,
    slides: [
      {
        id: 'st-gift-1',
        headline: 'هدیه دادن را ماندگارتر کنید',
        caption: 'جعبه مخملی دوتایی سرمه‌ای شب مناسب ست‌های زوجین و نگهداری ایمن ساعت.',
        accentLabel: 'بسته‌بندی',
        targetProductId: 'elimah-gift-box-velvet',
        gradientClass: 'from-[#070b33] via-[#131d73] to-[#0b1259]',
      },
    ],
  },
];
