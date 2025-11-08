# FuelEU Maritime Dashboard

## Overview
A web application for monitoring and managing maritime vessel compliance with EU GHG emission regulations. The dashboard provides tools for tracking emissions, comparing routes, managing compliance banking, and vessel pooling.

## Architecture Summary (Hexagonal Structure)

```
frontend/                      backend/
├── src/                      ├── src/
│   ├── components/           │   ├── adapters/
│   │   ├── RoutesTable      │   │   ├── inbound/     (HTTP Controllers)
│   │   ├── CompareTab       │   │   └── outbound/    (Repositories)
│   │   ├── BankingTab       │   ├── core/
│   │   └── PoolingTab       │   │   ├── application/ (Use Cases)
│   ├── assets/              │   │   ├── domain/      (Entities)
│   └── types/               │   │   └── ports/       (Interfaces)
└── public/                  └── infrastructure/
```

### Key Components:
1. **Frontend (React + TypeScript)**
   - Modern React with functional components and hooks
   - Chart.js for data visualization
   - Tailwind CSS for styling
   - Type-safe API integration

2. **Backend (Node.js + TypeScript)**
   - Clean Architecture with Hexagonal structure
   - Domain-driven design principles
   - Repository pattern for data persistence
   - Use-case driven business logic

## Setup & Run Instructions

### Prerequisites
- Node.js (v18+)
- npm/yarn
- TypeScript

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Application will be available at http://localhost:5173

### Backend Setup
```bash
cd backend
npm install
npm run build
npm run dev
```
API will be available at http://localhost:3001

### Environment Variables
Frontend (.env):
```
VITE_API_URL=http://localhost:3001
```

Backend (.env):
```
PORT=3001
NODE_ENV=development
```

## Testing

### Running Tests
Frontend:
```bash
cd frontend
npm test
```

Backend:
```bash
cd backend
npm test
```

### Integration Tests
```bash
npm run test:integration
```

## API Endpoints & Examples

### Routes API

GET /api/routes
```json
{
  "routes": [
    {
      "routeId": "R001",
      "baselineGhgIntensity": 91.16,
      "comparisonGhgIntensity": 88.5
    }
  ]
}
```

### Compliance Banking API

POST /api/banking/bank
```json
{
  "year": 2024,
  "surplus": 2.5
}
```

Response:
```json
{
  "success": true,
  "bankedAmount": 2.5,
  "year": 2024
}
```

### Pooling API

GET /api/pooling/status
```json
{
  "poolId": "P001",
  "vessels": ["V001", "V002"],
  "averageIntensity": 89.2,
  "complianceStatus": "COMPLIANT"
}
```

## Interface Overview

### Routes Tab
![Routes Interface](screenshots/routes.png)
The Routes tab provides comprehensive vessel route management:
- **Filtering Options**:
  - Vessel Type dropdown (Container, BulkCarrier, Tanker, RoRo)
  - Fuel Type selector (HFO, LNG, MGO)
  - Year selection (2024, 2025)
- **Route Details Table**:
  - ROUTE ID and VESSEL TYPE identification
  - FUEL TYPE and consumption metrics
  - GHG INTENSITY measurements in gCO₂e/MJ
  - FUEL CONSUMPTION in metric tons
  - DISTANCE in kilometers
  - TOTAL EMISSIONS calculations
  - "Set Baseline" action buttons for route comparison

### Compare Tab
![Route Comparison](screenshots/compare.png)
The Compare tab visualizes route performance:
- **Comparison Table**:
  - Side-by-side comparison of BASELINE vs COMPARISON GHG
  - Percentage DIFFERENCE calculation
  - Color-coded STATUS indicators (Green for Compliant, Red for Non-Compliant)
- **GHG Intensity Chart**:
  - Bar chart comparing baseline (blue) vs current (red/green) intensities
  - Yellow target line showing compliance threshold (89.34 gCO₂e/MJ)
  - Visual indication of compliance status through color coding

### Banking Tab
![Banking Interface](screenshots/banking.png)
The Banking interface manages compliance credits:
- **Banking Controls**:
  - Year selector for tracking compliance periods
  - Current CB (Compliance Balance) display
  - Last Operation tracking
- **Operations**:
  - "Bank Surplus" section for storing excess compliance
  - "Apply Banked Surplus" for utilizing stored credits
  - Input fields for amount management
  - Action buttons for Banking and Applying operations

### Pooling Tab
![Pooling Management](screenshots/pooling.png)
The Pooling system enables vessel compliance grouping:
- **Pool Management**:
  - Year selection for pool formation
  - Available Ships list with individual compliance values
  - Selected Ships panel showing current pool members
  - Total CB calculation for the pool
  - Add/Remove functionality for ship management
  - "Create Pool" action for finalizing vessel groupings
- **Visual Indicators**:
  - Positive (green) and negative (red) compliance values
  - Real-time pool compliance calculation