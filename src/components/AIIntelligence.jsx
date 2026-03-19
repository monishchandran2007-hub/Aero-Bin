import React from 'react';
import { Brain, LineChart as ChartIcon, Eye, Zap, Search } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function AIIntelligence() {
  const data = [
    { time: '00:00', actual: 20, predicted: 22 },
    { time: '04:00', actual: 28, predicted: 30 },
    { time: '08:00', actual: 55, predicted: 50 },
    { time: '12:00', actual: 80, predicted: 75 },
    { time: '16:00', actual: 85, predicted: 88 },
    { time: '20:00', actual: 60, predicted: 65 },
    { time: '24:00', actual: null, predicted: 70 }, // Future prediction
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Predictive Intelligence</h2>
          <p className="text-gray-400 mt-1">LSTM Neural Network generation forecasting</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-xl font-mono text-sm">
            <Brain className="w-4 h-4" /> LSTM Models Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Advanced Chart */}
        <div className="lg:col-span-2 glass-panel p-6 h-[450px] flex flex-col">
          <h3 className="text-lg font-display text-white mb-6 flex items-center gap-2">
            <ChartIcon className="w-5 h-5 text-purple-400" /> City-wide Fill Pattern Forecast
          </h3>
          <div className="flex-1 w-full relative">
            
            {/* Overlay for Future projection */}
            <div className="absolute top-0 right-0 bottom-6 w-[15%] bg-purple-500/5 border-l border-purple-500/20 flex flex-col items-center justify-start pt-4 z-10 pointer-events-none">
              <span className="text-[10px] text-purple-400 font-mono tracking-widest bg-dark-900/80 px-2 py-1 rounded border border-purple-500/30">FORECAST</span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#28293d" vertical={false} />
                <XAxis dataKey="time" stroke="#28293d" tick={{fill: '#6b7280', fontFamily: 'monospace'}} />
                <YAxis stroke="#28293d" tick={{fill: '#6b7280', fontFamily: 'monospace'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1c28', borderColor: '#28293d', borderRadius: '8px' }}
                  itemStyle={{ fontFamily: 'monospace' }}
                />
                <Legend verticalAlign="top" height={36}/>
                <Area type="monotone" dataKey="actual" stroke="#10b981" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} activeDot={{r: 6}} />
                <Area type="monotone" dataKey="predicted" stroke="#a855f7" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Intelligence Feeds */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 border-l-4 border-l-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="text-white font-display font-semibold">Model Insights</h4>
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 items-start border-b border-dark-700/50 pb-4">
                <Zap className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-300">Expected 40% surge in Sector 7 at 18:00 (Event Detected).</p>
                  <p className="text-[10px] text-gray-500 font-mono mt-1">CONFIDENCE: 92%</p>
                </div>
              </li>
              <li className="flex gap-3 items-start border-b border-dark-700/50 pb-4">
                <Search className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-300">Node-82 anomalies point to sensor failure rather than actual overflow.</p>
                  <p className="text-[10px] text-gray-500 font-mono mt-1">CONFIDENCE: 88%</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Brain className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-300">VRP has pre-allocated 2 extra trucks to cover predicted peak gaps.</p>
                  <p className="text-[10px] text-gray-500 font-mono mt-1">ACTION TAKEN</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
            <h4 className="text-white font-display font-semibold mb-2 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" /> Computer Vision
            </h4>
            <p className="text-xs text-gray-400 mb-4 tracking-wide leading-relaxed">
              Camera feeds are currently analyzing waste composition to alert for hazardous materials.
            </p>
            <div className="aspect-video bg-dark-900 rounded-lg border border-dark-700 flex items-center justify-center">
              <span className="text-[10px] font-mono tracking-widest text-gray-500">STREAM ENCRYPTED</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
