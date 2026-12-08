/**
 * Protected Admin Routes
 * Endpoints for administration, CMS data manipulation, and asset uploads.
 */

const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const { login, getMe, changePassword } = require('../controllers/authController');
const { updateProfile } = require('../controllers/profileController');
const {
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const {
  createExperience,
  updateExperience,
  deleteExperience
} = require('../controllers/experienceController');
const {
  createTechStack,
  updateTechStack,
  deleteTechStack
} = require('../controllers/techStackController');
const {
  getInboxMessages,
  markAsRead,
  deleteMessage
} = require('../controllers/contactController');

// -----------------------------------------------------------------------------
// Rate Limiter for Admin Authentication (Brute-Force Protection)
// -----------------------------------------------------------------------------
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 10, // max 10 failed/successful attempts per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Terlalu banyak percobaan masuk. Demi keamanan, silakan coba lagi setelah 15 menit.'
  }
});

// -----------------------------------------------------------------------------
// Public Admin Endpoint: Login
// -----------------------------------------------------------------------------
router.post('/login', loginLimiter, login);

// -----------------------------------------------------------------------------
// All routes below this line require valid JWT authentication
// -----------------------------------------------------------------------------
router.use(authMiddleware);

// Admin Profile & Auth
router.get('/me', getMe);
router.put('/change-password', changePassword);

// Layer 1: Profile & Metrics Update
router.put('/profile', updateProfile);

// Layer 2: Projects CRUD with Multer image upload
router.post('/projects', upload.single('image'), createProject);
router.put('/projects/:id', upload.single('image'), updateProject);
router.delete('/projects/:id', deleteProject);

// Layer 3: Experience & Education CRUD with Multer image upload
router.post('/experiences', upload.single('preview_image'), createExperience);
router.put('/experiences/:id', upload.single('preview_image'), updateExperience);
router.delete('/experiences/:id', deleteExperience);

// Layer 3: Tech Stacks CRUD
router.post('/tech-stacks', createTechStack);
router.put('/tech-stacks/:id', updateTechStack);
router.delete('/tech-stacks/:id', deleteTechStack);

// Layer 4: Inbox Messages Management
router.get('/inbox', getInboxMessages);
router.patch('/inbox/:id/read', markAsRead);
router.delete('/inbox/:id', deleteMessage);

module.exports = router;
