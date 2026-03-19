import React from 'react';
import { ShieldAlert, AlertCircle, Eye, Activity, Crosshair } from 'lucide-react';

export default function Anomalies() {
  const anomaliesList = [
    { id: 'AN-9921', time: '14:22:04', node: 'Node 42', type: 'Rapid Capacity Spike', confidence: '98%', status: 'Investigating', threat: 'High' },
    { id: 'AN-8810', time: '11:05:12', node: 'Node 88', type: 'Temperature Anomaly (Fire Risk)', confidence: '92%', status: 'Resolved', threat: 'Critical' },
    { id: 'AN-7703', time: '09:14:55', node: 'Node 15', type: 'Sensor Disconnect (Offline)', confidence: '100%', status: 'Dispatched Tech', threat: 'Medium' },
    { id: 'AN-6632', time: '08:00:10', node: 'Node 02', type: 'Illegal Dumping Pattern', confidence: '85%', status: 'Flagged', threat: 'Low' },
    { id: 'AN-5511', time: 'Yesterday', node: 'Node 91', type: 'Sustained Oversize Load', confidence: '94%', status: 'Resolved', threat: 'Medium' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-red-500" /> Security & Anomalies
          </h2>
          <p className="text-gray-400 mt-1">Isolation Forest logs and threat detection stream</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/30 rounded-xl font-mono text-sm animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <Activity className="w-4 h-4" /> 1 Active Threat
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden border-t-4 border-red-500">
        <div className="p-6 bg-red-500/5 border-b border-dark-700/50 flex justify-between items-center">
          <h3 className="font-display text-white font-bold flex items-center gap-2">
            <Crosshair className="w-5 h-5 text-red-500" /> Incident Log
          </h3>
          <span className="text-xs font-mono text-gray-500">Auto-refreshing...</span>
        </div>
        
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-900/50 text-gray-500 font-mono text-[10px] tracking-widest uppercase">
                <th className="p-4 rounded-tl-xl">Event ID</th>
                <th className="p-4">Timestamp</th>
                <th className="p-4">Target Node</th>
                <th className="p-4">Classification</th>
                <th className="p-4">AI Confidence</th>
                <th className="p-4">Threat Level</th>
                <th className="p-4 rounded-tr-xl">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {anomaliesList.map((anom, i) => (
                <tr key={anom.id} className={`border-b border-dark-700/50 hover:bg-dark-700/20 transition-colors ${i === 0 ? 'bg-red-500/5' : ''}`}>
                  <td className="p-4 font-mono font-bold text-gray-400 border-l-2 border-transparent hover:border-red-500">
                    {anom.id}
                  </td>
                  <td className="p-4 text-gray-500 font-mono text-xs">{anom.time}</td>
                  <td className="p-4 font-bold text-white">{anom.node}</td>
                  <td className="p-4 text-gray-300 flex items-center gap-2">
                    {i === 0 && <AlertCircle className="w-4 h-4 text-red-500" />} {anom.type}
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded text-xs">{anom.confidence}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${
                      anom.threat === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 
                      anom.threat === 'High' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
                      anom.threat === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-green-500/20 text-green-400 border-green-500/30'
                    }`}>
                      {anom.threat}
                    </span>
                  </td>
                  <td className="p-4">
                    <button className="flex items-center gap-2 text-xs font-mono font-bold hover:text-white transition-colors text-gray-400">
                      <Eye className="w-4 h-4" /> {anom.status}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
