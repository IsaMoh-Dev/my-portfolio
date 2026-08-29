import Profile from '../models/Profile.js';

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();

    // First-time setup: create an empty profile document so the site is never
    // blank. Run `npm run seed` once after deployment to populate real data,
    // or fill everything in via the admin control panel.
    if (!profile) {
      profile = await Profile.create({});
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};
