import Profile from '../models/Profile.js';

// Default profile data used only when no profile document exists in the database.
// Update these values via the admin control panel after first deployment.
const DEFAULT_PROFILE = {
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
    projects: 0,
    experience: 1,
    clients: 0,
  },
};

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();

    // First-time setup: seed a default profile so the site is never blank.
    // All fields can be edited from the admin control panel.
    if (!profile) {
      profile = await Profile.create(DEFAULT_PROFILE);
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};
