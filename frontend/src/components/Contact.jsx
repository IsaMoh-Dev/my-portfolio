import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Mail, MapPin, MessageSquare } from 'lucide-react';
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
      setStatus({ type: 'success', message: 'Message sent successfully. I will get back to you soon!' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.errors?.[0]?.msg || 'Failed to send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 section-contact relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-accent/8 bottom-[-15%] left-[20%]" aria-hidden="true" />

      <div className="section-container max-w-5xl">
        <div className="reveal mb-12">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl">
            Have a project or opportunity in mind? Let's talk about it.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-5 reveal reveal-delay-1">
            <div className="card p-6 space-y-4">
              <div className="icon-tile mb-2">
                <MessageSquare size={20} />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you have a question, a project idea, or just want to say
                hi — my inbox is always open. I'll respond as soon as I can.
              </p>
              {profile?.email && (
                <div className="flex items-center gap-2.5 text-gray-300 text-sm pt-2 border-t border-white/5">
                  <Mail size={16} className="text-accent shrink-0" />
                  <a href={`mailto:${profile.email}`} className="hover:text-accent-light transition-colors break-all">
                    {profile.email}
                  </a>
                </div>
              )}
              {profile?.location && (
                <div className="flex items-center gap-2.5 text-gray-300 text-sm">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 card p-6 sm:p-8 space-y-5 reveal reveal-delay-2">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-1.5">Name</label>
                <input id="name" name="name" required maxLength={100} value={form.name} onChange={handleChange} className="input-field" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1.5">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className="input-field" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-gray-400 mb-1.5">Subject</label>
              <input id="subject" name="subject" required maxLength={200} value={form.subject} onChange={handleChange} className="input-field" placeholder="What is this about?" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-gray-400 mb-1.5">Message</label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={2000}
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="input-field resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {status.message && (
              <div
                role="status"
                className={`flex items-center gap-2 text-sm px-3.5 py-2.5 rounded-lg border ${
                  status.type === 'success'
                    ? 'bg-green-500/10 text-green-400 border-green-500/20'
                    : 'bg-red-500/10 text-red-400 border-red-500/20'
                }`}
              >
                {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                {status.message}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
              <Send size={16} />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
