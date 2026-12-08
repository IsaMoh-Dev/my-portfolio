import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    // Category is a free-form string — no enum restriction so the admin
    // can create any grouping they want (e.g. "AI / ML", "Mobile", etc.)
    category: {
      type: String,
      default: 'other',
      trim: true,
      maxlength: 40,
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
