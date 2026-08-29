import { Router } from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/auth.js';
import { login, verify } from '../controllers/authController.js';
import {
  updateProfile,
  createSkill,
  updateSkill,
  deleteSkill,
  createProject,
  updateProject,
  deleteProject,
  getContacts,
  markContactRead,
  deleteContact,
} from '../controllers/adminController.js';

const router = Router();

// Allow at most 10 login attempts per IP per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
});

// ── Auth ───────────────────────────────────────────────────────────────────────
router.post(
  '/login',
  loginLimiter,
  [
    body('email').trim().isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  login
);

// ── Protected routes (JWT required) ───────────────────────────────────────────
router.use(protect);

router.get('/verify', verify);

// Profile
router.put('/profile', updateProfile);

// Skills
router.post('/skills', createSkill);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

// Projects
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// Messages
router.get('/contacts', getContacts);
router.patch('/contacts/:id/read', markContactRead);
router.delete('/contacts/:id', deleteContact);

export default router;
