import React from 'react';
import { AlertCircle, Zap, ShieldAlert, Cpu } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function AlertPanel({ alerts }) {
  if (alerts.length === 0) {
    return (
      <div className="glass-panel h-full p-6 flex flex-col justify-center items-center text-center opacity-80 border-t-4 border-brand-500">
        <div className="w-16 h-16 rounded-full bg-brand-500/10 flex items-center justify-center mb-4">
          <ShieldAlert className="w-8 h-8 text-brand-400" />
        </div>
        <p className="text-xl font-display text-white mb-2">System Nominal</p>
        <p className="text-gray-400 text-sm max-w-xs">No anomalies detected by AI Orchestration engine.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel h-full flex flex-col border-t-4 border-red-500 relative overflow-hidden">
      
      {/* Background Warning Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />

      <div className="p-6 border-b border-dark-700/50 bg-red-900/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-red-500/20 rounded-lg animate-pulse-slow">
            <Zap className="w-5 h-5 text-red-500" />
          </div>
          <h3 className="text-xl font-display font-bold text-red-400">Threat Detection</h3>
        </div>
        <p className="text-gray-400 text-xs tracking-wider uppercase flex items-center gap-2">
          <Cpu className="w-3 h-3 text-red-500" /> Neural Net Anomaly Stream
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className="flex items-start gap-3 p-4 bg-dark-900/50 border border-red-500/30 rounded-xl shadow-lg hover:bg-dark-900 transition-colors"
          >
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <span className="font-mono text-sm font-semibold text-red-400">Node {alert.binId}</span>
                <span className="text-[10px] text-gray-500 font-medium">
                  {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                </span>
              </div>
              <p className="text-white text-sm truncate">{alert.location}</p>
              
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 font-bold tracking-wider uppercase">
                    {alert.fillLevel}% CAPACITY
                  </span>
                  <span className="text-[10px] text-gray-400">VRP Engaged</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
