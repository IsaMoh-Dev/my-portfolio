# MERN Portfolio

A professional, modern portfolio website built with the **MERN stack** — MongoDB, Express.js, React, and Node.js.

![MERN Stack](https://img.shields.io/badge/MERN-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node-green)

## Features

- **Modern UI** — Dark theme with glassmorphism, gradients, and smooth animations (Framer Motion)
- **Responsive Design** — Mobile-first layout with Tailwind CSS
- **Dynamic Content** — Profile, projects, and skills loaded from MongoDB via REST API
- **Contact Form** — Validated message submission stored in the database
- **RESTful API** — Express.js backend with Mongoose ODM

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS        |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB, Mongoose                   |
| Tools    | Axios, Framer Motion, Lucide Icons  |

## Project Structure

```
mern-portfolio/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── middleware/     # Validation
│   ├── server.js       # Entry point
│   └── seed.js         # Sample data
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── hooks/      # Custom hooks
│   │   └── services/   # API client
│   └── ...
└── package.json        # Root scripts
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

## Admin Control Panel

Manage all portfolio content from the admin dashboard — no code changes needed.

**URL:** http://localhost:5173/admin/login

Set credentials in `backend/.env`:

```
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-secure-password
JWT_SECRET=change-this-to-a-long-random-secret
```

### What you can manage

| Section | Actions |
| ------- | ------- |
| **Profile** | Name, title, bio, tagline, email, location, profile photo URL, social links, stats (projects, years experience, clients) |
| **Skills** | Add, edit, delete skills by category |
| **Projects** | Add, edit, delete projects with live/GitHub links |
| **Messages** | View and delete contact form submissions |

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

Copy the example env files and update as needed:

```bash
# Backend (backend/.env)
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
CLIENT_URL=http://localhost:5173
```

### 3. Seed the database

```bash
npm run seed
```

### 4. Start development servers

```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api

## API Endpoints

| Method | Endpoint              | Description           |
| ------ | --------------------- | --------------------- |
| GET    | `/api/health`         | Health check          |
| GET    | `/api/profile`        | Get profile info      |
| GET    | `/api/projects`       | List all projects     |
| GET    | `/api/projects/featured` | Featured projects |
| GET    | `/api/skills`         | List all skills       |
| POST   | `/api/contact`        | Submit contact form   |

## Customization

1. **Profile** — Edit `backend/seed.js` or update data directly in MongoDB
2. **Styling** — Modify `frontend/tailwind.config.js` for colors and theme
3. **Content** — Add/remove projects and skills via the seed script or API

## Production Build

```bash
npm run build
```

The repository includes a `render.yaml` blueprint for deploying the frontend and backend as one Render web service. Express serves `frontend/dist` when `NODE_ENV=production`.

### Deploy to Render

1. Push the repository to GitHub and create a new Render Blueprint from it.
2. In the service environment settings, provide `MONGODB_URI` with a MongoDB Atlas connection string.
3. Set `CLIENT_URL` to the deployed Render URL, for example `https://mern-portfolio.onrender.com`.
4. Set strong values for `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
5. Deploy, then verify `https://your-service.onrender.com/api/health` returns `{ "status": "ok" }`.

The blueprint runs `npm run install:all && npm run build` during deployment and `npm start` at runtime.

## License

MIT
