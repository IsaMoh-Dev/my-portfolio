import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name:      { type: String, required: true, default: 'Your Name' },
    title:     { type: String, required: true, default: 'Full Stack Developer' },
    tagline:   { type: String, default: '' },
    bio:       { type: String, default: '' },
    avatar:    { type: String, default: '' },
    location:  { type: String, default: '' },
    email:     { type: String, default: '' },
    phone:     { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    social: {
      github:    { type: String, default: '' },
      linkedin:  { type: String, default: '' },
      twitter:   { type: String, default: '' },
      telegram:  { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube:   { type: String, default: '' },
      facebook:  { type: String, default: '' },
      website:   { type: String, default: '' },
    },
    stats: {
      projects:   { type: Number, default: 0 },
      experience: { type: Number, default: 0 },
      clients:    { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
