import { useEffect, useState, type CSSProperties } from 'react';

export interface DroneFlightTask {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  label: string;
}

interface FlyingDroneCartProps {
  task: DroneFlightTask | null;
  onDeliver: (taskId: number) => void;
  onComplete: (taskId: number) => void;
}

/**
 * Seamless transparent vector SVG agricultural spraying drone.
 * Zero rectangular photo box or white halo — lifts off directly from the
 * clicked Add-to-Cart button, sprays delicate dual-nozzle mist plumes and
 * falling droplets as it carries the sleek monochrome parcel along a curved
 * flight arc into the header Cart button, drops it inside, and ascends away.
 */
export function FlyingDroneCart({ task, onDeliver, onComplete }: FlyingDroneCartProps) {
  const [frame, setFrame] = useState<{
    x: number;
    y: number;
    tilt: number;
    scale: number;
    opacity: number;
    carrying: boolean;
    spraying: boolean;
    parcelDropY: number;
    parcelOpacity: number;
  } | null>(null);

  useEffect(() => {
    if (!task) {
      setFrame(null);
      return;
    }

    const totalMs = 1750;
    const t0 = performance.now();
    let delivered = false;
    let rafId = 0;

    const ctrlX = (task.startX + task.endX) / 2;
    const ctrlY = Math.min(task.startY, task.endY) - 145;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - t0;
      const p = Math.min(1, elapsed / totalMs);

      if (p < 0.18) {
        const u = easeOutCubic(p / 0.18);
        setFrame({
          x: task.startX + (1 - u) * -36,
          y: task.startY + (1 - u) * -96 - 26,
          tilt: (1 - u) * 11,
          scale: 0.72 + u * 0.34,
          opacity: Math.min(1, u * 1.4),
          carrying: u > 0.65,
          spraying: u > 0.72,
          parcelDropY: 0,
          parcelOpacity: u > 0.65 ? 1 : 0,
        });
      } else if (p < 0.78) {
        const u = easeInOutCubic((p - 0.18) / 0.6);
        const inv = 1 - u;
        const bx = inv * inv * task.startX + 2 * inv * u * ctrlX + u * u * task.endX;
        const by = inv * inv * (task.startY - 26) + 2 * inv * u * ctrlY + u * u * (task.endY - 24);
        const dir = task.endX >= task.startX ? 1 : -1;
        const tilt = Math.sin(u * Math.PI) * 12 * dir;

        setFrame({
          x: bx,
          y: by,
          tilt,
          scale: 1.06 - u * 0.12,
          opacity: 1,
          carrying: true,
          spraying: true,
          parcelDropY: 0,
          parcelOpacity: 1,
        });
      } else {
        if (!delivered) {
          delivered = true;
          onDeliver(task.id);
        }
        const u = easeOutCubic((p - 0.78) / 0.22);
        setFrame({
          x: task.endX + u * 44,
          y: task.endY - 24 - u * 115,
          tilt: -u * 10,
          scale: 0.94 - u * 0.34,
          opacity: 1 - u,
          carrying: true,
          spraying: u < 0.22,
          parcelDropY: u * 36,
          parcelOpacity: Math.max(0, 1 - u * 2.0),
        });
      }

      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        onComplete(task.id);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [task, onDeliver, onComplete]);

  if (!task || !frame) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[130] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute will-change-transform"
        style={{
          left: 0,
          top: 0,
          transform: `translate3d(${frame.x}px, ${frame.y}px, 0) translate(-50%, -50%) scale(${frame.scale})`,
          opacity: frame.opacity,
        }}
      >
        <div
          className="relative flex flex-col items-center"
          style={{ transform: `rotate(${frame.tilt}deg)` }}
        >
          {/* Borderless Realistic Vector SVG Agricultural Spraying Drone */}
          <div className="relative w-[156px] sm:w-[172px] h-[98px] sm:h-[108px] flex items-center justify-center">
            {/* LIVE Dual-Nozzle Spray Mist Plumes (subtle translucent slate-white so visible over light pearl & dark headers) */}
            {frame.spraying && (
              <>
                <div className="absolute left-[18%] top-[61%] z-0 flex flex-col items-center">
                  <div className="w-8 h-16 rounded-full bg-gradient-to-b from-slate-300/65 via-white/85 to-transparent blur-[4px] animate-mist-left" />
                  <div
                    className="absolute top-0 w-10 h-20 rounded-full bg-gradient-to-b from-slate-400/30 via-slate-200/45 to-transparent blur-[7px] animate-mist-left"
                    style={{ animationDelay: '210ms' }}
                  />
                  {[
                    { dx: '-12px', delay: '0ms', left: '18%' },
                    { dx: '-5px', delay: '140ms', left: '52%' },
                    { dx: '-16px', delay: '290ms', left: '36%' },
                    { dx: '2px', delay: '400ms', left: '70%' },
                  ].map((d, i) => (
                    <span
                      key={`l-${i}`}
                      className="absolute top-1 w-1.5 h-1.5 rounded-full bg-slate-500/45 shadow-[0_0_5px_rgba(255,255,255,0.95)] animate-mist-drop"
                      style={
                        {
                          left: d.left,
                          animationDelay: d.delay,
                          '--dx': d.dx,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>

                <div className="absolute right-[18%] top-[61%] z-0 flex flex-col items-center">
                  <div className="w-8 h-16 rounded-full bg-gradient-to-b from-slate-300/65 via-white/85 to-transparent blur-[4px] animate-mist-right" />
                  <div
                    className="absolute top-0 w-10 h-20 rounded-full bg-gradient-to-b from-slate-400/30 via-slate-200/45 to-transparent blur-[7px] animate-mist-right"
                    style={{ animationDelay: '210ms' }}
                  />
                  {[
                    { dx: '12px', delay: '0ms', right: '18%' },
                    { dx: '5px', delay: '150ms', right: '52%' },
                    { dx: '16px', delay: '300ms', right: '36%' },
                    { dx: '-2px', delay: '410ms', right: '70%' },
                  ].map((d, i) => (
                    <span
                      key={`r-${i}`}
                      className="absolute top-1 w-1.5 h-1.5 rounded-full bg-slate-500/45 shadow-[0_0_5px_rgba(255,255,255,0.95)] animate-mist-drop"
                      style={
                        {
                          right: d.right,
                          animationDelay: d.delay,
                          '--dx': d.dx,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>
              </>
            )}

            <svg
              viewBox="0 0 220 132"
              className="relative z-10 w-full h-full drop-shadow-[0_14px_20px_rgba(15,16,18,0.22)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="fdBody" x1="110" y1="30" x2="110" y2="66" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3f3f46" />
                  <stop offset="55%" stopColor="#18181b" />
                  <stop offset="100%" stopColor="#09090b" />
                </linearGradient>
                <linearGradient id="fdTank" x1="90" y1="54" x2="130" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="65%" stopColor="#e4e4e7" />
                  <stop offset="100%" stopColor="#d4d4d8" />
                </linearGradient>
                <linearGradient id="fdRotor" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#18181b" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#18181b" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#18181b" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="fdSprayCone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft spray fan cones emerging right below nozzles */}
              {frame.spraying && (
                <g>
                  <polygon points="46,72 16,124 76,124" fill="url(#fdSprayCone)" />
                  <polygon points="174,72 144,124 204,124" fill="url(#fdSprayCone)" />
                </g>
              )}

              {/* Rear perspective arms (subtle depth) */}
              <path d="M90 48 L56 38" stroke="#27272a" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M130 48 L164 38" stroke="#27272a" strokeWidth="5.5" strokeLinecap="round" />
              {/* Rear motor pods */}
              <rect x="49" y="29" width="14" height="11" rx="3" fill="#18181b" />
              <rect x="157" y="29" width="14" height="11" rx="3" fill="#18181b" />
              {/* Rear spinning rotor streaks */}
              <g style={{ transformOrigin: '56px 26px' }} className="animate-rotor-spin">
                <ellipse cx="56" cy="26" rx="26" ry="2.6" fill="url(#fdRotor)" />
              </g>
              <g style={{ transformOrigin: '164px 26px' }} className="animate-rotor-spin">
                <ellipse cx="164" cy="26" rx="26" ry="2.6" fill="url(#fdRotor)" />
              </g>

              {/* Curved carbon landing gear skids */}
              <path
                d="M84 62 L76 96 C75 102 80 105 88 105 L132 105 C140 105 145 102 144 96 L136 62"
                stroke="#18181b"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Skid horizontal brace */}
              <line x1="80" y1="88" x2="140" y2="88" stroke="#3f3f46" strokeWidth="2.5" strokeLinecap="round" />

              {/* Dual side spray boom drops & brass/black mist nozzles */}
              <path d="M44 48 L44 64 L48 68" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M176 48 L176 64 L172 68" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M41 68 H51 L49 74 H43 Z" fill="#18181b" />
              <path d="M169 68 H179 L177 74 H171 Z" fill="#18181b" />

              {/* Sculpted white belly agricultural tank */}
              <rect x="89" y="54" width="42" height="39" rx="10" fill="url(#fdTank)" stroke="#a1a1aa" strokeWidth="1.2" />
              {/* Tank level lines */}
              <line x1="97" y1="68" x2="112" y2="68" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="97" y1="75" x2="108" y2="75" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="97" y1="82" x2="110" y2="82" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" />

              {/* Main front carbon arms */}
              <path d="M90 48 L34 45" stroke="#0f1012" strokeWidth="7" strokeLinecap="round" />
              <path d="M130 48 L186 45" stroke="#0f1012" strokeWidth="7" strokeLinecap="round" />
              {/* Brushed metallic arm highlights */}
              <path d="M88 46.5 L38 43.8" stroke="#71717a" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
              <path d="M132 46.5 L182 43.8" stroke="#71717a" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />

              {/* Center chassis fuselage & aerodynamic dome */}
              <path
                d="M78 49 C78 36 92 31 110 31 C128 31 142 36 142 49 C142 56 135 60 125 60 L95 60 C85 60 78 56 78 49 Z"
                fill="url(#fdBody)"
              />
              {/* Subtle top specular glass crest */}
              <path d="M92 37 C100 33.5 120 33.5 128 37" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
              {/* Front avionics strip */}
              <rect x="97" y="45" width="26" height="5" rx="2.5" fill="#e4e4e7" />
              <circle cx="110" cy="47.5" r="1.4" fill="#0f1012" />
              {/* Folding RTK GPS antenna mast */}
              <line x1="110" y1="31" x2="110" y2="20" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="110" cy="19" rx="7" ry="2.6" fill="#27272a" />

              {/* Front brushless motors */}
              <rect x="26" y="33" width="16" height="14" rx="3.5" fill="#0f1012" />
              <rect x="29" y="35" width="10" height="3" rx="1" fill="#71717a" opacity="0.6" />
              <rect x="178" y="33" width="16" height="14" rx="3.5" fill="#0f1012" />
              <rect x="181" y="35" width="10" height="3" rx="1" fill="#71717a" opacity="0.6" />

              {/* Spinning high-speed front rotors */}
              <g style={{ transformOrigin: '34px 29px' }} className="animate-rotor-spin">
                <ellipse cx="34" cy="29" rx="33" ry="3.2" fill="url(#fdRotor)" />
                <line x1="2" y1="29" x2="66" y2="29" stroke="#0f1012" strokeWidth="2.1" strokeLinecap="round" />
              </g>
              <g style={{ transformOrigin: '186px 29px' }} className="animate-rotor-spin">
                <ellipse cx="186" cy="29" rx="33" ry="3.2" fill="url(#fdRotor)" />
                <line x1="154" y1="29" x2="218" y2="29" stroke="#0f1012" strokeWidth="2.1" strokeLinecap="round" />
              </g>
              {/* Rotor hub caps */}
              <circle cx="34" cy="29" r="3" fill="#0f1012" />
              <circle cx="186" cy="29" r="3" fill="#0f1012" />
            </svg>
          </div>

          {/* Sleek Monochrome Order Parcel strapped cleanly beneath skids */}
          {frame.carrying && (
            <div
              className="relative z-20 flex flex-col items-center -mt-3.5"
              style={{
                transform: `translateY(${frame.parcelDropY}px)`,
                opacity: frame.parcelOpacity,
              }}
            >
              <svg viewBox="0 0 46 14" className="w-11 h-3.5 -mb-0.5" fill="none">
                <path d="M9 0 L17 14 M37 0 L29 14" stroke="#0f1012" strokeWidth="1.4" strokeOpacity="0.7" />
              </svg>
              <div className="px-3 py-1 rounded-full bg-[#0f1012] text-white text-[10px] font-semibold tracking-tight shadow-[0_12px_24px_-6px_rgba(15,16,18,0.4)] border border-white/20 whitespace-nowrap max-w-[148px] truncate">
                {task.label}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
