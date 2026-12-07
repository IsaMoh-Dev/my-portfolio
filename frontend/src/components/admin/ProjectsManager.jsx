import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle, ExternalLink, Star } from 'lucide-react';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/api';
import MediaInput from './MediaInput';

const categories = [
  { value: 'fullstack', label: 'Full Stack' },
  { value: 'web', label: 'Web' },
  { value: 'ai', label: 'AI / ML' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'design', label: 'Design' },
  { value: 'other', label: 'Other' },
];

const emptyProject = {
  title: '',
  description: '',
  content: '',
  image: '',
  screenshots: '',
  category: 'fullstack',
  techStack: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0,
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setError('');
    getProjects()
      .then((res) => setProjects(res.data))
      .catch(() => setError('Failed to load projects. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptyProject);
    setEditingId(null);
    setShowForm(false);
    setError('');
  };

  const handleEdit = (project) => {
    setForm({
      title: project.title,
      description: project.description,
      content: project.content || '',
      image: project.image || '',
      screenshots: (project.screenshots || []).join('\n'),
      category: project.category || 'other',
      techStack: (project.techStack || []).join(', '),
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      featured: project.featured || false,
      order: project.order || 0,
    });
    setEditingId(project._id);
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      techStack: form.techStack.split(',').map((t) => t.trim()).filter(Boolean),
      screenshots: form.screenshots.split('\n').map((s) => s.trim()).filter(Boolean),
      content: form.content || undefined,
      liveUrl: form.liveUrl || undefined,
      githubUrl: form.githubUrl || undefined,
      image: form.image || undefined,
    };
    try {
      if (editingId) {
        await updateProject(editingId, payload);
      } else {
        await createProject(payload);
      }
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    setError('');
    try {
      await deleteProject(id);
      load();
    } catch {
      setError('Failed to delete project.');
    }
  };

  if (loading) return <p className="text-gray-500">Loading projects...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Projects</h2>
          <p className="text-gray-500 text-sm">Manage your portfolio projects.</p>
        </div>
        <button
          type="button"
          onClick={() => { resetForm(); setShowForm(true); }}
          className="btn-primary text-sm"
        >
          <Plus size={16} />
          Add Project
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
                maxLength={150}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field"
              >
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Short description * (shown on the card)</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              maxLength={1000}
              rows={2}
              className="input-field resize-none"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Full details (shown on the project page)</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={6}
              maxLength={20000}
              placeholder="What the project does, the challenges, your role, technical highlights..."
              className="input-field resize-y"
            />
          </div>

          <MediaInput
            id="proj-image"
            label="Cover image"
            value={form.image}
            onChange={(url) => setForm({ ...form, image: url })}
            hint="Shown on the project card."
          />

          <div>
            <label className="block text-xs text-gray-400 mb-1">Screenshot URLs (one per line)</label>
            <textarea
              value={form.screenshots}
              onChange={(e) => setForm({ ...form, screenshots: e.target.value })}
              rows={3}
              className="input-field resize-y"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Tech Stack (comma-separated)</label>
            <input
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              placeholder="React, Node.js, MongoDB"
              className="input-field"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Live URL (optional)</label>
              <input
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                className="input-field"
                placeholder="Leave empty if not deployed"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">GitHub URL (optional)</label>
              <input
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-24">
              <label className="block text-xs text-gray-400 mb-1">Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                className="input-field"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="rounded"
              />
              Featured
            </label>
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              <CheckCircle size={16} />
              {saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
            </button>
            <button type="button" onClick={resetForm} className="btn-outline text-sm">
              <X size={16} />
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project._id} className="card p-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium truncate">{project.title}</h3>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded bg-accent/15 text-accent shrink-0">
                    <Star size={10} />
                    Featured
                  </span>
                )}
                {project.category && (
                  <span className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-gray-400 capitalize shrink-0">
                    {project.category}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1 line-clamp-1">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {project.techStack?.slice(0, 6).map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400">
                    {t}
                  </span>
                ))}
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent mt-2"
                >
                  <ExternalLink size={11} />
                  {project.liveUrl}
                </a>
              )}
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(project)}
                className="p-1.5 text-gray-400 hover:text-accent"
                title="Edit project"
              >
                <Pencil size={15} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project._id)}
                className="p-1.5 text-gray-400 hover:text-red-400"
                title="Delete project"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-gray-500 text-sm card p-6 text-center">No projects yet.</p>
        )}
      </div>
    </div>
  );
}
