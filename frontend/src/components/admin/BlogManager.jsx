import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle, FileText, Eye, EyeOff } from 'lucide-react';
import {
  getAdminPosts, getAdminPost, createPost, updatePost, deletePost,
} from '../../services/api';
import MediaInput from './MediaInput';

const emptyPost = {
  title: '', slug: '', excerpt: '', content: '', coverImage: '', tags: '', published: false,
};

export default function BlogManager() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyPost);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setError('');
    getAdminPosts()
      .then((res) => setPosts(res.data))
      .catch(() => setError('Failed to load posts.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptyPost);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = async (post) => {
    setError('');
    try {
      // Fetch full content for editing (list omits it).
      const res = await getAdminPost(post._id);
      const p = res.data;
      setForm({
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt || '',
        content: p.content || '',
        coverImage: p.coverImage || '',
        tags: (p.tags || []).join(', '),
        published: p.published,
      });
      setEditingId(p._id);
      setShowForm(true);
    } catch {
      setError('Failed to load the post. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      title: form.title,
      excerpt: form.excerpt || undefined,
      content: form.content || undefined,
      coverImage: form.coverImage || undefined,
      tags: form.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean),
      published: form.published,
    };
    if (form.slug) payload.slug = form.slug;
    try {
      if (editingId) await updatePost(editingId, payload);
      else await createPost(payload);
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this post?')) return;
    try {
      await deletePost(id);
      load();
    } catch {
      setError('Failed to delete.');
    }
  };

  if (loading) return <p className="text-gray-500">Loading posts...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Blog</h2>
          <p className="text-gray-500 text-sm">Write and publish technical articles.</p>
        </div>
        <button type="button" onClick={() => { resetForm(); setShowForm(true); }} className="btn-primary text-sm">
          <Plus size={16} />
          New Post
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-red-500/10 text-red-400 mb-4">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 space-y-4 max-w-3xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                maxLength={200}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Slug (optional — generated from title)</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="my-first-post"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Excerpt</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              rows={2}
              maxLength={500}
              className="input-field resize-none"
              placeholder="A short summary shown on the blog list"
            />
          </div>

          <MediaInput
            id="post-cover"
            label="Cover image"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
          />

          <div>
            <label className="block text-xs text-gray-400 mb-1">Content (plain text — blank lines separate paragraphs)</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={12}
              className="input-field resize-y font-mono text-xs"
              placeholder="Write your article..."
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Tags (comma-separated)</label>
            <input
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="react, nodejs, tutorial"
              className="input-field"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="rounded"
              />
              Published
            </label>
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              <CheckCircle size={16} />
              {saving ? 'Saving...' : editingId ? 'Update Post' : 'Create Post'}
            </button>
            <button type="button" onClick={resetForm} className="btn-outline text-sm">
              <X size={16} />
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post._id} className="card p-4 flex items-start justify-between gap-4">
            <div className="flex gap-3 min-w-0">
              <div className="icon-tile shrink-0">
                <FileText size={16} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium truncate">{post.title}</p>
                  <span
                    className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded shrink-0 ${
                      post.published
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-amber-500/10 text-amber-400'
                    }`}
                  >
                    {post.published ? <Eye size={10} /> : <EyeOff size={10} />}
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {post.publishedAt
                    ? `Published ${new Date(post.publishedAt).toLocaleDateString()}`
                    : `Created ${new Date(post.createdAt).toLocaleDateString()}`}
                </p>
                {post.excerpt && <p className="text-sm text-gray-400 mt-1 line-clamp-1">{post.excerpt}</p>}
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <button type="button" onClick={() => handleEdit(post)} className="p-1.5 text-gray-400 hover:text-accent" title="Edit">
                <Pencil size={15} />
              </button>
              <button type="button" onClick={() => handleDelete(post._id)} className="p-1.5 text-gray-400 hover:text-red-400" title="Delete">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <p className="text-gray-500 text-sm card p-6 text-center">No posts yet.</p>
        )}
      </div>
    </div>
  );
}
