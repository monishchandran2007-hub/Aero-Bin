import React from 'react';
import { Bell, Search, Activity, Cpu } from 'lucide-react';

export default function Header({ alertCount }) {
  return (
    <header className="fixed top-0 right-0 left-64 h-20 bg-dark-900/80 backdrop-blur-md border-b border-dark-700/50 z-30 px-8 flex items-center justify-between">
      
      {/* Search Bar */}
      <div className="relative w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-500" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2.5 border border-dark-700 rounded-xl leading-5 bg-dark-800 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)] sm:text-sm transition-all"
          placeholder="Lookup asset, driver, or location..."
        />
      </div>

      {/* Global Status & Actions */}
      <div className="flex items-center gap-6">
        
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
          <Activity className="w-4 h-4 animate-pulse-slow" />
          System Optimal
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium">
          <Cpu className="w-4 h-4" />
          AI Core: Active
        </div>

        <div className="w-px h-8 bg-dark-700"></div>

        <button className="relative p-2 rounded-xl text-gray-400 hover:text-white hover:bg-dark-700/50 transition-colors">
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-dark-900 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          <Bell className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
