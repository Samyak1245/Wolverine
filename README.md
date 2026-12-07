# TimeVariance — Local Business Software Studio

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) portfolio and lead-generation website for **TimeVariance**, built by **Samyak Pusate**, **Shamik Modak**, and **Shlok Bhoyar**.

## Folder Structure

```
Wolverine/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Modular UI sections & interactive widgets
│   │   ├── data/           # Team, services, and industry showcase data
│   │   ├── styles/         # Midnight Slate & Crisp Cyan design tokens
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Node.js + Express + Mongoose backend
│   ├── config/             # MongoDB connection with graceful JSON fallback
│   ├── models/             # Mongoose schemas (Lead)
│   ├── routes/             # REST API routes (/api/leads, /api/health)
│   ├── data/               # Local fallback store when DB is not configured
│   ├── index.js
│   └── package.json
└── package.json            # Root scripts to run client & server together
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   npm run install:all
   ```

2. **Configure environment (optional for local dev):**
   Copy `server/.env.example` to `server/.env` and add your `MONGODB_URI` if you have MongoDB Atlas or local MongoDB running. If omitted, the server automatically stores leads in `server/data/leads.json` so everything works out-of-the-box.

3. **Run in development:**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

4. **Production build:**
   ```bash
   npm run build
   npm start
   ```
