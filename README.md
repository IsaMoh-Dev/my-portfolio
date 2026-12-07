# Isa Mohammed — Portfolio

A full-stack portfolio website built with the **MERN stack**. All content
(profile, projects, skills, achievements, testimonials, blog, messages) is
managed through a built-in admin control panel — no code changes needed
after deployment.

---

## Tech Stack

| Layer    | Technology                              |
| -------- | --------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS           |
| Backend  | Node.js 18+, Express.js                |
| Database | MongoDB (Atlas in production)          |
| Auth     | JWT (admin-only, stored in localStorage)|
| Other    | Axios, Lucide Icons, Helmet, Rate Limit, Cloudinary (uploads), Nodemailer (notifications) |

---

## Features

### Public site
- Premium dark theme with light-mode toggle
- Hero, About (with GitHub activity strip), Skills, Projects
- **Project detail pages** with full write-up, screenshots and lightbox
- **Project category filtering and search**
- **Blog** with tags and per-article pages
- **Achievements & certifications** section
- **Testimonials** section
- Contact form with validation
- Downloadable CV (shows only when a resume URL is set)
- SEO: per-page meta, dynamic sitemap, robots.txt

### Admin panel (`/admin`)
- Overview dashboard with content stats and 30-day visitor analytics
- Profile (with photo/CV upload), Skills, Projects, Achievements,
  Testimonials, Blog (drafts + publish) and Messages managers
- Contact message read/delete with unread highlighting
- Email notification for every new message (optional, via SMTP)

---

## Project Structure

```
my-portfolio/
├── backend/
│   ├── config/             # MongoDB connection
│   ├── controllers/       # Route handlers
│   ├── middleware/         # Auth (JWT) + validation
│   ├── models/             # Mongoose schemas (Profile, Project, Skill,
│   │                       #  Contact, BlogPost, Testimonial, Achievement, Visit)
│   ├── routes/            # API routes
│   ├── scripts/           # split-skills.js one-time migration
│   ├── services/          # Cloudinary, email
│   ├── seed.js            # Initial data seeder
│   └── server.js          # Express entry point
├── frontend/
│   └── src/
│       ├── components/     # Public UI + admin/ managers
│       ├── context/       # Auth context
│       ├── hooks/         # useFetch, useReveal, useTheme, usePageMeta
│       ├── pages/         # Portfolio, ProjectDetail, Blog, BlogPost, admin/
│       └── services/      # Axios API client
├── render.yaml            # Render deployment config
└── README.md
```

---

## Local Development

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` — see the file for all options, including optional
Cloudinary (image/CV uploads) and SMTP (email notifications) credentials.

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Seed the database (optional)

```bash
npm run seed
```

### 4. Start development servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Admin panel: http://localhost:5173/admin/login

---

## API Reference (public)

| Method | Endpoint             | Description                          |
| ------ | -------------------- | ------------------------------------ |
| GET    | `/api/health`        | Health check                         |
| GET    | `/api/profile`       | Profile data                         |
| GET    | `/api/projects`      | All projects                         |
| GET    | `/api/projects/:id`  | Project detail (content, screenshots)|
| GET    | `/api/skills`        | All skills                           |
| GET    | `/api/achievements`  | Achievements & certifications        |
| GET    | `/api/testimonials`  | Testimonials                         |
| GET    | `/api/blog`          | Published posts (`?tag=` filter)     |
| GET    | `/api/blog/:slug`   | Single post with content             |
| POST   | `/api/contact`       | Submit contact form                  |
| POST   | `/api/analytics/visit` | Record a visit (once per session)  |

Admin endpoints (JWT required): `/api/admin/*` — login, verify, stats,
analytics, upload, profile, skills, projects, blog, testimonials,
achievements, contacts CRUD.

---

## Deploying to Render

The repo ships a `render.yaml` blueprint. Create a **Web Service** from the
GitHub repo (or use the blueprint), with:

- **Build command:**
  `npm install && npm install --prefix backend && npm install --prefix frontend && npm run build`
- **Start command:** `npm start`
- **Environment variables** (set in the Render dashboard — never commit):
  - `MONGODB_URI` — your MongoDB Atlas connection string
  - `JWT_SECRET` — long random string (set once, do not auto-generate)
  - `ADMIN_EMAIL`, `ADMIN_PASSWORD`
  - `CLIENT_URL` — your deployed URL
  - `SITE_URL` — your deployed URL (for the sitemap)
  - Optional: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`,
    `CLOUDINARY_API_SECRET` (uploads), `SMTP_HOST`, `SMTP_PORT`,
    `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL` (message alerts)

Verify after deploy: `https://<your-app>.onrender.com/api/health`

> Note: on the free plan the service sleeps after inactivity; the first
> request after sleep takes ~30–60 seconds to respond.

---

## One-time data cleanup

If your skills were saved as comma-joined entries (e.g. "NodeJS, ExpressJS,
PHP"), run once against your database:

```bash
MONGODB_URI="mongodb+srv://..." node backend/scripts/split-skills.js
```

---

## License

MIT
