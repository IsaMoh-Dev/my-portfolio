import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle } from 'lucide-react';
import { getServices, createService, updateService, deleteService } from '../../services/api';

// Available Lucide icon names for services
const ICON_OPTIONS = [
  { value: 'Code2',          label: '💻 Web Development' },
  { value: 'Globe',          label: '🌐 Full Stack' },
  { value: 'Smartphone',     label: '📱 Mobile App' },
  { value: 'Database',       label: '🗄️ Database' },
  { value: 'Bot',            label: '🤖 AI / ML' },
  { value: 'Paintbrush',     label: '🎨 UI/UX Design' },
  { value: 'Server',         label: '🖥️ Backend / API' },
  { value: 'ShoppingCart',   label: '🛒 E-Commerce' },
  { value: 'BarChart3',      label: '📊 Analytics' },
  { value: 'Shield',         label: '🔒 Security' },
  { value: 'Wrench',         label: '🔧 Maintenance' },
  { value: 'Cloud',          label: '☁️ Cloud / DevOps' },
  { value: 'FileCode',       label: '📄 Code Review' },
  { value: 'Cpu',            label: '⚡ Performance' },
  { value: 'GraduationCap',  label: '🎓 Education' },
  { value: 'Layers',         label: '🗂️ Other' },
];

const emptyService = { title: '', description: '', icon: 'Code2', featured: false, order: 0 };

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyService);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setError('');
    getServices()
      .then((res) => setServices(res.data))
      .catch(() => setError('Failed to load services.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptyService);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (svc) => {
    setForm({ title: svc.title, description: svc.description, icon: svc.icon || 'Code2', featured: svc.featured || false, order: svc.order || 0 });
    setEditingId(svc._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) await updateService(editingId, form);
      else await createService(form);
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    try { await deleteService(id); load(); }
    catch { setError('Failed to delete.'); }
  };

  if (loading) return <p className="text-gray-500">Loading services...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Services</h2>
          <p className="text-gray-500 text-sm">The services you offer — shown as cards on your portfolio.</p>
        </div>
        <button type="button" onClick={() => { resetForm(); setShowForm(true); }} className="btn-primary text-sm">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-red-500/10 text-red-400 mb-4">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 space-y-4 max-w-2xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Title *</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required maxLength={100} placeholder="e.g. Web Development" className="input-field" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Icon</label>
              <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="input-field">
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Description * (max 500 chars)</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required maxLength={500} rows={3} placeholder="What do you offer in this service?" className="input-field resize-none" />
            <p className="text-xs text-gray-600 mt-1">{form.description.length}/500</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-24">
              <label className="block text-xs text-gray-400 mb-1">Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="input-field" />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" />
              Featured
            </label>
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              <CheckCircle size={16} /> {saving ? 'Saving...' : editingId ? 'Update' : 'Add Service'}
            </button>
            <button type="button" onClick={resetForm} className="btn-outline text-sm">
              <X size={16} /> Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((svc) => (
          <div key={svc._id} className="card p-4 flex items-start gap-4 group">
            <div className="icon-tile shrink-0">
              <span className="text-sm">{ICON_OPTIONS.find((o) => o.value === svc.icon)?.label?.split(' ')[0] || '⚡'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{svc.title}</p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{svc.description}</p>
            </div>
            <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button type="button" onClick={() => handleEdit(svc)} className="p-1.5 text-gray-400 hover:text-accent" title="Edit"><Pencil size={14} /></button>
              <button type="button" onClick={() => handleDelete(svc._id)} className="p-1.5 text-gray-400 hover:text-red-400" title="Delete"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <p className="col-span-full text-gray-500 text-sm card p-6 text-center">No services yet. Add what you offer.</p>
        )}
      </div>
    </div>
  );
}
