# Server Overload & Backpressure Simulator

A professional, interactive full-stack simulation engine built to demonstrate and educate software engineers and SREs on how web servers degrade under heavy loads, and how throttling, rate limiting, and in-memory queue buffers guard distributed application availability.

## Project Overview

When incoming traffic surpasses a system's processing capacity, unregulated systems experience thread exhaustion, cascade latencies, and total collapse. This educational project models how a server behaves under load, simulating:
- **Server Overload**: Resource saturation, throughput caps, and load-shedding.
- **Queue Saturation**: Accumulation of surplus tasks in in-memory queues.
- **Rate Limiting**: Immediate rejection of abusive/runaway client rates.
- **Backpressure Propagation**: Feedback metrics signaling incoming regulators to buffer or shed.

---

## Key Features

- **Interactive Parameter Configs**: Real-time adjustment of RPS, Server Capacities, Rate Limits, Queue Toggles, and Delays.
- **Dynamic Request Flow Particle Stage**: SVG-based particle stream visualizing incoming traffic being processed (green), buffered (yellow), rate-limited (dark-red), or dropped (red).
- **Time-Decayed Server Metrics**: Dynamic polling showing simulated CPU and RAM consumption cooling down gracefully over time when traffic settles.
- **Sleek SRE Telemetry Dashboard**: Complete analysis using circular progress dials, animated utilization levels, and custom pie charts.
- **In-Memory Audit Console Logs**: Terminal audit log trace tracking all simulation attempts with custom IDs.

---

## Technology Stack

- **Frontend**: React (Vite), Tailwind CSS v4, Lucide React, Motion
- **Backend**: Node.js, Express, tsx
- **Development & Ingress**: Single-port Express routing (Express serves Vite static assets in production, and mounts Dev middleware in development).

---

## Directory Structure

The project has been compiled into a robust, modular full-stack architecture:

```text
/
├── server.ts                       # Unified Express server entry point
├── package.json                    # Workspace dependencies & build scripts
├── vite.config.ts                  # Vite compilation configurations
├── tsconfig.json                   # TypeScript compiling configuration
├── /src
│   ├── App.tsx                     # React root orchestrator
│   ├── index.css                   # Tailwind v4 configuration & keyframes animations
│   ├── main.tsx                    # React client entry point
│   ├── types.ts                    # Shared TS models & interfaces
│   ├── /services
│   │   └── api.ts                  # Client fetch calls for simulator
│   ├── /backend
│   │   ├── /config
│   │   │   └── serverConfig.ts     # Config limits & default parameters
│   │   ├── /controllers
│   │   │   └── simulationController.ts # Express routes action controllers
│   │   ├── /middleware
│   │   │   ├── errorMiddleware.ts   # Global Express error filter
│   │   │   └── validationMiddleware.ts # Request parameters validation
│   │   ├── /models
│   │   │   └── simulation.ts       # Backend data models
│   │   ├── /routes
│   │   │   └── simulationRoutes.ts # Simulation routes mount points
│   │   ├── /services
│   │   │   └── simulationService.ts # Core backpressure algorithms & telemetry metrics
│   │   └── /utils
│   │       └── logger.ts           # Rolling in-memory simulation logger
```

---

## API Documentation

### 1. Execute Simulation
- **Endpoint**: `POST /api/simulate`
- **Request Body**:
  ```json
  {
    "incomingRequests": 150,
    "capacity": 100,
    "processingDelay": 120,
    "maxQueueSize": 50,
    "rateLimit": 200,
    "queueEnabled": true
  }
  ```
- **Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "incomingRequests": 150,
      "capacity": 100,
      "accepted": 100,
      "queued": 50,
      "rejected": 0,
      "serverUtilization": 100,
      "queueUsage": 100,
      "overloaded": true,
      "processingTime": 128,
      "responseStatus": "BUFFERED_BACKPRESSURE",
      "rateLimitedRequests": 0
    }
  }
  ```

### 2. Fetch Live Telemetry
- **Endpoint**: `GET /api/metrics`
- **Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "incomingRequests": 150,
      "acceptedRequests": 100,
      "rejectedRequests": 0,
      "queuedRequests": 50,
      "queueUsage": 100,
      "cpuUtilization": 80.5,
      "memoryUsage": 87.1,
      "serverHealth": "OVERLOADED",
      "responseTime": 128
    }
  }
  ```

### 3. Fetch Service Health
- **Endpoint**: `GET /api/health`
- **Response** (`200 OK`):
  ```json
  {
    "success": true,
    "data": {
      "status": "DEGRADED",
      "uptime": 128.45,
      "health": "OVERLOADED",
      "timestamp": "2026-07-01T09:41:00Z"
    }
  }
  ```

---

## Installation & Running

Follow these steps to run the application inside Visual Studio Code:

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Run in Development Mode** (Vite Dev Server & Express API on port 3000):
   ```bash
   npm run dev
   ```
3. **Build & Start for Production**:
   ```bash
   npm run build
   npm run start
   ```

---

## Troubleshooting

- **Large queue sizes/Requests spike**: If CPU levels hit 100% or metrics overload, the health returns `DEGRADED`. Run a lower-intensity simulation to watch metrics decay back to normal levels.
- **Port Conflicts**: Port 3000 is used by default. Ensure port 3000 is free before starting.
