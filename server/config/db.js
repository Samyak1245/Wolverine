import mongoose from 'mongoose';

let isMongoConnected = false;

/**
 * Connects to MongoDB when MONGODB_URI is configured.
 * Falls back to local JSON storage when no URI is provided or connection fails.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    console.log('[DB] MONGODB_URI not set — using local JSON fallback (server/data/leads.json).');
    isMongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.log('[DB] Connected to MongoDB.');
    return true;
  } catch (error) {
    console.warn(`[DB] MongoDB connection failed (${error.message}). Falling back to local JSON store.`);
    isMongoConnected = false;
    return false;
  }
}

export function getDbStatus() {
  return isMongoConnected && mongoose.connection.readyState === 1;
}
