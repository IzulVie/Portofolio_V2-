/**
 * Public API Routes
 * Endpoints consumed by portfolio visitors and frontend showcase layers.
 */

const express = require('express');
const router = express.Router();

const { getProfile } = require('../controllers/profileController');
const { getProjects, getProjectByIdOrSlug } = require('../controllers/projectController');
const { getExperiences, getExperienceById } = require('../controllers/experienceController');
const { getTechStacks } = require('../controllers/techStackController');
const { submitMessage } = require('../controllers/contactController');

// Layer 1: Hero & Profile Metrik
router.get('/profile', getProfile);

// Layer 2: Featured Projects & Modal Detail
router.get('/projects', getProjects);
router.get('/projects/:idOrSlug', getProjectByIdOrSlug);

// Layer 3: Education & Internship Timeline
router.get('/experiences', getExperiences);
router.get('/experiences/:id', getExperienceById);

// Layer 3: Skills & Tech Stacks
router.get('/tech-stacks', getTechStacks);

const rateLimit = require('express-rate-limit');

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 5, // max 5 messages per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Terlalu banyak pesan dikirim dari jaringan ini. Mohon tunggu beberapa saat sebelum mengirim pesan lagi.'
  }
});

// Layer 4: Contact Message Submission
router.post('/contact', contactLimiter, submitMessage);

module.exports = router;
