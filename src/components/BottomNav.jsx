import React from 'react';

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 pb-6 pt-2 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <div className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined">format_paint</span>
          <span className="text-[10px] font-bold">Inventory</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">palette</span>
          <span className="text-[10px] font-bold">Projects</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">science</span>
          <span className="text-[10px] font-bold">Recipes</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="text-[10px] font-bold">AI Helper</span>
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
