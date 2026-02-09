import React from 'react';
import PaintItem from './PaintItem';

const PaintList = ({ paints }) => {
  return (
    <main className="pb-24">
      <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
        {paints.map((paint) => (
          <PaintItem key={paint.id} paint={paint} />
        ))}
      </div>
    </main>
  );
};

export default PaintList;
