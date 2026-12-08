import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, X, AlertCircle } from 'lucide-react';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../services/api';
import MediaInput from './MediaInput';

const SUGGESTED_CATEGORIES = [
  'Frontend', 'Backend', 'Database', 'Tools & DevOps',
  'Mobile', 'AI / ML', 'Cloud', 'Design', 'Languages', 'Other',
];

const emptySkill = { name: '', category: 'Frontend', icon: '', order: 0 };

export default function SkillsManager() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const existingCategories = [...new Set(skills.map((s) => s.category).filter(Boolean))];
  const allSuggestions = [...new Set([...SUGGESTED_CATEGORIES, ...existingCategories])];

  const load = () => {
    setError('');
    getSkills()
      .then((res) => setSkills(res.data))
      .catch(() => setError('Failed to load skills.'))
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
    setForm({ name: skill.name, category: skill.category, icon: skill.icon || '', order: skill.order || 0 });
    setEditingId(skill._id);
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, icon: form.icon || undefined };
      if (editingId) await updateSkill(editingId, payload);
      else await createSkill(payload);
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
          <p className="text-gray-500 text-sm">
            Each skill gets its own card with an icon on the public site.
            Upload an icon or paste a logo URL (e.g. from devicons.github.io).
          </p>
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

      {/* Quick icon source tip */}
      <div className="card p-3 mb-5 text-xs text-gray-500 flex items-start gap-2">
        <span className="text-accent mt-0.5">💡</span>
        <span>
          Free skill icons at{' '}
          <a href="https://devicons.github.io/devicon/devicon.git/" target="_blank" rel="noopener noreferrer" className="text-accent-light hover:underline">
            devicon.dev
          </a>
          {' '}— right-click any icon → Copy image address, then paste the URL below.
          Or upload your own image.
        </span>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 space-y-4 max-w-xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Skill name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={60}
                placeholder="e.g. React"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">
                Category <span className="text-gray-600">(type anything)</span>
              </label>
              <input
                list="cat-suggestions"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
                maxLength={40}
                placeholder="e.g. Frontend"
                className="input-field"
              />
              <datalist id="cat-suggestions">
                {allSuggestions.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
          </div>

          <MediaInput
            id="skill-icon"
            label="Icon / Logo (optional but recommended)"
            value={form.icon}
            onChange={(url) => setForm({ ...form, icon: url })}
            hint="Upload a PNG/SVG or paste a URL. Shown as a card icon on the site."
          />

          {/* Live preview */}
          {(form.icon || form.name) && (
            <div className="flex items-center gap-3 p-3 card">
              <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center overflow-hidden shrink-0">
                {form.icon ? (
                  <img src={form.icon} alt={form.name} className="w-8 h-8 object-contain" />
                ) : (
                  <span className="text-lg font-bold text-accent">{form.name[0]}</span>
                )}
              </div>
              <div>
                <p className="text-sm font-medium">{form.name || 'Skill name'}</p>
                <p className="text-xs text-gray-500">{form.category}</p>
              </div>
            </div>
          )}

          <div className="w-24">
            <label className="block text-xs text-gray-400 mb-1">Order</label>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="input-field"
            />
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              <CheckCircle size={16} />
              {saving ? 'Saving...' : editingId ? 'Update' : 'Add Skill'}
            </button>
            <button type="button" onClick={resetForm} className="btn-outline text-sm">
              <X size={16} />
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Skills grid preview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {skills.map((skill) => (
          <div key={skill._id} className="card p-3 flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-dark-800 flex items-center justify-center overflow-hidden shrink-0">
              {skill.icon ? (
                <img src={skill.icon} alt={skill.name} className="w-7 h-7 object-contain" />
              ) : (
                <span className="text-sm font-bold text-accent">{skill.name[0]}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{skill.name}</p>
              <p className="text-xs text-gray-500 truncate">{skill.category}</p>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(skill)}
                className="p-1 text-gray-400 hover:text-accent"
                title="Edit"
              >
                <Pencil size={13} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill._id)}
                className="p-1 text-gray-400 hover:text-red-400"
                title="Delete"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
        {skills.length === 0 && (
          <p className="col-span-full text-gray-500 text-sm text-center card p-6">
            No skills yet. Add your first one.
          </p>
        )}
      </div>
    </div>
  );
}
