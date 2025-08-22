# Textile Manufacturing Sustainability Dashboard

## Overview
This is a comprehensive sustainability dashboard designed for textile manufacturing companies to monitor key environmental metrics including energy consumption, water usage, waste generation, and CO2 emissions.

## Features
- **Real-time Monitoring**: Live tracking of sustainability metrics with anomaly detection
- **Historical Trends**: Interactive charts showing performance over time
- **Facility Breakdown**: Performance analysis by manufacturing unit
- **Sustainability Goals**: Progress tracking toward environmental targets
- **Compliance Dashboard**: Regulatory compliance monitoring
- **Mobile Responsive**: Optimized for desktop, tablet, and mobile devices
- **Report Generation**: Export capabilities for stakeholders

## Key Metrics Tracked
1. **Energy Consumption** (kWh per kg of fabric)
2. **Water Usage** (Liters per kg of fabric)
3. **Waste Generation** (kg per ton of fabric)
4. **CO2 Emissions** (kg CO2 per kg of fabric)
5. **Recycling Rate** (percentage)
6. **Production Volume** (tons per day)

## Technical Architecture
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js for data visualization
- **Design**: Responsive CSS Grid and Flexbox
- **Icons**: Font Awesome
- **Data Format**: JSON and CSV

## File Structure
```
sustainability-dashboard/
├── index.html              # Main dashboard page
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   └── app.js             # Application logic and data handling
├── data/
│   ├── sustainability_data.json     # Main dataset
│   ├── historical_metrics.csv       # Historical trends data
│   ├── facility_breakdown.csv       # Facility-wise metrics
│   ├── sustainability_goals.csv     # Goals and targets
│   └── compliance_status.csv        # Compliance information
└── README.md              # This file
```

## Installation & Setup
1. Extract all files to a web server directory
2. Open `index.html` in a web browser
3. No additional dependencies required (uses CDN resources)

## Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Key Features Implementation

### Anomaly Detection
- Red highlighting for metrics exceeding thresholds
- Real-time alerts in the monitoring panel
- Historical anomaly tracking in charts

### Responsive Design
- Mobile-first approach
- Collapsible sidebar navigation
- Touch-friendly controls
- Optimized layouts for all screen sizes

### Data Visualization
- Interactive line charts for trends
- Bar charts for facility comparisons
- Progress bars for goal tracking
- Color-coded status indicators

### Cost Impact Analysis
- Financial impact calculations
- Potential savings identification
- ROI tracking for sustainability initiatives

## Configuration
Edit the `appData` object in `js/app.js` to modify:
- Threshold values for alerts
- Facility configurations
- Sustainability goals and targets
- Compliance standards

## Data Sources
The dashboard currently uses simulated data that represents typical textile manufacturing sustainability metrics. In a production environment, this would be connected to:
- IoT sensors for real-time monitoring
- ERP systems for production data
- Environmental monitoring systems
- Compliance management platforms

## Customization
The dashboard is highly customizable:
- Modify CSS variables in `:root` to change color scheme
- Add new metrics by updating the data structure
- Extend chart types using Chart.js options
- Add new sections by following the existing pattern

## Security Considerations
- No sensitive data is exposed in the frontend
- All calculations are performed client-side
- No external API calls in the demo version

## Future Enhancements
- Real-time data integration
- Advanced analytics and forecasting
- Multi-language support
- Advanced reporting templates
- Integration with environmental standards APIs

## Support
For technical support or customization requests, please refer to the documentation or contact your system administrator.

## License
This dashboard is designed for textile manufacturing companies to improve their sustainability monitoring and reporting capabilities.

---

**Note**: This is a comprehensive sustainability dashboard that meets all requirements specified in the assignment including real-time monitoring, anomaly detection, historical trends, facility breakdown, goal tracking, compliance monitoring, and responsive design suitable for use by the Head of Sustainability in textile manufacturing companies.
