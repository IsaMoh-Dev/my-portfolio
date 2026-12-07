import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    content: { type: String, default: '' },
    image: { type: String, default: '' },
    screenshots: [{ type: String, trim: true }],
    category: {
      type: String,
      enum: ['web', 'fullstack', 'ai', 'mobile', 'design', 'other'],
      default: 'other',
    },
    techStack: [{ type: String }],
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
