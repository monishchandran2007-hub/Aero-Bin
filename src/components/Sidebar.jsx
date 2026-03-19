import React from 'react';
import { LayoutDashboard, Route, BrainCircuit, Leaf, AlertTriangle, Truck, Settings } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const navItems = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
  { id: 'routes', label: 'Route Optimizer', icon: Route },
  { id: 'intelligence', label: 'AI Intelligence', icon: BrainCircuit },
  { id: 'fleet', label: 'Fleet Logistics', icon: Truck },
  { id: 'carbon', label: 'Carbon Analytics', icon: Leaf },
  { id: 'anomalies', label: 'Anomalies', icon: AlertTriangle },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-700/50 flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.5)]">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-white tracking-wide">AeroBin</h1>
          <p className="text-[10px] text-brand-400 font-medium tracking-widest uppercase">OS.Version 2.0</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
              activeTab === item.id 
                ? "bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]" 
                : "text-gray-400 hover:text-gray-200 hover:bg-dark-700/50"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-colors", 
              activeTab === item.id ? "text-brand-400" : "text-gray-500"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-dark-700/50">
        <div className="glass-panel p-4 flex items-center gap-3">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&style=transparent" 
            alt="Admin" 
            className="w-10 h-10 rounded-full bg-dark-600 border border-dark-700"
          />
          <div>
            <p className="text-sm font-medium text-white">System Admin</p>
            <p className="text-xs text-gray-400">Node Alpha</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
