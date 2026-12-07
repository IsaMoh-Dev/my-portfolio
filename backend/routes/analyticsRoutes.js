import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { recordVisit } from '../controllers/analyticsController.js';

const router = Router();

// Generous cap — only guards against runaway loops, not real traffic.
const visitLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/visit', visitLimiter, recordVisit);

export default router;
