import React from 'react';
import { MapPin, Cpu, Activity, AlertTriangle, Route } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

export default function DustbinCard({ bin }) {
  const getSeverity = (level) => {
    if (level >= 90) return 'critical';
    if (level >= 75) return 'warning';
    return 'optimal';
  };

  const severity = getSeverity(bin.fillLevel);

  const colors = {
    critical: {
      bg: 'bg-red-500/5 hover:bg-red-500/10',
      border: 'border-red-500/30 hover:border-red-500/50',
      text: 'text-red-400',
      fill: 'bg-red-500',
      glow: 'shadow-[0_0_15px_rgba(239,68,68,0.3)]',
    },
    warning: {
      bg: 'bg-yellow-500/5 hover:bg-yellow-500/10',
      border: 'border-yellow-500/30 hover:border-yellow-500/50',
      text: 'text-yellow-400',
      fill: 'bg-yellow-500',
      glow: 'shadow-[0_0_15px_rgba(234,179,8,0.2)]',
    },
    optimal: {
      bg: 'bg-dark-800/50 hover:bg-dark-700',
      border: 'border-dark-600 hover:border-brand-500/30',
      text: 'text-brand-400',
      fill: 'bg-brand-500',
      glow: 'hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]',
    }
  };

  const scheme = colors[severity];

  return (
    <div className={cn("rounded-xl p-5 border transition-all duration-300 relative overflow-hidden group", scheme.bg, scheme.border, scheme.glow)}>
      {/* Background Grid Pattern subtle */}
      <div className="absolute inset-0 bg-[url('/bg-grid.svg')] bg-center opacity-10 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <Cpu className={cn("w-4 h-4", scheme.text)} />
            <span className="font-mono text-sm font-semibold text-gray-300 tracking-wider">Node {bin.id.split('-')[1]}</span>
          </div>
          {severity === 'critical' ? (
            <div className="flex items-center gap-1.5 bg-red-500/10 text-red-400 px-2 py-1 rounded text-xs font-bold font-mono border border-red-500/20 animate-pulse">
              <AlertTriangle className="w-3 h-3" /> CRITICAL
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-brand-500/10 text-brand-400 px-2 py-1 rounded text-xs font-bold font-mono border border-brand-500/20">
              <Activity className="w-3 h-3" /> ONLINE
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-medium">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="truncate">{bin.location}</span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-end text-sm">
            <span className="text-gray-500 text-xs uppercase tracking-widest font-bold">Capacity Load</span>
            <span className={cn("font-mono font-bold text-lg leading-none", scheme.text)}>{bin.fillLevel}%</span>
          </div>
          <div className="w-full bg-dark-900 rounded-full h-1.5 overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-700 rounded-full", scheme.fill)}
              style={{ width: `${bin.fillLevel}%` }}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-dark-700 flex justify-between items-center">
          <div className="text-[10px] text-gray-500 font-mono">
            UPDATED: {new Date(bin.lastUpdate).toLocaleTimeString()}
          </div>
          <button className="text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 text-blue-400 bg-blue-500/10 px-2 py-1 rounded hover:bg-blue-500/20 transition-colors">
            <Route className="w-3 h-3" /> Optimize
          </button>
        </div>
      </div>
    </div>
  );
}
