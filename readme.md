#  GYNETIC-BK  
## High-Scale Energy Ingestion Engine (Node.js + MongoDB)

---

##  Overview

**GYNETIC-BK** is a backend system built to ingest, store, and analyze **high-frequency energy telemetry** from:

-  Smart Meters (AC – Grid Side)
-  EVs / Chargers (DC – Vehicle Side)

The system is designed for **high write throughput** (data every minute from thousands of devices) while still providing **fast analytics**.

---

##  Core Architecture

###  HOT + ❄️ COLD Data Strategy

To scale efficiently, data is separated by usage pattern:

###  COLD DATA (History)
- Insert-only telemetry
- Used for analytics and audits
- Grows very large

###  HOT DATA (Live)
- Stores latest state per device
- Uses upsert
- Used for dashboards
- Always small and fast

---

## Project Structure

```
GYNETIC-BK/
│
├── controllers/
│   ├── analytics.js
│   └── ingestion.js
│
├── models/
│   ├── meterLive.js
│   ├── meterTelemetry.js
│   ├── vehicleLive.js
│   └── vehicleTelemetry.js
│
├── routes/
│   ├── analytics.js
│   └── ingestion.js
│
├── node_modules/
│
├── .env
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── readme.md
```

---

##  API Endpoints

### Ingestion
- `POST /v1/ingest/meter`
- `POST /v1/ingest/vehicle`

### Analytics
- `GET /v1/analytics/performance/:vehicleId`

---

##  Efficiency Logic

```
Efficiency (%) = (Total DC Delivered / Total AC Consumed) × 100
```

AC energy is always higher than DC due to conversion loss.

---

## How to Run

```bash
npm install
node index.js
```

---

##  Author

Mohd Kamleen  
Backend / Full-Stack Engineer
