import { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import type { SparePartItem } from '../data/storeData';
import { SparePartVector } from './CategoryIcons';

export interface CartEntry {
  item: SparePartItem;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  entries,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
    }, 150);
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-stage-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-slate-900" />
            <h3 className="text-base font-bold text-slate-900">Your Cart</h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              <h4 className="text-lg font-bold text-slate-900">Order Confirmed</h4>
              <p className="text-sm text-slate-500 max-w-xs">
                Your genuine drone spare parts order has been queued for dispatch from the Hyderabad hub.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-2 text-slate-500">
              <ShoppingBag className="w-10 h-10 text-slate-300" />
              <p className="text-sm font-medium text-slate-700">Your cart is empty</p>
              <p className="text-xs max-w-[220px]">
                Hover over Spare Parts in the Explore strip to add genuine drone components.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {entries.map(({ item, qty }) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-slate-200"
                >
                  <div className="w-14 h-14 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                    <SparePartVector type={item.iconType} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{item.name}</div>
                    <div className="text-xs font-mono text-slate-500 tabular-nums">
                      ₹{item.price.toLocaleString('en-IN')} · {item.sku}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-6 h-6 rounded border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-semibold w-5 text-center tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-6 h-6 rounded border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="p-1.5 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!checkedOut && entries.length > 0 && (
          <div className="p-6 border-t border-slate-200 space-y-3 bg-slate-50/70">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="text-base font-bold font-mono tabular-nums text-slate-900">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 rounded-full bg-[#0f1012] hover:bg-[#27272a] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Place Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
