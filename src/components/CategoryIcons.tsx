import type { CategoryId, SparePartItem } from '../data/storeData';

interface CategoryIconProps {
  id: CategoryId;
  active?: boolean;
}

/**
 * Crisp resting-state icons matching the reference Explore strip.
 * Hovering / activating triggers subtle compositor-only separation of sub-parts.
 */
export function CategoryIcon({ id, active = false }: CategoryIconProps) {
  switch (id) {
    case 'drones':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible animate-gentle-icon" fill="none" aria-hidden="true">
          {/* Top rotors lift outward on hover/active */}
          <g
            style={{
              transform: active ? 'translateY(-3.5px) scale(1.06)' : 'translateY(0) scale(1)',
              transformOrigin: '32px 24px',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse cx="11.5" cy="23.5" rx="8.5" ry="1.8" fill="#0f1012" fillOpacity="0.92" />
            <ellipse cx="52.5" cy="23.5" rx="8.5" ry="1.8" fill="#0f1012" fillOpacity="0.92" />
            <ellipse cx="22" cy="17.5" rx="6.8" ry="1.5" fill="#3f3f46" />
            <ellipse cx="42" cy="17.5" rx="6.8" ry="1.5" fill="#3f3f46" />
            <rect x="10.3" y="23.5" width="2.4" height="4.2" rx="1" fill="#0f1012" />
            <rect x="51.3" y="23.5" width="2.4" height="4.2" rx="1" fill="#0f1012" />
            <rect x="20.9" y="17.5" width="2.2" height="4" rx="1" fill="#18181b" />
            <rect x="40.9" y="17.5" width="2.2" height="4" rx="1" fill="#18181b" />
          </g>

          {/* Main folding carbon arms & canopy */}
          <g
            style={{
              transform: active ? 'translateY(-0.5px)' : 'translateY(0)',
              transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M11.5 27.5 L32 30.8 L52.5 27.5" stroke="#0f1012" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M22 21.5 L32 28.5 L42 21.5" stroke="#3f3f46" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M16 32.5 L32 31.6 L48 32.5" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
            <rect x="24.5" y="26.8" width="15" height="7" rx="3.2" fill="#0f1012" />
            <rect x="28" y="24.5" width="8" height="3.2" rx="1.4" fill="#3f3f46" />
            <circle cx="32" cy="30.2" r="1.4" fill="#10b981" />
          </g>

          {/* Sculpted spray tank & curved carbon skids */}
          <g
            style={{
              transform: active ? 'translateY(3.5px)' : 'translateY(0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="26.5" y="34" width="11" height="7" rx="2.4" fill="#f4f4f5" stroke="#0f1012" strokeWidth="1.6" />
            <path d="M24 35 L20 46.5 M40 35 L44 46.5" stroke="#0f1012" strokeWidth="2" strokeLinecap="round" />
            <path d="M15.5 46.8 L26 46.8 M38 46.8 L48.5 46.8" stroke="#0f1012" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M13.5 40 H50.5" stroke="#52525b" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="15.5" cy="42" r="1.4" fill="#10b981" />
            <circle cx="48.5" cy="42" r="1.4" fill="#10b981" />
          </g>
        </svg>
      );

    case 'batteries':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible" fill="none" aria-hidden="true">
          {/* Top cap lifts up on hover/active */}
          <g
            style={{
              transform: active ? 'translate(-2px, -5px) rotate(-4deg)' : 'translate(0, 0) rotate(0deg)',
              transformOrigin: '32px 20px',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="19" y="16" width="8" height="4.5" rx="1.4" fill="#334155" />
            <rect x="37" y="14" width="8" height="5" rx="1.4" fill="#1e293b" />
            <path d="M13 24 L27 16 L51 20 L38 28 Z" fill="#475569" />
            <rect x="24" y="18.5" width="16" height="2.4" rx="1" fill="#1e293b" />
          </g>

          {/* Exposed internal BMS chip peeking out when active */}
          <g
            style={{
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(-1.5px)' : 'translateY(3px)',
              transition: 'all 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M18 27 L31 21 L46 24 L34 30 Z" fill="#16a34a" />
            <rect x="28" y="23.5" width="5" height="3" rx="0.6" fill="#0f172a" />
          </g>

          {/* Main armored battery chassis */}
          <g
            style={{
              transform: active ? 'translateY(2px)' : 'translateY(0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M13 24 L38 28 L38 50 L13 45 Z" fill="#1e293b" />
            <path d="M38 28 L51 20 L51 42 L38 50 Z" fill="#0f172a" />
            {/* Side ribs */}
            <path d="M41.5 29 L41.5 45 M45 27 L45 43 M48 25 L48 41" stroke="#334155" strokeWidth="1.4" strokeLinecap="round" />
            {/* White lightning bolt */}
            <path
              d="M27.5 31 L22 38.5 H26.2 L24.5 44.5 L31 36.2 H26.8 L27.5 31Z"
              fill="#ffffff"
              style={{
                transform: active ? 'scale(1.12)' : 'scale(1)',
                transformOrigin: '26.5px 37.5px',
                transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </g>
        </svg>
      );

    case 'rpto':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible" fill="none" aria-hidden="true">
          {/* Board / certificate lifts out on hover */}
          <g
            style={{
              transform: active ? 'translate(2.5px, -3.5px) scale(1.04)' : 'translate(0, 0) scale(1)',
              transformOrigin: '36px 24px',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="20" y="13" width="31" height="20" rx="2.5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="30" cy="23" r="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
            <path d="M30 18 L30 23 L34 23" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M39 20 H47 M39 24.5 H45" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          {/* Instructor */}
          <g
            style={{
              transform: active ? 'translateX(-2.5px)' : 'translateX(0)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="17" cy="28" r="4" fill="#1e293b" />
            <path d="M10 42 C10 36 24 36 24 42 Z" fill="#1e3a8a" />
            <path d="M22 33 L29 27" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          {/* Trainees */}
          <g
            style={{
              transform: active ? 'translateY(2px)' : 'translateY(0)',
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="29" cy="40" r="3" fill="#0f172a" />
            <circle cx="38" cy="40" r="3" fill="#0f172a" />
            <circle cx="47" cy="40" r="3" fill="#0f172a" />
            <path d="M24 50 C24 45 34 45 34 50 Z" fill="#0f172a" />
            <path d="M33 50 C33 45 43 45 43 50 Z" fill="#0f172a" />
            <path d="M42 50 C42 45 52 45 52 50 Z" fill="#0f172a" />
          </g>
        </svg>
      );

    case 'service':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible" fill="none" aria-hidden="true">
          {/* Outer gear rotates smoothly on hover */}
          <g
            style={{
              transform: active ? 'rotate(38deg) scale(1.06)' : 'rotate(0deg) scale(1)',
              transformOrigin: '32px 32px',
              transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M28 11 H36 L37.6 17.2 C39.3 17.8 40.9 18.7 42.3 19.9 L48.2 17.4 L52.2 24.3 L47.2 28.4 C47.5 29.6 47.6 30.8 47.6 32 C47.6 33.2 47.5 34.4 47.2 35.6 L52.2 39.7 L48.2 46.6 L42.3 44.1 C40.9 45.3 39.3 46.2 37.6 46.8 L36 53 H28 L26.4 46.8 C24.7 46.2 23.1 45.3 21.7 44.1 L15.8 46.6 L11.8 39.7 L16.8 35.6 C16.5 34.4 16.4 33.2 16.4 32 C16.4 30.8 16.5 29.6 16.8 28.4 L11.8 24.3 L15.8 17.4 L21.7 19.9 C23.1 18.7 24.7 17.8 26.4 17.2 Z"
              fill="#1e293b"
            />
            <circle cx="32" cy="32" r="9.5" fill="#eef2f7" />
          </g>
          {/* Wrench lifts & counter-rotates */}
          <g
            style={{
              transform: active ? 'translate(2.5px, -2.5px) rotate(-14deg) scale(1.08)' : 'translate(0, 0) rotate(0deg)',
              transformOrigin: '34px 34px',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M27.2 26.4 C29.8 24.8 33.2 25.3 35.1 27.6 C36.5 29.2 36.8 31.4 36.1 33.3 L44.6 41.8 C45.8 43 45.8 44.9 44.6 46.1 C43.4 47.3 41.5 47.3 40.3 46.1 L31.8 37.6 C29.9 38.3 27.7 38 26.1 36.6 C23.8 34.7 23.3 31.3 24.9 28.7 L29.2 32.9 L31.5 30.6 Z"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'compare':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible" fill="none" aria-hidden="true">
          {/* Left card tilts and separates left */}
          <g
            style={{
              transform: active ? 'translate(-4px, -1px) rotate(-7deg)' : 'translate(0, 0) rotate(-3deg)',
              transformOrigin: '20px 32px',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="10" y="16" width="21" height="30" rx="3" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
            <path d="M14 25 L27 25 M16 28 L25 28" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="14" y="33" width="12" height="2" rx="1" fill="#94a3b8" />
            <rect x="14" y="38" width="9" height="2" rx="1" fill="#cbd5e1" />
          </g>
          {/* Right card tilts and separates right */}
          <g
            style={{
              transform: active ? 'translate(4px, -1px) rotate(7deg)' : 'translate(0, 0) rotate(3deg)',
              transformOrigin: '44px 32px',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="33" y="16" width="21" height="30" rx="3" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
            <path d="M37 25 L50 25 M39 28 L48 28" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="37" y="33" width="12" height="2" rx="1" fill="#94a3b8" />
            <rect x="37" y="38" width="9" height="2" rx="1" fill="#cbd5e1" />
          </g>
          {/* VS emblem pops forward */}
          <g
            style={{
              transform: active ? 'scale(1.16)' : 'scale(1)',
              transformOrigin: '32px 35px',
              transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle cx="32" cy="35" r="7.5" fill="#1e293b" stroke="#ffffff" strokeWidth="1.6" />
            <text
              x="32"
              y="38.2"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="7.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              VS
            </text>
          </g>
        </svg>
      );

    case 'spares':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 overflow-visible" fill="none" aria-hidden="true">
          {/* Propeller lifts diagonally */}
          <g
            style={{
              transform: active ? 'translate(-2.5px, -4px) rotate(-16deg)' : 'translate(0, 0) rotate(-26deg)',
              transformOrigin: '29px 23px',
              transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ellipse cx="19" cy="23" rx="10" ry="3.2" fill="#334155" />
            <ellipse cx="39" cy="23" rx="10" ry="3.2" fill="#1e293b" />
            <circle cx="29" cy="23" r="3" fill="#0f172a" />
          </g>
          {/* Brushless motor lifts right */}
          <g
            style={{
              transform: active ? 'translate(4px, -2px)' : 'translate(0, 0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="37" y="29" width="13" height="10" rx="2.5" fill="#1e293b" />
            <ellipse cx="43.5" cy="29" rx="6.5" ry="2.2" fill="#475569" />
            <rect x="42.2" y="24.5" width="2.6" height="4.5" rx="1" fill="#94a3b8" />
          </g>
          {/* ESC controller shifts left/down */}
          <g
            style={{
              transform: active ? 'translate(-3px, 3px)' : 'translate(0, 0)',
              transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path d="M13 38 L27 32 L40 39 L26 47 Z" fill="#1e293b" />
            <path d="M13 38 L26 47 L26 51 L13 42 Z" fill="#0f172a" />
            <path d="M26 47 L40 39 L40 43 L26 51 Z" fill="#334155" />
            <circle cx="26" cy="39.5" r="2" fill="#f59e0b" />
          </g>
        </svg>
      );
  }
}

export function SparePartVector({ type }: { type: SparePartItem['iconType'] }) {
  switch (type) {
    case 'nozzle':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="26" y="10" width="12" height="14" rx="2" fill="#1e293b" />
          <rect x="18" y="24" width="28" height="8" rx="2" fill="#334155" />
          <path d="M25 32 L39 32 L36 42 L28 42 Z" fill="#2563eb" />
          <path d="M26 46 L22 54 M32 46 L32 56 M38 46 L42 54" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
        </svg>
      );
    case 'motor':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="29" y="10" width="6" height="10" rx="1.5" fill="#94a3b8" />
          <rect x="14" y="20" width="36" height="22" rx="5" fill="#1e293b" />
          <rect x="18" y="24" width="28" height="4" rx="1" fill="#3b82f6" />
          <path d="M20 34 H44" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="22" y="42" width="20" height="8" rx="2" fill="#0f172a" />
          <path d="M25 50 L22 56 M32 50 L32 56 M39 50 L42 56" stroke="#b45309" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'pump':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="12" y="22" width="26" height="20" rx="4" fill="#1e293b" />
          <rect x="34" y="18" width="16" height="28" rx="4" fill="#334155" />
          <circle cx="42" cy="32" r="5" fill="#64748b" />
          <rect x="38" y="10" width="8" height="8" rx="1.5" fill="#2563eb" />
          <rect x="38" y="46" width="8" height="8" rx="1.5" fill="#2563eb" />
          <path d="M18 28 H30 M18 36 H30" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'propeller':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <g transform="rotate(-18 32 32)">
            <ellipse cx="16" cy="32" rx="14" ry="4.5" fill="#1e293b" />
            <ellipse cx="48" cy="32" rx="14" ry="4.5" fill="#334155" />
            <circle cx="32" cy="32" r="5" fill="#0f172a" />
            <circle cx="32" cy="32" r="2" fill="#e2e8f0" />
          </g>
        </svg>
      );
    case 'fc':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="14" y="18" width="36" height="28" rx="4" fill="#15803d" />
          <rect x="24" y="25" width="16" height="14" rx="2" fill="#0f172a" />
          <path d="M18 24 H21 M18 32 H21 M18 40 H21 M43 24 H46 M43 32 H46 M43 40 H46" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 14 V18 M32 14 V18 M38 14 V18 M26 46 V50 M32 46 V50 M38 46 V50" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'esc':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="32" height="28" rx="3" fill="#0f172a" />
          <rect x="20" y="22" width="24" height="4" rx="1" fill="#3b82f6" />
          <rect x="20" y="30" width="24" height="4" rx="1" fill="#334155" />
          <rect x="20" y="38" width="24" height="4" rx="1" fill="#334155" />
          <path d="M23 12 V18 M41 12 V18" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 46 V53 M32 46 V53 M40 46 V53" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'rtk':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="24" rx="18" ry="8" fill="#1e293b" />
          <ellipse cx="32" cy="21" rx="14" ry="5" fill="#2563eb" />
          <rect x="29" y="30" width="6" height="20" rx="2" fill="#334155" />
          <rect x="22" y="48" width="20" height="5" rx="2" fill="#0f172a" />
        </svg>
      );
    case 'skid':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M22 14 L18 46 M42 14 L46 46" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 46 H26 M38 46 H52" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M20 26 H44" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'drone':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <ellipse cx="14" cy="22" rx="9" ry="2" fill="#1e293b" />
          <ellipse cx="50" cy="22" rx="9" ry="2" fill="#1e293b" />
          <path d="M14 26 L32 30 L50 26" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <rect x="24" y="25" width="16" height="8" rx="3" fill="#2563eb" />
          <rect x="26" y="33" width="12" height="8" rx="2" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.5" />
          <path d="M22 35 L18 47 M42 35 L46 47 M14 47 H24 M40 47 H50" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="22" y="13" width="20" height="5" rx="1.5" fill="#475569" />
          <rect x="16" y="18" width="32" height="34" rx="5" fill="#0f172a" />
          <path d="M33 25 L25 36 H31 L29 45 L39 33 H33 L33 25 Z" fill="#ffffff" />
        </svg>
      );
  }
}
