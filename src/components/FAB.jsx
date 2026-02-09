import React from 'react';

const FAB = () => {
  return (
    <div className="fixed bottom-32 right-6 flex flex-col items-end gap-3 z-40">
      <div className="bg-primary/90 backdrop-blur text-white text-xs font-bold py-1 px-3 rounded-full shadow-lg border border-white/20">
        Scan new bottle
      </div>
      <button className="flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-xl hover:scale-105 active:scale-95 transition-transform">
        <span className="material-symbols-outlined text-3xl">barcode_scanner</span>
      </button>
    </div>
  );
};

export default FAB;
