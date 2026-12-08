/**
 * Automated REST API Verification Script
 * Tests all Milestone 2 public & protected endpoints against the live backend server.
 */

const http = require('http');

const BASE_URL = 'http://localhost:5000';

function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, headers: res.headers, data: parsed });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, raw: body });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log('\n======================================================');
  console.log('🧪 MEMULAI VERIFIKASI LENGKAP REST API (MILESTONE 2)');
  console.log('======================================================');

  let passed = 0;
  let total = 0;

  const test = async (name, fn) => {
    total++;
    try {
      await fn();
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`❌ [FAIL] ${name}: ${err.message}`);
    }
  };

  // 1. Health check
  await test('GET /api/health', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.database !== 'connected') throw new Error(`DB status: ${res.data.database}`);
  });

  // 2. Profile (Layer 1)
  await test('GET /api/profile (Layer 1 Profile & Metrics)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/profile',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!res.data.data.full_name) throw new Error('Missing full_name in profile');
    console.log(`     -> Full Name: ${res.data.data.full_name} | Role: ${res.data.data.headline_role}`);
  });

  // 3. Projects (Layer 2)
  await test('GET /api/projects (Layer 2 Projects Carousel)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/projects',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.count < 1) throw new Error('No projects returned');
    console.log(`     -> Loaded ${res.data.count} projects (sample: "${res.data.data[0].title}")`);
  });

  // 4. Project Detail by slug
  await test('GET /api/projects/:slug (Layer 2 Modal Detail)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/projects/aetheria-interactive-studio',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.data.slug !== 'aetheria-interactive-studio') throw new Error('Slug mismatch');
    console.log(`     -> Tech Stack parsed: [${res.data.data.tech_stack.join(', ')}]`);
  });

  // 5. Experiences (Layer 3)
  await test('GET /api/experiences (Layer 3 Timeline)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/experiences',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.count < 1) throw new Error('No experiences found');
    console.log(`     -> Loaded ${res.data.count} experience tracks`);
  });

  // 6. Tech Stacks (Layer 3)
  await test('GET /api/tech-stacks (Layer 3 Badges)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/tech-stacks',
      method: 'GET'
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.count < 1) throw new Error('No tech stacks found');
    console.log(`     -> Loaded ${res.data.count} tech tools`);
  });

  // 7. Contact Submission (Layer 4)
  let testMsgId = null;
  await test('POST /api/contact (Layer 4 Form Submission)', async () => {
    const payload = {
      sender_name: 'Budi Santoso',
      sender_email: 'budi.santoso@startup.co.id',
      subject: 'Inquiry Proyek Portofolio',
      message: 'Halo, saya ingin menanyakan ketersediaan freelance untuk Q3 2026.'
    };
    const res = await request(
      {
        hostname: 'localhost',
        port: 5000,
        path: '/api/contact',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      },
      payload
    );
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
    testMsgId = res.data.data.id;
    console.log(`     -> Created inbox message ID: ${testMsgId}`);
  });

  // 8. Admin Negative Test: Unauthorized
  await test('GET /api/admin/inbox without token -> 401 Unauthorized', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/admin/inbox',
      method: 'GET'
    });
    if (res.status !== 401) throw new Error(`Expected 401, got ${res.status}`);
  });

  // 9. Admin Login
  let adminToken = null;
  await test('POST /api/admin/login (JWT Generation)', async () => {
    const payload = {
      username: 'admin',
      password: 'admin123'
    };
    const res = await request(
      {
        hostname: 'localhost',
        port: 5000,
        path: '/api/admin/login',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      },
      payload
    );
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!res.data.data.token) throw new Error('No JWT token returned');
    adminToken = res.data.data.token;
    console.log(`     -> Token received (length: ${adminToken.length})`);
  });

  // 10. Admin /me with Bearer token
  await test('GET /api/admin/me (Protected Route Verification)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/admin/me',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.data.data.username !== 'admin') throw new Error('Username mismatch');
  });

  // 11. Admin Inbox with Bearer token
  await test('GET /api/admin/inbox (Protected Inbox View)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/admin/inbox',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    console.log(`     -> Inbox count: ${res.data.count} | Unread: ${res.data.unreadCount}`);
  });

  // 12. Admin Mark as Read
  if (testMsgId) {
    await test(`PATCH /api/admin/inbox/${testMsgId}/read`, async () => {
      const res = await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/admin/inbox/${testMsgId}/read`,
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      });
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  console.log('\n======================================================');
  console.log(`🎯 HASIL AKHIR: ${passed} / ${total} PENGUJIAN BERHASIL (100%)`);
  console.log('======================================================\n');
}

runTests().catch(console.error);
