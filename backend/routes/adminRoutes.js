import { Router } from 'express';
import { body, param } from 'express-validator';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validators.js';
import { login, verify } from '../controllers/authController.js';
import {
  updateProfile,
  createSkill, updateSkill, deleteSkill,
  createProject, updateProject, deleteProject,
  getContacts, markContactRead, deleteContact,
  createService, updateService, deleteService,
} from '../controllers/adminController.js';
import {
  listPosts,
  getPostForEdit,
  createPost,
  updatePost,
  deletePost,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  createAchievement,
  updateAchievement,
  deleteAchievement,
  getStats,
  uploadMedia,
} from '../controllers/adminContentController.js';
import { getAnalytics } from '../controllers/analyticsController.js';

const router = Router();

// Allow at most 10 login attempts per IP per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
});

// File uploads: memory storage, 5 MB, images + PDF (for the CV).
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /^image\/(jpeg|png|webp|gif)|application\/pdf$/;
    if (allowed.test(file.mimetype)) return cb(null, true);
    cb(new Error('Only images (JPEG, PNG, WebP, GIF) and PDF files are allowed.'));
  },
});

// Translate multer errors into clean 400 responses.
const uploadMiddleware = (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
};

const isValidId = (value) => /^[a-f\d]{24}$/i.test(value);
const objectId = (msg) => param('id').custom((v) => isValidId(v)).withMessage(msg);

// ── Auth ───────────────────────────────────────────────────────────────────────
router.post(
  '/login',
  loginLimiter,
  [
    body('email').trim().isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  validate,
  login
);

// ── Protected routes (JWT required) ───────────────────────────────────────────
router.use(protect);

router.get('/verify', verify);
router.get('/stats', getStats);
router.get('/analytics', getAnalytics);
router.get('/blog', listPosts);
router.get('/blog/:id', getPostForEdit);
router.post('/upload', uploadMiddleware, uploadMedia);

// Profile
router.put(
  '/profile',
  [
    body('name').optional().trim().isLength({ max: 120 }),
    body('title').optional().trim().isLength({ max: 120 }),
    body('email').optional({ checkFalsy: true }).trim().isEmail().withMessage('Valid email required'),
    body('avatar').optional({ checkFalsy: true }).isURL().withMessage('Avatar must be a URL'),
    body('resumeUrl').optional({ checkFalsy: true }).isURL().withMessage('Resume must be a URL'),
    body('phone').optional().trim().isLength({ max: 30 }),
    body('social.*').optional({ checkFalsy: true }).isURL().withMessage('Social links must be URLs'),
    body('stats.*').optional().isInt({ min: 0, max: 10000 }),
  ],
  validate,
  updateProfile
);

// Skills
const skillChain = [
  body('name').trim().notEmpty().withMessage('Skill name required').isLength({ max: 60 }),
  body('category').optional().trim().isLength({ max: 40 }),
  body('icon').optional({ checkFalsy: true }).isURL().withMessage('Icon must be a valid URL'),
  body('order').optional().isInt({ min: 0, max: 999 }),
];
router.post('/skills', skillChain, validate, createSkill);
router.put(
  '/skills/:id',
  objectId('Invalid skill id'),
  [
    body('name').optional().trim().isLength({ max: 60 }),
    body('category').optional().trim().isLength({ max: 40 }),
    body('icon').optional({ checkFalsy: true }).isURL().withMessage('Icon must be a valid URL'),
    body('order').optional().isInt({ min: 0, max: 999 }),
  ],
  validate,
  updateSkill
);
router.delete('/skills/:id', objectId('Invalid skill id'), validate, deleteSkill);

// Projects
const projectChain = (optional) => {
  const rules = [
    optional ? body('title').optional().trim().isLength({ max: 150 })
             : body('title').trim().notEmpty().withMessage('Title required').isLength({ max: 150 }),
    optional ? body('description').optional().trim().isLength({ max: 1000 })
             : body('description').trim().notEmpty().withMessage('Description required').isLength({ max: 1000 }),
    body('content').optional().isString().isLength({ max: 20000 }),
    body('image').optional({ checkFalsy: true }).isURL().withMessage('Image must be a URL'),
    body('screenshots.*').optional({ checkFalsy: true }).isURL().withMessage('Screenshots must be URLs'),
    body('category').optional().isIn(['web', 'fullstack', 'ai', 'mobile', 'design', 'other']),
    body('liveUrl').optional({ checkFalsy: true }).isURL().withMessage('Live URL must be a URL'),
    body('githubUrl').optional({ checkFalsy: true }).isURL().withMessage('GitHub URL must be a URL'),
    body('featured').optional().isBoolean(),
    body('order').optional().isInt({ min: 0, max: 999 }),
  ];
  return rules;
};
router.post('/projects', projectChain(false), validate, createProject);
router.put('/projects/:id', objectId('Invalid project id'), projectChain(true), validate, updateProject);
router.delete('/projects/:id', objectId('Invalid project id'), validate, deleteProject);

// Blog posts
const blogChain = (optional) => [
  optional ? body('title').optional().trim().isLength({ max: 200 })
           : body('title').trim().notEmpty().withMessage('Title required').isLength({ max: 200 }),
  body('slug').optional().trim().matches(/^[a-z0-9-]*$/i).withMessage('Slug may only contain letters, numbers and dashes'),
  body('excerpt').optional().trim().isLength({ max: 500 }),
  body('content').optional().isString().isLength({ max: 100000 }),
  body('coverImage').optional({ checkFalsy: true }).isURL().withMessage('Cover image must be a URL'),
  body('tags').optional().isArray({ max: 10 }),
  body('tags.*').optional().trim().isLength({ max: 30 }),
  body('published').optional().isBoolean(),
];
router.post('/blog', blogChain(false), validate, createPost);
router.put('/blog/:id', objectId('Invalid post id'), blogChain(true), validate, updatePost);
router.delete('/blog/:id', objectId('Invalid post id'), validate, deletePost);

// Testimonials
const testimonialChain = (optional) => [
  optional ? body('name').optional().trim().isLength({ max: 100 })
           : body('name').trim().notEmpty().withMessage('Name required').isLength({ max: 100 }),
  body('role').optional().trim().isLength({ max: 120 }),
  body('company').optional().trim().isLength({ max: 120 }),
  optional ? body('quote').optional().trim().isLength({ max: 1000 })
           : body('quote').trim().notEmpty().withMessage('Quote required').isLength({ max: 1000 }),
  body('avatar').optional({ checkFalsy: true }).isURL().withMessage('Avatar must be a URL'),
  body('rating').optional().isInt({ min: 1, max: 5 }),
  body('featured').optional().isBoolean(),
  body('order').optional().isInt({ min: 0, max: 999 }),
];
router.post('/testimonials', testimonialChain(false), validate, createTestimonial);
router.put('/testimonials/:id', objectId('Invalid testimonial id'), testimonialChain(true), validate, updateTestimonial);
router.delete('/testimonials/:id', objectId('Invalid testimonial id'), validate, deleteTestimonial);

// Achievements
const achievementChain = (optional) => [
  optional ? body('title').optional().trim().isLength({ max: 150 })
           : body('title').trim().notEmpty().withMessage('Title required').isLength({ max: 150 }),
  body('issuer').optional().trim().isLength({ max: 120 }),
  body('date').optional({ checkFalsy: true }).isISO8601().withMessage('Date must be a valid date'),
  body('url').optional({ checkFalsy: true }).isURL().withMessage('URL must be valid'),
  body('description').optional().trim().isLength({ max: 1000 }),
  body('kind').optional().isIn(['certification', 'achievement', 'education']),
  body('order').optional().isInt({ min: 0, max: 999 }),
];
router.post('/achievements', achievementChain(false), validate, createAchievement);
router.put('/achievements/:id', objectId('Invalid achievement id'), achievementChain(true), validate, updateAchievement);
router.delete('/achievements/:id', objectId('Invalid achievement id'), validate, deleteAchievement);

// Messages
router.get('/contacts', getContacts);
router.patch('/contacts/:id/read', objectId('Invalid message id'), validate, markContactRead);
router.delete('/contacts/:id', objectId('Invalid message id'), validate, deleteContact);

// Services
const serviceChain = (optional) => [
  optional ? body('title').optional().trim().isLength({ max: 100 })
           : body('title').trim().notEmpty().withMessage('Title required').isLength({ max: 100 }),
  optional ? body('description').optional().trim().isLength({ max: 500 })
           : body('description').trim().notEmpty().withMessage('Description required').isLength({ max: 500 }),
  body('icon').optional().trim().isLength({ max: 50 }),
  body('featured').optional().isBoolean(),
  body('order').optional().isInt({ min: 0, max: 999 }),
];
router.post('/services', serviceChain(false), validate, createService);
router.put('/services/:id', objectId('Invalid service id'), serviceChain(true), validate, updateService);
router.delete('/services/:id', objectId('Invalid service id'), validate, deleteService);

export default router;
