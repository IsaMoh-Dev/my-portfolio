import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactValidation } from '../middleware/validators.js';

const router = Router();

router.post('/', contactValidation, submitContact);

export default router;
