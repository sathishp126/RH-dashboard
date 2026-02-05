# AI Recruiting Hub Dashboard

A modern, full-stack dashboard for visualizing recruitment data with real-time API integration. Built with Node.js/Express backend and Angular/Material frontend.

## 🚀 Features

- **Real-time Data**: Live data fetching from Recruiting Hub APIs (no database required)
- **Interactive Charts**: 
  - Pie chart for status distribution
  - Timeline chart for status trends over time
- **Candidate Management**:
  - Sortable, paginated table
  - Detailed candidate profiles
  - Score visualization with color coding
- **Smart Filtering**: Filter by organization ID and job IDs
- **In-memory Caching**: 60-second cache for improved performance
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Material Design with vibrant gradients and smooth animations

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

The backend will start on **http://localhost:3000**

Available endpoints:
- `GET /health` - Health check
- `GET /api/dashboard/summary` - Aggregated summary statistics
- `GET /api/dashboard/timeline` - Timeline data for charts
- `GET /api/dashboard/candidates` - Enriched candidate data

### Start Frontend Application

In a new terminal:

```bash
cd frontend
ng serve
```

The frontend will start on **http://localhost:4200**

Open your browser and navigate to **http://localhost:4200**

## 📊 API Endpoints

### GET /api/dashboard/summary

Returns aggregated summary of candidates, statuses, and scores.

**Query Parameters:**
- `org_id` (optional) - Organization ID (default: from .env)
- `job_ids` (optional) - Comma-separated job IDs (default: from .env)

**Example:**
```bash
curl "http://localhost:3000/api/dashboard/summary?org_id=org-lzqi9a4q-mw77q&job_ids=24,25"
```

**Response:**
```json
{
  "summary": {
    "totalCandidates": 193,
    "statusCounts": [
      { "status": "New", "count": 40 },
      { "status": "Rejected by Candidate During Screening", "count": 27 }
    ],
    "avgScores": {
      "shortlisting": 67,
      "ai": 72,
      "screening": 29
    }
  },
  "jobs": [
    {
      "jobId": "24",
      "totalCandidates": 50,
      "statusCounts": [...]
    }
  ]
}
```

### GET /api/dashboard/timeline

Returns timeline data grouped by date and status.

**Query Parameters:**
- `org_id` (optional)
- `job_ids` (optional)

**Example:**
```bash
curl "http://localhost:3000/api/dashboard/timeline?org_id=org-lzqi9a4q-mw77q&job_ids=24,25"
```

**Response:**
```json
{
  "timeline": [
    { "date": "2026-01-27", "status": "Interview Scheduled", "count": 5 },
    { "date": "2026-01-27", "status": "Rejected by AI During Screening", "count": 3 }
  ]
}
```

### GET /api/dashboard/candidates

Returns enriched candidate data with tracking info and personal details.

**Query Parameters:**
- `org_id` (optional)
- `job_ids` (optional)

**Example:**
```bash
curl "http://localhost:3000/api/dashboard/candidates?org_id=org-lzqi9a4q-mw77q&job_ids=24,25"
```

**Response:**
```json
{
  "candidates": [
    {
      "candidateId": "293",
      "jobId": "24",
      "status": "Rejected by Candidate During Screening",
      "shortlistingScore": 92,
      "aiScore": 72,
      "screeningScore": 0,
      "name": "Suriyakanth R",
      "email": "iam.suriyakanth@gmail.com",
      "phone": "+91 9840581941",
      "location": "Rajapalayam, Tamil Nadu, India",
      "primarySkills": ["Python", "SQL", "TypeScript"],
      "currentCompany": "Haiva Inc",
      "currentRole": "Member Technical Staff (Founding Engineer)",
      "totalExperience": 1.6
    }
  ]
}
```

## 🎨 UI Components

### Dashboard
Main container with filters, summary cards, charts, and candidates table.

### Summary Cards
Four KPI cards showing:
- Total candidates
- Average shortlisting score
- Average AI score
- Average screening score

Color-coded based on score ranges:
- **Green** (70-100): High score
- **Pink** (40-69): Medium score
- **Orange** (0-39): Low score

### Status Pie Chart
Doughnut chart showing distribution of candidates across different statuses.

### Timeline Chart
Multi-line chart showing status trends over time.

### Candidates Table
Sortable, paginated table with:
- Candidate name and email
- Job ID
- Status badge (color-coded)
- Scores (shortlisting, AI, screening)
- Last updated date

Click any row to open detailed candidate profile.

### Candidate Detail Dialog
Modal showing complete candidate information:
- Personal information
- Professional summary
- Skills (primary, frameworks, tools)
- Scores with timestamps
- AI, shortlisting, and screening comments

## 🔧 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change PORT in backend/.env
PORT=3001
```

**API connection errors:**
- Verify API credentials in `.env`
- Check network connectivity
- Ensure API endpoints are accessible

**Cache issues:**
```bash
# Restart backend to clear cache
# Or adjust CACHE_TTL in .env
```

### Frontend Issues

**Module not found errors:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**CORS errors:**
- Ensure backend is running
- Check backend CORS configuration in `src/server.js`

**Chart not rendering:**
- Verify `ng2-charts` and `chart.js` are installed
- Check browser console for errors

## 📦 Project Structure

```
RH-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── index.js          # Configuration loader
│   │   ├── services/
│   │   │   ├── rhClient.js       # API client
│   │   │   └── cacheService.js   # In-memory cache
│   │   ├── routes/
│   │   │   └── dashboard.js      # Dashboard endpoints
│   │   └── server.js             # Express server
│   ├── .env                      # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── summary-cards/
│   │   │   │   ├── status-pie-chart/
│   │   │   │   ├── timeline-chart/
│   │   │   │   ├── candidates-table/
│   │   │   │   ├── candidate-detail-dialog/
│   │   │   │   └── filters/
│   │   │   ├── models/
│   │   │   │   └── dashboard.model.ts
│   │   │   ├── services/
│   │   │   │   └── dashboard.service.ts
│   │   │   └── app.module.ts
│   │   ├── environments/
│   │   │   └── environment.ts
│   │   └── styles.scss
│   └── package.json
│
└── README.md
```

## 🎯 Key Technologies

**Backend:**
- Node.js
- Express.js
- Axios (HTTP client)
- dotenv (Environment variables)
- CORS

**Frontend:**
- Angular 16
- Angular Material
- ng2-charts + Chart.js
- RxJS
- TypeScript

## 📝 License

ISC

## 👥 Support

For issues or questions, please check:
1. This README
2. Backend logs (`npm run dev` output)
3. Frontend console (browser DevTools)
4. Network tab (for API call debugging)

---

**Built with ❤️ for AI Recruiting Hub**
