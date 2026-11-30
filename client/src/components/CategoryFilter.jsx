import React, { useEffect, useRef } from 'react';
import { Search, X, Flame, Utensils, Sparkles, CupSoda, UtensilsCrossed, LayoutGrid } from 'lucide-react';

const ICON_MAP = {
  Flame: Flame,
  Utensils: Utensils,
  Bowl: UtensilsCrossed,
  Sparkles: Sparkles,
  CupSoda: CupSoda,
};

function CategoryTab({ isActive, onClick, icon: Icon, label, count }) {
  const ref = useRef(null);

  // Geser tab aktif ke tengah agar selalu terlihat di layar kecil
  useEffect(() => {
    if (isActive) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [isActive]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 border shrink-0 ${
        isActive
          ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-md'
          : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-neutral-900 dark:hover:text-neutral-200'
      }`}
    >
      <Icon className={`w-3.5 h-3.5 ${isActive ? '' : 'text-red-500'}`} aria-hidden="true" />
      <span>{label}</span>
      {count > 0 && (
        <span
          className={`text-[10px] px-1.5 rounded-full tabular-nums ${
            isActive ? 'bg-white/20 dark:bg-neutral-900/15' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export default function CategoryFilter({
  categories = [],
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="sticky top-14 sm:top-16 z-30 -mx-4 px-4 pt-3 pb-2 mb-4 bg-stone-50/90 dark:bg-neutral-950/90 backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        {/* Search */}
        <div className="relative md:w-80 shrink-0">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari ayam geprek, es teh..."
            aria-label="Cari menu"
            enterKeyHint="search"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-neutral-200 pl-10 pr-10 py-2.5 rounded-2xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus-visible:ring-offset-0 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 transition-all shadow-sm dark:shadow-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 dark:hover:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div
          role="toolbar"
          aria-label="Kategori menu"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 py-0.5 [mask-image:linear-gradient(to_right,transparent,#000_16px,#000_calc(100%-24px),transparent)] md:[mask-image:none]"
        >
          <CategoryTab
            isActive={activeCategory === ''}
            onClick={() => onSelectCategory('')}
            icon={LayoutGrid}
            label="Semua"
          />
          {categories.map((cat) => (
            <CategoryTab
              key={cat.id}
              isActive={activeCategory === cat.slug}
              onClick={() => onSelectCategory(cat.slug)}
              icon={ICON_MAP[cat.icon] || Utensils}
              label={cat.name}
              count={cat.menus_count}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
