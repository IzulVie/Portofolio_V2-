/**
 * Interactive Full-Stack Portfolio Backend
 * Production-ready Express application server
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const { testConnection } = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// Trust first reverse proxy (required for accurate rate-limiter client IP)
app.set('trust proxy', 1);

// -----------------------------------------------------------------------------
// 1. Global Middlewares
// -----------------------------------------------------------------------------
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (same-origin, curl, server-to-server)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      if (
        !isProduction &&
        (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:'))
      ) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads directory serving
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// -----------------------------------------------------------------------------
// 2. Health Check & Root Directory
// -----------------------------------------------------------------------------
app.get('/api/health', async (req, res) => {
  const isDbConnected = await testConnection();
  res.status(200).json({
    success: true,
    service: 'Portfolio Full-Stack API',
    timestamp: new Date().toISOString(),
    database: isDbConnected ? 'connected' : 'disconnected'
  });
});

const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
const shouldServeFrontend = isProduction && fs.existsSync(frontendDistPath);

if (!shouldServeFrontend) {
  app.get('/', (req, res) => {
    res.json({
      success: true,
      name: 'Interactive Portfolio Full-Stack REST API',
      version: '1.0.0',
      documentation: {
        publicEndpoints: {
          health: 'GET /api/health',
          profile: 'GET /api/profile',
          projects: 'GET /api/projects',
          projectDetail: 'GET /api/projects/:idOrSlug',
          experiences: 'GET /api/experiences',
          techStacks: 'GET /api/tech-stacks',
          contact: 'POST /api/contact'
        },
        adminEndpoints: {
          login: 'POST /api/admin/login',
          me: 'GET /api/admin/me',
          profile: 'PUT /api/admin/profile',
          projectsCrud: 'POST, PUT, DELETE /api/admin/projects',
          experiencesCrud: 'POST, PUT, DELETE /api/admin/experiences',
          techStacksCrud: 'POST, PUT, DELETE /api/admin/tech-stacks',
          inbox: 'GET, PATCH, DELETE /api/admin/inbox'
        }
      }
    });
  });
}

// -----------------------------------------------------------------------------
// 3. Application Routes
// -----------------------------------------------------------------------------
app.use('/api', apiRoutes);
app.use('/api/admin', adminRoutes);

// -----------------------------------------------------------------------------
// 4. Frontend Static Build & SPA Fallback (Production Single Web App)
// -----------------------------------------------------------------------------
if (shouldServeFrontend) {
  app.use(express.static(frontendDistPath));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    return res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// -----------------------------------------------------------------------------
// 5. Error Handling Pipeline
// -----------------------------------------------------------------------------
app.use(notFoundHandler);
app.use(errorHandler);

// -----------------------------------------------------------------------------
// 6. Server Initialization
// -----------------------------------------------------------------------------
if (process.env.NODE_ENV !== 'test') {
  const baseUrl = process.env.APP_URL || `http://localhost:${PORT}`;
  app.listen(PORT, async () => {
    console.log(`\n====================================================`);
    console.log(`🚀 Portfolio API Server listening on port: ${PORT}`);
    console.log(`🌐 Base URL: ${baseUrl}`);
    console.log(`📡 Health Check: ${baseUrl}/api/health`);
    console.log(`📁 Uploads Static: ${baseUrl}/uploads`);
    if (shouldServeFrontend) {
      console.log(`🖥️  Frontend SPA: Serving static build from frontend/dist`);
    }
    console.log(`====================================================`);

    // Verify database on startup
    await testConnection();
  });
}

module.exports = app;
