import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    tagline: { type: String, default: '' },
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    location: { type: String, default: '' },
    email: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    social: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    stats: {
      projects: { type: Number, default: 0 },
      experience: { type: Number, default: 0 },
      clients: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
