import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Profile from './models/Profile.js';

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([Project.deleteMany({}), Skill.deleteMany({}), Profile.deleteMany({})]);

  await Profile.create({
    name: 'Isa Mohammed',
    title: 'Full Stack Developer',
    tagline: 'Computer Engineering Student · Building modern web apps with MERN',
    bio: 'I am a 4th year Computer Engineering student, tech enthusiast, and software developer. I focus on building efficient, functional web applications using the MERN stack and modern development practices.',
    email: 'isamohpro@gmail.com',
    location: 'Addis Ababa, Ethiopia',
    resumeUrl: '',
    social: {
      github: 'https://github.com/IsaMoh-Dev',
      linkedin: 'https://www.linkedin.com/in/isa-mohammed-7bb827375/',
      twitter: '',
    },
    stats: { projects: 1, experience: 1, clients: 0 },
  });

  await Skill.insertMany([
    { name: 'React', category: 'frontend', order: 1 },
    { name: 'JavaScript', category: 'frontend', order: 2 },
    { name: 'HTML & CSS', category: 'frontend', order: 3 },
    { name: 'Tailwind CSS', category: 'frontend', order: 4 },
    { name: 'Node.js', category: 'backend', order: 5 },
    { name: 'Express.js', category: 'backend', order: 6 },
    { name: 'REST APIs', category: 'backend', order: 7 },
    { name: 'MongoDB', category: 'database', order: 8 },
    { name: 'Git', category: 'tools', order: 9 },
    { name: 'Docker', category: 'tools', order: 10 },
  ]);

  // Projects left empty — add via API or MongoDB when ready to deploy
  console.log('Database seeded successfully');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
