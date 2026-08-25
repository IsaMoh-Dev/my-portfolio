import { Router } from 'express';
import { getProjects, getFeaturedProjects } from '../controllers/projectController.js';

const router = Router();

router.get('/', getProjects);
router.get('/featured', getFeaturedProjects);

export default router;
