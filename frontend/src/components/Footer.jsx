import { Github, Linkedin, Twitter, Mail, ArrowUp, MapPin, Send, Instagram, Youtube, Globe, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const SOCIAL_ICONS = [
  { key: 'github',    icon: Github,    label: 'GitHub' },
  { key: 'linkedin',  icon: Linkedin,  label: 'LinkedIn' },
  { key: 'telegram',  icon: Send,      label: 'Telegram' },
  { key: 'twitter',   icon: Twitter,   label: 'Twitter' },
  { key: 'instagram', icon: Instagram, label: 'Instagram' },
  { key: 'youtube',   icon: Youtube,   label: 'YouTube' },
  { key: 'facebook',  icon: Globe,     label: 'Facebook' },
  { key: 'website',   icon: Globe,     label: 'Website' },
];

export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const social = profile?.social || {};
  const location = useLocation();
  const isHome = location.pathname === '/';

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
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              {SOCIAL_ICONS.filter((s) => social[s.key]).map(({ key, icon: Icon, label }) => (
                <a
                  key={key}
                  href={social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg transition-all hover:-translate-y-1 hover:text-teal-400"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94a3b8' }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: '#14b8a6' }}>
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/#home',     label: 'Home' },
                { href: '/#about',    label: 'About' },
                { href: '/services',  label: 'Services' },
                { href: '/#skills',   label: 'Skills' },
                { href: '/#projects', label: 'Projects' },
                { href: '/#contact',  label: 'Contact' },
                { href: '/blog',      label: 'Blog' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm transition-colors hover:text-teal-400"
                    style={{ color: '#94a3b8' }}
                  >
                    {label}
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
              {profile?.phone && (
                <div className="flex items-center gap-3 text-sm" style={{ color: '#94a3b8' }}>
                  <Phone size={16} className="text-teal-400 shrink-0" />
                  <a
                    href={`tel:${profile.phone}`}
                    className="hover:text-teal-400 transition-colors"
                  >
                    {profile.phone}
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
            href={isHome ? '#home' : '/'}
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
