import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const allNavLinks = [
  { href: '#home',         label: 'Home',         id: 'home',         page: false },
  { href: '#about',        label: 'About',        id: 'about',        page: false },
  { href: '/services',     label: 'Services',     id: 'services',     page: true  },
  { href: '#skills',       label: 'Skills',       id: 'skills',       page: false },
  { href: '#projects',     label: 'Projects',     id: 'projects',     page: false },
  { href: '#testimonials', label: 'Testimonials', id: 'testimonials', page: false },
  { href: '#contact',      label: 'Contact',      id: 'contact',      page: false },
];

export default function Navbar({ profile, sections = {} }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive]         = useState('home');
  const sectionsRef                  = useRef([]);
  const { theme, toggleTheme }       = useTheme();
  const isDark                       = theme === 'dark';

  const navLinks = allNavLinks.filter((link) => {
    // Services page is always shown (it has its own /services route)
    if (link.id === 'skills'       && !sections.skills)       return false;
    if (link.id === 'projects'     && !sections.projects)     return false;
    if (link.id === 'testimonials' && !sections.testimonials) return false;
    return true;
  });

  // Desktop = nav links + Blog
  const allDesktopLinks = [
    ...navLinks,
    { href: '/blog', label: 'Blog', id: 'blog', page: true },
  ];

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

  /* ── Shared styles ───────────────────────────────────────────── */
  const navBg      = isDark ? '#0c0e1a'  : '#ffffff';
  const borderCol  = isDark ? 'rgba(255,255,255,0.08)' : '#e8edf5';
  const logoColor  = isDark ? '#f1f5f9'  : '#1a2340';
  const linkBase   = isDark ? '#cbd5e1'  : '#374151';
  const linkActive = '#14b8a6';
  const linkHover  = '#14b8a6';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: navBg,
        borderBottom: `1px solid ${borderCol}`,
        boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
      }}
    >
      {/* ── Desktop ─────────────────────────────────────────────── */}
      {/*
        Layout: [ISA logo] [nav links — full width center] [theme + Hire Me]
        The key is: logo and right-side must be EQUAL widths so the center
        links are truly centered. We use a fixed width for both sides.
      */}
      <nav className="hidden md:flex items-stretch h-16 max-w-screen-xl mx-auto px-6 lg:px-10">

        {/* Logo — fixed width left */}
        <div className="flex items-center" style={{ width: '120px', flexShrink: 0 }}>
          <a href="#home" className="font-logo font-black tracking-[0.2em] text-xl select-none" style={{ color: logoColor }} aria-label="Home">
            ISA
          </a>
        </div>

        {/* Nav links — take all remaining space, spread evenly */}
        <ul className="flex items-stretch flex-1 justify-evenly">
          {allDesktopLinks.map((link) => {
            const isActive = active === link.id;
            const baseStyle = {
              display: 'inline-flex',
              alignItems: 'center',
              height: '100%',
              padding: '0 8px',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: isActive ? linkActive : linkBase,
              borderBottom: isActive ? `3px solid ${linkActive}` : '3px solid transparent',
              borderTop: '3px solid transparent',
              transition: 'color 0.2s, border-color 0.2s',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            };
            return (
              <li key={link.href} style={{ display: 'flex', alignItems: 'stretch' }}>
                {link.page ? (
                  <Link
                    to={link.href}
                    style={baseStyle}
                    onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.color = linkHover; e.currentTarget.style.borderBottomColor = linkHover; } }}
                    onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.color = linkBase; e.currentTarget.style.borderBottomColor = 'transparent'; } }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    style={baseStyle}
                    onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.color = linkHover; e.currentTarget.style.borderBottomColor = linkHover; } }}
                    onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.color = linkBase; e.currentTarget.style.borderBottomColor = 'transparent'; } }}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right side — fixed width matching logo, flex end */}
        <div className="flex items-center justify-end gap-3" style={{ width: '120px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light' : 'Switch to dark'}
            style={{
              padding: '6px',
              borderRadius: '8px',
              color: isDark ? '#94a3b8' : '#6b7280',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#ffffff',
              background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '0 3px 10px rgba(20,184,166,0.3)',
            }}
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* ── Mobile bar ──────────────────────────────────────────── */}
      <nav className="md:hidden flex items-center justify-between px-4 py-0 h-14">
        <a
          href="#home"
          className="font-logo font-black tracking-[0.2em] text-lg"
          style={{ color: logoColor }}
        >
          ISA
        </a>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg"
            style={{ color: isDark ? '#94a3b8' : '#6b7280' }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg"
            style={{ color: isDark ? '#94a3b8' : '#6b7280' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile dropdown ─────────────────────────────────────── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div
          className="border-t"
          style={{ background: navBg, borderColor: borderCol }}
        >
          <ul className="flex flex-col px-4 py-3 gap-1">
            {[...navLinks, { href: '/blog', label: 'Blog', id: 'blog' }].map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-4 py-2.5 text-sm font-semibold tracking-wide uppercase transition-colors"
                    style={{
                      color: isActive ? '#14b8a6' : (isDark ? '#cbd5e1' : '#374151'),
                      background: isActive ? 'rgba(20,184,166,0.08)' : 'transparent',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center rounded-lg px-4 py-3 text-sm font-bold uppercase tracking-widest text-white"
                style={{ background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)' }}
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
