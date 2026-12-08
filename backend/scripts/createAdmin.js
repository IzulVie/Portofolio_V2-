/**
 * Admin User Provisioning Script
 * Creates or updates an admin account in the `users` table with a bcrypt hash.
 *
 * Usage:
 *   ADMIN_USERNAME=admin ADMIN_PASSWORD=strong_password node backend/scripts/createAdmin.js
 *   or:
 *   node backend/scripts/createAdmin.js --username=admin --password=strong_password
 *   or:
 *   node backend/scripts/createAdmin.js <username> <password>
 */

const bcrypt = require('bcryptjs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { pool, query } = require('../config/db');

function parseArgs(argv) {
  const result = {
    username: process.env.ADMIN_USERNAME || '',
    password: process.env.ADMIN_PASSWORD || ''
  };

  const positional = [];
  for (const arg of argv) {
    if (arg.startsWith('--username=')) {
      result.username = arg.slice('--username='.length);
    } else if (arg.startsWith('--password=')) {
      result.password = arg.slice('--password='.length);
    } else if (!arg.startsWith('-')) {
      positional.push(arg);
    }
  }

  if (!result.username && positional[0]) result.username = positional[0];
  if (!result.password && positional[1]) result.password = positional[1];

  return result;
}

async function createAdmin() {
  const { username, password } = parseArgs(process.argv.slice(2));
  const cleanUsername = username.trim();

  if (!cleanUsername || !password) {
    console.error(
      '❌ Username dan password wajib diisi melalui env (ADMIN_USERNAME, ADMIN_PASSWORD) atau argumen CLI.'
    );
    console.error(
      '   Contoh: node backend/scripts/createAdmin.js --username=admin --password=PasswordKuat123!'
    );
    process.exit(1);
  }

  if (password.length < 8) {
    console.error('❌ Password minimal harus terdiri dari 8 karakter.');
    process.exit(1);
  }

  try {
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    await query(
      `INSERT INTO users (username, password)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE password = VALUES(password)`,
      [cleanUsername, hashedPassword]
    );

    console.log(`✅ Akun admin '${cleanUsername}' berhasil disimpan/diperbarui.`);
  } catch (error) {
    console.error('❌ Gagal membuat akun admin:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

createAdmin();
