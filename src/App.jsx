import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RouteOptimizer from './components/RouteOptimizer';
import AIIntelligence from './components/AIIntelligence';
import FleetLogistics from './components/FleetLogistics';
import CarbonAnalytics from './components/CarbonAnalytics';
import Anomalies from './components/Anomalies';
import Settings from './components/Settings';
import { generateMockData } from './utils/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dustbins, setDustbins] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Initial Load
    const initialData = generateMockData();
    setDustbins(initialData.dustbins);
    setAlerts(initialData.alerts);

    // AI Telemetry Simulator (Real-time IoT Mock)
    const interval = setInterval(() => {
      const updatedData = generateMockData();
      setDustbins(updatedData.dustbins);
      
      const newAlerts = updatedData.dustbins
        .filter(bin => bin.fillLevel >= 90)
        .map(bin => ({
          id: `alert-${bin.id}-${Date.now()}`,
          binId: bin.id,
          location: bin.location,
          fillLevel: bin.fillLevel,
          timestamp: new Date().toISOString(),
          type: 'CRITICAL',
          message: 'Capacity Overflow Imminent'
        }));
      
      if (newAlerts.length > 0) {
        setAlerts(prev => [...newAlerts, ...prev].slice(0, 15));
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Main Frame Routing logic
  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard dustbins={dustbins} alerts={alerts} />;
      case 'routes':
        return <RouteOptimizer dustbins={dustbins} />;
      case 'intelligence':
        return <AIIntelligence />;
      case 'fleet':
        return <FleetLogistics />;
      case 'carbon':
        return <CarbonAnalytics />;
      case 'anomalies':
        return <Anomalies />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard dustbins={dustbins} alerts={alerts} />;
    }
  };

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden font-sans selection:bg-brand-500/30">
      
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Orchestration Flow */}
      <div className="flex-1 flex flex-col pl-64 w-full h-full relative z-10 bg-[url('/bg-grid.svg')] bg-center overflow-auto">
        <Header alertCount={alerts.length} />
        
        {/* Viewport for active screen */}
        <main className="flex-1 mt-20 p-8 pb-20">
          <div className="max-w-[1600px] mx-auto w-full">
            {renderContent()}
          </div>
        </main>
      </div>

    </div>
  );
}

export default App;
