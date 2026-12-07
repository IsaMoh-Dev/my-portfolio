import Visit from '../models/Visit.js';

const dayKey = () => new Date().toISOString().slice(0, 10);

// POST /api/analytics/visit — records one page visit for today.
export const recordVisit = async (req, res) => {
  try {
    await Visit.findOneAndUpdate(
      { day: dayKey() },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
    res.status(204).end();
  } catch {
    res.status(204).end(); // analytics must never fail visibly for visitors
  }
};

// GET /api/admin/analytics — last 30 days of counts plus totals.
export const getAnalytics = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const sinceKey = thirtyDaysAgo.toISOString().slice(0, 10);

    const [days, totals] = await Promise.all([
      Visit.find({ day: { $gte: sinceKey } }).sort({ day: 1 }),
      Visit.aggregate([{ $group: { _id: null, total: { $sum: '$count' } } }]),
    ]);

    res.json({
      days: days.map((d) => ({ day: d.day, count: d.count })),
      total: totals[0]?.total || 0,
      last30: days.reduce((sum, d) => sum + d.count, 0),
    });
  } catch {
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};
