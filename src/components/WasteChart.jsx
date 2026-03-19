import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function WasteChart({ dustbins }) {
  const chartData = dustbins.map(bin => ({
    name: `Node ${bin.id.split('-')[1]}`,
    fillLevel: bin.fillLevel,
    location: bin.location,
    status: bin.fillLevel >= 90 ? 'critical' : bin.fillLevel >= 75 ? 'warning' : 'optimal'
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { name, location, fillLevel, status } = payload[0].payload;
      return (
        <div className="bg-dark-800 border border-dark-600 p-3 rounded-lg shadow-2xl backdrop-blur-md">
          <p className="font-mono text-sm font-bold text-white mb-1">{name}</p>
          <p className="text-xs text-gray-400 mb-2">{location}</p>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-xs uppercase tracking-wider">Load:</span>
            <span className={`font-mono font-bold ${
              status === 'critical' ? 'text-red-400' :
              status === 'warning' ? 'text-yellow-400' : 'text-brand-400'
            }`}>
              {fillLevel}%
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-64 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#28293d" vertical={false} />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
            stroke="#28293d"
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
            stroke="#28293d"
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff0a' }} />
          <Bar dataKey="fillLevel" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={
                  entry.status === 'critical' ? '#ef4444' : 
                  entry.status === 'warning' ? '#f59e0b' : '#10b981'
                } 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
