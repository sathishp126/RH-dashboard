# AI Recruiting Hub Dashboard

A modern, full-stack dashboard for visualizing recruitment data with real-time API integration. This project features two distinct dashboards: **AI Jobs** for tracking job listings and **AI Candidates** for detailed candidate insights.

## 🚀 Features

- **Dual Dashboard System**:
  - **AI Jobs Dashboard**: Track job listings, active positions, and candidate aggregates.
  - **AI Candidates Dashboard**: Deep dive into individual candidate journeys and scores.
- **Real-time Data**: Live data fetching from Recruiting Hub APIs (tracking & trackingAudits).
- **Interactive Visualizations**: 
  - Status Distribution Pie Charts.
  - Candidate Journey Timeline.
  - Score vs Status Scatter Plots.
- **Advanced Candidate Management**:
  - Sortable, paginated tables.
  - Detailed candidate profiles (Resume, Skills, Experience).
  - AI Scoring visualization (Shortlisting, AI, Screening).
- **Smart Filtering**: Filter by Organization ID and Job IDs.
- **Responsive Design**: Optimized for desktop, tablet, and mobile viewing.
- **Modern UI**: Angular Material with a custom "Recruiting Hub" theme, featuring vibrant gradients and smooth animations.

## 📋 Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Angular CLI** 16.x (`npm install -g @angular/cli@16`)

## 🛠️ Installation

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## ⚙️ Configuration

### Backend Environment Variables

Create or edit `backend/.env`:

```env
PORT=3000
RH_BASE_URL=https://app-recruitinghub.gateway.apiplatform.io
RH_PKEY=3fe6763df06a1b793fde07bde9af77d8
RH_APIKEY=aI307LzvXPt6KW9OnYXXhLGTvCljUkFq
DEFAULT_ORG_ID=org-lzqi9a4q-mw77q
DEFAULT_JOB_IDS=24,25
CACHE_TTL=60
```

### Frontend Environment

The frontend is pre-configured to connect to `http://localhost:3000/api`.

To change the API URL, edit `frontend/src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will start on **http://localhost:3000**.

### Start Frontend Application

In a new terminal:

```bash
cd frontend
ng serve
```

The frontend will start on **http://localhost:4200**.

Navigate to **http://localhost:4200** to view the application.

## 📊 API Endpoints

### GET /api/jobs
Returns aggregated job listings derived from tracking data.
- **Query Params**: `org_id`, `job_ids`

### GET /api/dashboard/summary
Returns aggregated summary statistics for candidates (status counts, average scores).
- **Query Params**: `org_id`, `job_ids`

### GET /api/dashboard/timeline
Returns timeline data grouped by date and status for charts.
- **Query Params**: `org_id`, `job_ids`

### GET /api/dashboard/candidates
Returns enriched candidate data with tracking info, personal details, and scores.
- **Query Params**: `org_id`, `job_ids`

## 📦 Project Structure

```
RH-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/           # Configuration loader
│   │   ├── services/         # API clients (rhClient) & Cache
│   │   ├── routes/           # Express routes (dashboard, jobs)
│   │   └── server.js         # Entry point
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── ai-job-dashboard/       # Jobs Dashboard View
│   │   │   │   ├── ai-candidate-dashboard/ # Candidates Dashboard View
│   │   │   │   ├── summary-cards/          # KPI Cards
│   │   │   │   ├── status-pie-chart/       # Visualizations
│   │   │   │   ├── timeline-chart/         # Visualizations
│   │   │   │   ├── candidates-table/       # Data Tables
│   │   │   │   └── ...
│   │   │   ├── models/                     # TypeScript Interfaces
│   │   │   ├── services/                   # Dashboard & Job Services
│   │   │   └── app.module.ts
│   │   └── ...
│   └── ...
└── README.md
```

## 🎯 Key Technologies

**Backend:**
- Node.js, Express.js
- Axios, dotenv, CORS

**Frontend:**
- Angular 16, Angular Material
- ng2-charts + Chart.js
- RxJS, TypeScript

## 👥 Support

For issues, check the **Backend logs** and **Browser Console**.
