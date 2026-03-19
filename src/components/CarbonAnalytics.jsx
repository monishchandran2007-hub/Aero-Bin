import React from 'react';
import { Leaf, IndianRupee, CloudRain, Trees, Droplets } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

export default function CarbonAnalytics() {
  const reductionData = [
    { month: 'Jan', emissions: 120, baseline: 150 },
    { month: 'Feb', emissions: 110, baseline: 150 },
    { month: 'Mar', emissions: 90, baseline: 150 },
    { month: 'Apr', emissions: 85, baseline: 150 },
    { month: 'May', emissions: 70, baseline: 150 },
    { month: 'Jun', emissions: 65, baseline: 150 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Environmental Impact</h2>
          <p className="text-gray-400 mt-1">Sustainability ROI and ESG Tracking</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-brand-400 border border-brand-500/30 rounded-xl font-mono text-sm shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Leaf className="w-4 h-4" /> Global Score: 94/100
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: CloudRain, title: 'CO₂ Avoided', value: '4.2 Tons', sub: '+12% vs last month', color: 'text-blue-400' },
          { icon: IndianRupee, title: 'Fuel Savings', value: '₹10,50,000', sub: 'Saved in diesel via VRP', color: 'text-brand-400' },
          { icon: Trees, title: 'Trees Equivalent', value: '1,240', sub: 'Carbon sequestration equivalent', color: 'text-green-400' },
          { icon: Droplets, title: 'Fuel Conserved', value: '3,800 L', sub: 'Prevented from burning', color: 'text-purple-400' }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 border-t-4 hover:-translate-y-1 transition-transform border-dark-600 hover:border-brand-500 group relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-20 bg-current ${stat.color} pointer-events-none`}></div>
            <div className="flex justify-between items-start mb-4">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <h3 className={`text-3xl font-display font-bold ${stat.color} mb-1`}>{stat.value}</h3>
            <p className="text-sm font-bold tracking-wide uppercase text-gray-400">{stat.title}</p>
            <p className="text-xs text-gray-500 mt-2 font-mono">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel p-8">
        <h3 className="text-xl font-display text-white mb-6 flex items-center gap-3">
          <Leaf className="w-5 h-5 text-brand-400" /> Emissions Trend vs Baseline
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reductionData} margin={{ top: 20, right: 30, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#28293d" />
              <XAxis dataKey="month" stroke="#6b7280" tick={{fontFamily: 'monospace', fontSize: 12}} />
              <YAxis stroke="#6b7280" tick={{fontFamily: 'monospace', fontSize: 12}} tickFormatter={(val) => `${val} T`} />
              <Tooltip cursor={{fill: '#ffffff0a'}} contentStyle={{backgroundColor: '#1c1c28', borderColor: '#28293d', borderRadius: '8px'}} />
              
              {/* Baseline standard rendering */}
              <Bar dataKey="baseline" fill="#3f3f46" radius={[4, 4, 0, 0]} name="Baseline fixed routes" />
              {/* Actual emissions rendering */}
              <Bar dataKey="emissions" radius={[4, 4, 0, 0]} name="AeroBin Optimized">
                {reductionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.emissions < 80 ? '#10b981' : '#34d399'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
