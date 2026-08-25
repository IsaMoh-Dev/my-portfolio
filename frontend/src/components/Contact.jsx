import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, MapPin } from 'lucide-react';
import { submitContact } from '../services/api';

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({});
    try {
      await submitContact(form);
      setStatus({ type: 'success', message: 'Message sent successfully.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.errors?.[0]?.msg || 'Failed to send message.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="section-container max-w-5xl">
        <div className="mb-10">
          <span className="text-accent text-sm font-medium">Contact</span>
          <h2 className="text-3xl font-bold mt-1">Get In Touch</h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4 text-sm">
            <p className="text-gray-400 leading-relaxed">
              Have a project or opportunity? Send a message and I'll respond as soon as I can.
            </p>
            {profile?.email && (
              <div className="flex items-center gap-2 text-gray-300">
                <Mail size={16} className="text-accent" />
                <a href={`mailto:${profile.email}`} className="hover:text-accent transition-colors">
                  {profile.email}
                </a>
              </div>
            )}
            {profile?.location && (
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin size={16} className="text-accent" />
                <span>{profile.location}</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 card p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-1">Name</label>
                <input id="name" name="name" required value={form.name} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className="input-field" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">Subject</label>
              <input id="subject" name="subject" required value={form.subject} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-gray-400 mb-1">Message</label>
              <textarea id="message" name="message" required rows={4} value={form.message} onChange={handleChange} className="input-field resize-none" />
            </div>

            {status.message && (
              <div className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg ${
                status.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
              }`}>
                {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                {status.message}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-50">
              <Send size={16} />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
