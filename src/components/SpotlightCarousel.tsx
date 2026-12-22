import { useRef, useState, useCallback, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  ChevronRightCircle,
  Weight,
  BatteryCharging,
  ShieldCheck,
  Users,
  Compass,
  Award,
} from 'lucide-react';
import type { SpotlightProgram } from '../data/storeData';

interface SpotlightCarouselProps {
  programs: SpotlightProgram[];
  onViewTraining: (program: SpotlightProgram) => void;
}

export function SpotlightCarousel({ programs, onViewTraining }: SpotlightCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const isTouchPointer = useCallback(() => {
    return typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      const containerRect = el.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;
      let best = 0;
      let bestDist = Infinity;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActiveIdx(best);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(540, el.clientWidth * 0.8),
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    setActiveIdx(index);
    card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section id="spotlight" className="w-full">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#0f1012]">
            In the spotlight
          </h2>
          <p className="text-xs text-[#6b7280] mt-0.5 sm:hidden">
            Tap any card to view full training details
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous spotlight"
            className="w-9 h-9 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-md text-[#0f1012] hover:bg-[#0f1012] hover:text-white active:scale-95 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next spotlight"
            className="w-9 h-9 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-md text-[#0f1012] hover:bg-[#0f1012] hover:text-white active:scale-95 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pt-1 pb-3 snap-x snap-mandatory scroll-smooth -mx-1 px-1"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {programs.map((program, idx) => {
          const isHovered = hoveredId === program.id;
          const isCurrent = activeIdx === idx;
          return (
            <article
              key={program.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                if (!isTouchPointer()) setHoveredId(program.id);
              }}
              onMouseLeave={() => {
                if (!isTouchPointer()) setHoveredId(null);
              }}
              onClick={() => onViewTraining(program)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onViewTraining(program);
                }
              }}
              className={`group relative snap-center sm:snap-start shrink-0 w-[86vw] sm:w-[540px] lg:w-[680px] h-[285px] sm:h-[320px] rounded-[24px] overflow-hidden cursor-pointer transition-all duration-300 select-none active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isHovered
                  ? 'shadow-[0_26px_54px_-18px_rgba(15,23,42,0.42)] -translate-y-1'
                  : isCurrent
                    ? 'shadow-[0_14px_34px_-16px_rgba(15,23,42,0.28)]'
                    : 'shadow-sm sm:opacity-100 opacity-95'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              aria-label={`View ${program.org} ${program.headline} details`}
            >
              {/* Background photography MUST be absolute so foreground text renders over it */}
              <img
                src={program.image}
                alt={`${program.org} — ${program.headline}`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Clean monochrome editorial scrims keep photography vivid and contrast crisp */}
              {program.overlayStyle === 'pavaman' && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f1012]/88 via-[#0f1012]/42 to-transparent" />
              )}
              {program.overlayStyle === 'sag' && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/90 via-[#18181b]/55 to-transparent" />
              )}
              {program.overlayStyle === 'kastur' && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/90 via-[#27272a]/50 to-transparent" />
              )}

              {/* Subtle sheen sweep across banner on desktop hover */}
              <div
                className="spotlight-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                aria-hidden="true"
              />

              {/* Resting banner typography sitting cleanly on top of image */}
              <div
                className={`relative z-10 h-full p-6 sm:p-9 flex flex-col justify-between text-white transition-all duration-300 ${
                  isHovered ? 'opacity-20 blur-[1px] scale-[0.985]' : 'opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="max-w-[82%] sm:max-w-[78%]">
                    <p className="text-sm sm:text-lg font-semibold text-white/95 tracking-tight line-clamp-1">
                      {program.org}
                    </p>
                    <h3 className="text-[26px] sm:text-[38px] font-extrabold leading-[1.08] tracking-tight mt-1 text-balance drop-shadow-sm">
                      {program.headline}
                    </h3>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold tracking-tight text-white/90 whitespace-nowrap shrink-0">
                    {program.shortBrand}
                  </span>
                </div>

                <div className="flex flex-col items-start gap-3.5 sm:gap-4">
                  <div className="space-y-1.5 text-xs sm:text-sm font-semibold text-white/95 drop-shadow-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 shrink-0 text-white/90" />
                      <span className="truncate">{program.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0 text-white/90" />
                      <span>{program.duration}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewTraining(program);
                    }}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/90 hover:bg-white text-[#0f1012] text-xs sm:text-sm font-semibold transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer shadow-md backdrop-blur-md"
                  >
                    <span>View Training</span>
                    <ChevronRightCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Desktop Hover SPECIFICATION Frosted Glass Panel */}
              {isHovered && (
                <div className="hidden sm:flex absolute inset-0 z-20 p-5 sm:p-6 items-center justify-center">
                  <div className="w-full h-full rounded-2xl bg-[#0f1012]/72 backdrop-blur-xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.42)] p-5 sm:p-6 flex flex-col justify-between text-white animate-spec-reveal">
                    <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono tracking-wider text-white/65 truncate">
                          {program.approvalCode} · {program.org}
                        </p>
                        <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight mt-0.5">
                          Specification
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewTraining(program);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0f1012] text-xs font-semibold hover:bg-[#e4e4e7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>View Details</span>
                        <ChevronRightCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3 my-auto py-2">
                      <SpecTile
                        icon={<Weight className="w-4 h-4 text-white/75" />}
                        label="Max Payload"
                        value={program.maxPayload}
                      />
                      <SpecTile
                        icon={<BatteryCharging className="w-4 h-4 text-white/75" />}
                        label="Flight Hours"
                        value={program.flightHours}
                      />
                      <SpecTile
                        icon={<Compass className="w-4 h-4 text-white/75" />}
                        label="Spray Coverage"
                        value={program.coverage}
                      />
                      <SpecTile
                        icon={<Clock className="w-4 h-4 text-white/75" />}
                        label="Duration"
                        value={program.duration}
                      />
                      <SpecTile
                        icon={<Users className="w-4 h-4 text-white/75" />}
                        label="Batch Size"
                        value={program.batchSize}
                      />
                      <SpecTile
                        icon={<Award className="w-4 h-4 text-white/75" />}
                        label="Certification"
                        value={program.certification}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-white/15 text-xs text-white/85">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <ShieldCheck className="w-4 h-4 text-white shrink-0" />
                        <span className="truncate">{program.location}</span>
                      </span>
                      <span className="font-mono font-semibold text-white whitespace-nowrap shrink-0 tabular-nums">
                        {program.fee} · {program.nextBatch}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Smooth mobile indicator dots */}
      <div
        className="flex sm:hidden items-center justify-center gap-2 mt-1.5"
        aria-label="Spotlight slide position"
      >
        {programs.map((program, idx) => (
          <button
            key={`spot-dot-${program.id}`}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Show ${program.shortBrand}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeIdx === idx ? 'w-6 bg-[#0f1012]' : 'w-1.5 bg-black/15'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function SpecTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2.5">
      <div className="flex items-center gap-1.5 text-[11px] text-slate-300 mb-0.5">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <div className="text-sm sm:text-base font-bold font-mono tabular-nums text-white">
        {value}
      </div>
    </div>
  );
}
