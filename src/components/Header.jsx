import React from 'react';

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center p-4 pb-2 justify-between">
        <div className="text-slate-900 dark:text-white flex size-10 items-center justify-center">
          <span className="material-symbols-outlined">menu</span>
        </div>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Paint Inventory</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-transparent text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </div>
      {/* Search Bar */}
      <div className="px-4 py-3">
        <label className="flex flex-col min-w-40 h-11 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
            <div className="text-slate-400 dark:text-[#92b7c9] flex border-none bg-white dark:bg-[#1c2e36] items-center justify-center pl-4 rounded-l-xl border-r-0">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-white dark:bg-[#1c2e36] focus:border-none h-full placeholder:text-slate-400 dark:placeholder:text-[#92b7c9] px-4 pl-2 text-base font-normal leading-normal"
              placeholder="Search by name, hex, or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </label>
      </div>
    </header>
  );
};

export default Header;
