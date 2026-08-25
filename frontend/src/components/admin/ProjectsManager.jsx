import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X } from 'lucide-react';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/api';

const emptyProject = {
  title: '',
  description: '',
  image: '',
  techStack: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0,
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    getProjects()
      .then((res) => setProjects(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptyProject);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (project) => {
    setForm({
      title: project.title,
      description: project.description,
      image: project.image || '',
      techStack: project.techStack?.join(', ') || '',
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      featured: project.featured || false,
      order: project.order || 0,
    });
    setEditingId(project._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      techStack: form.techStack.split(',').map((t) => t.trim()).filter(Boolean),
    };
    if (editingId) {
      await updateProject(editingId, payload);
    } else {
      await createProject(payload);
    }
    resetForm();
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    await deleteProject(id);
    load();
  };

  if (loading) return <p className="text-gray-500">Loading projects...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Projects</h2>
          <p className="text-gray-500 text-sm">Add projects when you deploy them.</p>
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

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="input-field" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Image URL</label>
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Tech Stack (comma-separated)</label>
            <input value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} placeholder="React, Node.js, MongoDB" className="input-field" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Live URL</label>
              <input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">GitHub URL</label>
              <input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} className="input-field" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-24">
              <label className="block text-xs text-gray-400 mb-1">Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="input-field" />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-300 mt-4">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" />
              Featured
            </label>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary text-sm">
              <CheckCircle size={16} />
              {editingId ? 'Update Project' : 'Add Project'}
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
            <div>
              <h3 className="font-medium">{project.title}</h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-1">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {project.techStack?.map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400">{t}</span>
                ))}
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <button type="button" onClick={() => handleEdit(project)} className="p-1.5 text-gray-400 hover:text-accent">
                <Pencil size={15} />
              </button>
              <button type="button" onClick={() => handleDelete(project._id)} className="p-1.5 text-gray-400 hover:text-red-400">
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
