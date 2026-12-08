/**
 * MySQL Connection Pool Configuration
 * Using mysql2/promise for async/await query execution.
 * Production-ready connection lifecycle management, error handling, and health checks.
 */

const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

// Ensure environment variables are loaded
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_db',
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  charset: 'utf8mb4'
};

// Create the connection pool
const pool = mysql.createPool(dbConfig);

/**
 * Health check & verification helper
 * Tests database connectivity and logs detailed diagnostics.
 * @returns {Promise<boolean>} True if connected successfully, false otherwise.
 */
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT VERSION() AS version, DATABASE() AS current_db');
    connection.release();

    const info = rows[0];
    console.log(`[DB] ✅ Connected to MySQL successfully!`);
    console.log(`[DB] 📦 Server Version: ${info.version}`);
    console.log(`[DB] 🗄️ Active Database: ${info.current_db}`);
    return true;
  } catch (error) {
    console.error(`[DB] ❌ MySQL Connection Failed: ${error.message}`);
    if (error.code === 'ECONNREFUSED') {
      console.error(`[DB] 💡 Tip: Pastikan service MySQL sudah dijalankan (misal melalui XAMPP Control Panel / Laragon) pada port ${dbConfig.port}.`);
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.error(`[DB] 💡 Tip: Database '${dbConfig.database}' belum dibuat. Jalankan 'npm run db:init' atau import file 'database/schema.sql'.`);
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error(`[DB] 💡 Tip: Autentikasi user '${dbConfig.user}' gagal. Periksa DB_USER & DB_PASSWORD di file .env.`);
    }
    return false;
  }
}

/**
 * Helper to execute parameterized queries with automatic error catching
 * @param {string} sql 
 * @param {Array} params 
 * @returns {Promise<Array>}
 */
async function query(sql, params = []) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error(`[DB Query Error] ${error.message}`);
    throw error;
  }
}

module.exports = {
  pool,
  testConnection,
  query,
  dbConfig
};
