import Achievement from '../models/Achievement.js';

export const getAchievements = async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ date: -1, order: 1 });
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch achievements' });
  }
};
