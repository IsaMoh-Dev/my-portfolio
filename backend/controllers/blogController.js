import BlogPost from '../models/BlogPost.js';

// GET /api/blog?tag=react — only published posts appear publicly.
export const getPosts = async (req, res) => {
  try {
    const filter = { published: true };
    if (req.query.tag) {
      filter.tags = { $in: [String(req.query.tag).trim().toLowerCase()] };
    }
    const posts = await BlogPost.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .select('-content');
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch blog posts' });
  }
};

// GET /api/blog/:slug — full post content.
export const getPost = async (req, res) => {
  try {
    const post = await BlogPost.findOne({
      slug: req.params.slug,
      published: true,
    });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch post' });
  }
};
