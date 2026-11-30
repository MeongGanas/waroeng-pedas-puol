import React, { useEffect, useRef, useState } from 'react';
import { Flame, ShoppingBag, MapPin, History, Check, Pencil } from 'lucide-react';
import { useCart } from '../context/CartContext';

function TableChip() {
  const { tableNumber, setTableNumber } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(tableNumber);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const startEdit = () => {
    setDraft(tableNumber);
    setIsEditing(true);
  };

  const commit = () => {
    setTableNumber(draft.trim());
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          commit();
        }}
        className="flex items-center gap-1 bg-white dark:bg-neutral-900 border border-red-500 ring-2 ring-red-500/20 pl-2 pr-1 py-1 rounded-xl text-xs"
      >
        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="No."
          aria-label="Nomor meja"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
          className="w-10 sm:w-12 bg-transparent font-bold text-red-600 dark:text-red-400 focus:outline-none focus-visible:ring-0 placeholder:text-neutral-400 text-xs"
        />
        <button
          type="submit"
          aria-label="Simpan nomor meja"
          className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center"
        >
          <Check className="w-3.5 h-3.5" />
        </button>
      </form>
    );
  }

  return (
    <button
      type="button"
      onClick={startEdit}
      aria-label={tableNumber ? `Meja ${tableNumber}, ketuk untuk mengubah` : 'Isi nomor meja'}
      className={`group flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
        tableNumber
          ? 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300'
          : 'bg-amber-50 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300 border-dashed'
      }`}
    >
      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {tableNumber ? (
        <>
          <span className="hidden sm:inline font-medium opacity-80">Meja</span>
          <span className="font-extrabold font-mono">{tableNumber}</span>
          <Pencil className="w-3 h-3 opacity-50 group-hover:opacity-100 hidden sm:block" aria-hidden="true" />
        </>
      ) : (
        <span>
          <span className="sm:hidden">Meja?</span>
          <span className="hidden sm:inline">Isi No. Meja</span>
        </span>
      )}
    </button>
  );
}

export default function Navbar({ onOpenCart, onOpenHistory }) {
  const { totalItemsCount, totalAmount, lastAdded } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/80 dark:border-neutral-800/80 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 rounded-xl">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-600/25 shrink-0">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-extrabold text-sm sm:text-base md:text-lg tracking-tight text-neutral-900 dark:text-white leading-tight truncate">
              <span className="hidden min-[380px]:inline">Waroeng </span>Pedes{' '}
              <span className="text-red-600 dark:text-red-500">Puooll!</span>
            </h1>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 font-medium flex items-center gap-1.5">
              <span className="relative flex w-1.5 h-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
              Buka 10:00 – 22:00
            </p>
          </div>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <TableChip />

          <button
            type="button"
            onClick={onOpenHistory}
            aria-label="Riwayat pesanan saya"
            className="flex items-center justify-center gap-1.5 w-9 h-9 md:w-auto md:px-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-300 rounded-xl text-xs font-semibold transition-colors shrink-0"
          >
            <History className="w-4 h-4" aria-hidden="true" />
            <span className="hidden md:inline">Riwayat</span>
          </button>

          <button
            type="button"
            key={lastAdded?.at}
            onClick={onOpenCart}
            aria-label={`Keranjang, ${totalItemsCount} item`}
            className={`relative flex items-center justify-center gap-2 h-9 w-9 sm:w-auto sm:px-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-red-700/20 transition-colors active:scale-95 shrink-0 ${
              lastAdded ? 'animate-cart-bump' : ''
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline tabular-nums">
              {totalItemsCount > 0 ? `Rp ${totalAmount.toLocaleString('id-ID')}` : 'Keranjang'}
            </span>
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 sm:static bg-amber-400 text-neutral-950 text-[10px] font-extrabold px-1.5 rounded-full min-w-[18px] h-[18px] leading-[18px] text-center ring-2 ring-white dark:ring-neutral-950 sm:ring-0">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
