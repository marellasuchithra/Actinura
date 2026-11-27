import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import { executePersistentQuery } from '../database/persistentStore.js';

dotenv.config();

const hasCloudDb = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'actinura_db',
  password: process.env.DB_PASSWORD || 'postgre',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  ssl: hasCloudDb ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000, // Quick 2s fallback if local postgres is not running
});

let isPostgresAvailable = null;

pool.on('error', (err) => {
  // Suppress uncaught pool errors so local persistent store seamlessly handles it
});

export const query = async (text, params) => {
  const start = Date.now();

  // Try PostgreSQL if available
  if (isPostgresAvailable !== false) {
    try {
      const res = await pool.query(text, params);
      isPostgresAvailable = true;
      const duration = Date.now() - start;
      if (process.env.NODE_ENV !== 'production') {
        console.log(`[PostgreSQL] duration=${duration}ms rows=${res.rowCount}`);
      }
      return res;
    } catch (error) {
      // If connection refused (no PostgreSQL running locally), switch to local persistent store
      if (error.code === 'ECONNREFUSED' || error.message.includes('timeout') || error.message.includes('Connection refused')) {
        if (isPostgresAvailable === null) {
          console.log('[Database] PostgreSQL not detected locally. Using Persistent Disk Store (backend/data/database.json).');
        }
        isPostgresAvailable = false;
      } else {
        throw error;
      }
    }
  }

  // Fallback to local persistent database store
  const res = await executePersistentQuery(text, params);
  const duration = Date.now() - start;
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[Persistent Store] duration=${duration}ms rows=${res.rowCount}`);
  }
  return res;
};

export default pool;
