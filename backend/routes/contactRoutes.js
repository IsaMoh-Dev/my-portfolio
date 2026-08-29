import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitContact } from '../controllers/contactController.js';
import { contactValidation } from '../middleware/validators.js';

const router = Router();

// Allow at most 5 contact submissions per IP per hour
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages submitted. Please try again later.' },
});

router.post('/', contactLimiter, contactValidation, submitContact);

export default router;
