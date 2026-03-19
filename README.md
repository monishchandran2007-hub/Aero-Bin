# Smart Waste Management System

A modern web application for monitoring IoT-enabled dustbins on campus. This system provides real-time monitoring of waste levels, sends alerts when bins are full, and provides analytics to optimize collection routes and reduce food waste.

## Features

- 📊 **Real-time Monitoring**: Live dashboard showing fill levels of all dustbins
- 🚨 **Smart Alerts**: Automatic notifications when bins reach 90% capacity
- 📈 **Analytics Dashboard**: Visual charts showing waste patterns across campus
- 🗺️ **Location Tracking**: Monitor bins by location for optimized collection routes
- 💚 **Waste Reduction**: Data-driven insights to reduce food waste on campus
- 🔄 **Auto-refresh**: Dashboard updates every 5 seconds with latest data

## Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

## Installation

1. **Navigate to the project directory**:
   ```bash
   cd C:\Users\USER\CascadeProjects\smart-waste-management
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
smart-waste-management/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Application header
│   │   ├── Dashboard.jsx        # Main dashboard layout
│   │   ├── StatsOverview.jsx    # Statistics cards
│   │   ├── DustbinGrid.jsx      # Grid of dustbin cards
│   │   ├── DustbinCard.jsx      # Individual dustbin display
│   │   ├── AlertPanel.jsx       # Alert notifications panel
│   │   └── WasteChart.jsx       # Analytics chart
│   ├── utils/
│   │   └── mockData.js          # Mock IoT data generator
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Usage

### Dashboard Overview

The dashboard displays:
- **Total Dustbins**: Number of monitored bins
- **Full Bins**: Bins requiring immediate collection
- **Average Fill Level**: Overall campus waste status
- **Active Locations**: Number of operational monitoring points

### Dustbin Cards

Each dustbin card shows:
- Unique bin ID
- Location on campus
- Current fill level with color-coded progress bar
- Status (Normal, Nearly Full, Needs Collection)
- Last update timestamp
- Connection status

### Alert System

The alert panel displays:
- Real-time notifications for bins ≥90% full
- Location and bin ID
- Time since alert was triggered
- Priority level

### Analytics

The waste level chart provides:
- Visual comparison of all bins
- Fill level percentages
- Location information
- Trend analysis for optimization

## Customization

### Adding Real IoT Integration

To connect real IoT devices, replace the mock data in `src/utils/mockData.js` with API calls to your IoT backend:

```javascript
// Example API integration
export const fetchDustbinData = async () => {
  const response = await fetch('YOUR_IOT_API_ENDPOINT');
  return await response.json();
};
```

### Adjusting Alert Thresholds

Modify alert thresholds in `src/App.jsx`:

```javascript
// Change from 90% to your desired threshold
const newAlerts = updatedData.dustbins
  .filter(bin => bin.fillLevel >= 90) // Adjust this value
```

### Styling

All colors and styles can be customized in:
- `tailwind.config.js` - Theme colors
- `src/index.css` - Global styles and custom classes

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Future Enhancements

- 🔐 User authentication and role-based access
- 📱 Mobile app for collection staff
- 🗺️ Interactive campus map with bin locations
- 📧 Email/SMS notifications for alerts
- 📊 Historical data analysis and reporting
- 🤖 AI-powered collection route optimization
- 🌡️ Temperature monitoring for waste quality
- 🔋 Battery level monitoring for IoT devices

## Problem Statement

This system addresses the challenge of:
- **IoT-enabled dustbins** that monitor waste levels
- **Real-time alerts** when bins are full
- **Data collection** to reduce food waste on campus
- **Route optimization** for waste collection
- **Overflow prevention** through proactive monitoring

## License

MIT License - feel free to use this project for educational or commercial purposes.

## Support

For issues or questions, please open an issue in the project repository.
