import Service from '../models/Service.js';

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 });
    res.json(services);
  } catch {
    res.status(500).json({ message: 'Failed to fetch services' });
  }
};
