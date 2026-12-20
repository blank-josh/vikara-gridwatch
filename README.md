<div align="center">

# Vikara GridWatch

### Prerequisites

> A dashboard for visualizing energy-system telemetry, battery health, and operational status.

[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)

[Features](#features) • [Tech Stack](#tech-stack) • [Getting Started](#getting-started) • [Architecture](#architecture)

</div>
ara GridWatch

> A dashboard for visualizing energy-system telemetry, battery health, and operational status.

Vikara GridWatch is a React-based monitoring interface for energy and grid-related systems. It brings electrical metrics, historical trends, battery indicators, energy-flow visualization, recommendations, weather context, and alerts into one dashboard.

## Dashboard capabilities

- **Electrical measurements** — voltage, current, and power trends.
- **Battery indicators** — state of health and depth of discharge.
- **System efficiency** — efficiency and solar-intensity metrics.
- **Relay state** — active/inactive status display.
- **Historical charts** — time-series visualizations for key electrical measurements.
- **Energy-flow view** — a visual representation of system energy flow.
- **Recommendations and alerts** — interface components for operational guidance and status notifications.
- **Weather context** — a weather widget for the monitoring view.

The repository includes Supabase client integration and serverless functions for weather and energy recommendations. Whether values represent live hardware telemetry or simulated/demo data depends on the configured backend and data path. Validate those integrations before presenting the dashboard as a live monitoring system.

## Tech stack

- React 18 and TypeScript
- Vite
- Tailwind CSS and shadcn/ui
- Supabase JavaScript client
- Recharts
- Framer Motion
- Lucide React

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A Supabase project if using the connected backend and Edge Functions

### Installation

```bash
git clone https://github.com/blank-josh/vikara-gridwatch.git
cd vikara-gridwatch
npm install
```

### Environment variables

The Supabase client expects the following variables. Create a local `.env` file and fill in values from your own Supabase project:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Start the development server:

```bash
npm run dev
```

Open the URL printed by Vite.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite in development mode |
| `npm run build` | Build the frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── components/       # Dashboard cards, charts, alerts, and diagrams
├── integrations/
│   └── supabase/     # Supabase client and generated types
├── pages/            # Dashboard and application routes
├── hooks/
├── lib/
└── utils/
supabase/
└── functions/
    ├── energy-recommendation/
    └── weather/
```

## Security note

A `.env` file is currently present in the tracked repository tree. Check its contents for credentials or private URLs, remove secrets from version control, and rotate any credential that has been exposed. Use frontend-safe publishable keys only; never put a Supabase service-role key in browser code.

## Hardware integration boundary

The repository contains the monitoring UI and backend integration points. Sensor calibration, ESP32 connectivity, telemetry transport, and production alert thresholds should only be described as hardware-validated once those paths have been tested end to end.

## License

See the repository's license file for the applicable terms.
