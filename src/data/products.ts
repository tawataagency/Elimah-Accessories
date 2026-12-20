import type { CategoryId } from './categories';

import watchWomenPearlImg from '../assets/images/watch_women_pearl_1797751644104.jpg';
import watchMenChronoImg from '../assets/images/watch_men_chrono_1797751646468.jpg';
import watchCoupleSetImg from '../assets/images/watch_couple_set_1797751646720.jpg';
import watchSportModernImg from '../assets/images/watch_sport_modern_1797751646805.jpg';
import accessoryWatchSetImg from '../assets/images/accessory_watch_set_1797751645140.jpg';
import watchWomenRosegoldSvg from '../assets/images/watch_women_rosegold.svg';
import watchMenClassicSilverSvg from '../assets/images/watch_men_classic_silver.svg';
import watchCoupleLeatherSvg from '../assets/images/watch_couple_leather.svg';
import watchModernMatteBlackSvg from '../assets/images/watch_modern_matte_black.svg';
import accessoryGiftBoxSvg from '../assets/images/accessory_gift_box.svg';

export type StrapType = 'استیل' | 'چرم' | 'حصیری' | 'سیلیکون' | 'اکسسوری';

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
  strapType: StrapType;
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
    id: 'elimah-couple-midnight-steel',
    title: 'ست ساعت مچی زوجین صفحه سرمه‌ای بند استیل نقره‌ای',
    englishModel: 'Aurora Midnight Duo',
    brandName: 'Aurora',
    strapType: 'استیل',
    categoryId: 'couple',
    categoryLabel: 'ساعت‌های ست',
    image: watchCoupleSetImg,
    gallery: [watchCoupleSetImg, accessoryGiftBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ست هماهنگ زنانه و مردانه با صفحه سرمه‌ای آفتاب‌تاب و بند استیل نقره‌ای مناسب هدیه و استایل مشترک (مشخصات نمونه).',
    fullDescription:
      'این ست دوعددی برای نمایش انتخاب سایز و ترکیب رنگ ساعت‌های ست در فروشگاه الیماه اکسسوری طراحی شده است. هماهنگی طراحی صفحه و درخشش بدنه استیل، آن را به گزینه‌ای شیک برای مناسبت‌های خاص و استفاده روزمره تبدیل می‌کند. اطلاعات فنی و قیمت درج‌شده نمونه نمایشی هستند.',
    variants: [
      {
        id: 'duo-navy-silver',
        label: 'صفحه سرمه‌ای · بند استیل نقره‌ای',
        colorName: 'سرمه‌ای و نقره‌ای',
        colorHex: '#0b1259',
        optionGroupLabel: 'ترکیب سایز قاب',
        optionValue: '40mm + 32mm (ست کامل)',
        price: 8900000,
        originalPrice: 9850000,
        stock: 7,
        image: watchCoupleSetImg,
      },
      {
        id: 'duo-silver-box',
        label: 'ست کامل همراه جعبه مخملی',
        colorName: 'نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'ترکیب سایز قاب',
        optionValue: '40mm + 32mm + جعبه هدیه',
        price: 9450000,
        originalPrice: 10300000,
        stock: 4,
        image: watchCoupleSetImg,
      },
    ],
    specs: [
      { label: 'موتور (نمونه)', value: 'کوارتز دقیق ژاپنی (نمونه نمایشی)' },
      { label: 'قطر قاب مردانه / زنانه', value: '۴۰ میلی‌متر و ۳۲ میلی‌متر' },
      { label: 'جنس بدنه و بند', value: 'استیل ضدزنگ رنگ ثابت (نمونه)' },
      { label: 'نوع شیشه', value: 'مینرال مقاوم در برابر خط‌وخش' },
      { label: 'مقاومت در برابر آب', value: 'در حد پاشش روزمره (3ATM نمونه)' },
      { label: 'بسته‌بندی', value: 'امکان سفارش همراه با جعبه هدیه' },
    ],
    faqs: [
      {
        question: 'آیا سایز بند استیل قبل از ارسال قابل تنظیم است؟',
        answer: 'در نسخه نهایی فروشگاه امکان هماهنگی برای ارسال لینک‌های اضافه و راهنمای کوتاه‌کردن بند فراهم می‌شود.',
      },
      {
        question: 'آیا ساعت‌های این ست به‌صورت تکی هم عرضه می‌شوند؟',
        answer: 'این کالا به‌صورت ست زوجین ثبت شده است؛ مدل‌های مشابه تکی در دسته‌های زنانه و مردانه قرار دارند.',
      },
    ],
  },
  {
    id: 'elimah-men-chrono-navy',
    title: 'ساعت مچی مردانه کرنوگراف صفحه سرمه‌ای بند چرم',
    englishModel: 'Chronograph Navy Leather',
    brandName: 'Atelier',
    strapType: 'چرم',
    categoryId: 'men',
    categoryLabel: 'ساعت مچی مردانه',
    image: watchMenChronoImg,
    gallery: [watchMenChronoImg, accessoryWatchSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ساعت کلاسیک مردانه با سه موتور فرعی، تاریخ‌شمار، قاب استیل برس‌خورده و بند چرمی سرمه‌ای دوخت‌دار.',
    fullDescription:
      'مدل نمونه کرنوگراف با صفحه سرمه‌ای عمیق، نمایی رسمی و متمایز روی مچ ایجاد می‌کند. ترکیب بند چرم و عقربه‌های نقره‌ای آن را با استایل اداری و مجلسی هماهنگ می‌سازد. قیمت و موجودی نمایشی است.',
    variants: [
      {
        id: 'chrono-navy-42',
        label: 'سرمه‌ای · قاب ۴۲ میلی‌متر',
        colorName: 'سرمه‌ای شب',
        colorHex: '#132056',
        optionGroupLabel: 'سایز قاب و بند',
        optionValue: '42mm · چرم سرمه‌ای',
        price: 6850000,
        originalPrice: 7600000,
        stock: 9,
        image: watchMenChronoImg,
      },
      {
        id: 'chrono-black-42',
        label: 'مشکی · قاب ۴۲ میلی‌متر',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1e293b',
        optionGroupLabel: 'سایز قاب و بند',
        optionValue: '42mm · چرم مشکی',
        price: 6850000,
        stock: 5,
        image: watchMenChronoImg,
      },
      {
        id: 'chrono-brown-40',
        label: 'قهوه‌ای · قاب ۴۰ میلی‌متر',
        colorName: 'قهوه‌ای چرم',
        colorHex: '#6b4423',
        optionGroupLabel: 'سایز قاب و بند',
        optionValue: '40mm · چرم قهوه‌ای',
        price: 6650000,
        stock: 0,
        image: watchMenChronoImg,
      },
    ],
    specs: [
      { label: 'نوع نمایش', value: 'آنالوگ سه‌موتوره کرنوگراف و تاریخ‌شمار' },
      { label: 'قطر قاب', value: '۴۰ یا ۴۲ میلی‌متر (بسته به انتخاب)' },
      { label: 'جنس بند', value: 'چرم طرح کروکودیل با سگک استیل' },
      { label: 'مقاومت در برابر آب', value: '5ATM (نمونه نمایشی)' },
      { label: 'ضخامت قاب', value: '۱۱ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌های کناری قاب فعال هستند؟',
        answer: 'در توضیحات این مدل نمونه، دو دکمه کناری برای شروع، توقف و صفر کردن زمان‌سنج کرنوگراف طراحی شده‌اند.',
      },
    ],
  },
  {
    id: 'elimah-women-pearl-mesh',
    title: 'ساعت مچی زنانه صفحه صدفی بند حصیری نقره‌ای',
    englishModel: 'Lumière Pearl Mesh',
    brandName: 'Lumière',
    strapType: 'حصیری',
    categoryId: 'women',
    categoryLabel: 'ساعت مچی زنانه',
    image: watchWomenPearlImg,
    gallery: [watchWomenPearlImg, accessoryWatchSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'طراحی ظریف و مینیمال با صفحه سفید صدفی، ایندکس‌های خطی نقره‌ای و بند استیل حصیری سبک.',
    fullDescription:
      'این مدل زنانه با انعکاس لطیف صفحه صدفی و بند حصیری انعطاف‌پذیر، هم در کنار استایل روزانه و هم در مهمانی‌های رسمی جلوه‌ای ساده و لوکس دارد. تمام مشخصات و قیمت‌ها جهت پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'pearl-silver-32',
        label: 'نقره‌ای صدفی · ۳۲ میلی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز قاب',
        optionValue: '32mm · بند حصیری',
        price: 4290000,
        originalPrice: 4850000,
        stock: 12,
        image: watchWomenPearlImg,
      },
      {
        id: 'pearl-rosegold-28',
        label: 'رزگلد صدفی · ۲۸ میلی‌متر',
        colorName: 'رزگلد',
        colorHex: '#d4957e',
        optionGroupLabel: 'سایز قاب',
        optionValue: '28mm · بند حصیری',
        price: 4490000,
        stock: 6,
        image: watchWomenRosegoldSvg,
      },
    ],
    specs: [
      { label: 'رنگ صفحه', value: 'سفید صدفی با انعکاس ملایم' },
      { label: 'قطر قاب', value: '۳۲ میلی‌متر یا ۲۸ میلی‌متر' },
      { label: 'نوع بند', value: 'استیل حصیری (Milanese) با قفل کشویی قابل تنظیم' },
      { label: 'وزن تقریبی', value: '۴۸ گرم (نمونه)' },
      { label: 'نوع موتور', value: 'کوارتز بی‌صدا (نمونه نمایشی)' },
    ],
    faqs: [
      {
        question: 'آیا بند حصیری بدون ابزار قابل تغییر سایز است؟',
        answer: 'بله، ساختار قفل ریلی بندهای حصیری امکان تنظیم آسان اندازه دور مچ را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'elimah-sport-diver-obsidian',
    title: 'ساعت مچی اسپرت مردانه دایور بند سیلیکونی مشکی',
    englishModel: 'Oceanicus Diver Sport',
    brandName: 'Oceanicus',
    strapType: 'سیلیکون',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و مدرن',
    image: watchSportModernImg,
    gallery: [watchSportModernImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ساعت مدرن با زه چرخان ذغالی، عقربه‌های شب‌تاب خوانا و بند سیلیکونی بافت‌دار مقاوم در برابر رطوبت.',
    fullDescription:
      'طراحی اسپرت و خوانایی بالای صفحه تیره، این مدل را برای استفاده پرتحرک روزانه، سفر و استایل کژوال مناسب می‌کند. اعداد، قیمت و مقاومت آب جهت نمایش قالب فروشگاه تنظیم شده‌اند.',
    variants: [
      {
        id: 'diver-black-43',
        label: 'ذغالی مشکی · ۴۳ میلی‌متر',
        colorName: 'مشکی و ذغالی',
        colorHex: '#0f172a',
        optionGroupLabel: 'نوع بند',
        optionValue: '43mm · سیلیکون مشکی',
        price: 5750000,
        originalPrice: 6400000,
        stock: 8,
        image: watchSportModernImg,
      },
      {
        id: 'diver-navy-43',
        label: 'سرمه‌ای عمیق · ۴۳ میلی‌متر',
        colorName: 'سرمه‌ای',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'نوع بند',
        optionValue: '43mm · سیلیکون سرمه‌ای',
        price: 5890000,
        stock: 5,
        image: watchSportModernImg,
      },
    ],
    specs: [
      { label: 'سبک طراحی', value: 'اسپرت مدرن / دایور' },
      { label: 'قطر قاب', value: '۴۳ میلی‌متر' },
      { label: 'نوع بند', value: 'سیلیکون فشرده ضدتعریق با بافت لوزی' },
      { label: 'خوانایی در تاریکی', value: 'عقربه و ایندکس‌های با پوشش شب‌تاب (نمونه)' },
      { label: 'زه دور صفحه', value: 'مدرج یک‌طرفه' },
    ],
    faqs: [
      {
        question: 'آیا بند سیلیکونی در تماس با آب و تعریق تغییر رنگ می‌دهد؟',
        answer: 'در طراحی بندهای سیلیکونی باکیفیت، پس از شست‌وشو با آب ملایم و خشک‌کردن، انعطاف و رنگ خود را حفظ می‌کنند.',
      },
    ],
  },
  {
    id: 'elimah-set-accessories-navy',
    title: 'ست اکسسوری دستبند استیل و بند چرم سرمه‌ای',
    englishModel: 'Elimah Select Trio',
    brandName: 'Elimah Select',
    strapType: 'چرم',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و بند',
    image: accessoryWatchSetImg,
    gallery: [accessoryWatchSetImg, accessoryGiftBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'مجموعه تکمیلی شامل دستبند بنگل نقره‌ای، بند چرم سرمه‌ای ۲۲ میلی‌متری و دستبند ظریف نگین‌دار.',
    fullDescription:
      'اکسسوری‌های هماهنگ کنار ساعت مچی جلوه استایل شما را دوچندان می‌کنند. این پک نمایشی برای تکمیل ست‌های ساعت زنانه و مردانه الیماه اکسسوری در نظر گرفته شده است.',
    variants: [
      {
        id: 'acc-trio-navy',
        label: 'پک کامل سرمه‌ای و نقره‌ای',
        colorName: 'سرمه‌ای و نقره‌ای',
        colorHex: '#1e2b8f',
        optionGroupLabel: 'عرض بند چرم',
        optionValue: '20mm + پک دستبند',
        price: 2450000,
        originalPrice: 2890000,
        stock: 15,
        image: accessoryWatchSetImg,
      },
      {
        id: 'acc-trio-22',
        label: 'پک کامل با بند ۲۲ میلی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'عرض بند چرم',
        optionValue: '22mm + پک دستبند',
        price: 2450000,
        stock: 10,
        image: accessoryWatchSetImg,
      },
    ],
    specs: [
      { label: 'اقلام داخل پک', value: '۱ بند چرم، ۱ بنگل استیل، ۱ دستبند ظریف' },
      { label: 'جنس فلزات', value: 'استیل صیقلی نقره‌ای (نمونه نمایشی)' },
      { label: 'عرض اتصال بند', value: '۲۰ یا ۲۲ میلی‌متر با پین استاندارد' },
      { label: 'مناسب برای', value: 'ست کردن کنار ساعت‌های کلاسیک و رسمی' },
    ],
    faqs: [
      {
        question: 'چطور عرض مناسب بند را برای ساعت خودم انتخاب کنم؟',
        answer: 'فاصله داخلی بین دو پایه بند (Lug Width) ساعت را با خط‌کش بر حسب میلی‌متر اندازه‌گیری کنید.',
      },
    ],
  },
  {
    id: 'elimah-women-rosegold-slim',
    title: 'ساعت مچی زنانه مینیمال قاب رزگلد بند چرم کرم',
    englishModel: 'Lumière Rose Slim',
    brandName: 'Lumière',
    strapType: 'چرم',
    categoryId: 'women',
    categoryLabel: 'ساعت مچی زنانه',
    image: watchWomenRosegoldSvg,
    gallery: [watchWomenRosegoldSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ساعت باریک و سبک زنانه با رنگ رزگلد ملایم و بند چرم کرم لطیف مناسب استایل روزمره و رسمی.',
    fullDescription:
      'سادگی خطوط و تناسب ظریف عقربه‌ها در این مدل، آن را به یک انتخاب همیشگی برای علاقه‌مندان به اکسسوری‌های مینیمال تبدیل می‌کند.',
    variants: [
      {
        id: 'rose-cream-28',
        label: 'رزگلد و کرم · ۲۸ میلی‌متر',
        colorName: 'رزگلد',
        colorHex: '#d4957e',
        optionGroupLabel: 'سایز قاب',
        optionValue: '28mm · بند کرم',
        price: 3650000,
        originalPrice: 4100000,
        stock: 9,
        image: watchWomenRosegoldSvg,
      },
      {
        id: 'rose-cream-32',
        label: 'رزگلد و کرم · ۳۲ میلی‌متر',
        colorName: 'کرم روشن',
        colorHex: '#e6d5c7',
        optionGroupLabel: 'سایز قاب',
        optionValue: '32mm · بند کرم',
        price: 3850000,
        stock: 6,
        image: watchWomenRosegoldSvg,
      },
    ],
    specs: [
      { label: 'رنگ قاب', value: 'رزگلد براق' },
      { label: 'جنس بند', value: 'چرم نرم دوخت‌دار کرم' },
      { label: 'ضخامت قاب', value: '۷ میلی‌متر (فوق‌باریک)' },
      { label: 'نوع نمایش', value: 'آنالوگ دوعقربه‌ای' },
    ],
    faqs: [],
  },
  {
    id: 'elimah-men-classic-silver',
    title: 'ساعت مچی مردانه کلاسیک رسمی صفحه سفید بند استیل',
    englishModel: 'Atelier Classic Silver',
    brandName: 'Atelier',
    strapType: 'استیل',
    categoryId: 'men',
    categoryLabel: 'ساعت مچی مردانه',
    image: watchMenClassicSilverSvg,
    gallery: [watchMenClassicSilverSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'ساعت رسمی مردانه با صفحه سفید روشن، عقربه‌های سرمه‌ای، تاریخ‌شمار و بند استیل چندتکه.',
    fullDescription:
      'یک ساعت کلاسیک بدون شلوغی اضافه که به‌راحتی با کت‌وشلوار سرمه‌ای، خاکستری و پوشش روزمره نیمه‌رسمی ست می‌شود.',
    variants: [
      {
        id: 'classic-silver-40',
        label: 'استیل نقره‌ای · صفحه سفید',
        colorName: 'نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز قاب',
        optionValue: '40mm · بند استیل',
        price: 4950000,
        originalPrice: 5450000,
        stock: 11,
        image: watchMenClassicSilverSvg,
      },
    ],
    specs: [
      { label: 'قطر قاب', value: '۴۰ میلی‌متر' },
      { label: 'رنگ صفحه', value: 'سفید مات با ایندکس سرمه‌ای' },
      { label: 'جنس بند', value: 'استیل ضدزنگ با قفل پروانه‌ای' },
      { label: 'ویژگی', value: 'نمایشگر تاریخ روی عدد ۳' },
    ],
    faqs: [],
  },
  {
    id: 'elimah-couple-leather-classic',
    title: 'ست ساعت مچی کلاسیک زوجین بند چرم قهوه‌ای',
    englishModel: 'Aurora Heritage Couple',
    brandName: 'Aurora',
    strapType: 'چرم',
    categoryId: 'couple',
    categoryLabel: 'ساعت‌های ست',
    image: watchCoupleLeatherSvg,
    gallery: [watchCoupleLeatherSvg, accessoryGiftBoxSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست ساعت زنانه و مردانه با تضاد دلنشین صفحه سرمه‌ای شب و بند چرم قهوه‌ای کلاسیک.',
    fullDescription:
      'ترکیب سرمه‌ای و قهوه‌ای یکی از اصیل‌ترین هارمونی‌های رنگ در دنیای ساعت مچی است؛ این ست نمونه برای نمایش گزینه هدیه کلاسیک در الیماه اکسسوری قرار گرفته است.',
    variants: [
      {
        id: 'couple-brown-std',
        label: 'ست ۴۰ و ۳۲ میلی‌متر · چرم قهوه‌ای',
        colorName: 'قهوه‌ای',
        colorHex: '#6b4423',
        optionGroupLabel: 'ترکیب',
        optionValue: '40mm + 32mm · چرم قهوه‌ای',
        price: 7600000,
        originalPrice: 8300000,
        stock: 6,
        image: watchCoupleLeatherSvg,
      },
    ],
    specs: [
      { label: 'رنگ صفحه', value: 'سرمه‌ای عمیق' },
      { label: 'جنس بند', value: 'چرم قهوه‌ای دوخت‌دار' },
      { label: 'قطر قاب‌ها', value: 'مردانه ۴۰ میلی‌متر / زنانه ۳۲ میلی‌متر' },
      { label: 'موتور', value: 'کوارتز آنالوگ (نمونه)' },
    ],
    faqs: [],
  },
  {
    id: 'elimah-sport-chronograph-black',
    title: 'ساعت مچی مدرن اسپرت تمام‌مشکی مات',
    englishModel: 'Oceanicus Stealth Matte',
    brandName: 'Oceanicus',
    strapType: 'استیل',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و مدرن',
    image: watchModernMatteBlackSvg,
    gallery: [watchModernMatteBlackSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ظاهر مدرن تمام‌مشکی با سه‌موتور تزئینی، بند فلزی مات و عقربه ثانیه‌شمار آبی آسمانی.',
    fullDescription:
      'برای طرفداران استایل مونوکروم و مدرن، این مدل تمام‌مشکی در کنار یک نکته رنگی ظریف روی ثانیه‌شمار، ترکیبی متمایز می‌سازد.',
    variants: [
      {
        id: 'stealth-black-42',
        label: 'مشکی مات · ۴۲ میلی‌متر',
        colorName: 'مشکی مات',
        colorHex: '#0f172a',
        optionGroupLabel: 'سایز قاب',
        optionValue: '42mm · استیل مشکی مات',
        price: 5350000,
        stock: 8,
        image: watchModernMatteBlackSvg,
      },
    ],
    specs: [
      { label: 'پوشش بدنه', value: 'مشکی مات (نمونه نمایشی)' },
      { label: 'قطر قاب', value: '۴۲ میلی‌متر' },
      { label: 'جنس بند', value: 'استیل مشکی مات' },
      { label: 'سبک', value: 'مدرن / اسپرت شهری' },
    ],
    faqs: [],
  },
  {
    id: 'elimah-gift-box-velvet',
    title: 'جعبه هدیه مخملی سرمه‌ای نگه‌دارنده ساعت دوتایی',
    englishModel: 'Elimah Velvet Gift Box',
    brandName: 'Elimah Select',
    strapType: 'اکسسوری',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و بند',
    image: accessoryGiftBoxSvg,
    gallery: [accessoryGiftBoxSvg],
    hasVariants: false,
    shortDescription:
      'جعبه هدیه سرمه‌ای با دو بالشتک نرم و قفل نقره‌ای مناسب ساعت‌های ست و نگهداری اکسسوری.',
    fullDescription:
      'انتخاب یک جعبه شیک تجربه هدیه‌دادن را تکمیل می‌کند. داخل جعبه دو بالشتک لطیف برای محافظت از ساعت در برابر خط‌وخش قرار دارد.',
    variants: [
      {
        id: 'box-velvet-dual',
        label: 'سرمه‌ای شب · ظرفیت ۲ ساعت',
        colorName: 'سرمه‌ای شب',
        colorHex: '#0b1259',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'دوتایی (مناسب ست زوجین)',
        price: 690000,
        originalPrice: 850000,
        stock: 18,
        image: accessoryGiftBoxSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت نگهداری', value: '۲ عدد ساعت مچی یا ۱ ساعت و دستبند' },
      { label: 'رنگ بدنه', value: 'سرمه‌ای شب (هماهنگ با هویت الیماه)' },
      { label: 'آستر داخلی', value: 'مخمل نرم محافظ' },
      { label: 'کاربرد', value: 'هدیه و نظم‌دهی روزمره' },
    ],
    faqs: [],
  },
];

export const AVAILABLE_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brandName)));
export const AVAILABLE_STRAP_TYPES: StrapType[] = ['استیل', 'چرم', 'حصیری', 'سیلیکون', 'اکسسوری'];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
