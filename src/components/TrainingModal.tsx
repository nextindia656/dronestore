import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  MapPin,
  Clock,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  Users,
  Weight,
  BatteryCharging,
  Compass,
} from 'lucide-react';
import type { SpotlightProgram } from '../data/storeData';

interface TrainingModalProps {
  program: SpotlightProgram | null;
  onClose: () => void;
}

export function TrainingModal({ program, onClose }: TrainingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Lock background scroll and allow Escape key to close cleanly
  useEffect(() => {
    if (!program) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setName('');
        setPhone('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [program, onClose]);

  if (!program) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60 backdrop-blur-sm animate-backdrop-in"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="training-modal-title"
    >
      <div
        className="relative w-full sm:max-w-2xl rounded-t-[28px] sm:rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[90vh] flex flex-col animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div
          className="sm:hidden absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-10 h-1 rounded-full bg-white/75"
          aria-hidden="true"
        />

        <div className="relative h-48 sm:h-52 shrink-0">
          <img
            src={program.image}
            alt={program.org}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/45 to-slate-950/15" />
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close details"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white active:scale-95 text-slate-900 flex items-center justify-center shadow transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 sm:left-6 sm:right-6 text-white">
            <p className="text-[11px] sm:text-xs font-mono text-white/75">
              {program.approvalCode} · {program.certification}
            </p>
            <h3
              id="training-modal-title"
              className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5 leading-snug"
            >
              {program.org}
            </h3>
            <p className="text-xs sm:text-sm text-white/85 mt-0.5">{program.headline}</p>
          </div>
        </div>

        <div
          className="p-5 sm:p-6 overflow-y-auto space-y-5 overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Key Program & Training Drone Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Location</span>
              </div>
              <div className="font-semibold text-slate-900 leading-snug">{program.location}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Duration</span>
              </div>
              <div className="font-semibold text-slate-900 font-mono tabular-nums">
                {program.duration}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Next Batch</span>
              </div>
              <div className="font-semibold text-slate-900">{program.nextBatch}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>Course Fee</span>
              </div>
              <div className="font-semibold text-slate-900 font-mono tabular-nums">
                {program.fee}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border border-black/[0.06] bg-white px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#6b7280] text-[11px] mb-0.5">
                <Weight className="w-3.5 h-3.5 text-[#0f1012] shrink-0" />
                <span className="truncate">Payload</span>
              </div>
              <div className="font-mono font-bold text-[#0f1012] tabular-nums">
                {program.maxPayload}
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#6b7280] text-[11px] mb-0.5">
                <BatteryCharging className="w-3.5 h-3.5 text-[#0f1012] shrink-0" />
                <span className="truncate">Flight Hrs</span>
              </div>
              <div className="font-mono font-bold text-[#0f1012] tabular-nums">
                {program.flightHours}
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#6b7280] text-[11px] mb-0.5">
                <Compass className="w-3.5 h-3.5 text-[#0f1012] shrink-0" />
                <span className="truncate">Coverage</span>
              </div>
              <div className="font-mono font-bold text-[#0f1012] tabular-nums">
                {program.coverage}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0f1012] mb-2">Program Highlights</h4>
            <ul className="space-y-2">
              {program.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm text-[#52525b]">
                  <ShieldCheck className="w-4 h-4 text-[#0f1012] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-4 pb-2 sm:pb-0">
            {submitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Callback requested for {name}</p>
                  <p className="text-xs text-emerald-800/80">
                    The {program.org} coordinator will reach out on {phone} with seat availability.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900">Reserve a Training Seat</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f4f4f5] border border-transparent focus:bg-white focus:border-[#0f1012]/30 focus:outline-none transition-colors"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f4f4f5] border border-transparent focus:bg-white focus:border-[#0f1012]/30 focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#0f1012] hover:bg-[#27272a] active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
