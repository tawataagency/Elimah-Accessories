import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Watch, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import {
  PRODUCTS,
  AVAILABLE_BRANDS,
  AVAILABLE_STRAP_TYPES,
  type StrapType,
} from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import watchCoupleSetImg from '../assets/images/watch_couple_set_1797751646720.jpg';

type PriceFilterId = 'all' | 'under3' | '3to6' | '6to9' | 'over9';

const PRICE_OPTIONS: { id: PriceFilterId; label: string }[] = [
  { id: 'all', label: 'همه قیمت‌ها' },
  { id: 'under3', label: 'تا ۳ میلیون تومان' },
  { id: '3to6', label: '۳ تا ۶ میلیون تومان' },
  { id: '6to9', label: '۶ تا ۹ میلیون تومان' },
  { id: 'over9', label: 'بالای ۹ میلیون تومان' },
];

const COLOR_FILTERS: { id: string; label: string; hex: string }[] = [
  { id: 'all', label: 'همه رنگ‌ها', hex: '' },
  { id: 'سرمه‌ای', label: 'سرمه‌ای', hex: '#0b1259' },
  { id: 'نقره‌ای', label: 'نقره‌ای', hex: '#cbd5e1' },
  { id: 'رزگلد', label: 'رزگلد', hex: '#d4957e' },
  { id: 'مشکی', label: 'مشکی', hex: '#0f172a' },
  { id: 'قهوه‌ای', label: 'قهوه‌ای', hex: '#6b4423' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();

  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStrap, setSelectedStrap] = useState<StrapType | 'all'>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<PriceFilterId>('all');
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedBrand !== 'all' ||
    selectedStrap !== 'all' ||
    selectedColor !== 'all' ||
    selectedPrice !== 'all';

  const resetAllFilters = () => {
    setActiveCategory('all');
    setSelectedBrand('all');
    setSelectedStrap('all');
    setSelectedColor('all');
    setSelectedPrice('all');
  };

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.categoryId !== activeCategory) {
        return false;
      }
      if (selectedBrand !== 'all' && product.brandName !== selectedBrand) {
        return false;
      }
      if (selectedStrap !== 'all' && product.strapType !== selectedStrap) {
        return false;
      }
      if (
        selectedColor !== 'all' &&
        !product.variants.some((v) => v.colorName.includes(selectedColor))
      ) {
        return false;
      }
      if (selectedPrice !== 'all') {
        const minPrice = Math.min(...product.variants.map((v) => v.price));
        if (selectedPrice === 'under3' && minPrice >= 3000000) return false;
        if (selectedPrice === '3to6' && (minPrice < 3000000 || minPrice > 6000000)) return false;
        if (selectedPrice === '6to9' && (minPrice <= 6000000 || minPrice > 9000000)) return false;
        if (selectedPrice === 'over9' && minPrice <= 9000000) return false;
      }
      return true;
    });
  }, [activeCategory, selectedBrand, selectedStrap, selectedColor, selectedPrice]);

  const womenAndCoupleShowcase = useMemo(
    () => PRODUCTS.filter((p) => p.categoryId === 'women' || p.categoryId === 'couple'),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Dark Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-white pt-10 pb-10 sm:pb-12"
      >
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-indigo-200/80 mt-1">
              منتخب ساعت‌های زنانه، مردانه، ست و اکسسوری با قیمت و موجودی نمونه
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                resetAllFilters();
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-indigo-100 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-white text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[72%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-indigo-200">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200/90 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/95 group-hover:text-white">
                  <span>مشاهده مدل‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#f5f6fa] p-2 shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card, Category Tabs & Watch Attribute Filters */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`محصولات ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} کالا`}
            actionLabel={hasActiveFilters ? 'حذف فیلترها' : 'نمایش همه'}
            onAction={resetAllFilters}
          />

          {/* Interactive Category Filter Bar + Filter Drawer Toggle */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 flex-1">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[var(--brand-dark)] text-white border-[var(--brand-dark)] shadow-xs'
                        : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
                showFilters || hasActiveFilters
                  ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border-[var(--brand-primary)]/40'
                  : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/40'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>فیلتر دقیق</span>
            </button>
          </div>

          {/* Expandable Brand, Price, Color & Strap Type Filters */}
          {showFilters && (
            <div className="mb-5 p-4 rounded-2xl bg-[var(--brand-surface)] border border-[var(--brand-border)] shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Brand */}
              <div>
                <label className="block text-[11px] font-bold text-[var(--brand-muted)] mb-1.5">
                  برند نمونه
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-background)] text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)]"
                >
                  <option value="all">همه برندها</option>
                  {AVAILABLE_BRANDS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Strap Type */}
              <div>
                <label className="block text-[11px] font-bold text-[var(--brand-muted)] mb-1.5">
                  نوع بند / دسته‌بندی
                </label>
                <select
                  value={selectedStrap}
                  onChange={(e) => setSelectedStrap(e.target.value as StrapType | 'all')}
                  className="w-full h-10 px-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-background)] text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)]"
                >
                  <option value="all">همه نوع بند</option>
                  {AVAILABLE_STRAP_TYPES.map((strap) => (
                    <option key={strap} value={strap}>
                      {strap}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-[11px] font-bold text-[var(--brand-muted)] mb-1.5">
                  محدوده قیمت
                </label>
                <select
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value as PriceFilterId)}
                  className="w-full h-10 px-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-background)] text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)]"
                >
                  {PRICE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Swatches */}
              <div>
                <span className="block text-[11px] font-bold text-[var(--brand-muted)] mb-1.5">
                  رنگ صفحه / بدنه
                </span>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {COLOR_FILTERS.map((color) => {
                    const active = selectedColor === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColor(color.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] font-bold'
                            : 'border-[var(--brand-border)] bg-[var(--brand-background)] text-[var(--brand-text)] hover:border-slate-400'
                        }`}
                      >
                        {color.hex && (
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                        )}
                        <span>{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasActiveFilters && (
                <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-2 border-t border-[var(--brand-border)]">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary-soft)] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>پاک کردن همه فیلترها</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {filteredCatalog.length === 0 ? (
            <div className="bg-[var(--brand-surface)] rounded-2xl border border-dashed border-[var(--brand-border)] p-8 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                محصولی با فیلترهای انتخاب‌شده پیدا نشد
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-1">
                برای مشاهده همه ساعت‌ها و اکسسوری‌ها، فیلترها را بازنشانی کنید.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>نمایش همه محصولات</span>
              </button>
            </div>
          ) : (
            <HorizontalProductCarousel
              products={filteredCatalog}
              promoBanner={
                <button
                  type="button"
                  onClick={() => navigate('/product/elimah-couple-midnight-steel')}
                  className="w-full rounded-[22px] bg-gradient-to-b from-[#0b1259] via-[#131d73] to-[#060926] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                      <Watch className="w-6 h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      کالکشن منتخب {BRAND.persianName}
                    </h3>
                    <p className="text-[11px] text-indigo-100 leading-relaxed">
                      ساعت‌های کلاسیک، مدرن و ست‌های خاص برای استایل ماندگار
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[var(--brand-dark)] text-xs font-bold">
                    <span>مشاهده ست زوجین</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              }
            />
          )}
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#070b33] via-[#0b1259] to-[#1e2b8f] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-semibold text-indigo-200">
                پیشنهاد ویژه هدیه · {BRAND.persianName}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                ست ساعت‌های زوجین با طراحی سرمه‌ای و نقره‌ای
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed">
                انتخابی هماهنگ و اصیل برای مناسبت‌ها، سالگردها و تکمیل استایل دو نفره با امکان افزودن جعبه مخملی هدیه
              </p>
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/elimah-couple-midnight-steel')}
                  className="px-4 py-2 rounded-xl bg-white text-[var(--brand-dark)] hover:bg-indigo-50 text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده ست سرمه‌ای
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('couple');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  همه ساعت‌های ست
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-[#f5f6fa] p-3 shadow-xl shrink-0">
              <img
                src={watchCoupleSetImg}
                alt="ست ساعت مچی زوجین الیماه اکسسوری"
                loading="lazy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Women & Couple Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#f5f6fa] p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="ساعت‌های زنانه و ست‌های زوجین"
              subtitle="مدل‌های ظریف، صفحه صدفی و کلاسیک"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('women');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={womenAndCoupleShowcase} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Collections Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
