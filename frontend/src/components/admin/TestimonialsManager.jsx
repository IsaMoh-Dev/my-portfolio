import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle, Quote, Star } from 'lucide-react';
import {
  getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial,
} from '../../services/api';
import MediaInput from './MediaInput';

const emptyItem = {
  name: '', role: '', company: '', quote: '', avatar: '', rating: 5, featured: false, order: 0,
};

export default function TestimonialsManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyItem);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setError('');
    getTestimonials()
      .then((res) => setItems(res.data))
      .catch(() => setError('Failed to load testimonials.'))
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
      name: item.name,
      role: item.role || '',
      company: item.company || '',
      quote: item.quote,
      avatar: item.avatar || '',
      rating: item.rating || 5,
      featured: item.featured || false,
      order: item.order || 0,
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = { ...form, avatar: form.avatar || undefined };
    try {
      if (editingId) await updateTestimonial(editingId, payload);
      else await createTestimonial(payload);
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this testimonial?')) return;
    try {
      await deleteTestimonial(id);
      load();
    } catch {
      setError('Failed to delete.');
    }
  };

  if (loading) return <p className="text-gray-500">Loading testimonials...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Testimonials</h2>
          <p className="text-gray-500 text-sm">What people say about working with you.</p>
        </div>
        <button type="button" onClick={() => { resetForm(); setShowForm(true); }} className="btn-primary text-sm">
          <Plus size={16} />
          Add Testimonial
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
              <label className="block text-xs text-gray-400 mb-1">Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={100}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Role</label>
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="input-field"
                placeholder="e.g. Project Manager"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Company</label>
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Rating (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Quote *</label>
            <textarea
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              required
              rows={3}
              maxLength={1000}
              className="input-field resize-none"
            />
          </div>

          <MediaInput
            id="testimonial-avatar"
            label="Avatar"
            value={form.avatar}
            onChange={(url) => setForm({ ...form, avatar: url })}
          />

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
              <div className="w-10 h-10 rounded-full overflow-hidden border border-accent/30 bg-dark-800 shrink-0">
                {item.avatar ? (
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Quote size={14} className="text-accent" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium truncate">{item.name}</p>
                  <span className="flex gap-0.5 shrink-0">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
                    ))}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {item.role}{item.company && ` · ${item.company}`}
                </p>
                <p className="text-sm text-gray-400 mt-1 line-clamp-2">"{item.quote}"</p>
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
          <p className="text-gray-500 text-sm card p-6 text-center">No testimonials yet.</p>
        )}
      </div>
    </div>
  );
}
