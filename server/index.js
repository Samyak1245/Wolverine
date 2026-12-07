import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connectDatabase, getDbStatus } from './config/db.js';
import leadsRouter from './routes/leads.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, '../client/dist');

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'TimeVariance API',
    database: getDbStatus() ? 'mongodb' : 'json-fallback',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/leads', leadsRouter);

// Serve production Vite build when present
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`[Server] TimeVariance API running on http://localhost:${PORT}`);
  });
}

startServer();
