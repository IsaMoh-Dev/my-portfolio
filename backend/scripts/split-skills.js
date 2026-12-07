import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Skill from '../models/Skill.js';

dotenv.config();

/**
 * One-time cleanup: splits comma-joined skill entries
 * (e.g. "NodeJS, ExpressJS, PHP") into individual skills.
 *
 * Usage (run once against your Atlas database):
 *   MONGODB_URI="mongodb+srv://..." node scripts/split-skills.js
 *
 * Existing individual skills are kept; only multi-name entries are
 * split and removed. Duplicates are skipped.
 */
const run = async () => {
  await connectDB();

  const skills = await Skill.find();
  const existingNames = new Set(
    skills
      .filter((s) => !s.name.includes(','))
      .map((s) => s.name.trim().toLowerCase())
  );

  const toInsert = [];
  const toRemove = [];

  for (const skill of skills) {
    const names = skill.name
      .split(',')
      .map((n) => n.trim())
      .filter(Boolean);

    if (names.length <= 1) continue;

    toRemove.push(skill._id);
    for (const name of names) {
      const key = name.toLowerCase();
      if (existingNames.has(key)) continue;
      existingNames.add(key);
      toInsert.push({
        name,
        category: skill.category,
        order: skill.order,
      });
    }
  }

  if (toRemove.length === 0) {
    console.log('No comma-joined skills found — nothing to do.');
    process.exit(0);
  }

  console.log(`Splitting ${toRemove.length} entries into ${toInsert.length} individual skills...`);
  await Skill.insertMany(toInsert);
  await Skill.deleteMany({ _id: { $in: toRemove } });
  console.log('Done. Total skills now:', await Skill.countDocuments());
  process.exit(0);
};

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
