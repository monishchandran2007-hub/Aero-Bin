import React from 'react';
import DustbinCard from './DustbinCard';

export default function DustbinGrid({ dustbins }) {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dustbins.map(bin => (
          <DustbinCard key={bin.id} bin={bin} />
        ))}
      </div>
    </div>
  );
}
