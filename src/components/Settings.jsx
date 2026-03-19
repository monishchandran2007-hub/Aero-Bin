import React from 'react';
import { Settings2, User, Key, Bell, Database } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-3">
            <Settings2 className="w-8 h-8 text-gray-400" /> Platform Configuration
          </h2>
          <p className="text-gray-400 mt-1">Administer Node Alpha</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Settings Navigation */}
        <div className="md:col-span-1 space-y-2">
          {['Profile & Access', 'API Gateway', 'Alert Thresholds', 'Data Retention'].map((tab, i) => (
            <button key={i} className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all flex items-center gap-3 ${
              i === 0 ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                      : 'text-gray-400 hover:text-white hover:bg-dark-800'
            }`}>
              {i === 0 && <User className="w-4 h-4" />}
              {i === 1 && <Key className="w-4 h-4" />}
              {i === 2 && <Bell className="w-4 h-4" />}
              {i === 3 && <Database className="w-4 h-4" />}
              {tab}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="md:col-span-3 glass-panel p-8">
          <h3 className="text-xl font-display font-semibold text-white mb-6">Profile & Access</h3>
          
          <div className="space-y-6">
            <div className="flex items-center gap-6 pb-6 border-b border-dark-700/50">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&style=transparent" 
                alt="Admin" 
                className="w-20 h-20 rounded-full bg-dark-600 border-2 border-brand-500 shadow-[0_0_15px_rgba(16,185,129,0.3)] p-1.5"
              />
              <div>
                <button className="px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-sm text-white hover:bg-dark-700 transition-colors font-medium">Change Avatar</button>
                <p className="text-xs text-gray-500 mt-2">JPG, GIF or PNG. Max size 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Full Name</label>
                <input type="text" defaultValue="System Admin" className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Clearance Level</label>
                <input type="text" defaultValue="Level 5 (Superadmin)" disabled className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-gray-500 cursor-not-allowed opacity-50" />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Email Address</label>
                <input type="email" defaultValue="admin@nodealpha.eco" className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-500 transition-colors" />
              </div>
            </div>

            <div className="pt-6 flex justify-end gap-4">
              <button className="px-6 py-2 rounded-lg text-sm text-gray-400 hover:text-white transition-colors font-medium">Cancel</button>
              <button className="px-6 py-2 bg-brand-500 hover:bg-brand-400 text-white rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all font-medium">
                Save Changes
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
