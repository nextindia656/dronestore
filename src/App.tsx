import { useRef, useState, useCallback, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  EXPLORE_CATEGORIES,
  SPOTLIGHT_PROGRAMS,
  FEATURED_DRONES,
  SHOP_BRANDS,
  type CategoryId,
  type SparePartItem,
  type SpotlightProgram,
} from './data/storeData';
import { CategoryIcon } from './components/CategoryIcons';
import { ExplodedPopout } from './components/ExplodedPopout';
import { SpotlightCarousel } from './components/SpotlightCarousel';
import { FeaturedDronesSection } from './components/FeaturedDronesSection';
import { ShopByBrandSection } from './components/ShopByBrandSection';
import { NewsUpdatesSection } from './components/NewsUpdatesSection';
import { TrainingModal } from './components/TrainingModal';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { FlyingDroneCart, type DroneFlightTask } from './components/FlyingDroneCart';

export default function App() {
  const [hoveredCategory, setHoveredCategory] = useState<CategoryId | null>(null);
  const [pinnedCategory, setPinnedCategory] = useState<CategoryId | null>(null);
  const [pointerPercent, setPointerPercent] = useState<number>(10);
  const [activeProgram, setActiveProgram] = useState<SpotlightProgram | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [flightTask, setFlightTask] = useState<DroneFlightTask | null>(null);
  const [cartPulseKey, setCartPulseKey] = useState<number>(0);

  const stripRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const pendingCartItemRef = useRef<Map<number, SparePartItem>>(new Map());
  const nextTaskIdRef = useRef<number>(1);
  const isTouchDeviceRef = useRef<boolean>(false);

  const activeCategory = pinnedCategory ?? hoveredCategory;

  useEffect(() => {
    isTouchDeviceRef.current =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    if (isTouchDeviceRef.current) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredCategory(null);
    }, 170);
  }, [clearCloseTimer]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [clearCloseTimer]);

  const computePointerForIndex = useCallback((index: number) => {
    const container = carouselRef.current;
    const card = cardRefs.current[index];
    if (container && card && container.clientWidth > 0) {
      const cRect = container.getBoundingClientRect();
      const kRect = card.getBoundingClientRect();
      const pct = ((kRect.left + kRect.width / 2 - cRect.left) / cRect.width) * 100;
      return Math.max(8, Math.min(92, pct));
    }
    const count = EXPLORE_CATEGORIES.length;
    return ((index + 0.5) / count) * 100;
  }, []);

  const activateCategorySmooth = useCallback(
    (id: CategoryId, index: number, pin = false) => {
      clearCloseTimer();
      setPointerPercent(computePointerForIndex(index));
      setHoveredCategory(id);
      if (pin) {
        setPinnedCategory(id);
      }
    },
    [clearCloseTimer, computePointerForIndex],
  );

  // Smooth mobile scroll auto-reveal: whichever icon is closest to the horizontal
  // center while swiping automatically activates and previews without needing a click!
  const handleCarouselScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;
    // Only run auto-scroll preview when carousel actually scrolls horizontally (mobile/tablet)
    if (container.scrollWidth <= container.clientWidth + 8) return;

    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
    }

    scrollRafRef.current = window.requestAnimationFrame(() => {
      const cRect = container.getBoundingClientRect();
      const centerX = cRect.left + cRect.width / 2;

      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width / 2 - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      const bestCat = EXPLORE_CATEGORIES[bestIdx];
      if (bestCat) {
        setPinnedCategory(null);
        setHoveredCategory(bestCat.id);
        setPointerPercent(computePointerForIndex(bestIdx));
      }
    });
  }, [computePointerForIndex]);

  // Subtle touch-drag scrubbing across icons so simply sliding a finger shows each preview
  const handleStripTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const container = carouselRef.current;
      // When laid out horizontally without overflow (desktop touchscreens), scrub directly under finger
      if (!container || container.scrollWidth > container.clientWidth + 8) return;
      const touch = e.touches[0];
      if (!touch) return;
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      const cardBtn = target?.closest('[data-category-index]') as HTMLElement | null;
      if (!cardBtn) return;
      const idx = Number(cardBtn.dataset.categoryIndex);
      const cat = EXPLORE_CATEGORIES[idx];
      if (cat) {
        activateCategorySmooth(cat.id, idx, false);
      }
    },
    [activateCategorySmooth],
  );

  // On initial load for mobile/touch screens, show the first category (Drones orbiting) smoothly
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    if (mq.matches) {
      setHoveredCategory('drones');
      window.setTimeout(() => {
        setPointerPercent(computePointerForIndex(0));
      }, 120);
    }
  }, [computePointerForIndex]);

  const handleCardEnter = (id: CategoryId, index: number) => {
    clearCloseTimer();
    setPointerPercent(computePointerForIndex(index));
    if (!pinnedCategory) {
      setHoveredCategory(id);
    } else if (pinnedCategory !== id) {
      setPinnedCategory(id);
    }
  };

  const handleCardClick = (id: CategoryId, index: number) => {
    clearCloseTimer();
    setPointerPercent(computePointerForIndex(index));

    // Smoothly scroll clicked card into center on mobile carousel
    const card = cardRefs.current[index];
    if (card && carouselRef.current && carouselRef.current.scrollWidth > carouselRef.current.clientWidth + 8) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    if (pinnedCategory === id) {
      setPinnedCategory(null);
      setHoveredCategory(null);
    } else {
      setPinnedCategory(id);
      setHoveredCategory(id);
    }
  };

  const scrollToCategoryMobile = (index: number) => {
    const cat = EXPLORE_CATEGORIES[index];
    const card = cardRefs.current[index];
    if (!cat) return;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    activateCategorySmooth(cat.id, index, false);
  };

  const handleNavJump = (id: CategoryId) => {
    const idx = EXPLORE_CATEGORIES.findIndex((c) => c.id === id);
    if (idx === -1) return;
    clearCloseTimer();
    setPointerPercent(computePointerForIndex(idx));
    setPinnedCategory(id);
    setHoveredCategory(id);
    const card = cardRefs.current[idx];
    if (card && carouselRef.current && carouselRef.current.scrollWidth > carouselRef.current.clientWidth + 8) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    stripRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const commitCartItem = useCallback((part: SparePartItem) => {
    setCartEntries((prev) => {
      const existing = prev.find((e) => e.item.id === part.id);
      if (existing) {
        return prev.map((e) => (e.item.id === part.id ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { item: part, qty: 1 }];
    });
    setCartPulseKey((k) => k + 1);
  }, []);

  // Launches the animated delivery drone from the clicked button right to the Cart button!
  const handleAddToCart = useCallback(
    (part: SparePartItem, sourceEl: HTMLElement | null) => {
      const cartRect = cartBtnRef.current?.getBoundingClientRect();
      if (!sourceEl || !cartRect) {
        commitCartItem(part);
        return;
      }

      const startRect = sourceEl.getBoundingClientRect();
      const id = nextTaskIdRef.current++;
      pendingCartItemRef.current.set(id, part);

      setFlightTask({
        id,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        endX: cartRect.left + cartRect.width / 2,
        endY: cartRect.top + cartRect.height / 2,
        label: part.name,
      });
    },
    [commitCartItem],
  );

  const handleDroneDeliver = useCallback(
    (taskId: number) => {
      const part = pendingCartItemRef.current.get(taskId);
      if (part) {
        pendingCartItemRef.current.delete(taskId);
        commitCartItem(part);
      }
    },
    [commitCartItem],
  );

  const handleDroneComplete = useCallback((taskId: number) => {
    setFlightTask((curr) => (curr && curr.id === taskId ? null : curr));
  }, []);

  const handleUpdateQty = (id: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0),
    );
  };

  const handleRemove = (id: string) => {
    setCartEntries((prev) => prev.filter((e) => e.item.id !== id));
  };

  const handleSelectRptoFromDeck = () => {
    setPinnedCategory(null);
    setHoveredCategory(null);
    document.getElementById('spotlight')?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalItems = cartEntries.reduce((sum, e) => sum + e.qty, 0);

  return (
    <div className="min-h-screen text-[#0f1012] flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-2xl border-b border-black/[0.06]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setPinnedCategory(null);
              setHoveredCategory(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-[21px] font-extrabold tracking-[-0.04em] text-[#0f1012] whitespace-nowrap shrink-0"
          >
            drone<span className="text-[#71717a] font-semibold">store</span>.
          </a>

          <nav
            aria-label="Primary categories"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => handleNavJump('drones')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Drones
            </button>
            <button
              type="button"
              onClick={() => handleNavJump('batteries')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Batteries
            </button>
            <button
              type="button"
              onClick={() => handleNavJump('rpto')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              RPTO
            </button>
            <button
              type="button"
              onClick={() => handleNavJump('service')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Service
            </button>
            <button
              type="button"
              onClick={() => handleNavJump('spares')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Spare Parts
            </button>
          </nav>

          <div className="relative shrink-0">
            <button
              ref={cartBtnRef}
              key={cartPulseKey}
              type="button"
              onClick={() => setCartOpen(true)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f1012] hover:bg-[#27272a] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_-6px_rgba(15,16,18,0.45)] ${
                cartPulseKey > 0 ? 'animate-cart-bounce' : ''
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {totalItems > 0 ? `Cart (${totalItems})` : 'Cart'}
              </span>
            </button>

            {cartPulseKey > 0 && (
              <span
                key={`pop-${cartPulseKey}`}
                className="pointer-events-none absolute -bottom-6 right-1 px-2 py-0.5 rounded-full bg-[#0f1012] text-white text-[10px] font-semibold shadow animate-toast-pop"
                aria-hidden="true"
              >
                +1 Added
              </span>
            )}
          </div>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 pt-7 pb-14 space-y-10"
      >
        {/* Explore Strip — Desktop hover + Mobile smooth swipe/touch auto-preview */}
        <section
          ref={stripRef}
          id="explore"
          className="scroll-mt-20"
          onMouseLeave={() => {
            if (!pinnedCategory) scheduleClose();
          }}
        >
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h1 className="font-display text-[24px] font-bold tracking-[-0.03em] text-[#0f1012]">
              Explore
            </h1>
            <p className="text-xs text-[#6b7280] hidden lg:block">
              Hover any icon to explore live previews
            </p>
            <p className="text-xs text-[#6b7280] lg:hidden">
              Swipe or touch any icon to preview
            </p>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            onTouchMove={handleStripTouchMove}
            className="flex lg:grid lg:grid-cols-6 gap-3 lg:gap-3.5 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory scroll-smooth px-1.5 pt-1.5 pb-2.5 -mx-1.5"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {EXPLORE_CATEGORIES.map((cat, idx) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-category-index={idx}
                  type="button"
                  onMouseEnter={() => handleCardEnter(cat.id, idx)}
                  onTouchStart={() => activateCategorySmooth(cat.id, idx, false)}
                  onFocus={() => handleCardEnter(cat.id, idx)}
                  onClick={() => handleCardClick(cat.id, idx)}
                  className={`group text-left shrink-0 w-[235px] sm:w-[250px] lg:w-auto snap-center flex items-center gap-3.5 p-3 rounded-[22px] border transition-all duration-200 cursor-pointer select-none min-w-0 ${
                    isActive
                      ? 'bg-white border-[#0f1012] shadow-[0_14px_30px_-14px_rgba(15,16,18,0.22)] -translate-y-0.5'
                      : 'bg-white/75 backdrop-blur-xl border-black/[0.07] hover:border-black/25 hover:bg-white'
                  }`}
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  aria-expanded={isActive}
                >
                  <div
                    className={`w-[56px] h-[56px] rounded-[16px] flex items-center justify-center shrink-0 transition-transform duration-300 border border-black/[0.04] ${
                      cat.iconBg === 'cream' ? 'bg-[#f4f4f5]' : 'bg-[#ececef]'
                    } ${isActive ? 'scale-105' : ''}`}
                  >
                    <CategoryIcon id={cat.id} active={isActive} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-[14px] font-bold text-[#0f1012] leading-tight truncate">
                      {cat.title}
                    </div>
                    <div className="text-[12px] text-[#6b7280] leading-snug mt-0.5 line-clamp-2">
                      {cat.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile/tablet smooth scroll indicator dots */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-2" aria-label="Category scroll position">
            {EXPLORE_CATEGORIES.map((cat, idx) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={`dot-${cat.id}`}
                  type="button"
                  onClick={() => scrollToCategoryMobile(idx)}
                  aria-label={`Show ${cat.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-6 bg-[#0f1012]' : 'w-1.5 bg-black/15'
                  }`}
                />
              );
            })}
          </div>

          {activeCategory && (
            <ExplodedPopout
              key={activeCategory}
              categoryId={activeCategory}
              pointerPercent={pointerPercent}
              isPinned={pinnedCategory === activeCategory}
              onTogglePin={() =>
                setPinnedCategory((curr) => (curr === activeCategory ? null : activeCategory))
              }
              onClose={() => {
                setPinnedCategory(null);
                setHoveredCategory(null);
              }}
              onAddToCart={handleAddToCart}
              onSelectRpto={handleSelectRptoFromDeck}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={() => {
                if (!pinnedCategory) scheduleClose();
              }}
            />
          )}
        </section>

        {/* Spotlight Banner Templates */}
        <SpotlightCarousel
          programs={SPOTLIGHT_PROGRAMS}
          onViewTraining={(program) => setActiveProgram(program)}
        />

        {/* Featured Drones (mobile touch/scroll instant HUD + chat details modal) */}
        <FeaturedDronesSection
          drones={FEATURED_DRONES}
          onAddToCart={handleAddToCart}
        />

        {/* Shop by Brand (touch/hover/scroll reveals transparent Our Stores India map) */}
        <ShopByBrandSection brands={SHOP_BRANDS} />

        {/* News & Updates (live CropWings webinar speakers, rolling India ecosystem counters, battery & Sakshi story) */}
        <NewsUpdatesSection />
      </main>

      {/* International Minimalist Dark Monochrome Footer */}
      <footer className="bg-[#0b0d10] text-white mt-6">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 font-display text-[22px] font-extrabold tracking-[-0.04em]">
              <span className="w-7 h-7 rounded-lg bg-white text-[#0b0d10] flex items-center justify-center text-sm font-black">
                d
              </span>
              <span>ronestore.</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed max-w-xs">
              India&apos;s marketplace for agricultural drones, smart batteries, and genuine spare parts — backed by CropWings drone spraying services.
            </p>
            <p className="text-[11px] text-white/45 leading-relaxed max-w-xs pt-1">
              Plot No 10, Sector-1, Huda Techno Enclave Rd, HUDA Techno Enclave, Madhapur, Hyderabad, Telangana 500081
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <div className="text-[10.5px] font-bold tracking-[0.12em] text-white uppercase">
              Buy Drones
            </div>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  type="button"
                  onClick={() => document.getElementById('featured-drones')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Agriculture Drones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavJump('compare')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Agriculture Drone Price in India
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <div className="text-[10.5px] font-bold tracking-[0.12em] text-white uppercase">
              Batteries
            </div>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavJump('batteries')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Drone Batteries
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <div className="text-[10.5px] font-bold tracking-[0.12em] text-white uppercase">
              Dronestore
            </div>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  type="button"
                  onClick={() => document.getElementById('news-updates')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavJump('service')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Service Centers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavJump('compare')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  EMI Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Categories
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <div className="text-[10.5px] font-bold tracking-[0.12em] text-white uppercase">
              Drone Spraying
            </div>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  type="button"
                  onClick={() => document.getElementById('spotlight')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Book drone spraying — CropWings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => document.getElementById('news-updates')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Drone spraying price per acre
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-white/45">
            <span>© 2026 Dronestore · Agricultural Drone Sales, Service &amp; DGCA RPTO Network</span>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              View Cart ({totalItems})
            </button>
          </div>
        </div>
      </footer>

      <TrainingModal program={activeProgram} onClose={() => setActiveProgram(null)} />

      <CartDrawer
        open={cartOpen}
        entries={cartEntries}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCartEntries([])}
      />

      {/* Flying Delivery Drone Overlay for Add-to-Cart */}
      <FlyingDroneCart
        task={flightTask}
        onDeliver={handleDroneDeliver}
        onComplete={handleDroneComplete}
      />
    </div>
  );
}
