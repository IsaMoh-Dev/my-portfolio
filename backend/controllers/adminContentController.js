import BlogPost from '../models/BlogPost.js';
import Testimonial from '../models/Testimonial.js';
import Achievement from '../models/Achievement.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Contact from '../models/Contact.js';
import { isCloudinaryConfigured, configureCloudinary } from '../services/cloudinary.js';

// GET /api/admin/blog — all posts including drafts.
export const listPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find()
      .sort({ createdAt: -1 })
      .select('-content');
    res.json(posts);
  } catch {
    res.status(500).json({ message: 'Failed to fetch posts' });
  }
};

// GET /api/admin/blog/:id — full post content for editing.
export const getPostForEdit = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch {
    res.status(500).json({ message: 'Failed to fetch post' });
  }
};

// ── Blog posts ────────────────────────────────────────────────────────────────

const BLOG_FIELDS = [
  'title', 'slug', 'excerpt', 'content', 'coverImage', 'tags', 'published', 'publishedAt',
];

export const createPost = async (req, res) => {
  try {
    const payload = {};
    BLOG_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    if (payload.published && !payload.publishedAt) {
      payload.publishedAt = new Date();
    }
    const post = await BlogPost.create(payload);
    res.status(201).json(post);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'A post with this slug already exists.' });
    }
    res.status(400).json({ message: error.message || 'Failed to create post' });
  }
};

export const updatePost = async (req, res) => {
  try {
    const payload = {};
    BLOG_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    if (payload.published === true && !payload.publishedAt) {
      const existing = await BlogPost.findById(req.params.id);
      if (!existing?.publishedAt) payload.publishedAt = new Date();
    }
    const post = await BlogPost.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'A post with this slug already exists.' });
    }
    res.status(400).json({ message: error.message || 'Failed to update post' });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch {
    res.status(500).json({ message: 'Failed to delete post' });
  }
};

// ── Testimonials ──────────────────────────────────────────────────────────────

const TESTIMONIAL_FIELDS = ['name', 'role', 'company', 'quote', 'avatar', 'rating', 'featured', 'order'];

export const createTestimonial = async (req, res) => {
  try {
    const payload = {};
    TESTIMONIAL_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    const testimonial = await Testimonial.create(payload);
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create testimonial' });
  }
};

export const updateTestimonial = async (req, res) => {
  try {
    const payload = {};
    TESTIMONIAL_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
    res.json(testimonial);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update testimonial' });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });
    res.json({ message: 'Testimonial deleted' });
  } catch {
    res.status(500).json({ message: 'Failed to delete testimonial' });
  }
};

// ── Achievements ─────────────────────────────────────────────────────────────

const ACHIEVEMENT_FIELDS = ['title', 'issuer', 'date', 'url', 'description', 'kind', 'order'];

export const createAchievement = async (req, res) => {
  try {
    const payload = {};
    ACHIEVEMENT_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    const achievement = await Achievement.create(payload);
    res.status(201).json(achievement);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to create achievement' });
  }
};

export const updateAchievement = async (req, res) => {
  try {
    const payload = {};
    ACHIEVEMENT_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
    });
    const achievement = await Achievement.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!achievement) return res.status(404).json({ message: 'Achievement not found' });
    res.json(achievement);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to update achievement' });
  }
};

export const deleteAchievement = async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);
    if (!achievement) return res.status(404).json({ message: 'Achievement not found' });
    res.json({ message: 'Achievement deleted' });
  } catch {
    res.status(500).json({ message: 'Failed to delete achievement' });
  }
};

// ── Dashboard statistics ──────────────────────────────────────────────────────

export const getStats = async (req, res) => {
  try {
    const [
      projects,
      skills,
      posts,
      testimonials,
      achievements,
      totalMessages,
      unreadMessages,
      lastMessage,
    ] = await Promise.all([
      Project.countDocuments(),
      Skill.countDocuments(),
      BlogPost.countDocuments(),
      Testimonial.countDocuments(),
      Achievement.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ read: false }),
      Contact.findOne().sort({ createdAt: -1 }).select('createdAt'),
    ]);

    res.json({
      projects,
      skills,
      posts,
      testimonials,
      achievements,
      messages: { total: totalMessages, unread: unreadMessages },
      lastMessageAt: lastMessage?.createdAt || null,
    });
  } catch {
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
};

// ── Media upload (Cloudinary) ─────────────────────────────────────────────────

export const uploadMedia = async (req, res) => {
  if (!isCloudinaryConfigured()) {
    return res.status(503).json({
      message: 'Uploads are not configured. Add Cloudinary credentials to the server environment.',
    });
  }
  if (!req.file) {
    return res.status(400).json({ message: 'No file provided' });
  }

  try {
    const cloudinary = configureCloudinary();
    const isImage = req.file.mimetype.startsWith('image/');

    const isPdf = req.file.mimetype === 'application/pdf';

    const uploadOptions = {
      folder: 'portfolio',
      resource_type: isImage ? 'image' : 'raw',
    };

    // For PDFs: tell Cloudinary to serve them with the correct Content-Type
    // so browsers recognise and open them as PDF files.
    if (isPdf) {
      uploadOptions.format = 'pdf';
      uploadOptions.flags = 'attachment';
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (error, uploaded) => (error ? reject(error) : resolve(uploaded))
      );
      stream.end(req.file.buffer);
    });

    // For PDFs already on Cloudinary, transform the URL so it always
    // delivers with fl_attachment (forces download) and the .pdf extension.
    let url = result.secure_url;
    if (isPdf && !url.endsWith('.pdf')) {
      url = url.replace('/upload/', '/upload/fl_attachment/');
      if (!url.includes('.pdf')) url += '.pdf';
    }

    res.status(201).json({ url, publicId: result.public_id });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Upload failed' });
  }
};
