import { useState, useRef, useCallback, useEffect } from 'react';
import { MapPin, Phone, Clock, X, Store, Pin } from 'lucide-react';
import { IMAGES, type ShopBrandItem } from '../data/storeData';

interface ShopByBrandSectionProps {
  brands: ShopBrandItem[];
}

const getLabelPositionClass = (side: 'left' | 'right' | 'top' | 'bottom') => {
  switch (side) {
    case 'left':
      return 'top-1/2 -translate-y-1/2 right-full mr-2';
    case 'right':
      return 'top-1/2 -translate-y-1/2 left-full ml-2';
    case 'top':
      return 'bottom-full mb-1.5 left-1/2 -translate-x-1/2';
    case 'bottom':
      return 'top-full mt-1.5 left-1/2 -translate-x-1/2';
  }
};

export function ShopByBrandSection({ brands }: ShopByBrandSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [hoveredBrandId, setHoveredBrandId] = useState<string | null>(null);
  const [pinnedBrandId, setPinnedBrandId] = useState<string | null>(null);
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);

  const activeBrandId = pinnedBrandId ?? hoveredBrandId;
  const activeBrand = brands.find((b) => b.id === activeBrandId) ?? null;
  const activeStore =
    activeBrand?.stores.find((s) => s.id === selectedStoreId) ?? activeBrand?.stores[0] ?? null;
  const isPinned = activeBrandId !== null && pinnedBrandId === activeBrandId;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleAutoClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredBrandId(null);
    }, 180);
  }, [clearCloseTimer]);

  // Mobile-first: gently scrolling across brand cards previews that brand's stores map seamlessly
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 10) return;
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      const cRect = el.getBoundingClientRect();
      const centerX = cRect.left + cRect.width / 2;
      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });

      const found = brands[bestIdx];
      if (found && !pinnedBrandId) {
        setHoveredBrandId(found.id);
        setSelectedStoreId(found.stores[0]?.id ?? null);
      }
    });
  }, [brands, pinnedBrandId]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [clearCloseTimer]);

  const previewBrand = (brand: ShopBrandItem) => {
    clearCloseTimer();
    setHoveredBrandId(brand.id);
    if (pinnedBrandId && pinnedBrandId !== brand.id) {
      setPinnedBrandId(brand.id);
    }
    setSelectedStoreId(brand.stores[0]?.id ?? null);
  };

  const togglePin = () => {
    if (!activeBrandId) return;
    if (pinnedBrandId === activeBrandId) {
      setPinnedBrandId(null);
    } else {
      setPinnedBrandId(activeBrandId);
    }
  };

  const handleClosePinned = () => {
    clearCloseTimer();
    setPinnedBrandId(null);
    setHoveredBrandId(null);
  };

  const handleTouchEndCard = () => {
    // On mobile, lifting finger lets the preview gracefully fade away unless user pinned it
    if (!pinnedBrandId) {
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(() => {
        setHoveredBrandId(null);
      }, 2600);
    }
  };

  return (
    <section
      id="shop-by-brand"
      className="w-full scroll-mt-20"
      onMouseLeave={() => {
        if (!pinnedBrandId) scheduleAutoClose();
      }}
    >
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <div>
          <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#0f1012]">
            Shop by brand
          </h2>
          <p className="text-xs text-[#6b7280] mt-0.5">
            Hover or touch any brand to preview Our Stores on the map · moves away automatically
          </p>
        </div>
      </div>

      {/* Smooth Brand Cards Strip */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory scroll-smooth pt-1 pb-3 -mx-1 px-1"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {brands.map((brand, idx) => {
          const isActive = activeBrandId === brand.id;
          return (
            <button
              key={brand.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onMouseEnter={() => previewBrand(brand)}
              onTouchStart={() => previewBrand(brand)}
              onTouchEnd={handleTouchEndCard}
              onClick={() => {
                if (pinnedBrandId === brand.id) {
                  handleClosePinned();
                } else {
                  clearCloseTimer();
                  setPinnedBrandId(brand.id);
                  setHoveredBrandId(brand.id);
                  setSelectedStoreId(brand.stores[0]?.id ?? null);
                }
              }}
              className={`shrink-0 w-[200px] sm:w-[220px] lg:w-auto snap-center text-left rounded-[22px] border p-4 transition-all duration-250 cursor-pointer select-none ${
                isActive
                  ? 'bg-[#0f1012] border-[#0f1012] text-white shadow-[0_18px_36px_-14px_rgba(15,16,18,0.38)] -translate-y-0.5'
                  : 'bg-white/80 backdrop-blur-xl border-black/[0.07] hover:border-black/25 hover:bg-white text-[#0f1012]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${brand.accent} text-white font-display font-bold text-xs flex items-center justify-center shadow-sm ${
                    isActive ? 'ring-1 ring-white/25' : ''
                  }`}
                >
                  {brand.name.slice(0, 2)}
                </span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    isActive ? 'text-white/70' : 'text-[#71717a]'
                  }`}
                >
                  {brand.storeCount} Stores
                </span>
              </div>
              <div className="font-display text-base font-bold tracking-[-0.02em]">
                {brand.name}
              </div>
              <div
                className={`text-xs mt-0.5 truncate ${
                  isActive ? 'text-white/70' : 'text-[#6b7280]'
                }`}
              >
                {brand.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* Transparent Frosted Light Glass "Our Stores" India Map — ZERO gray box, auto-dismisses when cursor/finger leaves, X appears ONLY when pinned */}
      {activeBrand && activeStore && (
        <div
          onMouseEnter={clearCloseTimer}
          onMouseLeave={() => {
            if (!pinnedBrandId) scheduleAutoClose();
          }}
          className="mt-2 rounded-[28px] bg-white/72 backdrop-blur-2xl border border-black/[0.08] shadow-[0_28px_64px_-24px_rgba(15,16,18,0.2)] text-[#0f1012] overflow-hidden animate-hud-in"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-black/[0.06]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#0f1012]/[0.06] flex items-center justify-center text-[#0f1012] shrink-0">
                <Store className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm sm:text-base font-bold tracking-tight truncate">
                  Our Stores · {activeBrand.name}
                </h3>
                <p className="text-[11px] text-[#6b7280] font-mono tabular-nums">
                  {activeBrand.stores.length} Authorized Indian Branches
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={togglePin}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isPinned
                    ? 'bg-[#0f1012] text-white'
                    : 'bg-black/[0.05] hover:bg-black/[0.1] text-[#0f1012]'
                }`}
                title={isPinned ? 'Unpin stores map' : 'Pin stores map open'}
              >
                <Pin className="w-3.5 h-3.5" />
                <span>{isPinned ? 'Pinned' : 'Pin'}</span>
              </button>

              {/* Show close X button ONLY when pinned */}
              {isPinned && (
                <button
                  type="button"
                  onClick={handleClosePinned}
                  aria-label="Close pinned stores map"
                  className="w-8 h-8 rounded-full bg-black/[0.06] hover:bg-black/[0.12] flex items-center justify-center text-[#0f1012] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 items-center">
            {/* Left: Seamless Borderless Monochrome India Map (100% transparent background — white clips cleanly & multiplies away) */}
            <div className="lg:col-span-7 relative flex items-center justify-center p-2 bg-transparent">
              <div className="relative w-full max-w-[360px] aspect-[3/4] select-none bg-transparent">
                <img
                  src={IMAGES.indiaMap}
                  alt="India map showing brand store branches"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain pointer-events-none"
                  style={{
                    filter: 'grayscale(1) contrast(1.2) brightness(1.08)',
                    mixBlendMode: 'multiply',
                    opacity: 0.34,
                  }}
                />

                {/* Delicate curved monochrome network arcs from Hyderabad hub */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {activeBrand.stores.map((s) => {
                    if (s.id === 'hyderabad') return null;
                    const mx = (39 + s.px) / 2 - 4;
                    const my = (67 + s.py) / 2 - 5;
                    const isSel = s.id === activeStore.id;
                    return (
                      <path
                        key={`arc-${s.id}`}
                        d={`M 39 67 Q ${mx} ${my} ${s.px} ${s.py}`}
                        fill="none"
                        stroke={isSel ? '#0f1012' : '#52525b'}
                        strokeWidth={isSel ? '0.6' : '0.32'}
                        strokeDasharray="1.8 1.5"
                        opacity={isSel ? '0.9' : '0.45'}
                      />
                    );
                  })}
                </svg>

                {/* Crisp monochrome store pins with zero-overlap directional labels */}
                {activeBrand.stores.map((store, idx) => {
                  const isSel = store.id === activeStore.id;
                  return (
                    <button
                      key={store.id}
                      type="button"
                      onMouseEnter={() => setSelectedStoreId(store.id)}
                      onTouchStart={() => setSelectedStoreId(store.id)}
                      onClick={() => setSelectedStoreId(store.id)}
                      style={{
                        left: `${store.px}%`,
                        top: `${store.py}%`,
                        animationDelay: `${idx * 55}ms`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer animate-part-burst focus:outline-none"
                      aria-label={`${store.city} branch`}
                    >
                      {isSel && (
                        <span
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0f1012]/18 animate-radar"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative block rounded-full border-2 border-white shadow-[0_3px_10px_rgba(15,16,18,0.28)] transition-transform ${
                          isSel ? 'w-3.5 h-3.5 bg-[#0f1012] scale-125' : 'w-2.5 h-2.5 bg-[#52525b]'
                        }`}
                      />
                      <span
                        className={`absolute whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-semibold leading-none backdrop-blur-md transition-colors ${getLabelPositionClass(
                          store.labelSide,
                        )} ${
                          isSel
                            ? 'bg-[#0f1012] text-white shadow-sm'
                            : 'bg-white/85 text-[#27272a] border border-black/[0.08]'
                        }`}
                      >
                        {store.city}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Branch Address & Quick City Switcher */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="rounded-2xl bg-white/80 border border-black/[0.07] p-4 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs text-[#71717a] font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0f1012]" />
                  <span>{activeStore.state}</span>
                </div>
                <h4 className="font-display text-lg font-bold tracking-tight text-[#0f1012] mb-1">
                  {activeBrand.name} — {activeStore.city}
                </h4>
                <p className="text-xs text-[#52525b] leading-relaxed mb-3">
                  {activeStore.address}
                </p>
                <div className="space-y-1.5 pt-3 border-t border-black/[0.06] text-xs text-[#27272a] font-mono tabular-nums">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#0f1012]" />
                    <span>{activeStore.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#71717a]" />
                    <span>{activeStore.hours}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {activeBrand.stores.map((store) => {
                  const isSel = store.id === activeStore.id;
                  return (
                    <button
                      key={`btn-${store.id}`}
                      type="button"
                      onMouseEnter={() => setSelectedStoreId(store.id)}
                      onTouchStart={() => setSelectedStoreId(store.id)}
                      onClick={() => setSelectedStoreId(store.id)}
                      className={`px-3 py-2.5 rounded-xl text-left text-xs transition-all cursor-pointer border ${
                        isSel
                          ? 'bg-[#0f1012] text-white font-semibold border-[#0f1012]'
                          : 'bg-white/75 text-[#27272a] border-black/[0.06] hover:bg-white hover:border-black/20'
                      }`}
                    >
                      <div className="truncate">{store.city}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
