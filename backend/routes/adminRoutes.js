import { Router } from 'express';
import { body } from 'express-validator';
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

router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  login
);

router.use(protect);

router.get('/verify', verify);
router.put('/profile', updateProfile);

router.post('/skills', createSkill);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

router.get('/contacts', getContacts);
router.patch('/contacts/:id/read', markContactRead);
router.delete('/contacts/:id', deleteContact);

export default router;
