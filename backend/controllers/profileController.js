import Profile from '../models/Profile.js';

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({
        name: 'Isa Mohammed',
        title: 'Full Stack Developer',
        tagline: 'Computer Engineering Student · Building modern web apps with MERN',
        bio: 'I am a 4th year Computer Engineering student, tech enthusiast, and software developer.',
        email: 'isamohpro@gmail.com',
        location: 'Addis Ababa, Ethiopia',
        social: {
          github: 'https://github.com/IsaMoh-Dev',
          linkedin: 'https://www.linkedin.com/in/isa-mohammed-7bb827375/',
          twitter: '',
        },
        stats: { projects: 1, experience: 1, clients: 0 },
      });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};
