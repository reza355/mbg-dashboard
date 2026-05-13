# Narrative Intelligence Platform - POC

A proof-of-concept React dashboard for correlating media monitoring data with operational metrics to generate AI-powered executive briefs.

## Features

- **Dashboard View**: Executive brief with sentiment KPIs, narratives, geographic analysis, and action recommendations
- **Data Correlation**: Connects commodity prices, incident reports, manpower data, and economic context
- **Mock Data**: Pre-loaded with realistic sample data about Indonesia's "Program Makan Bergizi Gratis"
- **Interactive Upload**: Upload CSV data to generate custom briefs
- **Responsive Design**: Clean, professional UI suitable for government decision-makers

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd nexorus-poc
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

The app will automatically reload when you make changes.

## Project Structure

```
nexorus-poc/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Dashboard.js        # Main brief dashboard
│   │   └── DataUpload.js       # Data upload interface
│   ├── data/
│   │   ├── mockData.js         # Sample brief data
│   │   └── briefGenerator.js   # Correlation logic
│   ├── App.js                  # Main app component
│   ├── App.css                 # Global styles
│   ├── index.js                # React entry point
│   └── index.css               # Base styles
├── package.json                # Dependencies
└── README.md                   # This file
```

## How It Works

### Dashboard View
Shows the weekly executive brief with:
- **KPI Cards**: Sentiment, mention volume, risk level, coverage gaps
- **Economic Context**: Commodity price analysis and cost pressure
- **Operational Problems**: Incident reports correlated with staffing data
- **Narratives**: Media narratives with operational context
- **Recommendations**: Prioritized actions for decision-makers

### Data Upload View
Upload CSV data to generate custom briefs:

1. **Commodity Prices** (CSV format):
   ```
   Rice,9850,8.5
   Eggs,2120,11.2
   Fish,18500,9.8
   ```

2. **Incident Reports** (CSV format):
   ```
   Sulawesi,Hygiene,2024-05-10,4
   East Java,Food safety,2024-05-11,1
   ```

3. **SPPG Manpower** (CSV format):
   ```
   West Java,12,340
   Central Java,9,280
   East Java,6,420
   Sulawesi,3,180
   ```

4. **Economic Context** (CSV format):
   ```
   Food inflation,7.2
   Budget status,Frozen
   Cost per meal growth,-3.8
   ```

## How the AI Correlation Works

The `briefGenerator.js` file demonstrates how operational data is correlated:

1. **Price Analysis**: Rising commodity prices → explains budget fairness criticism
2. **Incident Clustering**: Hygiene problems cluster in understaffed regions → reveals root cause
3. **Capacity Gaps**: Staff-to-school ratios → predicts where problems will emerge first
4. **Success Attribution**: Well-staffed regions have zero incidents → justifies investment

## Sample Workflow

1. Click **"Dashboard"** tab to see the default brief
2. Click **"Data Upload"** tab
3. Click **"Load Sample Data"** button to populate forms
4. Click **"🚀 Generate Executive Brief"** button
5. Return to Dashboard to see the generated brief

## Customization

### Editing Mock Data
Modify `src/data/mockData.js` to change the default brief shown on first load.

### Updating Styles
Edit `src/App.css` to customize colors, fonts, spacing, etc.

### Adding New Sections
Add new components in `src/components/` and import them into `App.js`.

## Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

## Key Design Decisions

**Why React?** 
- Fast prototyping with components
- Easy state management for data upload
- Responsive, interactive UI

**Why Mock Data?**
- Demonstrates functionality without real integrations
- Safe for showcasing to clients
- Can be replaced with real API calls later

**Why CSV Upload Instead of APIs?**
- MVP-friendly: no backend infrastructure needed
- Government teams often prefer manual control
- Easy to iterate on data formats

## Next Steps for Production

1. **Backend Integration**:
   - Replace mock data with real API calls to Nexorus
   - Connect to government databases for incident reports, manpower

2. **Authentication**:
   - Add user login with role-based access
   - Secure sensitive data

3. **Data Persistence**:
   - Store uploaded briefs in a database
   - Track decision outcomes over time

4. **Advanced Features**:
   - Predictive sentiment models
   - Actor influence scoring
   - Automated alerts

## Support

For questions or issues, contact the development team.

---

**Status**: Proof of Concept (POC)  
**Version**: 0.1.0  
**Last Updated**: May 2026
