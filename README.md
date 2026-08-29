# Isa Mohammed — Portfolio

A full-stack portfolio website built with the **MERN stack**. Content (profile, projects, skills, messages) is managed entirely through a built-in admin control panel — no code changes needed after deployment.

---

## Tech Stack

| Layer    | Technology                              |
| -------- | --------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS            |
| Backend  | Node.js 18+, Express.js                 |
| Database | MongoDB (Atlas in production)           |
| Auth     | JWT (admin-only, stored in localStorage)|
| Other    | Axios, Lucide Icons, Helmet, Rate Limit |

---

## Project Structure

```
mern-portfolio/
├── .ebextensions/          # AWS Elastic Beanstalk config
│   └── nodecommand.config
├── backend/
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Auth (JWT) + validation
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── seed.js             # Initial data seeder
│   └── server.js           # Express entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/     # Public-facing UI components
│       │   └── admin/      # Admin panel components
│       ├── context/        # Auth context
│       ├── hooks/          # useFetch
│       ├── pages/          # Portfolio + Admin pages
│       └── services/       # Axios API client
├── .ebextensions/
├── Procfile                # AWS process declaration
├── package.json            # Root scripts
└── render.yaml             # Render.com blueprint (alternative)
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

Edit `backend/.env` with your values:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
CLIENT_URL=http://localhost:5173
JWT_SECRET=your-long-random-secret
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-secure-password
```

> Generate a strong JWT secret:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### 3. Seed the database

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

## Admin Control Panel

Log in at `/admin/login` using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in `.env`.

| Section      | What you can do                                                         |
| ------------ | ----------------------------------------------------------------------- |
| **Profile**  | Name, title, tagline, bio, photo URL, email, location, social links, stats |
| **Skills**   | Add / edit / delete skills with category and sort order                 |
| **Projects** | Add / edit / delete projects with images, tech stack, live + GitHub URLs |
| **Messages** | Read and delete contact form submissions                                |

---

## API Reference

| Method | Endpoint                  | Auth | Description              |
| ------ | ------------------------- | ---- | ------------------------ |
| GET    | `/api/health`             | —    | Health check             |
| GET    | `/api/profile`            | —    | Get profile data         |
| GET    | `/api/projects`           | —    | List all projects        |
| GET    | `/api/skills`             | —    | List all skills          |
| POST   | `/api/contact`            | —    | Submit contact form      |
| POST   | `/api/admin/login`        | —    | Admin login → JWT token  |
| GET    | `/api/admin/verify`       | JWT  | Verify token             |
| PUT    | `/api/admin/profile`      | JWT  | Update profile           |
| POST   | `/api/admin/skills`       | JWT  | Create skill             |
| PUT    | `/api/admin/skills/:id`   | JWT  | Update skill             |
| DELETE | `/api/admin/skills/:id`   | JWT  | Delete skill             |
| POST   | `/api/admin/projects`     | JWT  | Create project           |
| PUT    | `/api/admin/projects/:id` | JWT  | Update project           |
| DELETE | `/api/admin/projects/:id` | JWT  | Delete project           |
| GET    | `/api/admin/contacts`     | JWT  | List contact messages    |
| PATCH  | `/api/admin/contacts/:id/read` | JWT | Mark message read   |
| DELETE | `/api/admin/contacts/:id` | JWT  | Delete message           |

---

## Deploying to AWS Elastic Beanstalk

### Prerequisites
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html) installed and configured
- [EB CLI](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb-cli3-install.html) installed
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster with a connection string

### Step 1 — Build the frontend

```bash
npm run build
```

This compiles the React app into `frontend/dist/`, which Express serves in production.

### Step 2 — Initialise the EB application

```bash
eb init mern-portfolio --platform "Node.js 18" --region us-east-1
```

### Step 3 — Create the environment

```bash
eb create portfolio-prod \
  --instance-type t3.micro \
  --single
```

### Step 4 — Set environment variables

Set all required variables through the AWS console or CLI:

```bash
eb setenv \
  NODE_ENV=production \
  MONGODB_URI="mongodb+srv://<user>:<pass>@cluster.mongodb.net/portfolio" \
  CLIENT_URL="https://your-eb-url.elasticbeanstalk.com" \
  JWT_SECRET="your-long-random-secret" \
  ADMIN_EMAIL="your-email@example.com" \
  ADMIN_PASSWORD="your-secure-password"
```

> Never commit `.env` files — they are in `.gitignore`.

### Step 5 — Deploy

```bash
eb deploy
```

### Step 6 — Verify

```bash
eb open
```

Check the health endpoint first:
```
https://your-eb-url.elasticbeanstalk.com/api/health
```

Expected response:
```json
{ "status": "ok", "timestamp": "..." }
```

### Step 7 — Seed the database (first deploy only)

Connect to your Atlas cluster and run the seeder locally pointing at production:

```bash
MONGODB_URI="mongodb+srv://..." NODE_ENV=development npm run seed
```

> `NODE_ENV=development` is required — the seed script blocks in production unless you pass `--force`.

---

## Deploying to Render (alternative)

A `render.yaml` blueprint is included. Push to GitHub, create a new Render Blueprint from the repo, then set the environment variables listed in `backend/.env.example` in the Render dashboard.

---

## License

MIT
