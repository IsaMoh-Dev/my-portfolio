import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle } from 'lucide-react';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../services/api';

// Suggested categories — user can type anything they want
const SUGGESTED_CATEGORIES = [
  'Frontend', 'Backend', 'Database', 'Tools & DevOps',
  'Mobile', 'AI / ML', 'Design', 'Languages', 'Other',
];

const emptySkill = { name: '', category: 'Frontend', order: 0 };

export default function SkillsManager() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Collect every unique category currently in the database so the
  // datalist stays up to date with what the admin has already used.
  const existingCategories = [...new Set(skills.map((s) => s.category).filter(Boolean))];
  const allSuggestions = [...new Set([...SUGGESTED_CATEGORIES, ...existingCategories])];

  const load = () => {
    setError('');
    getSkills()
      .then((res) => setSkills(res.data))
      .catch(() => setError('Failed to load skills. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(emptySkill);
    setEditingId(null);
    setShowForm(false);
    setError('');
  };

  const handleEdit = (skill) => {
    setForm({ name: skill.name, category: skill.category, order: skill.order || 0 });
    setEditingId(skill._id);
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await updateSkill(editingId, form);
      } else {
        await createSkill(form);
      }
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this skill?')) return;
    setError('');
    try {
      await deleteSkill(id);
      load();
    } catch {
      setError('Failed to delete skill.');
    }
  };

  if (loading) return <p className="text-gray-500">Loading skills...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Skills</h2>
          <p className="text-gray-500 text-sm">Add and manage your skills. Type any category name you want.</p>
        </div>
        <button
          type="button"
          onClick={() => { resetForm(); setShowForm(true); }}
          className="btn-primary text-sm"
        >
          <Plus size={16} />
          Add Skill
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-red-500/10 text-red-400 mb-4">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-4 mb-6 flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs text-gray-400 mb-1">Skill name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              maxLength={60}
              placeholder="e.g. React, Python, Figma"
              className="input-field"
            />
          </div>
          <div className="w-48">
            <label className="block text-xs text-gray-400 mb-1">
              Category <span className="text-gray-600">(type anything)</span>
            </label>
            <input
              list="category-suggestions"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
              maxLength={40}
              placeholder="e.g. Frontend, AI / ML"
              className="input-field"
            />
            <datalist id="category-suggestions">
              {allSuggestions.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div className="w-20">
            <label className="block text-xs text-gray-400 mb-1">Order</label>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="input-field"
            />
          </div>
          <button type="submit" disabled={saving} className="btn-primary text-sm py-2">
            <CheckCircle size={16} />
            {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
          <button type="button" onClick={resetForm} className="btn-outline text-sm py-2">
            <X size={16} />
          </button>
        </form>
      )}

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400 text-left">
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Category</th>
              <th className="p-3 font-medium">Order</th>
              <th className="p-3 font-medium w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill._id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="p-3">{skill.name}</td>
                <td className="p-3 text-gray-400">{skill.category}</td>
                <td className="p-3 text-gray-400">{skill.order}</td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => handleEdit(skill)}
                      className="p-1.5 text-gray-400 hover:text-accent"
                      title="Edit skill"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(skill._id)}
                      className="p-1.5 text-gray-400 hover:text-red-400"
                      title="Delete skill"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {skills.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-500">
                  No skills yet. Add your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
