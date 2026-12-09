import { useState, useEffect } from 'react';
import { Save, CheckCircle, AlertCircle } from 'lucide-react';
import { getProfile, updateProfile } from '../../services/api';
import MediaInput from './MediaInput';

const emptyForm = {
  name: '',
  title: '',
  tagline: '',
  bio: '',
  avatar: '',
  email: '',
  phone: '',
  location: '',
  resumeUrl: '',
  social: {
    github: '', linkedin: '', twitter: '',
    telegram: '', instagram: '', youtube: '', facebook: '', website: '',
  },
  stats: { projects: 0, experience: 0, clients: 0 },
};

export default function ProfileForm() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    getProfile()
      .then((res) => {
        const p = res.data ?? {};
        setForm({
          name: p.name || '',
          title: p.title || '',
          tagline: p.tagline || '',
          bio: p.bio || '',
          avatar: p.avatar || '',
          email: p.email || '',
          phone: p.phone || '',
          location: p.location || '',
          resumeUrl: p.resumeUrl || '',
          social: {
            github:    p.social?.github    || '',
            linkedin:  p.social?.linkedin  || '',
            twitter:   p.social?.twitter   || '',
            telegram:  p.social?.telegram  || '',
            instagram: p.social?.instagram || '',
            youtube:   p.social?.youtube   || '',
            facebook:  p.social?.facebook  || '',
            website:   p.social?.website   || '',
          },
          stats: {
            projects: p.stats?.projects ?? 0,
            experience: p.stats?.experience ?? 0,
            clients: p.stats?.clients ?? 0,
          },
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocial = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      social: { ...prev.social, [name]: value },
    }));
  };

  const handleStat = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      stats: { ...prev.stats, [name]: Number(value) || 0 },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      await updateProfile(form);
      setStatus({ type: 'success', message: 'Profile saved successfully.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-gray-500">Loading profile...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Profile</h2>
      <p className="text-gray-500 text-sm mb-6">Update your personal info, photo, and stats.</p>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-medium text-gray-300">Profile Picture</h3>
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-accent/30 bg-dark-800 shrink-0">
              {form.avatar ? (
                <img src={form.avatar} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-accent">
                  {(form.name || '?')[0]}
                </div>
              )}
            </div>
            <div className="flex-1">
              <MediaInput
                id="avatar"
                label="Profile picture"
                value={form.avatar}
                onChange={(url) => setForm((prev) => ({ ...prev, avatar: url }))}
                hint="Upload from your computer (stored on Cloudinary) or paste a URL."
              />
            </div>
          </div>
        </div>

        <div className="card p-5 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Job Title</label>
            <input name="title" value={form.title} onChange={handleChange} required className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Tagline</label>
            <input name="tagline" value={form.tagline} onChange={handleChange} className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} rows={4} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Phone / WhatsApp</label>
            <input name="phone" value={form.phone || ''} onChange={handleChange} className="input-field" placeholder="+251 9XX XXX XXXX" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Location</label>
            <input name="location" value={form.location} onChange={handleChange} className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <MediaInput
              id="resume"
              label="Resume / CV (PDF)"
              value={form.resumeUrl}
              onChange={(url) => setForm((prev) => ({ ...prev, resumeUrl: url }))}
              accept="application/pdf"
              hint="Upload your CV PDF — the Download CV button appears on the site once set."
            />
          </div>
        </div>

        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-medium text-gray-300">Social Links</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">GitHub</label>
              <input name="github" value={form.social.github} onChange={handleSocial} className="input-field" placeholder="https://github.com/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">LinkedIn</label>
              <input name="linkedin" value={form.social.linkedin} onChange={handleSocial} className="input-field" placeholder="https://linkedin.com/in/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Telegram</label>
              <input name="telegram" value={form.social.telegram} onChange={handleSocial} className="input-field" placeholder="https://t.me/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Twitter / X</label>
              <input name="twitter" value={form.social.twitter} onChange={handleSocial} className="input-field" placeholder="https://twitter.com/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Instagram</label>
              <input name="instagram" value={form.social.instagram} onChange={handleSocial} className="input-field" placeholder="https://instagram.com/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">YouTube</label>
              <input name="youtube" value={form.social.youtube} onChange={handleSocial} className="input-field" placeholder="https://youtube.com/@channel" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Facebook</label>
              <input name="facebook" value={form.social.facebook} onChange={handleSocial} className="input-field" placeholder="https://facebook.com/username" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Website / Portfolio</label>
              <input name="website" value={form.social.website} onChange={handleSocial} className="input-field" placeholder="https://yourwebsite.com" />
            </div>
          </div>
          <p className="text-xs text-gray-500">Leave empty to hide. Only filled links appear on the site.</p>
        </div>

        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-medium text-gray-300">Stats (shown on About section)</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Projects Built</label>
              <input name="projects" type="number" min="0" value={form.stats.projects} onChange={handleStat} className="input-field" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Years Experience</label>
              <input name="experience" type="number" min="0" value={form.stats.experience} onChange={handleStat} className="input-field" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Happy Clients</label>
              <input name="clients" type="number" min="0" value={form.stats.clients} onChange={handleStat} className="input-field" />
            </div>
          </div>
        </div>

        {status.message && (
          <div className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg ${
            status.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
          }`}>
            {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
            {status.message}
          </div>
        )}

        <button type="submit" disabled={saving} className="btn-primary">
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
}
