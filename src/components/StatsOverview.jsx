import React, { useMemo } from 'react';
import { Container, Activity, AlertTriangle, Leaf } from 'lucide-react';

export default function StatsOverview({ dustbins }) {
  const stats = useMemo(() => {
    const total = dustbins.length;
    const full = dustbins.filter(bin => bin.fillLevel >= 90).length;
    const avgFill = Math.round(dustbins.reduce((acc, bin) => acc + bin.fillLevel, 0) / (total || 1));
    const co2Saved = Math.round((total * 0.45) * 100) / 100; // Mock calculation

    return [
      {
        title: 'Active Nodes',
        value: total,
        subtitle: 'Telemetry streams online',
        icon: Activity,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20'
      },
      {
        title: 'System Capacity',
        value: `${avgFill}%`,
        subtitle: 'Global fill average',
        icon: Container,
        color: 'text-brand-400',
        bg: 'bg-brand-500/10',
        border: 'border-brand-500/20'
      },
      {
        title: 'Critical Overflows',
        value: full,
        subtitle: 'VRP Re-routing required',
        icon: AlertTriangle,
        color: full > 0 ? 'text-red-400' : 'text-gray-400',
        bg: full > 0 ? 'bg-red-500/10' : 'bg-gray-500/10',
        border: full > 0 ? 'border-red-500/20' : 'border-gray-500/20'
      },
      {
        title: 'CO₂ Prevented',
        value: `${co2Saved}kg`,
        subtitle: 'Optimization efficiency',
        icon: Leaf,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        border: 'border-purple-500/20'
      }
    ];
  }, [dustbins]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className={`data-stat-card border-l-4 ${stat.border}`}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium tracking-wide">{stat.title}</p>
              <h4 className={`text-4xl font-display font-bold mt-2 ${stat.color}`}>
                {stat.value}
              </h4>
              <p className="text-xs text-gray-500 mt-2">{stat.subtitle}</p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.border} border`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
          
          {/* Subtle background glow */}
          <div className={`absolute -bottom-8 -right-8 w-24 h-24 ${stat.bg} rounded-full blur-2xl opacity-50`}></div>
        </div>
      ))}
    </div>
  );
}
