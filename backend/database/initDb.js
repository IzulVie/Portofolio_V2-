/**
 * Automated Database Initialization & Seeding Script
 * Executes schema.sql against MySQL server to provision tables and seed dummy data.
 * Usage: node database/initDb.js (or npm run db:init)
 */

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true
};

async function initializeDatabase() {
  console.log('====================================================');
  console.log('🚀 Memulai Inisialisasi Database Portofolio Full-Stack');
  console.log('====================================================');
  console.log(`📡 Menghubungi host: ${config.host}:${config.port} sebagai user: ${config.user}...`);

  let connection;
  try {
    connection = await mysql.createConnection(config);
    console.log('✅ Berhasil terhubung ke MySQL Server.');

    const schemaPath = path.resolve(__dirname, 'schema.sql');
    if (!fs.existsSync(schemaPath)) {
      throw new Error(`File skema tidak ditemukan di: ${schemaPath}`);
    }

    const sqlContent = fs.readFileSync(schemaPath, 'utf-8');
    console.log(`📄 Membaca schema.sql (${sqlContent.length} bytes)...`);

    console.log('⚡ Mengeksekusi pembuatan database, tabel, dan data seed...');
    await connection.query(sqlContent);

    // Verifikasi tabel yang berhasil dibuat
    await connection.query(`USE ${process.env.DB_NAME || 'portfolio_db'};`);
    const [tables] = await connection.query('SHOW TABLES;');
    const tableKey = Object.keys(tables[0] || {})[0];

    console.log('\n📊 Tabel yang berhasil dibuat:');
    for (const t of tables) {
      const tableName = t[tableKey];
      const [[countResult]] = await connection.query(`SELECT COUNT(*) AS total FROM \`${tableName}\`;`);
      console.log(`   - 📋 ${tableName.padEnd(20)}: ${countResult.total} baris data`);
    }

    console.log('\n====================================================');
    console.log('🎉 INSIALISASI DATABASE SELESAI DENGAN SUKSES!');
    console.log('====================================================');
  } catch (error) {
    console.error('\n❌ GAGAL MENGINISIALISASI DATABASE:');
    console.error(`   Pesan error: ${error.message}`);
    if (error.code === 'ECONNREFUSED') {
      console.error(`   💡 Pastikan service MySQL sedang AKTIF pada port ${config.port} (misalnya lewat XAMPP Control Panel).`);
    }
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initializeDatabase();
