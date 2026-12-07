import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Profile from './models/Profile.js';

dotenv.config();

// ── Safety guard ───────────────────────────────────────────────────────────────
// Prevent accidental data wipe in production. This script deletes ALL existing
// data before inserting. Pass --force to allow it to run against production.
const isProduction = process.env.NODE_ENV === 'production';
const forceFlag = process.argv.includes('--force');

if (isProduction && !forceFlag) {
  console.error(
    'ERROR: Refusing to seed a production database without the --force flag.\n' +
    'If you really want to reset all data, run: node seed.js --force'
  );
  process.exit(1);
}

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Profile.deleteMany({}),
  ]);

  // ── Profile ────────────────────────────────────────────────────────────────
  await Profile.create({
    name: 'Isa Mohammed',
    title: 'Full Stack Developer',
    tagline: 'Computer Engineering Student · Full Stack & AI Enthusiast',
    bio: "I'm a Computer Engineering student and Full Stack Developer based in Addis Ababa, Ethiopia. I build fast, clean, and scalable web applications using the MERN stack, and I'm passionate about integrating AI into real-world products. I care deeply about writing maintainable code, thoughtful UI, and shipping things that actually work.",
    email: 'isamohpro@gmail.com',
    location: 'Addis Ababa, Ethiopia',
    resumeUrl: '',
    avatar: '',
    social: {
      github: 'https://github.com/IsaMoh-Dev',
      linkedin: 'https://www.linkedin.com/in/isa-mohammed-7bb827375/',
      twitter: '',
    },
    stats: {
      projects: 3,
      experience: 1,
      clients: 0,
    },
  });

  // ── Skills ─────────────────────────────────────────────────────────────────
  // Add or remove skills here, or manage them through the admin control panel.
  await Skill.insertMany([
    // Frontend
    { name: 'React', category: 'frontend', order: 1 },
    { name: 'JavaScript', category: 'frontend', order: 2 },
    { name: 'HTML & CSS', category: 'frontend', order: 3 },
    { name: 'Tailwind CSS', category: 'frontend', order: 4 },
    // Backend
    { name: 'Node.js', category: 'backend', order: 5 },
    { name: 'Express.js', category: 'backend', order: 6 },
    { name: 'REST APIs', category: 'backend', order: 7 },
    { name: 'PHP', category: 'backend', order: 8 },
    // Database
    { name: 'MongoDB', category: 'database', order: 9 },
    { name: 'MySQL', category: 'database', order: 10 },
    // Tools
    { name: 'Git & GitHub', category: 'tools', order: 11 },
    { name: 'Docker', category: 'tools', order: 12 },
    { name: 'AWS', category: 'tools', order: 13 },
    // Other
    { name: 'Graphics Design', category: 'other', order: 14 },
  ]);

  // Projects are left empty — add them through the admin control panel
  // once the site is live, so you can include screenshots and live links.

  console.log('✓ Database seeded successfully.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
