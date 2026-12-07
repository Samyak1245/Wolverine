import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Lead from '../models/Lead.js';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

const ALLOWED_TYPES = new Set([
  'Cafe / Restaurant',
  'Salon / Spa',
  'Medical / Pharmacy',
  'Grocery / Retail',
  'Other',
]);

async function readFallbackLeads() {
  try {
    const raw = await fs.readFile(LEADS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFallbackLead(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readFallbackLeads();
  existing.unshift(entry);
  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  return entry;
}

router.post('/', async (req, res) => {
  try {
    const {
      name = '',
      businessName = '',
      businessType = 'Cafe / Restaurant',
      phone = '',
      email = '',
      interestedIn = [],
      message = '',
    } = req.body ?? {};

    const cleanName = String(name).trim();
    const cleanBusiness = String(businessName).trim();
    const cleanPhone = String(phone).trim();
    const cleanEmail = String(email).trim();
    const cleanMessage = String(message).trim();
    const normalizedType = ALLOWED_TYPES.has(businessType) ? businessType : 'Other';
    const normalizedInterests = Array.isArray(interestedIn)
      ? interestedIn.map((item) => String(item).trim()).filter(Boolean).slice(0, 6)
      : [];

    if (!cleanName || !cleanBusiness || !cleanPhone) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide your name, business name, and phone number.',
      });
    }

    if (getDbStatus()) {
      const created = await Lead.create({
        name: cleanName,
        businessName: cleanBusiness,
        businessType: normalizedType,
        phone: cleanPhone,
        email: cleanEmail,
        interestedIn: normalizedInterests,
        message: cleanMessage,
      });

      return res.status(201).json({
        ok: true,
        storage: 'mongodb',
        lead: {
          id: created._id,
          name: created.name,
          businessName: created.businessName,
          businessType: created.businessType,
          createdAt: created.createdAt,
        },
      });
    }

    const fallbackEntry = {
      id: `local_${Date.now()}`,
      name: cleanName,
      businessName: cleanBusiness,
      businessType: normalizedType,
      phone: cleanPhone,
      email: cleanEmail,
      interestedIn: normalizedInterests,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    await writeFallbackLead(fallbackEntry);

    return res.status(201).json({
      ok: true,
      storage: 'json-fallback',
      lead: {
        id: fallbackEntry.id,
        name: fallbackEntry.name,
        businessName: fallbackEntry.businessName,
        businessType: fallbackEntry.businessType,
        createdAt: fallbackEntry.createdAt,
      },
    });
  } catch (error) {
    console.error('[Leads POST]', error);
    return res.status(500).json({
      ok: false,
      error: 'Could not save your inquiry right now. Please try again.',
    });
  }
});

router.get('/', async (_req, res) => {
  try {
    if (getDbStatus()) {
      const leads = await Lead.find().sort({ createdAt: -1 }).limit(25).lean();
      return res.json({ ok: true, storage: 'mongodb', count: leads.length, leads });
    }
    const leads = await readFallbackLeads();
    return res.json({ ok: true, storage: 'json-fallback', count: leads.length, leads: leads.slice(0, 25) });
  } catch (error) {
    console.error('[Leads GET]', error);
    return res.status(500).json({ ok: false, error: 'Failed to load leads.' });
  }
});

export default router;
