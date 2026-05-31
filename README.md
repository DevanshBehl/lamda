# LAMDA Analytics — AI-Powered Supply Chain Risk Intelligence

> Predict supply chain disruptions before they happen using 7 specialized AI agents, Temporal Graph Networks, and real-time data from global trade routes.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
  - [The 7 AI Agents](#the-7-ai-agents)
  - [TGN Model](#tgn-model)
  - [Risk Scoring Pipeline](#risk-scoring-pipeline)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Local Setup & Deployment](#local-setup--deployment)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Backend Setup](#2-backend-setup)
  - [3. Frontend Setup](#3-frontend-setup)
  - [4. Run Both Services](#4-run-both-services)
- [API Reference](#api-reference)
- [Frontend Pages & Features](#frontend-pages--features)
- [Environment Variables](#environment-variables)
- [Configuration Details](#configuration-details)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

---

## Overview

LAMDA Analytics is a full-stack supply chain risk prediction platform that combines:

- **FastAPI Backend** — A multi-agent AI orchestrator that fetches real-time data from news, weather, trade, geopolitical, and global supply chain pressure sources, normalizes features, and runs TGN model inference to produce comprehensive risk assessments.
- **Next.js Frontend** — A premium dark-mode dashboard with interactive maps (MapLibre GL + deck.gl), animated metric cards, route visualization, risk factor breakdowns, and mitigation strategy recommendations.

The system monitors **145+ global supply chain nodes** and provides up to **72 hours of advance warning** before disruptions hit shipping routes.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LAMDA Analytics                           │
├─────────────────────┬───────────────────────────────────────┤
│                     │                                       │
│   Next.js Frontend  │      FastAPI Backend                  │
│   (Port 3000)       │      (Port 8007)                      │
│                     │                                       │
│  ┌───────────────┐  │  ┌─────────────────────────────────┐  │
│  │ Landing Page  │  │  │         Orchestrator             │  │
│  │ Dashboard     │──┼──│  ┌───────┬──────┬───────────┐   │  │
│  │ History       │  │  │  │ Trade │ News │ Weather   │   │  │
│  │ Login/Signup  │  │  │  │ Agent │Agent │ Agent     │   │  │
│  └───────────────┘  │  │  ├───────┼──────┼───────────┤   │  │
│                     │  │  │Politi-│GSCPI │ Normal-   │   │  │
│  ┌───────────────┐  │  │  │ cal   │Agent │ izer      │   │  │
│  │ Map (MapLibre │  │  │  └───────┴──────┴───────────┘   │  │
│  │  + deck.gl)   │  │  │            │                     │  │
│  │ Route Calc    │  │  │     ┌──────▼──────┐              │  │
│  │ Chokepoints   │  │  │     │  TGN Model  │              │  │
│  └───────────────┘  │  │     └──────┬──────┘              │  │
│                     │  │     ┌──────▼──────┐              │  │
│  ┌───────────────┐  │  │     │  Reporter   │              │  │
│  │ Agent Metrics │──┼──│     │   Agent     │              │  │
│  │ Health Status │──┼──│     └─────────────┘              │  │
│  └───────────────┘  │  └─────────────────────────────────┘  │
│                     │                                       │
└─────────────────────┴───────────────────────────────────────┘
```

### Data Flow

```
User Input (Component, Seller, Source Port, Destination Port)
        │
        ▼
   POST /analyze
        │
        ▼
┌───────────────────────────────┐
│  7 AI Agents (run in parallel)│
│  ┌─────────────────────────┐  │
│  │ Trade Agent  → Gemini   │  │
│  │ News Agent   → SERP API │  │
│  │ Weather Agent→ OpenWx   │  │
│  │ Political    → Gemini   │  │
│  │ GSCPI Agent  → Gemini   │  │
│  └─────────────────────────┘  │
│          │                    │
│   Normalizer Agent            │
│   (z-score → sigmoid → [0,1])│
│          │                    │
│   TGN Model Inference         │
│   (risk score + contributions)│
│          │                    │
│   Reporter Agent              │
│   (labels + strategies)       │
└──────────┬────────────────────┘
           │
           ▼
   AnalyzeResponse JSON
   (risk score, factors, mitigation)
           │
           ▼
   Dashboard renders results
   (TGN panel, risk cards, strategies)
```

---

## Project Structure

```
LAMDA/
├── LAMDAAnalytics-main/              # Backend (FastAPI + AI Pipeline)
│   ├── backend/
│   │   ├── main.py                   # FastAPI app, routes, CORS, mock fallback
│   │   ├── requirements.txt          # Python dependencies
│   │   ├── tgn_model.pth             # Trained TGN model weights (75KB)
│   │   ├── .env                      # API keys (mock keys for dev)
│   │   ├── .env.example              # Template for real API keys
│   │   ├── config/
│   │   │   └── settings.py           # Pydantic settings (env vars → typed config)
│   │   ├── models/
│   │   │   └── tgn_model.py          # TGN wrapper with fallback scoring
│   │   └── orchestrator/
│   │       ├── orchestrator.py       # Async fan-out/fan-in orchestrator
│   │       ├── agents/
│   │       │   ├── trade_agent.py    # Trade flow & inventory analysis
│   │       │   ├── news_agent.py     # News sentiment & disruption detection
│   │       │   ├── weather_agent.py  # Weather anomaly detection
│   │       │   ├── political_agent.py# Geopolitical & sanctions risk
│   │       │   ├── gscpi_agent.py    # Global supply chain pressure index
│   │       │   ├── normalizer_agent.py # Feature normalization (z-score → sigmoid)
│   │       │   └── reporter_agent.py # Report generation & mitigation strategies
│   │       └── utils/
│   │           ├── api_clients.py    # HTTP clients for external APIs
│   │           ├── cache.py          # TTL caching (15-min for news/weather)
│   │           ├── geocoding.py      # Location → coordinates
│   │           ├── schema.py         # Pydantic models (request/response schemas)
│   │           ├── scoring.py        # Feature scaling & persistent normalization
│   │           └── timeutils.py      # Time utilities
│   ├── test_orchestrator_mock.py     # Pipeline test (no API keys needed)
│   └── .gitignore
│
└── lamda-main/                       # Frontend (Next.js + React + TypeScript)
    ├── apps/web/
    │   ├── .env.local                # NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8007
    │   ├── app/
    │   │   ├── layout.tsx            # Root layout (fonts, metadata, SEO)
    │   │   ├── globals.css           # Design system (dark theme, gradients)
    │   │   ├── page.tsx              # Landing page (hero, features, CTA)
    │   │   ├── login/page.tsx        # Login page
    │   │   ├── signup/page.tsx       # Signup page
    │   │   ├── (dashboard)/
    │   │   │   ├── layout.tsx        # Dashboard sidebar + backend health indicator
    │   │   │   ├── dashboard/page.tsx# Main dashboard (metrics, map, analysis, table)
    │   │   │   └── history/page.tsx  # Shipment history table
    │   │   └── api/
    │   │       ├── agent-metrics/route.ts     # Proxies to backend /analytics/overview
    │   │       └── v1/routing/calculate/route.ts # Local maritime route calculation
    │   ├── components/
    │   │   ├── dashboard/
    │   │   │   ├── map-view.tsx      # MapLibre GL + deck.gl route visualization
    │   │   │   └── port-dropdown.tsx # Port selection dropdown
    │   │   └── ui/                   # shadcn/ui components (Button, Input, etc.)
    │   └── lib/
    │       ├── api-service.ts        # Typed API client for backend communication
    │       ├── routing-types.ts      # Route/chokepoint TypeScript types
    │       ├── maritime-routing-service.ts # Great-circle route calculation
    │       ├── chokepoint-service.ts  # Chokepoint detection logic
    │       ├── ports.ts              # Global port database (coords + metadata)
    │       ├── data.ts               # Seed data for shipments
    │       └── utils.ts              # Utility functions
    ├── packages/                     # Shared monorepo packages
    │   ├── ui/                       # Shared UI components
    │   ├── eslint-config/            # Shared ESLint config
    │   └── typescript-config/        # Shared TypeScript config
    ├── package.json                  # Root monorepo config
    ├── turbo.json                    # Turborepo build config
    └── pnpm-workspace.yaml           # pnpm workspace definition
```

---

## How It Works

### The 7 AI Agents

All agents run **in parallel** using `asyncio.gather()` for maximum throughput:

| # | Agent | Data Source | Features Extracted | Purpose |
|---|-------|------------|-------------------|---------|
| 1 | **Trade Agent** | Groq LLM | `inventory_days`, `past_delay_days` | Analyzes trade flow patterns and inventory levels |
| 2 | **News Agent** | SERP API → Web scraping → Groq | `news_vol_7d`, `neg_tone_frac_3d`, `strike_flag_7d` | Monitors news for disruption signals and sentiment |
| 3 | **Weather Agent** | OpenWeather API | `weather_anomaly_7d` | Detects weather anomalies affecting logistics |
| 4 | **Political Agent** | Groq LLM | `sanction_flag`, `political_risk_score` | Assesses geopolitical and sanctions risk |
| 5 | **GSCPI Agent** | Groq LLM | `global_risk` | Tracks global supply chain pressure index |
| 6 | **Normalizer** | Internal | All features → [0, 1] range | Z-score normalization with persistent scaling |
| 7 | **Reporter** | Internal | Risk labels + strategies | Generates human-readable reports and recommendations |

### TGN Model

The **Temporal Graph Network** model (`tgn_model.pth`) is a trained PyTorch neural network that:

1. Takes 7 normalized feature values as input
2. Runs inference through the trained network
3. Outputs a risk score (0.0–1.0) and per-factor contribution weights
4. **Falls back** to a weighted blending algorithm if the model file is unavailable

The model produces:
- `risk_score` — overall risk (0.0 = safe, 1.0 = critical)
- `risk_label` — "Low" (< 0.35), "Medium" (0.35–0.65), "High" (> 0.65)
- `risk_components` — how much each factor contributed to the score

### Risk Scoring Pipeline

```
Raw Features → Z-Score Normalization → Sigmoid Squashing → [0,1] Range
                                                               │
                                          TGN Model Inference ←─┘
                                                │
                                     Risk Score + Contributions
                                                │
                                    Reporter Agent → Labels + Strategies
```

The normalizer maintains **persistent state** (`data/scoring_state.json`) so that z-score statistics are consistent across runs.

---

## Tech Stack

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Python | 3.13+ | Runtime |
| FastAPI | 0.115 | Web framework |
| Uvicorn | 0.30 | ASGI server |
| PyTorch | ≥ 2.6 | TGN model inference |
| Pydantic | 2.9 | Data validation & settings |
| httpx | 0.27 | Async HTTP client |
| Groq SDK | ≥ 1.1 | LLM API client |
| BeautifulSoup | 4.12 | Web scraping (news) |
| Tenacity | 9.0 | Retry logic with backoff |

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.2 | React framework (App Router) |
| React | 19.2 | UI library |
| TypeScript | 5.9 | Type safety |
| Tailwind CSS | 4.3 | Styling |
| MapLibre GL | 5.24 | Interactive maps |
| deck.gl | 9.3 | Map data layers (route arcs) |
| Turf.js | 7.3 | Geospatial calculations |
| Framer Motion | 12.38 | Animations |
| Lucide React | 1.14 | Icons |
| Radix UI | 1.4 | Accessible primitives |
| Turborepo | 2.9 | Monorepo build system |
| pnpm | — | Package manager |

---

## Prerequisites

- **Python 3.13+** — for the backend
- **Node.js 18+** — for the frontend
- **pnpm** — for the frontend package management (`npm install -g pnpm`)
- **Git** — for cloning

---

## Local Setup & Deployment

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd LAMDA
```

### 2. Backend Setup

```bash
cd LAMDAAnalytics-main/backend

# Install Python dependencies
pip install -r requirements.txt

# The .env file is already configured with mock API keys for development.
# The backend gracefully falls back to comprehensive mock responses
# when real API keys are not provided.

# (Optional) To use real data, edit .env with your actual API keys:
#   MAPPLS_API_KEY=your_real_key
#   SERP_API_KEY=your_real_key
#   WEATHER_API_KEY=your_real_key
#   GROQ_API_KEY=your_real_key
```

### 3. Frontend Setup

```bash
cd lamda-main

# Install all dependencies (monorepo)
pnpm install
```

The frontend is pre-configured with `.env.local` pointing to the backend at `http://127.0.0.1:8007`.

### 4. Run Both Services

Open **two terminals**:

**Terminal 1 — Backend (FastAPI on port 8007):**
```bash
cd LAMDAAnalytics-main/backend
python -m uvicorn main:app --host 127.0.0.1 --port 8007 --reload
```

**Terminal 2 — Frontend (Next.js on port 3000):**
```bash
cd lamda-main
pnpm dev
```

Open **http://localhost:3000** in your browser.

### Quick Verification

```bash
# Check backend is running
curl http://127.0.0.1:8007/model/info

# Expected output:
# {"model_name":"TGN","model_class":"FixedTGN","f1_score":0.4539...,"loaded_at":"2025-09-28T07:34:29..."}
```

---

## API Reference

All backend endpoints are served at `http://127.0.0.1:8007`.

### `POST /analyze`
Main analysis endpoint — runs the full 7-agent AI pipeline.

**Request:**
```json
{
  "component_type": "Semiconductor",
  "seller_location": "Hsinchu, Taiwan",
  "import_location": "Los Angeles, USA",
  "seller_name": "TSMC",
  "additional_factors": {}
}
```

**Response:**
```json
{
  "request_id": "uuid",
  "created_at": "2025-01-01T00:00:00Z",
  "inputs": { ... },
  "features": {
    "inventory_days": 0.65,
    "past_delay_days": 0.42,
    "news_vol_7d": 0.78,
    "neg_tone_frac_3d": 0.23,
    "strike_flag_7d": 0.0,
    "weather_anomaly_7d": 0.15,
    "global_risk": 0.31
  },
  "tgn_result": {
    "risk_score": 0.45,
    "risk_label": "Medium",
    "risk_components": { "inventory_days": 0.13, ... }
  },
  "concise": [
    { "name": "news_vol_7d", "level": "High", "percent": 26.7, "impact": "..." }
  ],
  "comprehensive": {
    "risk_distribution": [ ... ],
    "mitigation_strategies": { "Strategy Name": "Description", ... }
  }
}
```

### `GET /model/info`
Returns TGN model metadata.

```json
{
  "model_name": "TGN",
  "model_class": "FixedTGN",
  "f1_score": 0.4539,
  "loaded_at": "2025-09-28T07:34:29.408680"
}
```

### `GET /analytics/overview`
Returns system analytics and metrics.

```json
{
  "total_suppliers": 10000,
  "active_routes": 24,
  "active_alerts": 7,
  "reliability_score": 89.2,
  "risk_trend": "decreasing",
  "last_updated": "2024-01-01T00:00:00Z"
}
```

### `GET /monitoring/alerts`
Returns real-time monitoring alerts.

```json
{
  "alerts": [
    { "id": 1, "type": "weather", "severity": "high", "msg": "Storm risk near Kaohsiung port" },
    { "id": 2, "type": "labor", "severity": "medium", "msg": "Container terminal slowdown" }
  ]
}
```

---

## Frontend Pages & Features

### Landing Page (`/`)
- Animated hero with gradient typography
- Feature cards (Route Risk Analysis, 7 Agents, Route Optimization, Global Coverage)
- "How It Works" steps section
- CTA buttons → Dashboard, Sign Up

### Dashboard (`/dashboard`)
- **7 Agent Metric Cards** — Real-time values with animated SVG sparkline charts. Polls the backend every 30 seconds; falls back to mock data if offline.
- **Interactive Map** — MapLibre GL + deck.gl with great-circle route arcs, port markers, and animated flow. Select source/destination ports to visualize routes.
- **Route Analysis Panel** (right sidebar):
  - Component type selector (Semiconductor, Battery, Steel, Electronics, Textiles, Pharma)
  - Seller name input
  - Source & Destination port dropdowns
  - Alert threshold slider
  - **"Run Analysis" button** → calls `POST /analyze` on the backend
- **TGN Risk Score Panel** — Appears after analysis with large animated score, risk label badge, and top contributing factors with progress bars.
- **Risk Factor Breakdown** — Grid of cards showing each risk factor with level badge, impact description, and animated percent bar.
- **Mitigation Strategies** — AI-generated recommendations in styled cards.
- **Detected Chokepoints** — Automatically identified maritime chokepoints along the calculated route (Suez Canal, Strait of Malacca, etc.).
- **Supply Chain Nodes Table** — 6 key global ports with risk scores, 24h changes, throughput, and status badges.

### History (`/history`)
- Searchable, sortable shipment history table
- Filter by status (In Transit, Delivered, Delayed, Scheduled, Cancelled)
- Expandable rows with vessel, route, ETA, and safety score details
- Export CSV button

### Login & Signup (`/login`, `/signup`)
- Premium glassmorphism form design
- Animated transitions

### Sidebar (Dashboard Layout)
- Navigation: Dashboard, History
- **Backend Health Indicator** — Shows real-time connection status:
  - 🟢 "Backend Connected" + TGN model name + F1 score
  - 🔴 "Backend Offline" + port info
  - Checks every 60 seconds

---

## Environment Variables

### Backend (`LAMDAAnalytics-main/backend/.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `MAPPLS_API_KEY` | Yes | — | Mappls geocoding API key |
| `SERP_API_KEY` | Yes | — | SERP API key for news search |
| `WEATHER_API_KEY` | Yes | — | OpenWeather or WeatherAPI key |
| `GROQ_API_KEY` | Yes | — | Groq LLM API key |
| `WEATHER_PROVIDER` | No | `openweather` | Weather data provider |
| `HTTP_TIMEOUT_SECONDS` | No | `30` | HTTP client timeout |
| `AGENT_TIMEOUT_SECONDS` | No | `40` | Per-agent execution timeout |
| `SCORING_STATE_PATH` | No | `./data/scoring_state.json` | Persistent normalization state |
| `LOG_LEVEL` | No | `INFO` | Logging level (DEBUG, INFO, WARNING) |
| `ENABLE_GDELT` | No | `false` | Enable GDELT direct news data |
| `ENABLE_COMTRADE` | No | `false` | Enable Comtrade trade data |
| `ALLOW_GEMINI_FALLBACK` | No | `true` | Allow Gemini AI fallback responses |

> **Note:** The provided `.env` file contains mock placeholder keys. The backend's `/analyze` endpoint gracefully returns comprehensive mock responses when API keys are invalid — so the full UI works out of the box without any real API keys.

### Frontend (`lamda-main/apps/web/.env.local`)

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_BACKEND_URL` | `http://127.0.0.1:8007` | Backend API URL |

---

## Configuration Details

### CORS
The backend allows requests from these origins:
- `http://localhost:3000` (Next.js frontend)
- `http://127.0.0.1:3000`
- `http://localhost:5173-5175` (legacy Vite frontend, kept for compatibility)

### Graceful Degradation
The system is designed to work even when components are offline:

| Scenario | Behavior |
|----------|----------|
| Backend offline | Agent metrics fall back to randomized mock data. Sidebar shows "Backend Offline". Map routing still works (local calculation). |
| API keys invalid | `/analyze` returns comprehensive mock risk analysis with realistic data structure. |
| TGN model missing | Falls back to weighted feature blending for risk scoring. |
| Weather API down | Weather agent returns safe defaults (anomaly = 0). |

### Caching
- **News data** — 15-minute TTL cache
- **Weather data** — 15-minute TTL cache
- **Geocoding** — Persistent cache for repeated locations
- **Normalization state** — Saved to `data/scoring_state.json` for run-to-run consistency

---

## Testing

### Backend Pipeline Test (No API Keys Needed)

```bash
cd LAMDAAnalytics-main
python test_orchestrator_mock.py
```

This runs mock data through the normalizer, TGN model, and reporter agents to verify the pipeline works without any external API calls.

### Frontend Build Verification

```bash
cd lamda-main
pnpm build
```

Expected output:
```
✓ Compiled successfully
✓ TypeScript passed
✓ Generating static pages (10/10)

Route (app)
├ ○ /
├ ○ /dashboard
├ ○ /history
├ ○ /login
├ ○ /signup
├ ƒ /api/agent-metrics
└ ƒ /api/v1/routing/calculate
```

### Manual Verification Checklist

1. Start backend → Sidebar shows 🟢 "Backend Connected"
2. Select ports on dashboard → Map draws route arc + detects chokepoints
3. Select component type + ports → Click "Run Analysis" → Loading spinner → Results render
4. Stop backend → Sidebar shows 🔴 "Backend Offline" → Metric cards still update (mock data)
5. Agent metric cards update every 30 seconds with new values

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `pnpm: command not found` | Install pnpm: `npm install -g pnpm` |
| Backend won't start | Check Python 3.13+ is installed. Run `pip install -r requirements.txt`. |
| CORS errors in browser console | Verify backend is running on port 8007. Check `main.py` CORS origins include `localhost:3000`. |
| "Backend Offline" in sidebar | Start the backend server. Verify `NEXT_PUBLIC_BACKEND_URL` in `.env.local` matches the backend port. |
| Analysis returns mock data | This is expected with placeholder API keys. Replace with real keys in `backend/.env` for live data. |
| Map not loading | MapLibre uses free OpenStreetMap tiles — no API key needed. Check browser console for errors. |
| Port 8007 already in use | Kill the existing process: `netstat -ano \| findstr :8007` then `taskkill /PID <pid> /F` |
| Port 3000 already in use | The frontend will automatically try the next available port (3001, 3002...) |

---

## License

This project is for educational and research purposes.

---

*Built with FastAPI, Next.js 16, PyTorch, MapLibre GL, deck.gl, and 7 specialized AI agents.*
