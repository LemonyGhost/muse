import React from 'react';

const brands = ['All Brands', 'Citadel', 'Vallejo', 'AK Interactive', 'Tamiya'];

const FilterChips = ({ selectedBrand, setSelectedBrand, viewMode, setViewMode }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Brand Filter Chips */}
      <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 transition-colors ${
              selectedBrand === brand
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-[#1c2e36] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-[#92b7c9]'
            }`}
          >
            <p className="text-sm font-medium leading-normal">{brand}</p>
            {brand !== 'All Brands' && <span className="material-symbols-outlined text-sm">expand_more</span>}
          </button>
        ))}
      </div>

      {/* Segmented Control */}
      <div className="flex px-4 py-3 bg-slate-50 dark:bg-background-dark/50 border-y border-slate-200 dark:border-slate-800">
        <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-slate-200 dark:bg-[#1c2e36] p-1">
          <button
            onClick={() => setViewMode('Owned')}
            className={`flex h-full grow items-center justify-center overflow-hidden rounded-md px-2 text-sm font-bold leading-normal transition-all ${
              viewMode === 'Owned' ? 'bg-white dark:bg-background-dark shadow-sm text-primary' : 'text-slate-500 dark:text-[#92b7c9]'
            }`}
          >
            <span className="truncate">Owned</span>
          </button>
          <button
            onClick={() => setViewMode('Wishlist')}
            className={`flex h-full grow items-center justify-center overflow-hidden rounded-md px-2 text-sm font-bold leading-normal transition-all ${
              viewMode === 'Wishlist' ? 'bg-white dark:bg-background-dark shadow-sm text-primary' : 'text-slate-500 dark:text-[#92b7c9]'
            }`}
          >
            <span className="truncate">Wishlist</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterChips;
