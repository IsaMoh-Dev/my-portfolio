import { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const allNavLinks = [
  { href: '#home',         label: 'Home',         id: 'home' },
  { href: '#about',        label: 'About',        id: 'about' },
  { href: '#services',     label: 'Services',     id: 'services' },
  { href: '#skills',       label: 'Skills',       id: 'skills' },
  { href: '#projects',     label: 'Projects',     id: 'projects' },
  { href: '#testimonials', label: 'Testimonials', id: 'testimonials' },
  { href: '#contact',      label: 'Contact',      id: 'contact' },
];

export default function Navbar({ profile, sections = {} }) {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive]         = useState('home');
  const sectionsRef                  = useRef([]);
  const { theme, toggleTheme }       = useTheme();

  const navLinks = allNavLinks.filter((link) => {
    if (link.id === 'services'     && !sections.services)     return false;
    if (link.id === 'skills'       && !sections.skills)       return false;
    if (link.id === 'projects'     && !sections.projects)     return false;
    if (link.id === 'testimonials' && !sections.testimonials) return false;
    return true;
  });

  const allDesktopLinks = [...navLinks, { href: '/blog', label: 'Blog', id: 'blog' }];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    sectionsRef.current = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sectionsRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections.services, sections.skills, sections.projects, sections.testimonials]);

  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-dark-950/90 backdrop-blur-md border-b border-white/10'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* ── Desktop ─────────────────────────────────────────────── */}
      <nav className="hidden md:grid grid-cols-[auto_1fr_auto] items-center gap-6 px-6 lg:px-10 py-4 max-w-screen-xl mx-auto">

        <a href="#home" className="font-logo text-xl font-black tracking-[0.18em] shrink-0 select-none" aria-label="Home">
          <span style={{ color: isDark ? '#f1f5f9' : '#1a2340' }}>ISA</span>
        </a>

        <ul className="flex items-center justify-evenly">
          {allDesktopLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`
                  relative pb-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200
                  after:absolute after:bottom-0 after:left-0 after:right-0
                  after:h-[2px] after:transition-all after:duration-300 after:rounded-full
                  ${active === link.id
                    ? 'text-teal-500 after:bg-teal-500 after:opacity-100'
                    : isDark
                      ? 'text-gray-300 hover:text-teal-400 after:bg-teal-400 after:opacity-0 hover:after:opacity-100'
                      : 'text-slate-600 hover:text-teal-600 after:bg-teal-500 after:opacity-0 hover:after:opacity-100'
                  }
                `}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`p-2.5 rounded-xl border transition-all ${
              isDark
                ? 'border-white/10 text-gray-400 hover:text-teal-400 hover:border-teal-500/40'
                : 'border-slate-200 text-slate-500 hover:text-teal-600 hover:border-teal-300'
            }`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#contact" className="btn-primary text-sm py-2 px-5">Hire Me</a>
        </div>
      </nav>

      {/* ── Mobile bar ──────────────────────────────────────────── */}
      <nav className="md:hidden flex items-center justify-between px-4 py-4">
        <a href="#home" className="font-logo text-lg font-black tracking-[0.18em]" aria-label="Home">
          <span style={{ color: isDark ? '#f1f5f9' : '#1a2340' }}>ISA</span>
        </a>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light' : 'Switch to dark'}
            className={`p-2 transition-colors ${isDark ? 'text-gray-400 hover:text-teal-400' : 'text-slate-500 hover:text-teal-600'}`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className={`p-2 transition-colors ${isDark ? 'text-gray-400 hover:text-teal-400' : 'text-slate-500 hover:text-teal-600'}`}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile dropdown ─────────────────────────────────────── */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`mx-4 mb-3 rounded-2xl border shadow-lg ${isDark ? 'border-white/10 bg-dark-900/95 backdrop-blur-md' : 'border-slate-200 bg-white'}`}>
          <ul className="flex flex-col p-2 gap-0.5">
            {[...navLinks, { href: '/blog', label: 'Blog', id: 'blog' }].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3 py-2.5 text-sm font-semibold tracking-wide uppercase transition-colors ${
                    active === link.id
                      ? isDark ? 'text-teal-400 bg-teal-500/10' : 'text-teal-600 bg-teal-50'
                      : isDark ? 'text-gray-300 hover:text-teal-400 hover:bg-white/5' : 'text-slate-600 hover:text-teal-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-1 pb-1">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center rounded-xl px-3 py-2.5 text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg,#14b8a6,#22d3ee)' }}
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
