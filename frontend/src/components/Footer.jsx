import { Github, Linkedin, Twitter, Mail, ArrowUp, MapPin } from 'lucide-react';

export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const social = profile?.social || {};

  return (
    <footer style={{ background: '#1a2340', color: '#e2e8f0' }}>
      {/* Top section */}
      <div className="section-container max-w-6xl py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p
              className="font-logo font-black tracking-[0.2em] text-2xl mb-4"
              style={{ color: '#ffffff' }}
            >
              ISA
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
              {profile?.tagline || 'Full Stack Developer building modern web applications.'}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg transition-all hover:-translate-y-1"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94a3b8' }}
                >
                  <Github size={18} />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg transition-all hover:-translate-y-1"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94a3b8' }}
                >
                  <Linkedin size={18} />
                </a>
              )}
              {social.twitter && (
                <a
                  href={social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-2 rounded-lg transition-all hover:-translate-y-1"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94a3b8' }}
                >
                  <Twitter size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: '#14b8a6' }}>
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {['#home', '#about', '#services', '#skills', '#projects', '#contact'].map((href) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm transition-colors hover:text-teal-400"
                    style={{ color: '#94a3b8' }}
                  >
                    {href.replace('#', '').replace(/^\w/, (c) => c.toUpperCase())}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: '#14b8a6' }}>
              Contact
            </h3>
            <div className="space-y-3">
              {profile?.location && (
                <div className="flex items-start gap-3 text-sm" style={{ color: '#94a3b8' }}>
                  <MapPin size={16} className="text-teal-400 mt-0.5 shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile?.email && (
                <div className="flex items-center gap-3 text-sm" style={{ color: '#94a3b8' }}>
                  <Mail size={16} className="text-teal-400 shrink-0" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-teal-400 transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="section-container max-w-6xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: '#64748b' }}>
          <p>© {year} {profile?.name || 'Portfolio'}. All rights reserved.</p>
          <a
            href="#home"
            aria-label="Back to top"
            className="p-2 rounded-lg transition-all hover:-translate-y-1"
            style={{ background: 'rgba(20,184,166,0.15)', color: '#14b8a6' }}
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
