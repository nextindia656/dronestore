import { useRef, useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  X,
  CheckCircle2,
  Mic,
  ArrowUpRight,
} from 'lucide-react';
import { IMAGES } from '../data/storeData';

/** Smooth rolling count-up hook triggered whenever `active` turns true */
function useRollingCounter(target: number, active: boolean, durationMs = 1150) {
  const [value, setValue] = useState<number>(target);

  useEffect(() => {
    if (!active) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    setValue(0);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, durationMs]);

  return value;
}

interface NewsArticle {
  id: 'webinar' | 'ecosystem' | 'battery' | 'sakshi';
  kicker: string;
  title: string;
  summary: string;
  image: string;
  fullText: string[];
  meta: string;
}

const NEWS_ITEMS: NewsArticle[] = [
  {
    id: 'webinar',
    kicker: 'FIELD GUIDE',
    title: 'CropWings Agri-Drone Webinars & Workshops',
    summary:
      'Register now and learn drone repair, maintenance and business skills — online webinars and hands-on sessions.',
    image: IMAGES.newsWebinarLaptop,
    meta: 'Live Online · Every Saturday',
    fullText: [
      'Join certified agricultural drone engineers, RPTO trainers, and commercial fleet operators for weekly live Q&A sessions covering pre-flight calibration, nozzle drift tuning, and subsidy workflows.',
      'Participants receive practical repair checklists, smart battery storage schedules, and direct access to regional field workshops across Telangana, Andhra Pradesh, and Maharashtra.',
    ],
  },
  {
    id: 'ecosystem',
    kicker: 'INDUSTRY NEWS',
    title: "India's Drone Ecosystem: Over 38,500 Registered Drones and Nearly 40,000 Certified Remote Pilots",
    summary:
      'A PIB backgrounder dated 17 February 2026 puts India at more than 38,500 registered drones, 39,890 certified pilots, and 244 approved training organisations.',
    image: IMAGES.newsIndiaEcosystem,
    meta: 'PIB Data · 17 Feb 2026',
    fullText: [
      'Rapid adoption across precision agriculture, surveying, and infrastructure inspection has propelled India past 38,500 registered drones on DigitalSky.',
      'Nearly 40,000 remote pilots have completed DGCA-authorized training across 244 approved Remote Pilot Training Organisations (RPTOs), building a nationwide skilled workforce for rural custom hiring centers.',
    ],
  },
  {
    id: 'battery',
    kicker: 'INDUSTRY NEWS',
    title: 'JEM Vaayu Expands Its Drone Battery Distribution Network Across India',
    summary:
      'Jupiter Electric Mobility has partnered with Creative Newtech to widen the reach of its drone batteries and fast-charging hubs nationwide.',
    image: IMAGES.newsJemBattery,
    meta: 'Partnership · Pan-India',
    fullText: [
      'High-cycle smart lithium flight packs remain the single largest recurring cost for commercial agricultural spraying fleets.',
      'Through this national distribution alliance, genuine JEM Vaayu 14S smart flight packs with fast warranty swap coverage will reach tier-2 and tier-3 agri hubs across India.',
    ],
  },
  {
    id: 'sakshi',
    kicker: 'PILOT STORY',
    title: 'Sakshi Pandey: A Woman Taking Indian Agriculture to New Heights',
    summary:
      'From a private-sector job to becoming an agricultural drone pilot, Sakshi Pandey’s journey inspires hundreds of rural women entrepreneurs.',
    image: IMAGES.newsSakshiPilot,
    meta: 'Pilot Spotlight · India',
    fullText: [
      'After leaving a conventional office role to train on precision agricultural hexacopters, Sakshi Pandey built an independent spraying service supporting dozens of smallholder farms across her district.',
      'Her sorties help cut water usage, reduce direct pesticide exposure, and finish full-acre sprays in minutes — proving modern drone entrepreneurship is open to everyone.',
    ],
  },
];

export function NewsUpdatesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [webinarLive, setWebinarLive] = useState(false);
  const [ecosystemActive, setEcosystemActive] = useState(false);
  const [ecosystemTrigger, setEcosystemTrigger] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [regSubmitted, setRegSubmitted] = useState(false);
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');

  // Auto-trigger live webinar speaking & rolling ecosystem counters smoothly when scrolling on mobile
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setWebinarLive(true);
            setEcosystemActive(true);
            setEcosystemTrigger((t) => t + 1);
          }
        });
      },
      { threshold: 0.25 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dronesCount = useRollingCounter(38500, ecosystemActive && ecosystemTrigger > 0, 1200);
  const pilotsCount = useRollingCounter(39890, ecosystemActive && ecosystemTrigger > 0, 1320);
  const rptoCount = useRollingCounter(244, ecosystemActive && ecosystemTrigger > 0, 980);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(360, el.clientWidth * 0.85),
      behavior: 'smooth',
    });
  };

  return (
    <section ref={sectionRef} id="news-updates" className="w-full scroll-mt-20">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="font-display text-[22px] font-bold tracking-[-0.025em] text-[#0f1012]">
            News &amp; Updates
          </h2>
          <p className="text-xs text-[#6b7280] mt-0.5 lg:hidden">
            Scroll cards to activate live webinars &amp; India ecosystem numbers
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedArticle(NEWS_ITEMS[1])}
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#0f1012] hover:text-[#52525b] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>See all</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous update"
            className="w-9 h-9 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-md text-[#0f1012] hover:bg-[#0f1012] hover:text-white active:scale-95 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next update"
            className="w-9 h-9 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-md text-[#0f1012] hover:bg-[#0f1012] hover:text-white active:scale-95 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal snap-carousel on mobile, balanced 4-column editorial grid on desktop */}
      <div
        ref={scrollRef}
        className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory scroll-smooth pt-1 pb-3 -mx-1 px-1"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {NEWS_ITEMS.map((item) => {
          const isWebinar = item.id === 'webinar';
          const isEcosystem = item.id === 'ecosystem';
          const isBattery = item.id === 'battery';

          return (
            <article
              key={item.id}
              onMouseEnter={() => {
                if (isWebinar) setWebinarLive(true);
                if (isEcosystem) {
                  setEcosystemActive(true);
                  setEcosystemTrigger((t) => t + 1);
                }
              }}
              onTouchStart={() => {
                if (isWebinar) setWebinarLive(true);
                if (isEcosystem) {
                  setEcosystemActive(true);
                  setEcosystemTrigger((t) => t + 1);
                }
              }}
              onClick={() => setSelectedArticle(item)}
              className="group shrink-0 w-[84vw] sm:w-[320px] lg:w-auto snap-center rounded-[24px] bg-white/90 backdrop-blur-xl border border-black/[0.07] hover:border-black/20 hover:-translate-y-1 shadow-[0_8px_28px_-16px_rgba(15,16,18,0.12)] hover:shadow-[0_24px_48px_-18px_rgba(15,16,18,0.2)] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
              style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              {/* Clean 16:9 Media Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4f4f6]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                />

                {/* Card 1: CropWings Live Webinar speaking animation overlay */}
                {isWebinar && (
                  <>
                    <div className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md border border-black/[0.08] text-[10.5px] font-display font-bold text-[#0f1012] shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-speaker-ring" />
                      <span>CropWings</span>
                    </div>

                    {/* Speaking voice equalizer overlay indicating participants talking live */}
                    {webinarLive && (
                      <div className="absolute inset-x-2.5 bottom-2.5 z-20 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-[#0f1012]/72 backdrop-blur-md border border-white/15 text-white animate-hud-in">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Mic className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="text-[10.5px] font-medium truncate">
                            Live speakers talking…
                          </span>
                        </div>
                        <div className="flex items-end gap-[2.5px] h-3.5 shrink-0" aria-hidden="true">
                          {[0, 120, 240, 80, 180].map((delay, i) => (
                            <span
                              key={i}
                              className="w-[2.5px] h-full rounded-full bg-emerald-400 animate-voice-bar"
                              style={{ animationDelay: `${delay}ms` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* Card 2: India's Drone Ecosystem live rolling counter overlay */}
                {isEcosystem && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15 flex flex-col justify-between p-3">
                    <div className="inline-flex self-start items-center px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-md text-[10px] font-display font-bold text-[#0f1012] tracking-tight">
                      India&apos;s Drone Ecosystem
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="rounded-xl bg-white/88 backdrop-blur-md px-2 py-1.5 text-center border border-white/60">
                        <div className="font-mono text-[12px] font-bold text-[#047857] tabular-nums leading-none">
                          {dronesCount.toLocaleString('en-IN')}+
                        </div>
                        <div className="text-[8.5px] font-medium text-[#27272a] mt-0.5 truncate">
                          Drones
                        </div>
                      </div>
                      <div className="rounded-xl bg-white/88 backdrop-blur-md px-2 py-1.5 text-center border border-white/60">
                        <div className="font-mono text-[12px] font-bold text-[#0f1012] tabular-nums leading-none">
                          {pilotsCount.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[8.5px] font-medium text-[#27272a] mt-0.5 truncate">
                          Pilots
                        </div>
                      </div>
                      <div className="rounded-xl bg-white/88 backdrop-blur-md px-2 py-1.5 text-center border border-white/60">
                        <div className="font-mono text-[12px] font-bold text-[#0f1012] tabular-nums leading-none">
                          {rptoCount}
                        </div>
                        <div className="text-[8.5px] font-medium text-[#27272a] mt-0.5 truncate">
                          RPTOs
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card 3: JEM Vaayu × Creative Newtech clean lockup */}
                {isBattery && (
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.06] text-[10px] font-display font-bold text-[#0f1012] tracking-tight">
                      JEM VAAYU × CREATIVE
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] text-[#047857] uppercase mb-1.5">
                    <span className="w-3.5 h-[2px] rounded-full bg-[#047857]" aria-hidden="true" />
                    <span>{item.kicker}</span>
                  </div>
                  <h3 className="font-display text-[15px] font-bold text-[#0f1012] leading-snug line-clamp-3 tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6b7280] leading-relaxed mt-2 line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2 mt-auto">
                  {isWebinar ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRegSubmitted(false);
                        setRegisterOpen(true);
                      }}
                      className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0f1012] hover:bg-[#27272a] text-white text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Register now</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#52525b] group-hover:text-[#0f1012] transition-colors">
                      <span>{item.meta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/45 backdrop-blur-sm animate-backdrop-in"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[26px] bg-white shadow-2xl border border-black/[0.08] overflow-hidden max-h-[88vh] flex flex-col animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 shrink-0">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0f1012] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-3">
              <div className="text-[11px] font-bold tracking-[0.08em] text-[#047857] uppercase">
                {selectedArticle.kicker} · {selectedArticle.meta}
              </div>
              <h3 className="font-display text-xl font-bold text-[#0f1012] leading-snug">
                {selectedArticle.title}
              </h3>
              {selectedArticle.fullText.map((para, idx) => (
                <p key={idx} className="text-sm text-[#52525b] leading-relaxed">
                  {para}
                </p>
              ))}
              {selectedArticle.id === 'webinar' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArticle(null);
                    setRegSubmitted(false);
                    setRegisterOpen(true);
                  }}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0f1012] hover:bg-[#27272a] text-white text-xs font-semibold cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Register for Webinar</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Webinar Registration Modal */}
      {registerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/45 backdrop-blur-sm animate-backdrop-in"
          onClick={() => setRegisterOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full sm:max-w-md rounded-t-[28px] sm:rounded-[26px] bg-white shadow-2xl border border-black/[0.08] p-6 space-y-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10.5px] font-bold tracking-[0.08em] text-[#047857] uppercase">
                  CropWings Live Workshop
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f1012] mt-0.5">
                  Reserve your webinar seat
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRegisterOpen(false)}
                aria-label="Close registration"
                className="w-8 h-8 rounded-full bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#0f1012] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {regSubmitted ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-emerald-950">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Seat reserved for {regName}</p>
                  <p className="text-xs text-emerald-900/80">
                    Meeting link will be shared on {regPhone} before the Saturday session.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!regName.trim() || !regPhone.trim()) return;
                  setRegSubmitted(true);
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f4f4f5] border border-transparent focus:bg-white focus:border-[#0f1012]/30 focus:outline-none transition-colors"
                />
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="WhatsApp / phone number"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f4f4f5] border border-transparent focus:bg-white focus:border-[#0f1012]/30 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#0f1012] hover:bg-[#27272a] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirm Registration
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
