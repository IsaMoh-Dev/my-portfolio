import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    issuer: { type: String, default: '', maxlength: 120 },
    date: { type: Date, default: null },
    url: { type: String, default: '' },
    description: { type: String, default: '', maxlength: 1000 },
    kind: {
      type: String,
      enum: ['certification', 'achievement', 'education'],
      default: 'certification',
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Achievement', achievementSchema);
