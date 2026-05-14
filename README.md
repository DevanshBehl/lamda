# Lambda Analytics

A supply chain risk management dashboard with real-time maritime routing, chokepoint detection, and interactive geospatial visualization.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Monorepo | Turborepo + pnpm workspaces |
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS v4, Framer Motion |
| Maps | MapLibre GL (CARTO dark tiles) + deck.gl overlay |
| Routing | Searoutes API / geographic waypoint fallback |
| Chokepoints | turf.js intersection detection |
| UI Components | Radix UI, lucide-react, shadcn/ui |
| Language | TypeScript (strict) |
| Package Manager | pnpm 9 |

## Monorepo Structure

```
LAMDA_FRONTEND/
├── apps/
│   └── web/                  # Main Next.js dashboard app
│       ├── app/              # App Router pages & API routes
│       │   └── api/v1/routing/calculate/
│       ├── components/
│       │   └── dashboard/    # All dashboard UI components
│       └── lib/              # Services & utilities
│           ├── maritime-routing-service.ts
│           ├── chokepoint-service.ts
│           └── routing-types.ts
├── packages/
│   ├── ui/                   # Shared React component library
│   ├── eslint-config/        # Shared ESLint config
│   └── typescript-config/    # Shared tsconfig
├── turbo.json
└── pnpm-workspace.yaml
```

## Getting Started

**Prerequisites:** Node.js >= 18, pnpm 9

```sh
# Install dependencies
pnpm install

# Start development server (http://localhost:3000)
pnpm dev

# Build all packages
pnpm build

# Type check
pnpm check-types

# Lint
pnpm lint
```

## Environment Variables

Create `apps/web/.env.local`:

```env
# Optional — falls back to geographic waypoint mock if not set
SEAROUTES_API_KEY=your_api_key_here
```

## Maritime Routing

The route map computes shipping paths between origin and destination ports using either the Searoutes API or a built-in waypoint-based fallback that covers all major trade corridors:

- **Zone A** — East Asia (lng > 100°)
- **Zone B** — Indian Ocean / Middle East (40–100°)
- **Zone C** — Europe / Mediterranean (−15° to 40°)
- **Zone D** — Americas East (−90° to −15°)
- **Zone E** — Americas West (< −90°)

Chokepoints (Suez Canal, Strait of Hormuz, Malacca, Gibraltar, etc.) are detected via `turf.booleanIntersects` against bounding-box polygons and rendered as pulsing Framer Motion markers on the map.

The deck.gl `PathLayer` renders routes as a triple-layer glow effect over the MapLibre base map.

## Key API

`POST /api/v1/routing/calculate`

```json
{
  "origin": { "lng": 121.4, "lat": 31.2 },
  "destination": { "lng": 2.3, "lat": 51.5 }
}
```

Response:
```json
{
  "route": { "type": "Feature", "geometry": { "type": "LineString", ... } },
  "detectedChokepoints": [{ "name": "Strait of Malacca", ... }]
}
```

## Design System

- Background: `#000000` / `#09090b`
- Cards: `rounded-[2rem]`, `border-white/5`
- Accent: neon blue `rgb(59, 130, 246)` / indigo
- Animations: Framer Motion throughout
