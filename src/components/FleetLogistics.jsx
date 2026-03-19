import React from 'react';
import { Truck, Navigation, Battery, Fuel, Wrench, ShieldCheck, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

export default function FleetLogistics() {
  const fleet = [
    { id: 'FL-T81', type: 'EV Heavy Duty', driver: 'M. Wright', battery: 84, status: 'Active', tasks: 12, efficiency: 98 },
    { id: 'FL-T42', type: 'Diesel Hybrid', driver: 'J. Smith', fuel: 65, status: 'Active', tasks: 8, efficiency: 82 },
    { id: 'FL-T12', type: 'EV Heavy Duty', driver: 'S. Connor', battery: 12, status: 'Returning', tasks: 15, efficiency: 95 },
    { id: 'FL-T88', type: 'Diesel Heavy', driver: 'A. Patel', fuel: 40, status: 'Maintenance', tasks: 0, efficiency: null },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Fleet Logistics</h2>
          <p className="text-gray-400 mt-1">Real-time telemetry and resource allocation</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-xl font-mono text-sm">
            <Activity className="w-4 h-4 animate-pulse" /> 3 / 8 Assets Deployed
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Vehicles List */}
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {fleet.map((truck) => (
            <div key={truck.id} className="glass-panel p-6 flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-3 rounded-xl", 
                    truck.status === 'Active' ? 'bg-brand-500/20 text-brand-400' :
                    truck.status === 'Returning' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  )}>
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-bold text-white tracking-wide">{truck.id}</h4>
                    <p className="text-sm text-gray-400 font-mono">{truck.type}</p>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 text-xs font-bold uppercase tracking-widest rounded border font-mono",
                  truck.status === 'Active' ? 'text-brand-400 bg-brand-500/10 border-brand-500/30' :
                  truck.status === 'Returning' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' :
                  'text-red-400 bg-red-500/10 border-red-500/30'
                )}>
                  {truck.status}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-dark-900 border border-dark-700/50 rounded-lg p-3">
                  <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1 font-bold">Driver</span>
                  <span className="text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-400" /> {truck.driver}
                  </span>
                </div>
                <div className="bg-dark-900 border border-dark-700/50 rounded-lg p-3">
                  <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1 font-bold">Tasks Assigned</span>
                  <span className="text-white flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-brand-400" /> {truck.tasks} stops
                  </span>
                </div>
              </div>

              <div className="border-t border-dark-700/50 pt-4 flex gap-6">
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-gray-400 mb-2 font-mono">
                    <span className="flex items-center gap-1">
                      {truck.battery !== undefined ? 
                        <><Battery className="w-4 h-4" /> Battery Level</> : 
                        <><Fuel className="w-4 h-4" /> Fuel Level</>
                      }
                    </span>
                    <span>{truck.battery || truck.fuel}%</span>
                  </div>
                  <div className="w-full bg-dark-900 rounded-full h-1.5 overflow-hidden">
                    <div className={cn(
                      "h-full transition-all duration-1000",
                      (truck.battery || truck.fuel) < 20 ? 'bg-red-500' : 
                      (truck.battery || truck.fuel) < 50 ? 'bg-yellow-500' : 'bg-brand-500'
                    )} style={{ width: `${truck.battery || truck.fuel}%` }} />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mb-1">Efficiency</span>
                  <div className={cn(
                    "text-lg font-bold font-mono tracking-tighter",
                    truck.efficiency ? 'text-white' : 'text-dark-600'
                  )}>
                    {truck.efficiency ? `${truck.efficiency}%` : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Statistics Side Panel */}
        <div className="xl:col-span-1 space-y-6">
          <div className="glass-panel p-6 border-t-4 border-brand-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
            <h4 className="font-display text-white font-semibold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-brand-400" /> Utilization
            </h4>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Fleet Engine Run-Time</span>
                  <span className="text-white font-mono font-bold">142h</span>
                </div>
                <div className="w-full bg-dark-900 rounded h-2">
                  <div className="bg-blue-400 h-full rounded" style={{ width: '65%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Fuel Efficiency Score</span>
                  <span className="text-white font-mono font-bold">A+</span>
                </div>
                <div className="w-full bg-dark-900 rounded h-2">
                  <div className="bg-brand-500 h-full rounded" style={{ width: '92%' }}></div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-dark-700/50">
                <button className="w-full py-3 bg-dark-900 hover:bg-dark-800 text-brand-400 text-sm font-mono tracking-wider border border-dark-600 hover:border-brand-500/30 rounded-xl transition-all flex justify-center items-center gap-2 group">
                  <Wrench className="w-4 h-4 group-hover:-rotate-12 transition-transform" />
                  Schedule Maintenance
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
