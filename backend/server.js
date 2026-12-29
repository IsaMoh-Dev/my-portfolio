import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import projectRoutes from './routes/projectRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import achievementRoutes from './routes/achievementRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import Project from './models/Project.js';
import BlogPost from './models/BlogPost.js';

dotenv.config();

// ── Startup environment validation ────────────────────────────────────────────
const REQUIRED_ENV = ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'];
const missingEnv = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error(`Missing required environment variables: ${missingEnv.join(', ')}`);
  console.error('Server cannot start safely. Set these variables and restart.');
  process.exit(1);
}

// ── ESM __dirname shim ─────────────────────────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';

// Trust Render's (and AWS's) reverse proxy so rate-limiting and
// IP-based logic see the real client IP from X-Forwarded-For.
if (isProduction) {
  app.set('trust proxy', 1);
}

// ── Force HTTPS in production ──────────────────────────────────────────────────
// Render terminates SSL at the load balancer level and forwards requests over
// HTTP internally. The x-forwarded-proto header tells us the original scheme.
if (isProduction) {
  app.use((req, res, next) => {
    if (req.headers['x-forwarded-proto'] !== 'https') {
      return res.redirect(301, `https://${req.headers.host}${req.url}`);
    }
    next();
  });
}

// ── Database ───────────────────────────────────────────────────────────────────
connectDB();

// ── SPA static files — served FIRST before any middleware ─────────────────────
// Must be before CORS/Helmet so asset requests are never blocked.
if (isProduction) {
  const frontendDist = path.join(__dirname, '../frontend/dist');
  app.use(express.static(frontendDist));
}

// ── Security headers ───────────────────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// ── CORS ───────────────────────────────────────────────────────────────────────
// Frontend and backend share the same domain in production, so we allow
// same-origin requests (no Origin header) and the configured CLIENT_URL.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // No origin = same-origin request (e.g. from the SPA on the same domain)
      if (!origin) return callback(null, true);
      // Always allow configured origins
      if (allowedOrigins.includes(origin)) return callback(null, true);
      // In development allow everything
      if (!isProduction) return callback(null, true);
      // Allow any onrender.com subdomain (covers same-service requests)
      if (origin.endsWith('.onrender.com')) return callback(null, true);
      // Allow any vercel.app subdomain
      if (origin.endsWith('.vercel.app')) return callback(null, true);
      callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

// ── Body parsing ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Dynamic sitemap (SEO) ─────────────────────────────────────────────────────
const SITE_URL = process.env.SITE_URL || 'https://isa-portfolio.onrender.com';

app.get('/sitemap.xml', async (req, res) => {
  try {
    const [projects, posts] = isProduction
      ? await Promise.all([
          Project.find().select('_id updatedAt').lean(),
          BlogPost.find({ published: true }).select('slug publishedAt').lean(),
        ])
      : [[], []];

    const urls = [
      { loc: `${SITE_URL}/`, priority: '1.0' },
      { loc: `${SITE_URL}/blog`, priority: '0.8' },
      ...projects.map((p) => ({
        loc: `${SITE_URL}/projects/${p._id}`,
        lastmod: p.updatedAt?.toISOString(),
        priority: '0.7',
      })),
      ...posts.map((p) => ({
        loc: `${SITE_URL}/blog/${p.slug}`,
        lastmod: p.publishedAt?.toISOString(),
        priority: '0.6',
      })),
    ];

    const xml =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls
        .map(
          (u) =>
            `  <url><loc>${u.loc}</loc>${
              u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''
            }<priority>${u.priority}</priority></url>`
        )
        .join('\n') +
      `\n</urlset>`;

    res.type('application/xml').send(xml);
  } catch {
    res.status(500).send('Sitemap unavailable');
  }
});

// ── General API rate limiting (protects the public read endpoints too) ───────
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Please slow down.' },
});
app.use('/api', apiLimiter);

// ── API routes ─────────────────────────────────────────────────────────────────
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/admin', adminRoutes);

// ── 404 for unmatched API routes ───────────────────────────────────────────────
// Placed before the SPA catch-all so unknown /api/* paths return JSON, not HTML.
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// ── SPA catch-all (production only) ───────────────────────────────────────────
if (isProduction) {
  const frontendDist = path.join(__dirname, '../frontend/dist');
  app.get('*', (req, res, next) => {
    res.sendFile(path.join(frontendDist, 'index.html'), (err) => {
      if (err) next(err);
    });
  });
}

// ── Global error handler ───────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'CORS blocked this request' });
  }
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Resource not found' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body too large' });
  }
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (${isProduction ? 'production' : 'development'})`);
});
