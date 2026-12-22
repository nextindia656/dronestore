import { useState, useEffect, type MouseEvent } from 'react';
import {
  X,
  Plus,
  Check,
  Minimize2,
  Maximize2,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  ArrowRight,
  Pin,
  ShoppingCart,
  Pause,
  Play,
} from 'lucide-react';
import {
  type CategoryId,
  type SparePartItem,
  BATTERY_PARTS,
  SERVICE_HUBS,
  COMPARE_DRONES,
  COMPARE_DRONE_PRODUCTS,
  FEATURED_BATTERY_PRODUCT,
  SPARE_PARTS,
  IMAGES,
} from '../data/storeData';
import { SparePartVector } from './CategoryIcons';

interface ExplodedPopoutProps {
  categoryId: CategoryId;
  pointerPercent: number;
  isPinned: boolean;
  onTogglePin: () => void;
  onClose: () => void;
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
  onSelectRpto: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function ExplodedPopout({
  categoryId,
  pointerPercent,
  isPinned,
  onTogglePin,
  onClose,
  onAddToCart,
  onSelectRpto,
  onMouseEnter,
  onMouseLeave,
}: ExplodedPopoutProps) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative z-40 mt-3 animate-stage-in"
    >
      {/* Pointer arrow connecting directly to hovered card */}
      <div
        className="absolute -top-2 w-4 h-4 rotate-45 bg-white border-t border-l border-black/10 transition-all duration-300"
        style={{
          left: `clamp(28px, ${pointerPercent}%, calc(100% - 44px))`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        aria-hidden="true"
      />

      <div className="relative rounded-[26px] bg-white/88 backdrop-blur-2xl border border-black/[0.08] shadow-[0_28px_64px_-22px_rgba(15,16,18,0.18)] overflow-hidden">
        {/* Subtle utility bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-2.5 bg-white/70 border-b border-black/[0.06]">
          <div className="flex items-center gap-2 text-xs text-[#6b7280] min-w-0">
            <span className="font-display font-bold text-[#0f1012] whitespace-nowrap">
              {getCategoryHeader(categoryId).title}
            </span>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <span className="truncate">{getCategoryHeader(categoryId).subtitle}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onTogglePin}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isPinned
                  ? 'bg-[#0f1012] text-white'
                  : 'text-[#52525b] hover:bg-black/[0.06] hover:text-[#0f1012]'
              }`}
              title={isPinned ? 'Unpin preview' : 'Pin preview open'}
            >
              <Pin className="w-3.5 h-3.5" />
              <span>{isPinned ? 'Pinned' : 'Pin view'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#52525b] hover:text-[#0f1012] hover:bg-black/[0.06] rounded-full transition-colors cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic interactive content per category */}
        <div className="p-5">
          {categoryId === 'batteries' && <BatteryExplodedStage onAddToCart={onAddToCart} />}
          {categoryId === 'drones' && <DroneExplodedStage onAddToCart={onAddToCart} />}
          {categoryId === 'rpto' && <RptoCertificatePapersStage onSelectRpto={onSelectRpto} />}
          {categoryId === 'service' && <ServiceMapStage />}
          {categoryId === 'compare' && <CompareSplitStage onAddToCart={onAddToCart} />}
          {categoryId === 'spares' && <SparePartsStage onAddToCart={onAddToCart} />}
        </div>
      </div>
    </div>
  );
}

function getCategoryHeader(id: CategoryId): { title: string; subtitle: string } {
  switch (id) {
    case 'drones':
      return {
        title: 'Agricultural Drone Fleet',
        subtitle: 'Complete spray drones hover & orbit out — tap or hover any drone to book',
      };
    case 'batteries':
      return {
        title: '14S Smart Battery Ingredients',
        subtitle: 'Internal layers separate cleanly to reveal BMS, cells, busbars & sealing',
      };
    case 'rpto':
      return {
        title: 'DGCA Pilot Certificates',
        subtitle: 'Official fanned RPTO training documents & Remote Pilot Certificate papers',
      };
    case 'service':
      return {
        title: 'Pan-India Service Network',
        subtitle: 'Hover or click any city pin to inspect repair turnaround and hub support',
      };
    case 'compare':
      return {
        title: 'Side-by-Side Spec Comparison',
        subtitle: '10L Compact vs 20L Heavy-Lift Agricultural Hexacopters',
      };
    case 'spares':
      return {
        title: 'Genuine Replacement Spare Parts',
        subtitle: 'Click Add and watch the delivery drone carry it right into your cart',
      };
  }
}

/* -------------------------------------------------------------------------- */
/* 1. BATTERY EXPLODED VIEW                                                   */
/* -------------------------------------------------------------------------- */
function BatteryExplodedStage({
  onAddToCart,
}: {
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}) {
  const [exploded, setExploded] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('cells');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setExploded(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  const activePart = BATTERY_PARTS.find((p) => p.id === selectedId) ?? BATTERY_PARTS[4];

  const handleBook = (e: MouseEvent<HTMLButtonElement>) => {
    onAddToCart(FEATURED_BATTERY_PRODUCT, e.currentTarget);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 relative rounded-xl bg-gradient-to-br from-slate-50 via-white to-blue-50/40 border border-slate-100 p-4 overflow-hidden">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="text-xs text-slate-500">51.8V · 22,000 mAh · 14S Smart LiPo</div>
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {exploded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Pack Inside</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Explode Parts</span>
              </>
            )}
          </button>
        </div>

        <div className="relative aspect-[4/3] max-h-[340px] mx-auto select-none">
          <div
            className="absolute inset-0 flex items-center justify-center transition-all duration-500"
            style={{
              opacity: exploded ? 0 : 1,
              transform: exploded ? 'scale(0.82) rotate(-3deg)' : 'scale(1) rotate(0deg)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: exploded ? 'none' : 'auto',
            }}
          >
            <div className="w-56 h-44 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 shadow-2xl flex flex-col items-center justify-center text-white border border-slate-700">
              <div className="w-20 h-3 rounded-full bg-slate-700 mb-4" />
              <svg viewBox="0 0 36 44" className="w-11 h-12 mb-2" fill="none">
                <path d="M21 2 L5 24 H18 L15 42 L31 19 H18 L21 2Z" fill="#ffffff" />
              </svg>
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                14S Flight Pack
              </span>
              <span className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                51.8V · 22Ah
              </span>
            </div>
          </div>

          <div
            className="absolute inset-0 transition-all duration-700"
            style={{
              opacity: exploded ? 1 : 0,
              transform: exploded ? 'scale(1)' : 'scale(0.76)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <img
              src={IMAGES.batteryExploded}
              alt="Exploded agricultural drone smart battery pack showing internal layers"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
            />
            {exploded &&
              BATTERY_PARTS.map((part, idx) => {
                const isSelected = part.id === selectedId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onMouseEnter={() => setSelectedId(part.id)}
                    onClick={() => setSelectedId(part.id)}
                    style={{
                      left: `${part.x}%`,
                      top: `${part.y}%`,
                      animationDelay: `${idx * 45}ms`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-semibold transition-transform cursor-pointer animate-part-burst ${
                      isSelected
                        ? 'bg-[#0f1012] text-white scale-125 shadow-lg ring-4 ring-black/10 z-20'
                        : 'bg-white/95 text-[#0f1012] border border-black/15 hover:bg-[#0f1012] hover:text-white hover:scale-110 z-10'
                    }`}
                    aria-label={part.name}
                  >
                    {idx + 1}
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-3">
        <div className="p-3.5 rounded-xl bg-[#f5f5f7] border border-black/[0.06]">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-display text-sm font-bold text-[#0f1012]">{activePart.name}</span>
            <span className="text-[11px] font-mono font-medium text-[#52525b] whitespace-nowrap shrink-0">
              {activePart.spec}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">{activePart.detail}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {BATTERY_PARTS.map((part, idx) => {
            const isSelected = part.id === selectedId;
            return (
              <button
                key={part.id}
                type="button"
                onMouseEnter={() => {
                  setSelectedId(part.id);
                  if (!exploded) setExploded(true);
                }}
                onClick={() => {
                  setSelectedId(part.id);
                  setExploded(true);
                }}
                className={`text-left px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[10px] font-mono font-semibold flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-white text-[#0f1012]'
                      : 'bg-white text-[#52525b] border border-black/[0.08]'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="text-xs font-medium truncate">{part.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleBook}
          className={`mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            added ? 'bg-[#27272a] text-white' : 'bg-[#0f1012] hover:bg-[#27272a] text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              <span>Drone Delivering to Cart…</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Add 14S Flight Pack to Cart · ₹48,500</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. DRONES FLEET ORBIT — Complete drones fly out & gently orbit around      */
/* -------------------------------------------------------------------------- */
interface FleetDroneModel {
  id: string;
  name: string;
  role: string;
  price: number;
  priceLabel: string;
  tank: string;
  flightTime: string;
  coverage: string;
  waterproof: string;
  orbitClass: string;
  positionClass: string;
  imgScale: string;
  delayMs: number;
  tint: string;
  image: string;
}

const FLEET_DRONES: FleetDroneModel[] = [
  {
    id: 'drone-agrohex-20l',
    name: 'AgroHex 20L Pro',
    role: 'Heavy commercial hexacopter',
    price: 549000,
    priceLabel: '₹5,49,000',
    tank: '20 L',
    flightTime: '32 min',
    coverage: '10 ha / hr',
    waterproof: 'IP67',
    orbitClass: 'animate-orbit-center',
    positionClass: 'left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[54%] sm:w-[44%] z-20',
    imgScale: 'scale-105',
    delayMs: 40,
    tint: 'from-[#0f1012] to-[#27272a]',
    image: IMAGES.agriDroneHex,
  },
  {
    id: 'drone-kisanair-10l',
    name: 'ShankarAgri10',
    role: 'Agile farm sprayer',
    price: 385000,
    priceLabel: '₹3,85,000',
    tank: '10 L',
    flightTime: '22 min',
    coverage: '5 ha / hr',
    waterproof: 'IP65',
    orbitClass: 'animate-orbit-left',
    positionClass: 'left-[20%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-[36%] sm:w-[29%] z-10',
    imgScale: 'scale-95',
    delayMs: 130,
    tint: 'from-[#18181b] to-[#3f3f46]',
    image: IMAGES.shankarAgri10,
  },
  {
    id: 'drone-aerospray-16l',
    name: 'SUBO 60 Dual',
    role: 'Balanced orchard sprayer',
    price: 465000,
    priceLabel: '₹4,65,000',
    tank: '16 L',
    flightTime: '28 min',
    coverage: '8 ha / hr',
    waterproof: 'IP66',
    orbitClass: 'animate-orbit-right',
    positionClass: 'left-[80%] top-[46%] -translate-x-1/2 -translate-y-1/2 w-[36%] sm:w-[29%] z-10',
    imgScale: 'scale-95',
    delayMs: 210,
    tint: 'from-[#27272a] to-[#52525b]',
    image: IMAGES.subo60,
  },
  {
    id: 'drone-surveyscout-rtk',
    name: 'SprayX Field Pro',
    role: 'Twin-nozzle precision sprayer',
    price: 595000,
    priceLabel: '₹5,95,000',
    tank: '20 L',
    flightTime: '30 min',
    coverage: '10.5 ha / hr',
    waterproof: 'IP67',
    orbitClass: 'animate-orbit-top',
    positionClass: 'left-1/2 top-[20%] -translate-x-1/2 -translate-y-1/2 w-[28%] sm:w-[22%] z-0',
    imgScale: 'scale-95',
    delayMs: 290,
    tint: 'from-[#09090b] to-[#27272a]',
    image: IMAGES.sprayDroneCutout,
  },
];

function DroneExplodedStage({
  onAddToCart,
}: {
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paused, setPaused] = useState(false);
  const [added, setAdded] = useState(false);

  const selected = FLEET_DRONES[activeIndex] ?? FLEET_DRONES[0];

  // Auto-advance every 3 seconds — Netflix / JioHotstar depth zoom-in & zoom-out showcase!
  useEffect(() => {
    if (paused) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FLEET_DRONES.length);
    }, 3000);
    return () => window.clearInterval(intervalId);
  }, [paused]);

  const handleBook = (e: MouseEvent<HTMLButtonElement>) => {
    const cartProduct: SparePartItem = {
      id: selected.id,
      name: selected.name,
      sku: selected.tank.replace(/\s+/g, '-').toUpperCase(),
      price: selected.price,
      stock: 'In stock',
      category: 'Agri Drone',
      iconType: 'drone',
    };
    onAddToCart(cartProduct, e.currentTarget);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  // Compute relative slot (0 = center hero, 1 = right, 2 = back depth, 3 = left)
  const getSlotStyle = (index: number) => {
    const total = FLEET_DRONES.length;
    const rel = (index - activeIndex + total) % total;

    if (rel === 0) {
      return {
        transform: 'translate3d(-50%, -50%, 0) scale(1.06)',
        opacity: 1,
        zIndex: 30,
        filter: 'blur(0px)',
      };
    }
    if (rel === 1) {
      return {
        transform: 'translate3d(26%, -52%, 0) scale(0.76) rotate(2deg)',
        opacity: 0.78,
        zIndex: 20,
        filter: 'blur(0.4px)',
      };
    }
    if (rel === total - 1) {
      return {
        transform: 'translate3d(-126%, -52%, 0) scale(0.76) rotate(-2deg)',
        opacity: 0.78,
        zIndex: 20,
        filter: 'blur(0.4px)',
      };
    }
    return {
      transform: 'translate3d(-50%, -68%, 0) scale(0.58)',
      opacity: 0.28,
      zIndex: 10,
      filter: 'blur(1.2px)',
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Netflix / JioHotstar 3s Auto-Rotating Floating Drone Stage */}
      <div className="lg:col-span-7 relative rounded-[24px] bg-gradient-to-b from-[#f3f4f6] via-[#fafafa] to-white border border-black/[0.06] overflow-hidden p-4 min-h-[305px] sm:min-h-[365px] flex flex-col justify-between">
        {/* Soft studio floor spotlight glow */}
        <div
          className="pointer-events-none absolute inset-x-10 bottom-8 h-16 rounded-full bg-black/[0.05] blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-40 flex items-center justify-between gap-2">
          <div className="text-xs font-medium text-[#52525b]">
            4 Ready-to-Fly Drones · Auto-focus every 3s
          </div>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-[#0f1012] text-white hover:bg-[#27272a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        {/* Floating Depth Showcase Carousel — cleanly masked rounded studio cards (zero ugly white boxes) */}
        <div className="relative flex-1 w-full min-h-[215px] sm:min-h-[260px] select-none overflow-hidden">
          {FLEET_DRONES.map((drone, idx) => {
            const isSelected = idx === activeIndex;
            const slotStyle = getSlotStyle(idx);
            const isSoftLavender = drone.id === 'drone-kisanair-10l' || drone.id === 'drone-aerospray-16l';

            return (
              <button
                key={drone.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                onMouseLeave={() => setPaused(false)}
                style={{
                  left: '50%',
                  top: '52%',
                  ...slotStyle,
                  transition:
                    'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms ease, filter 620ms ease',
                }}
                className="absolute w-[62%] sm:w-[48%] max-w-[290px] aspect-[4/3] focus:outline-none cursor-pointer will-change-transform"
                aria-label={`Focus ${drone.name}`}
              >
                <div
                  className={`relative w-full h-full rounded-[22px] overflow-hidden border transition-shadow duration-500 ${
                    isSelected
                      ? 'border-black/15 shadow-[0_28px_60px_-20px_rgba(15,16,18,0.28)] animate-float-weightless'
                      : 'border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(15,16,18,0.16)]'
                  } ${isSoftLavender ? 'bg-[#ebe9fb]' : 'bg-white'}`}
                >
                  <img
                    src={drone.image}
                    alt={drone.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full p-2 ${
                      isSoftLavender ? 'object-cover' : 'object-contain'
                    }`}
                  />
                  {/* Subtle floating title badge inside the clean card */}
                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold whitespace-nowrap truncate backdrop-blur-md transition-colors ${
                        isSelected
                          ? 'bg-[#0f1012]/90 text-white'
                          : 'bg-white/88 text-[#27272a] border border-black/[0.06]'
                      }`}
                    >
                      {drone.name}
                    </span>
                    {isSelected && (
                      <span className="px-2 py-1 rounded-full bg-white/90 text-[#047857] text-[10px] font-mono font-bold tabular-nums border border-emerald-600/20 whitespace-nowrap">
                        {drone.tank}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sleek Netflix / JioHotstar 3-second progress indicators */}
        <div className="relative z-40 flex items-center justify-center gap-2 pt-1">
          {FLEET_DRONES.map((drone, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`prog-${drone.id}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${drone.name}`}
                className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isSelected ? 'w-10 bg-black/15' : 'w-2 bg-black/15 hover:bg-black/30'
                }`}
              >
                {isSelected && (
                  <span
                    key={`bar-${activeIndex}-${paused}`}
                    className={`absolute inset-0 bg-[#0f1012] rounded-full ${
                      paused ? 'w-full' : 'animate-progress-3s'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Flying Drone Selector + Instant Drone-Delivery Cart Button */}
      <div className="lg:col-span-5 flex flex-col gap-3">
        <div className={`rounded-2xl bg-gradient-to-br ${selected.tint} text-white p-4 shadow-md transition-all duration-300`}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <p className="text-[11px] text-white/75">{selected.role}</p>
              <h4 className="font-display text-lg font-bold tracking-tight">{selected.name}</h4>
            </div>
            <span className="text-sm font-mono font-bold tabular-nums whitespace-nowrap bg-white/15 px-2.5 py-1 rounded-full">
              {selected.priceLabel}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2.5 border-t border-white/15 text-xs">
            <div>
              <div className="text-white/65 text-[10px]">Tank</div>
              <div className="font-mono font-semibold tabular-nums">{selected.tank}</div>
            </div>
            <div>
              <div className="text-white/65 text-[10px]">Flight Time</div>
              <div className="font-mono font-semibold tabular-nums">{selected.flightTime}</div>
            </div>
            <div>
              <div className="text-white/65 text-[10px]">Coverage</div>
              <div className="font-mono font-semibold tabular-nums">{selected.coverage}</div>
            </div>
            <div>
              <div className="text-white/65 text-[10px]">Rating</div>
              <div className="font-mono font-semibold tabular-nums">{selected.waterproof}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {FLEET_DRONES.map((drone, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={drone.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0f1012] text-white border-[#0f1012] shadow-sm'
                    : 'bg-white/80 text-[#0f1012] border-black/[0.07] hover:bg-white hover:border-black/25'
                }`}
              >
                <div className="text-xs font-bold truncate">{drone.name}</div>
                <div
                  className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                    isSelected ? 'text-white/70' : 'text-[#6b7280]'
                  }`}
                >
                  {drone.tank} · {drone.priceLabel}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleBook}
          className={`mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            added ? 'bg-[#27272a] text-white' : 'bg-[#0f1012] hover:bg-[#27272a] text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              <span>Drone Delivering to Cart…</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>
                Add {selected.name} to Cart · {selected.priceLabel}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. RPTO OFFICIAL PRINTED CERTIFICATE PAPERS (Fanned real-paper documents!) */
/* -------------------------------------------------------------------------- */
function RptoCertificatePapersStage({ onSelectRpto }: { onSelectRpto: () => void }) {
  const [fanned, setFanned] = useState(false);
  const [frontPaper, setFrontPaper] = useState<'rpc' | 'completion' | 'logbook'>('rpc');

  useEffect(() => {
    const t = window.setTimeout(() => setFanned(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Authentic Fanned Printed Paper Stack matching the video */}
      <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[360px] rounded-xl bg-gradient-to-b from-slate-50/70 to-slate-100/80 border border-slate-200/70 flex items-center justify-center overflow-hidden p-4 select-none">
        <div className="relative w-full max-w-[610px] h-[300px] sm:h-[310px] flex items-center justify-center">
          {/* Back Left Paper: Training Completion Certificate */}
          <div
            onMouseEnter={() => setFrontPaper('completion')}
            onClick={() => setFrontPaper('completion')}
            style={{
              transform: fanned
                ? frontPaper === 'completion'
                  ? 'translate(-78px, -8px) rotate(-3deg) scale(1.04)'
                  : 'translate(-118px, 14px) rotate(-14deg) scale(0.92)'
                : 'translate(0px, 24px) rotate(-4deg) scale(0.75)',
              opacity: fanned ? 1 : 0,
              zIndex: frontPaper === 'completion' ? 30 : 10,
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease',
            }}
            className="absolute w-[290px] sm:w-[325px] h-[222px] sm:h-[238px] rounded-[4px] bg-[#fdfbf4] shadow-[0_18px_40px_-10px_rgba(15,23,42,0.3)] border border-[#d6c9a8] p-2.5 cursor-pointer"
          >
            <div className="w-full h-full border-[1.5px] border-[#b79a5b] p-1">
              <div className="w-full h-full border border-[#1e3a8a]/35 px-4 py-3 flex flex-col justify-between bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9),rgba(246,240,224,0.55))]">
                <div className="flex items-start justify-between border-b border-[#b79a5b]/40 pb-1.5">
                  <div>
                    <div className="text-[8px] tracking-[0.18em] text-[#8a6d30] font-semibold uppercase">
                      Government Approved RPTO
                    </div>
                    <div className="text-[12px] font-serif font-bold text-[#10244a] leading-tight mt-0.5">
                      Training Completion Paper
                    </div>
                  </div>
                  <div className="w-7 h-7 rounded-full border border-[#b79a5b] bg-[#fef3c7]/60 flex items-center justify-center text-[7px] font-bold text-[#8a6d30]">
                    RPTO
                  </div>
                </div>

                <div className="space-y-1 text-[9px] text-slate-700 leading-relaxed">
                  <p className="font-serif italic text-slate-600 text-[8.5px]">
                    This certifies successful completion of
                  </p>
                  <p className="font-bold text-[#10244a] text-[10.5px]">
                    Agricultural Hexacopter Spray Course
                  </p>
                  <div className="grid grid-cols-2 gap-x-3 pt-1 font-mono text-[8px] text-slate-600">
                    <span>Ground School: 12 Hrs</span>
                    <span>Simulator: 08 Hrs</span>
                    <span>Solo Sorties: 20 Hrs</span>
                    <span>Class: Small Agri</span>
                  </div>
                </div>

                <div className="flex items-end justify-between pt-2 border-t border-[#b79a5b]/30">
                  <div>
                    <SignatureSvg />
                    <div className="text-[7.5px] text-slate-500 mt-0.5">Chief Instructor</div>
                  </div>
                  <GoldSeal />
                </div>
              </div>
            </div>
          </div>

          {/* Back Right Paper: Flight Logbook & Skill Check Sheet */}
          <div
            onMouseEnter={() => setFrontPaper('logbook')}
            onClick={() => setFrontPaper('logbook')}
            style={{
              transform: fanned
                ? frontPaper === 'logbook'
                  ? 'translate(76px, -8px) rotate(3deg) scale(1.04)'
                  : 'translate(120px, 16px) rotate(13deg) scale(0.92)'
                : 'translate(0px, 24px) rotate(4deg) scale(0.75)',
              opacity: fanned ? 1 : 0,
              zIndex: frontPaper === 'logbook' ? 30 : 12,
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease',
              transitionDelay: '70ms',
            }}
            className="absolute w-[290px] sm:w-[325px] h-[222px] sm:h-[238px] rounded-[4px] bg-[#fdfdfc] shadow-[0_18px_40px_-10px_rgba(15,23,42,0.28)] border border-slate-300 p-2.5 cursor-pointer"
          >
            <div className="w-full h-full border border-slate-400/70 px-3.5 py-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-300 pb-1.5">
                <div>
                  <div className="text-[8px] font-mono tracking-wider text-slate-500">
                    FORM D-LOG · DIGITALSKY
                  </div>
                  <div className="text-[11.5px] font-bold text-slate-900">
                    Pilot Logbook Endorsement
                  </div>
                </div>
                <span className="text-[8px] font-mono font-bold text-emerald-700 border border-emerald-600/50 px-1.5 py-0.5 rounded-[2px]">
                  PASSED
                </span>
              </div>

              <table className="w-full text-[7.5px] font-mono text-slate-700 border-collapse my-1">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500">
                    <th className="text-left py-0.5">Module</th>
                    <th className="text-center py-0.5">Hrs</th>
                    <th className="text-right py-0.5">Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  <tr>
                    <td className="py-1">Pre-flight & Battery Check</td>
                    <td className="text-center">04.0</td>
                    <td className="text-right text-emerald-700 font-bold">✓</td>
                  </tr>
                  <tr>
                    <td className="py-1">AB-Route Autonomous Spray</td>
                    <td className="text-center">08.5</td>
                    <td className="text-right text-emerald-700 font-bold">✓</td>
                  </tr>
                  <tr>
                    <td className="py-1">Emergency RTH & Wind Drift</td>
                    <td className="text-center">05.0</td>
                    <td className="text-right text-emerald-700 font-bold">✓</td>
                  </tr>
                  <tr>
                    <td className="py-1">Final Skill Evaluation</td>
                    <td className="text-center">02.5</td>
                    <td className="text-right text-emerald-700 font-bold">✓</td>
                  </tr>
                </tbody>
              </table>

              <div className="flex items-end justify-between pt-1.5 border-t border-slate-300">
                <div>
                  <SignatureSvg blue />
                  <div className="text-[7.5px] text-slate-500 mt-0.5">Examiner Sign-Off</div>
                </div>
                <QrBlock />
              </div>
            </div>
          </div>

          {/* Center Hero Paper: Official DGCA Remote Pilot Certificate */}
          <div
            onMouseEnter={() => setFrontPaper('rpc')}
            onClick={() => setFrontPaper('rpc')}
            style={{
              transform: fanned
                ? frontPaper === 'rpc'
                  ? 'translate(0px, -12px) rotate(-1deg) scale(1.04)'
                  : 'translate(0px, 8px) rotate(-2deg) scale(0.95)'
                : 'translate(0px, 28px) rotate(0deg) scale(0.8)',
              opacity: fanned ? 1 : 0,
              zIndex: frontPaper === 'rpc' ? 35 : 20,
              transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease',
              transitionDelay: '130ms',
            }}
            className="absolute w-[315px] sm:w-[356px] h-[238px] sm:h-[252px] rounded-[4px] bg-[#fffdf7] shadow-[0_26px_55px_-14px_rgba(15,23,42,0.38)] border border-[#cbb98d] p-2.5 cursor-pointer"
          >
            <div className="w-full h-full border-[2px] border-[#102b63] p-1">
              <div className="w-full h-full border border-[#c2a25c] px-4 py-3 flex flex-col justify-between bg-[radial-gradient(circle_at_75%_25%,rgba(37,99,235,0.045),transparent_55%),linear-gradient(135deg,#fffef9_0%,#f7f1e1_100%)] relative overflow-hidden">
                {/* Subtle circular crest watermark */}
                <div
                  className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-[6px] border-[#102b63]/[0.045] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-[#c2a25c]/15" />
                </div>

                {/* Top official paper header */}
                <div className="relative flex items-start justify-between gap-2 border-b border-[#102b63]/20 pb-2">
                  <div>
                    <div className="text-[7.5px] tracking-[0.2em] text-[#1e3a8a] font-bold uppercase">
                      DigitalSky · Authorized RPTO
                    </div>
                    <h4 className="text-[14px] sm:text-[15px] font-serif font-extrabold text-[#0c2150] tracking-tight leading-tight mt-0.5">
                      Remote Pilot Certificate
                    </h4>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[7.5px] font-mono text-slate-500">CERT NO.</div>
                    <div className="text-[9px] font-mono font-bold text-[#0c2150]">
                      RPC-AP-0248
                    </div>
                  </div>
                </div>

                {/* Middle paper body + pilot photo placeholder */}
                <div className="relative flex items-center gap-3.5 py-2">
                  <div className="w-14 h-[68px] rounded-[2px] border border-slate-400 bg-gradient-to-b from-slate-100 to-slate-200 flex flex-col items-center justify-end overflow-hidden shrink-0">
                    <div className="w-6 h-6 rounded-full bg-slate-400/80 mb-0.5" />
                    <div className="w-11 h-6 rounded-t-full bg-slate-500/80" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1 text-[8.5px]">
                    <div className="text-[7.5px] uppercase tracking-wider text-slate-500">
                      Issued To Licensed Operator
                    </div>
                    <div className="text-[12px] font-bold text-slate-900 truncate">
                      DGCA Small Class · VLOS
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 pt-0.5 font-mono text-[8px] text-slate-700">
                      <span>Category: Rotorcraft</span>
                      <span>Weight: ≤ 25 KG</span>
                      <span>Validity: 10 Years</span>
                      <span>Role: Agri Spray</span>
                    </div>
                  </div>
                </div>

                {/* Bottom seals & signatures */}
                <div className="relative flex items-end justify-between pt-2 border-t border-[#c2a25c]/45">
                  <div>
                    <SignatureSvg blue />
                    <div className="text-[7.5px] text-slate-600 font-medium mt-0.5">
                      Accountable Manager
                    </div>
                  </div>
                  <GoldSeal />
                  <QrBlock />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Summary & Browse Action */}
      <div className="lg:col-span-4 rounded-2xl bg-[#0f1012] text-white p-5 flex flex-col justify-between min-h-[250px] lg:min-h-[340px]">
        <div>
          <div className="flex items-center gap-2 text-xs text-white/70 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DGCA Authorized Papers</span>
          </div>
          <h4 className="font-display text-xl font-bold tracking-tight mb-2">
            Official Remote Pilot Documents
          </h4>
          <p className="text-xs text-white/70 leading-relaxed mb-4">
            Hover or click any sheet on the left to bring it forward. Every graduate receives
            verified DigitalSky licensing papers accepted nationwide for commercial spraying.
          </p>

          <div className="space-y-1.5">
            {[
              { id: 'rpc' as const, label: 'Remote Pilot Certificate (10-Yr RPC)' },
              { id: 'completion' as const, label: 'RPTO Training Completion Paper' },
              { id: 'logbook' as const, label: 'Signed Flight Logbook & Skill Check' },
            ].map((doc) => (
              <button
                key={doc.id}
                type="button"
                onMouseEnter={() => setFrontPaper(doc.id)}
                onClick={() => setFrontPaper(doc.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  frontPaper === doc.id
                    ? 'bg-white text-[#0f1012]'
                    : 'bg-white/10 text-white/85 hover:bg-white/15'
                }`}
              >
                {doc.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onSelectRpto}
          className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#0f1012] text-xs font-semibold hover:bg-[#e4e4e7] transition-colors cursor-pointer"
        >
          <span>Browse Spotlight RPTOs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function SignatureSvg({ blue = false }: { blue?: boolean }) {
  return (
    <svg viewBox="0 0 90 22" className="w-16 h-4" fill="none" aria-hidden="true">
      <path
        d="M4 16 C12 4, 18 19, 25 10 C29 5, 31 18, 38 12 C45 6, 48 16, 56 11 C64 7, 68 14, 85 11"
        stroke={blue ? '#1d4ed8' : '#0f172a'}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoldSeal() {
  return (
    <div
      className="w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fef08a_0%,#d4af37_55%,#926c15_100%)] shadow-[0_3px_10px_rgba(146,108,21,0.45)] flex items-center justify-center border border-[#fef3c7]/80 shrink-0"
      aria-hidden="true"
    >
      <div className="w-8 h-8 rounded-full border border-dashed border-[#5f4307]/60 flex items-center justify-center text-[6.5px] font-extrabold text-[#4a3204] tracking-wider">
        DGCA
      </div>
    </div>
  );
}

function QrBlock() {
  return (
    <svg viewBox="0 0 28 28" className="w-8 h-8 shrink-0" fill="#0f172a" aria-hidden="true">
      <rect x="0" y="0" width="9" height="9" />
      <rect x="2" y="2" width="5" height="5" fill="#fff" />
      <rect x="3" y="3" width="3" height="3" />
      <rect x="19" y="0" width="9" height="9" />
      <rect x="21" y="2" width="5" height="5" fill="#fff" />
      <rect x="22" y="3" width="3" height="3" />
      <rect x="0" y="19" width="9" height="9" />
      <rect x="2" y="21" width="5" height="5" fill="#fff" />
      <rect x="3" y="22" width="3" height="3" />
      <rect x="12" y="2" width="3" height="3" />
      <rect x="12" y="8" width="4" height="4" />
      <rect x="12" y="15" width="3" height="5" />
      <rect x="18" y="13" width="4" height="3" />
      <rect x="24" y="13" width="4" height="4" />
      <rect x="18" y="20" width="4" height="4" />
      <rect x="24" y="22" width="4" height="6" />
      <rect x="11" y="24" width="4" height="4" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SERVICE CENTERS — Accurate India Map with State Borders & 3D Hub Pins   */
/* -------------------------------------------------------------------------- */
function ServiceMapStage() {
  const [selectedHubId, setSelectedHubId] = useState<string>('hyderabad');
  const hub = SERVICE_HUBS.find((h) => h.id === selectedHubId) ?? SERVICE_HUBS[3];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Seamless transparent monochrome India map */}
      <div className="lg:col-span-7 relative rounded-2xl bg-transparent p-3 flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-[390px] aspect-[3/4] select-none bg-transparent">
          <img
            src={IMAGES.indiaMap}
            alt="Map of India showing Dronestore authorized service center hubs"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain pointer-events-none"
            style={{
              filter: 'grayscale(1) contrast(1.2) brightness(1.08)',
              mixBlendMode: 'multiply',
              opacity: 0.36,
            }}
          />

          {/* Crisp interactive monochrome pins with collision-free directional labels */}
          {SERVICE_HUBS.map((item, idx) => {
            const isSelected = item.id === selectedHubId;
            const posClass =
              item.labelSide === 'left'
                ? 'top-1/2 -translate-y-1/2 right-full mr-1.5'
                : item.labelSide === 'right'
                  ? 'top-1/2 -translate-y-1/2 left-full ml-1.5'
                  : item.labelSide === 'top'
                    ? 'bottom-full mb-1 left-1/2 -translate-x-1/2'
                    : 'top-full mt-1 left-1/2 -translate-x-1/2';
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelectedHubId(item.id)}
                onClick={() => setSelectedHubId(item.id)}
                style={{
                  left: `${item.px}%`,
                  top: `${item.py}%`,
                  animationDelay: `${idx * 55}ms`,
                }}
                className="group/pin absolute -translate-x-1/2 -translate-y-1/2 z-10 focus:outline-none cursor-pointer animate-part-burst"
                aria-label={`${item.city} service hub`}
              >
                {isSelected && (
                  <span
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0f1012]/20 animate-radar pointer-events-none"
                    aria-hidden="true"
                  />
                )}

                <span
                  className={`relative block rounded-full border-2 border-white shadow-[0_3px_10px_rgba(15,16,18,0.28)] transition-transform duration-200 ${
                    isSelected ? 'w-3.5 h-3.5 bg-[#0f1012] scale-125' : 'w-2.5 h-2.5 bg-[#52525b]'
                  }`}
                />

                <span
                  className={`absolute whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-semibold leading-none backdrop-blur-md transition-colors ${posClass} ${
                    isSelected
                      ? 'bg-[#0f1012] text-white shadow-sm'
                      : 'bg-white/90 text-[#27272a] border border-black/[0.08]'
                  }`}
                >
                  {item.city}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Service Center Details */}
      <div className="lg:col-span-5 flex flex-col gap-3">
        <div className="p-4 rounded-2xl bg-[#0f1012] text-white">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs text-white/70">
              <MapPin className="w-3.5 h-3.5" />
              <span>{hub.state}</span>
            </div>
            <span className="text-[11px] font-mono text-white/90 whitespace-nowrap">
              {hub.turnaround}
            </span>
          </div>
          <h4 className="font-display text-lg font-bold tracking-tight mb-1.5">{hub.city} Service Hub</h4>
          <p className="text-xs text-white/70 leading-relaxed mb-3">{hub.services}</p>
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/15 text-xs text-white/85 font-mono tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-white/70" />
              {hub.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-white/70" />
              Mon–Sat · 9am–6pm
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {SERVICE_HUBS.map((item) => {
            const isSelected = item.id === selectedHubId;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelectedHubId(item.id)}
                onClick={() => setSelectedHubId(item.id)}
                className={`px-3 py-2 rounded-xl text-left transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[#0f1012] text-white border-[#0f1012]'
                    : 'bg-white/80 text-[#27272a] border-black/[0.06] hover:bg-white'
                }`}
              >
                <div className="text-xs font-semibold truncate">{item.city}</div>
                <div
                  className={`text-[11px] font-mono ${
                    isSelected ? 'text-white/70' : 'text-[#6b7280]'
                  }`}
                >
                  {item.turnaround}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. COMPARE DRONES — Two spec cards split smoothly with Add to Cart         */
/* -------------------------------------------------------------------------- */
function CompareSplitStage({
  onAddToCart,
}: {
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const [left, right] = COMPARE_DRONES;
  const rows: { label: string; l: string; r: string }[] = [
    { label: 'Flight Time', l: left.flightTime, r: right.flightTime },
    { label: 'Max Payload', l: left.payload, r: right.payload },
    { label: 'Spray Coverage', l: left.coverage, r: right.coverage },
    { label: 'Swath Width', l: left.sprayWidth, r: right.sprayWidth },
    { label: 'Waterproofing', l: left.waterproof, r: right.waterproof },
    { label: 'Battery Pack', l: left.battery, r: right.battery },
  ];

  const handleBook = (droneId: string, e: MouseEvent<HTMLButtonElement>) => {
    const product = COMPARE_DRONE_PRODUCTS[droneId];
    if (!product) return;
    onAddToCart(product, e.currentTarget);
    setAddedId(droneId);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === droneId ? null : curr));
    }, 1300);
  };

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900 text-white text-xs font-extrabold items-center justify-center ring-4 ring-white shadow-lg">
        VS
      </div>

      {[left, right].map((drone, idx) => {
        const isAdded = addedId === drone.id;
        return (
          <div
            key={drone.id}
            className={`rounded-xl border border-slate-200 bg-gradient-to-br ${drone.tint} p-4 flex flex-col justify-between animate-part-burst`}
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{drone.name}</h4>
                  <p className="text-xs text-slate-500">{drone.subtitle}</p>
                </div>
                <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                  {drone.price}
                </span>
              </div>

              <div className="aspect-[16/9] max-h-[145px] rounded-lg bg-white/80 flex items-center justify-center mb-3 overflow-hidden border border-white">
                <img
                  src={drone.image}
                  alt={drone.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply p-2"
                />
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs mb-4">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between border-b border-slate-200/70 pb-1"
                  >
                    <dt className="text-slate-500">{row.label}</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {idx === 0 ? row.l : row.r}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <button
              type="button"
              onClick={(e) => handleBook(drone.id, e)}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                isAdded
                  ? 'bg-[#27272a] text-white'
                  : 'bg-[#0f1012] hover:bg-[#27272a] text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Drone Flying to Cart…</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart · {drone.price}</span>
                </>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. SPARE PARTS — 4×2 staggered grid with flying-drone Add to Cart          */
/* -------------------------------------------------------------------------- */
function SparePartsStage({
  onAddToCart,
}: {
  onAddToCart: (part: SparePartItem, sourceEl: HTMLElement | null) => void;
}) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (part: SparePartItem, e: MouseEvent<HTMLButtonElement>) => {
    onAddToCart(part, e.currentTarget);
    setAddedId(part.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === part.id ? null : curr));
    }, 1150);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {SPARE_PARTS.map((part, idx) => {
        const isAdded = addedId === part.id;
        return (
          <div
            key={part.id}
            style={{ animationDelay: `${idx * 40}ms` }}
            className="animate-part-burst group/part rounded-2xl border border-black/[0.07] bg-white/80 hover:bg-white hover:border-black/25 hover:shadow-md p-3 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="h-16 rounded-lg bg-white border border-slate-100 flex items-center justify-center mb-2.5 group-hover/part:-translate-y-0.5 transition-transform">
                <SparePartVector type={part.iconType} />
              </div>
              <div className="text-[11px] font-mono text-slate-500 truncate">
                {part.sku} · {part.category}
              </div>
              <h5 className="text-xs font-bold text-slate-900 mt-0.5 truncate">{part.name}</h5>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-slate-900 tabular-nums">
                ₹{part.price.toLocaleString('en-IN')}
              </span>
              <button
                type="button"
                onClick={(e) => handleAdd(part, e)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isAdded
                    ? 'bg-[#27272a] text-white'
                    : 'bg-[#0f1012] text-white hover:bg-[#27272a]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    <span>Add</span>
                  </>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
