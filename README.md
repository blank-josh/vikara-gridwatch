<div align="center">

# Vikara GridWatch

### An interactive dashboard concept for microgrid monitoring and energy visibility.

Vikara GridWatch brings key microgrid indicators, energy-flow visualizations, weather context, and monitoring summaries into a responsive web interface.

[Overview](#overview) · [Features](#features) · [Getting Started](#getting-started) · [Architecture](#architecture)

</div>

---

## Overview

Microgrids combine multiple energy sources, storage systems, and loads. Monitoring these components requires a clear view of electrical measurements and system status.

Vikara GridWatch explores this problem through a dashboard that presents voltage, current, power, battery temperature, relay state, energy-source status, and historical trends.

**Important implementation note:** the current dashboard generates its telemetry values using a simulated-data utility. It should therefore be treated as a monitoring prototype, not as a live hardware-connected system. The weather panel calls a Supabase Edge Function.

## Features

- **Microgrid overview** — Landing page with system metrics and an energy-flow visualization.
- **Monitoring dashboard** — Displays voltage, current, power, battery temperature, and relay status.
- **Time-series charts** — Visualizes voltage, current, and power history.
- **Energy-source status** — Presents source-level status information in a dedicated grid.
- **Weather context** — Retrieves weather information through a Supabase Edge Function.
- **Energy recommendations** — Displays recommendations using the available measurement and weather context.
- **Data export** — Exports the dashboard's collected history as a JSON file.
- **Responsive interface** — Built with reusable cards, charts, and animated UI elements.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| UI components | shadcn/ui, Radix UI |
| Data fetching | TanStack Query |
| Backend integration | Supabase JavaScript client, Supabase Edge Functions |
| Charts | Recharts |
| Motion | Framer Motion |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase project configuration for the weather function

### Installation

```bash
git clone https://github.com/blank-josh/vikara-gridwatch.git
cd vikara-gridwatch
npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Then run:

```bash
npm run dev
```

Open the local URL printed by Vite.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Project landing page and energy overview |
| `/dashboard` | Microgrid monitoring dashboard |

## Architecture

The application is organized around reusable dashboard components:

- **Pages** define the landing page and dashboard routes.
- **Components** render metric cards, battery indicators, source status, charts, alerts, weather, and recommendations.
- **Utilities** provide the simulated telemetry data used by the dashboard.
- **Supabase Edge Function** supplies the weather response.

## Current Scope and Next Steps

The repository currently demonstrates the dashboard and its data presentation workflow. A hardware deployment would require a telemetry ingestion layer and integration with the actual microcontroller/sensor network.

Potential next steps:
1. Replace simulated measurements with authenticated device telemetry.
2. Define a stable payload schema for voltage, current, temperature, battery, and relay state.
3. Add persistence for historical readings and alert events.
4. Validate recommendations against real operating data.
5. Add device health, stale-data detection, and access control.

## Contributing

Suggestions, bug reports, and pull requests are welcome. Please describe the change and its impact on the monitoring workflow.

## License

No license is currently specified in this repository. Unless a license is added, standard copyright restrictions apply.
