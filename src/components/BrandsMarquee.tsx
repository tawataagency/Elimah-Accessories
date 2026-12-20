import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PARTNER_BRANDS_ROW_1, PARTNER_BRANDS_ROW_2, type PartnerBrand } from '../data/banners';
import { useStore } from '../context/StoreContext';

function BrandCard({ brand, isDuplicate = false }: { brand: PartnerBrand; isDuplicate?: boolean }) {
  return (
    <div
      aria-hidden={isDuplicate ? true : undefined}
      className="w-40 sm:w-48 h-24 sm:h-28 rounded-2xl bg-white text-[var(--brand-text)] px-4 flex flex-col items-center justify-center text-center shadow-sm shrink-0 select-none"
    >
      <span
        dir="ltr"
        className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900"
      >
        {brand.name}
      </span>
      <span className="text-[11px] text-slate-500 mt-1 line-clamp-1">{brand.subtitle}</span>
    </div>
  );
}

export function BrandsMarquee() {
  const { hasOpenOverlay } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisChange = () => {
      setIsTabActive(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  const shouldPause = !isVisible || !isTabActive || isHovered || hasOpenOverlay;

  const scrollToMagazine = () => {
    document.getElementById('magazine-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="برندها و کالکشن‌های ساعت مچی و اکسسوری"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative bg-[var(--brand-dark)] text-white pt-10 pb-14 overflow-hidden ${
        shouldPause ? 'marquee-paused' : ''
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-4 mb-7 text-center">
        <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
          کالکشن‌ها و سبک‌های برگزیده الیماه اکسسوری
        </h2>
      </div>

      {/* Marquee Container with Soft Edge Fade Masks */}
      <div className="relative space-y-4 overflow-hidden" dir="ltr">
        {/* Left & Right Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10 bg-gradient-to-r from-[var(--brand-dark)] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10 bg-gradient-to-l from-[var(--brand-dark)] to-transparent"
          aria-hidden="true"
        />

        {/* Row 1 */}
        <div className="flex w-max gap-4 animate-marquee-forward">
          {PARTNER_BRANDS_ROW_1.map((b) => (
            <BrandCard key={b.id} brand={b} />
          ))}
          {PARTNER_BRANDS_ROW_1.map((b) => (
            <BrandCard key={`${b.id}-clone`} brand={b} isDuplicate />
          ))}
        </div>

        {/* Row 2 (Opposite Direction) */}
        <div className="flex w-max gap-4 animate-marquee-reverse">
          {PARTNER_BRANDS_ROW_2.map((b) => (
            <BrandCard key={b.id} brand={b} />
          ))}
          {PARTNER_BRANDS_ROW_2.map((b) => (
            <BrandCard key={`${b.id}-clone`} brand={b} isDuplicate />
          ))}
        </div>
      </div>

      {/* Reference Curved Bottom White Transition Notch */}
      <div
        className="absolute bottom-0 inset-x-0 flex justify-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 44"
          className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0,44 L1440,44 L1440,0 C1100,0 920,0 820,0 C760,0 745,32 720,32 C695,32 680,0 620,0 C520,0 340,0 0,0 Z" />
        </svg>
      </div>
      <button
        type="button"
        onClick={scrollToMagazine}
        aria-label="رفتن به بخش مجله"
        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </section>
  );
}
