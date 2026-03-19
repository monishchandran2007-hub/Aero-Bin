import React from 'react';
import StatsOverview from './StatsOverview';
import DustbinGrid from './DustbinGrid';
import AlertPanel from './AlertPanel';
import WasteChart from './WasteChart';

export default function Dashboard({ dustbins, alerts }) {
  return (
    <div className="space-y-6">
      {/* Title Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Global Command Center</h2>
        <p className="text-gray-400 mt-1">Real-time telemetry and predictive waste logistics</p>
      </div>

      {/* Top 4 Stats Panel */}
      <StatsOverview dustbins={dustbins} />
      
      {/* Central Orchestration View */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left column (Grid + Charts) */}
        <div className="xl:col-span-2 space-y-6 flex flex-col h-full">
          <div className="glass-panel p-6">
            <h3 className="text-lg font-display font-semibold text-white mb-4">Live Volume Telemetry</h3>
            <WasteChart dustbins={dustbins} />
          </div>
          
          <div className="glass-panel p-6 flex-1 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-display font-semibold text-white">Active IoT Nodes</h3>
              <div className="text-sm text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
                {dustbins.length} Nodes Online
              </div>
            </div>
            <DustbinGrid dustbins={dustbins} />
          </div>
        </div>
        
        {/* Right column (Alerts / Anomalies) */}
        <div className="xl:col-span-1 h-full">
          <AlertPanel alerts={alerts} />
        </div>
        
      </div>
    </div>
  );
}
