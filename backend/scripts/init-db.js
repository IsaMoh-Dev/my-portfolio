/**
 * Safe first-time database initializer.
 * Runs during build on Render (free tier has no shell access).
 *
 * - If Profile already exists → skips everything (safe to run on every deploy).
 * - If no Profile → creates profile + skills with your real data.
 *
 * Usage: node backend/scripts/init-db.js
 */
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';

dotenv.config({ path: new URL('../.env', import.meta.url).pathname });

const init = async () => {
  await connectDB();

  const existing = await Profile.findOne();
  if (existing) {
    console.log('Database already initialised — skipping seed.');
    process.exit(0);
  }

  console.log('First run — seeding initial profile and skills...');

  await Profile.create({
    name: 'Isa Mohammed',
    title: 'Full Stack Developer',
    tagline: 'Computer Engineering Student · Full Stack & AI Enthusiast',
    bio: "I'm a Computer Engineering student and Full Stack Developer based in Addis Ababa, Ethiopia. I build fast, clean, and scalable web applications using the MERN stack, and I'm passionate about integrating AI into real-world products.",
    email: 'isamohpro@gmail.com',
    location: 'Addis Ababa, Ethiopia',
    resumeUrl: '',
    avatar: '',
    social: {
      github: 'https://github.com/IsaMoh-Dev',
      linkedin: 'https://www.linkedin.com/in/isa-mohammed-7bb827375/',
      twitter: '',
    },
    stats: { projects: 3, experience: 1, clients: 0 },
  });

  await Skill.insertMany([
    { name: 'React', category: 'frontend', order: 1 },
    { name: 'JavaScript', category: 'frontend', order: 2 },
    { name: 'HTML & CSS', category: 'frontend', order: 3 },
    { name: 'Tailwind CSS', category: 'frontend', order: 4 },
    { name: 'Node.js', category: 'backend', order: 5 },
    { name: 'Express.js', category: 'backend', order: 6 },
    { name: 'REST APIs', category: 'backend', order: 7 },
    { name: 'PHP', category: 'backend', order: 8 },
    { name: 'MongoDB', category: 'database', order: 9 },
    { name: 'MySQL', category: 'database', order: 10 },
    { name: 'Git & GitHub', category: 'tools', order: 11 },
    { name: 'Docker', category: 'tools', order: 12 },
    { name: 'AWS', category: 'tools', order: 13 },
    { name: 'Graphics Design', category: 'other', order: 14 },
  ]);

  console.log('✓ Database initialised successfully.');
  process.exit(0);
};

init().catch((err) => {
  console.error('Init failed:', err.message);
  process.exit(1);
});
