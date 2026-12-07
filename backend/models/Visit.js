import mongoose from 'mongoose';

// One document per day with a hit counter — self-hosted, no external service.
const visitSchema = new mongoose.Schema(
  {
    day: {
      type: String, // 'YYYY-MM-DD'
      required: true,
      unique: true,
    },
    count: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Visit', visitSchema);
