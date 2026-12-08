import React, { useState } from 'react';
import { Flame, Star, Plus, UtensilsCrossed } from 'lucide-react';
import { hasSizes } from '../utils/price';

export default function MenuCard({ menu, onSelect }) {
  const [imgState, setImgState] = useState('loading'); // loading | loaded | error
  const isAvailable = menu.is_available !== false;
  const fromPrice = hasSizes(menu);

  return (
    <button
      type="button"
      onClick={() => isAvailable && onSelect(menu)}
      disabled={!isAvailable}
      aria-label={`${menu.name}, ${fromPrice ? 'mulai ' : ''}Rp ${menu.price.toLocaleString('id-ID')}${isAvailable ? '' : ', habis'}`}
      className="group text-left bg-white dark:bg-neutral-900/70 border border-neutral-200/90 dark:border-neutral-800/90 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-sm enabled:hover:-translate-y-0.5 enabled:hover:border-red-500/40 enabled:hover:shadow-xl enabled:hover:shadow-red-600/10 enabled:active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {imgState === 'loading' && (
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent" />
          </div>
        )}
        {imgState === 'error' ? (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-300 dark:text-neutral-700">
            <UtensilsCrossed className="w-10 h-10" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={menu.image_url}
            alt=""
            loading="lazy"
            onLoad={() => setImgState('loaded')}
            onError={() => setImgState('error')}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
              imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Gradient bawah agar badge selalu terbaca */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" aria-hidden="true" />

        {menu.is_best_seller && (
          <span className="absolute top-2 left-2 bg-amber-400 text-neutral-950 font-extrabold text-[9px] sm:text-[10px] tracking-wide px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-1 shadow-md">
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-neutral-950" aria-hidden="true" />
            <span className="sm:hidden">FAVORIT</span>
            <span className="hidden sm:inline">BEST SELLER</span>
          </span>
        )}

        {menu.is_spicy_customizable && menu.max_spicy_level > 0 && (
          <span className="absolute bottom-2 left-2 bg-white/95 dark:bg-neutral-950/85 backdrop-blur text-red-600 dark:text-red-400 font-bold text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
            <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-red-500 text-red-500" aria-hidden="true" />
            Pedas 0–{menu.max_spicy_level}
          </span>
        )}

        {!isAvailable && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-xs font-extrabold tracking-widest">
            HABIS
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col gap-2 w-full">
        <h3 className="font-bold text-[13px] sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
          {menu.name}
        </h3>
        {menu.description && (
          <p className="hidden sm:block text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed -mt-1">
            {menu.description}
          </p>
        )}

        <div className="flex items-center justify-between gap-2 mt-auto">
          <span className="font-extrabold text-sm sm:text-[15px] text-neutral-900 dark:text-white tabular-nums leading-tight">
            {fromPrice && (
              <span className="block text-[10px] font-semibold text-neutral-500 dark:text-neutral-400">mulai</span>
            )}
            Rp {menu.price.toLocaleString('id-ID')}
          </span>

          {isAvailable && (
            <span
              aria-hidden="true"
              className="flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto sm:gap-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-red-600 text-white sm:bg-neutral-100 sm:text-neutral-800 sm:dark:bg-neutral-800 sm:dark:text-neutral-200 sm:group-hover:bg-red-600 sm:group-hover:text-white text-xs font-bold transition-colors shrink-0 shadow-sm shadow-red-600/20 sm:shadow-none"
            >
              <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Pesan</span>
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
