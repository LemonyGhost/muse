import React from 'react';

const PaintItem = ({ paint }) => {
  return (
    <div className="flex items-center gap-4 bg-white dark:bg-background-dark px-4 min-h-[80px] py-3 justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className="size-14 rounded-xl shadow-inner border border-black/10"
            style={{ backgroundColor: paint.hex }}
            title={paint.name}
          ></div>
          {paint.owned && (
            <div className="absolute -bottom-1 -right-1 size-5 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[12px] text-primary">check_circle</span>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-slate-900 dark:text-white text-base font-bold leading-tight line-clamp-1">{paint.name}</p>
          <p className="text-slate-500 dark:text-[#92b7c9] text-xs font-medium uppercase tracking-wider">
            {paint.brand} • {paint.type}
          </p>
          <p className="text-slate-400 dark:text-slate-500 text-[10px] font-mono mt-1">{paint.hex}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
          paint.category === 'BASE' ? 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400' :
          paint.category === 'LAYER' ? 'bg-primary/10 text-primary' :
          paint.category === 'CONTRAST' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
          paint.category === 'AIR' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
          'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
        }`}>
          {paint.category}
        </span>
        <button className="text-slate-300 dark:text-slate-600">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </div>
    </div>
  );
};

export default PaintItem;
