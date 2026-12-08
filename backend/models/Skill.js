import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    // Free-form category — any string the admin types (Frontend, Backend, AI / ML, etc.)
    category: { type: String, default: 'Other', trim: true, maxlength: 40 },
    // URL to the skill icon/logo (Cloudinary upload or any public image URL)
    icon: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
