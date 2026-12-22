import { useRef, useState, useCallback, useEffect, type MouseEvent } from 'react';
import {
  Heart,
  BadgeCheck,
  ArrowRight,
  ShoppingCart,
  Check,
  X,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { FeaturedDroneItem, SparePartItem } from '../data/storeData';

interface FeaturedDronesSectionProps {
  drones: FeaturedDroneItem[];
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}

export function FeaturedDronesSection({ drones, onAddToCart }: FeaturedDronesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [addedId, setAddedId] = useState<string | null>(null);
  const [detailDrone, setDetailDrone] = useState<FeaturedDroneItem | null>(null);

  // Mobile-first: gently scrolling centers a card & immediately reveals its transparent spec overlay
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 10) return;
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      const cRect = el.getBoundingClientRect();
      const centerX = cRect.left + cRect.width / 2;
      let bestId: string | null = null;
      let bestDist = Infinity;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = drones[i]?.id ?? null;
        }
      });

      if (bestId) setActiveId(bestId);
    });
  }, [drones]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      setActiveId(drones[0]?.id ?? null);
    }
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [drones]);

  const toggleLike = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBuy = (drone: FeaturedDroneItem, e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onAddToCart(
      {
        id: drone.id,
        name: `${drone.brand} ${drone.name}`,
        sku: drone.payload,
        price: drone.price,
        stock: 'In stock',
        category: 'Agri Drone',
        iconType: 'drone',
      },
      e.currentTarget,
    );
    setAddedId(drone.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === drone.id ? null : curr));
    }, 1350);
  };

  const handleTouchScrub = (e: React.TouchEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth > el.clientWidth + 10) return;
    const t = e.touches[0];
    if (!t) return;
    const hit = document
      .elementFromPoint(t.clientX, t.clientY)
      ?.closest('[data-drone-id]') as HTMLElement | null;
    if (hit?.dataset.droneId) {
      setActiveId(hit.dataset.droneId);
    }
  };

  return (
    <section id="featured-drones" className="w-full scroll-mt-20">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#0f1012]">
            Featured drones
          </h2>
          <p className="text-xs text-[#6b7280] mt-0.5 lg:hidden">
            Touch or scroll any drone to view transparent specs
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDetailDrone(drones[0])}
          className="text-sm font-semibold text-[#0f1012] hover:text-[#52525b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          View all
        </button>
      </div>

      {/* Horizontal smooth snap carousel on mobile, clean 4-column grid on desktop */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onTouchMove={handleTouchScrub}
        onMouseLeave={() => {
          if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
            setActiveId(null);
          }
        }}
        className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory scroll-smooth pt-2 pb-4 -mx-1 px-1"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {drones.map((drone, idx) => {
          const isHudOpen = activeId === drone.id;
          const isLiked = likedIds.has(drone.id);
          const isAdded = addedId === drone.id;

          return (
            <article
              key={drone.id}
              data-drone-id={drone.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => setActiveId(drone.id)}
              onTouchStart={() => setActiveId(drone.id)}
              onClick={() => setDetailDrone(drone)}
              className={`group relative shrink-0 w-[82vw] sm:w-[320px] lg:w-auto snap-center rounded-[24px] bg-white/90 backdrop-blur-xl border transition-all duration-300 flex flex-col overflow-hidden cursor-pointer ${
                isHudOpen
                  ? 'border-[#0f1012]/25 shadow-[0_22px_48px_-18px_rgba(15,16,18,0.22)] -translate-y-1'
                  : 'border-black/[0.07] shadow-[0_8px_28px_-16px_rgba(15,16,18,0.12)] hover:border-black/20'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              {/* Soft airy pearl-studio surface so drone stays vivid and crisp */}
              <div className="relative aspect-[4/3] bg-gradient-to-b from-[#f3f4f6] to-[#fafafb] overflow-hidden p-3 flex items-center justify-center">
                <img
                  src={drone.image}
                  alt={`${drone.brand} ${drone.name}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-500 ${
                    isHudOpen ? 'scale-[1.03]' : 'group-hover:scale-105'
                  } ${
                    drone.id === 'feat-shankar' || drone.id === 'feat-subo'
                      ? 'object-cover rounded-xl'
                      : 'object-contain mix-blend-multiply'
                  }`}
                />

                {/* Wishlist button */}
                <button
                  type="button"
                  onClick={(e) => toggleLike(drone.id, e)}
                  aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md hover:bg-white border border-black/[0.07] shadow-sm flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isLiked ? 'fill-[#0f1012] text-[#0f1012]' : 'text-[#52525b]'
                    }`}
                  />
                </button>

                {/* Ultra-Transparent Frosted Glass HUD with crisp emerald-green text so both drone & specs read vividly */}
                {isHudOpen && (
                  <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-2.5 animate-hud-in">
                    {/* Top airy translucent strip */}
                    <div className="w-[82%] space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/62 backdrop-blur-[6px] border border-emerald-600/25 shadow-sm text-[10.5px] leading-none">
                        <span className="font-bold text-[#047857]">Origin:</span>
                        <span className="font-semibold text-[#065f46]">{drone.manufactured}</span>
                      </div>
                      <div className="block max-w-full rounded-xl bg-white/54 backdrop-blur-[5px] border border-emerald-600/20 px-2.5 py-1.5 text-[10.5px] leading-snug text-[#047857] shadow-sm">
                        <span className="font-bold text-[#047857]">{drone.droneType}</span>
                        <span className="mx-1 text-emerald-700/40">·</span>
                        <span className="font-medium text-[#065f46]">{drone.motorType}</span>
                      </div>
                    </div>

                    {/* Transparent center window leaves the entire drone clearly unobstructed */}

                    {/* Bottom airy frosted glass spec bar */}
                    <div className="rounded-xl bg-white/66 backdrop-blur-[8px] border border-emerald-600/25 shadow-sm px-2.5 py-2 flex items-center justify-between gap-2 text-[10.5px] text-[#047857]">
                      <div className="min-w-0">
                        <div className="text-[9.5px] text-[#059669] font-medium leading-none">Payload</div>
                        <div className="font-mono font-bold tabular-nums mt-0.5 truncate text-[#065f46]">
                          {drone.payload}
                        </div>
                      </div>
                      <div className="w-px h-5 bg-emerald-700/20 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[9.5px] text-[#059669] font-medium leading-none">Flight</div>
                        <div className="font-mono font-bold tabular-nums mt-0.5 whitespace-nowrap text-[#065f46]">
                          {drone.flightTime}
                        </div>
                      </div>
                      <div className="w-px h-5 bg-emerald-700/20 shrink-0" />
                      <div className="shrink-0 text-right">
                        <div className="text-[9.5px] text-[#059669] font-medium leading-none">Rating</div>
                        <div className="font-mono font-bold mt-0.5 text-[#065f46]">{drone.waterproof}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-semibold tracking-[0.04em] text-[#52525b]">
                      {drone.brand}
                    </span>
                    {drone.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525b]">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#0f1012]" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-[17px] font-bold text-[#0f1012] leading-tight truncate tracking-[-0.02em]">
                    {drone.name}
                  </h3>
                  <p className="text-[11px] font-mono text-[#71717a] mt-0.5 truncate">
                    {drone.subtitle}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-black/[0.06] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-mono font-semibold text-[#0f1012] tabular-nums">
                      {drone.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailDrone(drone);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f4f4f5] hover:bg-[#e4e4e7] active:scale-95 text-[#0f1012] text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer border border-black/[0.05]"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleBuy(drone, e)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                      isAdded
                        ? 'bg-[#27272a] text-white'
                        : 'bg-[#0f1012] hover:bg-[#27272a] text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Flying to Cart…</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Chat-Style Drone Spec & Quick Inquiry Modal / Mobile Bottom Sheet */}
      {detailDrone && (
        <DroneChatModal
          drone={detailDrone}
          onClose={() => setDetailDrone(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
}

function DroneChatModal({
  drone,
  onClose,
  onAddToCart,
}: {
  drone: FeaturedDroneItem;
  onClose: () => void;
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text: `${drone.brand} ${drone.name} — manufactured in ${drone.manufactured}. ${drone.summary}`,
    },
    {
      from: 'bot',
      text: `Key specs: ${drone.droneType}, ${drone.motorType}, ${drone.payload} payload, ${drone.flightTime} flight time (${drone.waterproof}).`,
    },
  ]);
  const [added, setAdded] = useState(false);

  const sendQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const match = drone.faq.find((f) =>
      trimmed.toLowerCase().includes(f.q.split(' ')[2]?.toLowerCase() ?? ''),
    );
    const reply = match
      ? match.a
      : `Our Hyderabad & Warangal specialists will share the full ${drone.name} datasheet and demo schedule shortly. Payload: ${drone.payload}, Coverage: ${drone.coverage}.`;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }, { from: 'bot', text: reply }]);
    setQuestion('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/45 backdrop-blur-sm animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[26px] bg-white/95 backdrop-blur-2xl shadow-2xl border border-black/[0.08] overflow-hidden max-h-[90vh] flex flex-col animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimalist monochrome header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-white border-b border-black/[0.06]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#f4f4f5] border border-black/[0.06] p-1 shrink-0 flex items-center justify-center">
              <img
                src={drone.image}
                alt={drone.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-[#71717a] font-medium">
                <MessageSquare className="w-3.5 h-3.5 text-[#0f1012]" />
                <span>{drone.brand} Spec Desk</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#0f1012] truncate">
                {drone.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drone details"
            className="w-8 h-8 rounded-full bg-[#f4f4f5] hover:bg-[#e4e4e7] flex items-center justify-center text-[#0f1012] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f7f7f8]">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                m.from === 'bot'
                  ? 'bg-white border border-black/[0.06] text-[#18181b] rounded-tl-sm shadow-sm'
                  : 'ml-auto bg-[#0f1012] text-white rounded-tr-sm'
              }`}
            >
              {m.text}
            </div>
          ))}

          {/* Quick tap FAQ chips */}
          <div className="pt-1 flex flex-wrap gap-1.5">
            {drone.faq.map((f) => (
              <button
                key={f.q}
                type="button"
                onClick={() => sendQuestion(f.q)}
                className="text-left px-3 py-1.5 rounded-full bg-white hover:bg-[#e4e4e7] border border-black/[0.08] text-[#0f1012] text-[11px] font-medium transition-colors cursor-pointer"
              >
                {f.q}
              </button>
            ))}
          </div>
        </div>

        {/* Input & Add to Cart Footer */}
        <div className="p-4 bg-white border-t border-black/[0.06] space-y-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(question);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={`Ask about ${drone.name} specs…`}
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-[#f4f4f5] border border-transparent focus:bg-white focus:border-[#0f1012]/30 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-[#0f1012] text-white hover:bg-[#27272a] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <button
            type="button"
            onClick={(e) => {
              onAddToCart(
                {
                  id: drone.id,
                  name: `${drone.brand} ${drone.name}`,
                  sku: drone.payload,
                  price: drone.price,
                  stock: 'In stock',
                  category: 'Agri Drone',
                  iconType: 'drone',
                },
                e.currentTarget,
              );
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1200);
            }}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              added ? 'bg-[#27272a] text-white' : 'bg-[#0f1012] hover:bg-[#27272a] text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>
              {added ? 'Drone Delivering to Cart…' : `Add ${drone.name} · ${drone.priceLabel}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
