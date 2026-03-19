import React from 'react';
import { Route, Navigation, Map as MapIcon, Truck, Clock } from 'lucide-react';

export default function RouteOptimizer({ dustbins }) {
  // Mock routes data
  const routes = [
    {
      id: 'RT-091A',
      truck: 'V-882 (EV Heavy)',
      driver: 'Alex Chen',
      stops: 8,
      distance: '12.4 km',
      estTime: '1h 45m',
      carbonSaved: '8.2 kg',
      status: 'En Route',
      progress: 45
    },
    {
      id: 'RT-142B',
      truck: 'V-114 (Hybrid)',
      driver: 'Sarah Jenkins',
      stops: 5,
      distance: '8.1 km',
      estTime: '55m',
      carbonSaved: '4.5 kg',
      status: 'Loading',
      progress: 10
    },
    {
      id: 'RT-033C',
      truck: 'V-092 (EV Light)',
      driver: 'Marcus Wright',
      stops: 12,
      distance: '18.9 km',
      estTime: '2h 15m',
      carbonSaved: '14.1 kg',
      status: 'Pending',
      progress: 0
    }
  ];

  const fullBins = dustbins.filter(b => b.fillLevel >= 80).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">AI Route Optimizer</h2>
          <p className="text-gray-400 mt-1">VRP heuristics powered by Google OR-Tools</p>
        </div>
        <div className="flex gap-4">
          <button className="interactive-btn-primary">
            <Route className="w-5 h-5" /> Regnerate Routes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Active Routes */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-panel p-6 mb-4">
            <h3 className="text-lg font-display text-white mb-2">Live Logistics</h3>
            <div className="flex justify-between items-center mb-1 text-sm text-gray-400">
              <span>High-Priority Bins:</span>
              <span className="text-red-400 font-bold font-mono">{fullBins}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-400">
              <span>Active Vehicles:</span>
              <span className="text-brand-400 font-bold font-mono">3 / 8</span>
            </div>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
            {routes.map(rt => (
              <div key={rt.id} className="glass-panel p-5 hover:border-brand-500/30 transition-all cursor-pointer group">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-dark-700 rounded-lg group-hover:bg-brand-500/20 group-hover:text-brand-400 transition-colors">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-mono font-bold text-white text-sm">{rt.id}</h4>
                      <p className="text-xs text-gray-400">{rt.driver}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded border ${
                    rt.status === 'En Route' ? 'border-brand-500/30 bg-brand-500/10 text-brand-400' :
                    rt.status === 'Loading' ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400' :
                    'border-gray-500/30 bg-gray-500/10 text-gray-400'
                  }`}>
                    {rt.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mb-4">
                  <div className="flex flex-col border border-dark-700 rounded p-2">
                    <span className="uppercase text-[9px] font-bold tracking-widest text-gray-500">Stops</span>
                    <span className="font-mono text-white mt-1">{rt.stops}</span>
                  </div>
                  <div className="flex flex-col border border-dark-700 rounded p-2">
                    <span className="uppercase text-[9px] font-bold tracking-widest text-gray-500">Distance</span>
                    <span className="font-mono text-white mt-1">{rt.distance}</span>
                  </div>
                </div>

                <div className="w-full bg-dark-900 rounded-full h-1.5 mb-1 overflow-hidden">
                  <div className="bg-brand-500 h-full rounded-full transition-all duration-1000" style={{ width: `${rt.progress}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>Progress</span>
                  <span>{rt.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Map UI (Simulated) */}
        <div className="lg:col-span-2 glass-panel p-1 rounded-2xl relative overflow-hidden min-h-[500px] border-dark-600 flex flex-col">
          <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-2 flex gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 text-gray-400"><span className="w-2 h-2 rounded-full bg-brand-500"></span> Optimal Path</div>
            <div className="flex items-center gap-2 text-gray-400"><span className="w-2 h-2 rounded-full bg-red-500"></span> Heavy Traffic</div>
          </div>
          <div className="absolute top-4 right-4 z-10 glass-panel p-2">
            <MapIcon className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="w-full h-full bg-dark-900 rounded-xl relative overflow-hidden flex items-center justify-center">
             {/* Map Grid Pattern */}
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" style={{ filter: 'invert(1)' }}></div>
             
             {/* Glowing simulated route lines */}
             <svg className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" viewBox="0 0 800 600">
                <path d="M 100,500 L 300,450 C 400,400 450,200 600,100" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="10 5" className="animate-pulse"/>
                <circle cx="100" cy="500" r="8" fill="#10b981" />
                <circle cx="300" cy="450" r="5" fill="#34d399" />
                <circle cx="600" cy="100" r="10" fill="#059669" className="animate-ping" />
                
                <path d="M 200,150 L 250,300 C 350,350 500,400 700,500" stroke="#f59e0b" strokeWidth="2" fill="none" strokeDasharray="5 5" />
                <circle cx="200" cy="150" r="6" fill="#f59e0b" />
                <circle cx="700" cy="500" r="8" fill="#f59e0b" />
             </svg>
             
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 border-brand-500/30 text-brand-400 text-sm font-mono flex items-center gap-3">
               <Navigation className="w-4 h-4 animate-bounce" /> Mapbox / WebGL Rendering Offline - Simulated View
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
