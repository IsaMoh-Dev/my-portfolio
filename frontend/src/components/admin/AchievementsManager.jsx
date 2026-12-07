import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle, Award } from 'lucide-react';
import {
  getAchievements, createAchievement, updateAchievement, deleteAchievement,
} from '../../services/api';

const kinds = [
  { value: 'certification', label: 'Certification' },
  { value: 'achievement', label: 'Achievement' },
  { value: 'education', label: 'Education' },
];

const emptyItem = {
  title: '', issuer: '', date: '', url: '', description: '', kind: 'certification', order: 0,
};

export default function AchievementsManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyItem);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setError('');
    getAchievements()
      .then((res) => setItems(res.data))
      .catch(() => setError('Failed to load achievements.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptyItem);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({
      title: item.title,
      issuer: item.issuer || '',
      date: item.date ? item.date.slice(0, 10) : '',
      url: item.url || '',
      description: item.description || '',
      kind: item.kind || 'certification',
      order: item.order || 0,
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      ...form,
      date: form.date ? new Date(form.date).toISOString() : undefined,
      url: form.url || undefined,
    };
    try {
      if (editingId) await updateAchievement(editingId, payload);
      else await createAchievement(payload);
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try {
      await deleteAchievement(id);
      load();
    } catch {
      setError('Failed to delete.');
    }
  };

  if (loading) return <p className="text-gray-500">Loading achievements...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Achievements</h2>
          <p className="text-gray-500 text-sm">Certifications, awards and education.</p>
        </div>
        <button type="button" onClick={() => { resetForm(); setShowForm(true); }} className="btn-primary text-sm">
          <Plus size={16} />
          Add Entry
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-red-500/10 text-red-400 mb-4">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 space-y-4 max-w-2xl">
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
              <label className="block text-xs text-gray-400 mb-1">Kind</label>
              <select
                value={form.kind}
                onChange={(e) => setForm({ ...form, kind: e.target.value })}
                className="input-field"
              >
                {kinds.map((k) => (
                  <option key={k.value} value={k.value}>{k.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Issuer</label>
              <input
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                className="input-field"
                placeholder="e.g. freeCodeCamp, AWS"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 mb-1">Credential URL (optional)</label>
              <input
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                className="input-field"
                placeholder="Link to verify the certificate"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                maxLength={1000}
                className="input-field resize-none"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              <CheckCircle size={16} />
              {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
            </button>
            <button type="button" onClick={resetForm} className="btn-outline text-sm">
              <X size={16} />
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="card p-4 flex items-start justify-between gap-4">
            <div className="flex gap-3 min-w-0">
              <div className="icon-tile shrink-0">
                <Award size={16} />
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate">{item.title}</p>
                <p className="text-xs text-gray-500">
                  {item.issuer}
                  {item.date && ` · ${new Date(item.date).toLocaleDateString()}`}
                  {` · ${item.kind}`}
                </p>
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <button type="button" onClick={() => handleEdit(item)} className="p-1.5 text-gray-400 hover:text-accent" title="Edit">
                <Pencil size={15} />
              </button>
              <button type="button" onClick={() => handleDelete(item._id)} className="p-1.5 text-gray-400 hover:text-red-400" title="Delete">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-gray-500 text-sm card p-6 text-center">No achievements yet.</p>
        )}
      </div>
    </div>
  );
}
