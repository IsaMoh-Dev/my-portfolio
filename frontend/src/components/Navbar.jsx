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

  // All desktop items including Blog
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
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sectionsRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections.skills, sections.projects, sections.testimonials]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-950/90 backdrop-blur-md border-b border-white/10 shadow-glow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* ── Desktop nav ─────────────────────────────────────────────────── */}
      <nav className="hidden md:grid grid-cols-[auto_1fr_auto] items-center gap-6 px-6 lg:px-10 py-4 max-w-screen-xl mx-auto">

        {/* Logo — left */}
        <a
          href="#home"
          className="font-logo text-xl font-black tracking-[0.18em] select-none group shrink-0"
          aria-label="Go to top"
        >
          <span className="text-white group-hover:text-accent-light transition-colors duration-300">ISA</span>
        </a>

        {/* Nav links — spread equally across the middle */}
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
                    ? 'text-accent-light after:bg-accent-light after:opacity-100'
                    : 'text-gray-300 hover:text-accent-light after:bg-accent-light after:opacity-0 hover:after:opacity-100'
                  }
                `}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="social-link"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#contact" className="btn-primary text-sm py-2 px-5">
            Hire Me
          </a>
        </div>
      </nav>

      {/* ── Mobile nav bar ───────────────────────────────────────────────── */}
      <nav className="md:hidden flex items-center justify-between px-4 py-4">
        <a
          href="#home"
          className="font-logo text-lg font-black tracking-[0.18em]"
          aria-label="Go to top"
        >
          <span className="text-white">ISA</span>
        </a>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 text-gray-400 hover:text-accent-light transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 text-gray-400 hover:text-accent-light transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile dropdown ──────────────────────────────────────────────── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mb-3 rounded-xl border border-white/10 bg-dark-900/95 backdrop-blur-md shadow-glow-sm">
          <ul className="flex flex-col p-2 gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active === link.id
                      ? 'text-accent-light bg-accent/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5"
              >
                Blog
              </a>
            </li>
            <li className="pt-1 pb-1">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center rounded-lg px-3 py-2.5 text-sm font-semibold text-dark-950 bg-gradient-to-r from-accent to-cyan-glow"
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
