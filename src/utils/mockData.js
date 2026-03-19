// Generate mock IoT dustbin data for demonstration
export const generateMockData = () => {
  const locations = [
    'Main Cafeteria',
    'Library Entrance',
    'Academic Block A',
    'Academic Block B',
    'Sports Complex',
    'Student Center',
    'Parking Lot',
    'Admin Building'
  ];

  const dustbins = locations.map((location, index) => {
    // Generate realistic fill levels with some variation
    const baseFillLevel = Math.floor(Math.random() * 100);
    
    return {
      id: `BIN-${String(index + 1).padStart(3, '0')}`,
      location: location,
      fillLevel: baseFillLevel,
      status: baseFillLevel >= 95 ? 'maintenance' : 'active',
      lastUpdate: new Date().toISOString(),
      capacity: 100, // liters
      temperature: Math.floor(Math.random() * 10) + 20, // 20-30°C
      batteryLevel: Math.floor(Math.random() * 30) + 70 // 70-100%
    };
  });

  // Generate alerts for bins that are >= 90% full
  const alerts = dustbins
    .filter(bin => bin.fillLevel >= 90)
    .map(bin => ({
      id: `alert-${bin.id}-${Date.now()}`,
      binId: bin.id,
      location: bin.location,
      fillLevel: bin.fillLevel,
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(), // Random time in last hour
      type: 'full',
      priority: bin.fillLevel >= 95 ? 'high' : 'medium'
    }));

  return {
    dustbins,
    alerts
  };
};

// Simulate real-time data updates
export const updateDustbinData = (currentBins) => {
  return currentBins.map(bin => ({
    ...bin,
    fillLevel: Math.min(100, bin.fillLevel + Math.floor(Math.random() * 5)),
    lastUpdate: new Date().toISOString(),
    batteryLevel: Math.max(0, bin.batteryLevel - Math.floor(Math.random() * 2))
  }));
};
