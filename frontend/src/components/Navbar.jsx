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
  { href: '#contact',      label: 'Contact',      id: 'contact',      page: false },
];

export default function Navbar({ profile, sections = {} }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive]         = useState('home');
  const sectionsRef                  = useRef([]);
  const { theme, toggleTheme }       = useTheme();
  const isDark                       = theme === 'dark';

  const navLinks = allNavLinks.filter((link) => {
    if (link.id === 'skills'    && !sections.skills)    return false;
    if (link.id === 'projects'  && !sections.projects)  return false;
    return true;
  });

  // Desktop adds Blog at the end
  const desktopLinks = [
    ...navLinks,
    { href: '/blog', label: 'Blog', id: 'blog', page: true },
  ];

  useEffect(() => {
    const anchors = navLinks.filter((l) => !l.page);
    sectionsRef.current = anchors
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
  }, [sections.skills, sections.projects]);

  const navBg     = isDark ? '#0c0e1a' : '#ffffff';
  const borderCol = isDark ? 'rgba(255,255,255,0.08)' : '#e8edf5';
  const logoColor = isDark ? '#f1f5f9' : '#1a2340';
  const linkBase  = isDark ? '#94a3b8' : '#4b5563';
  const linkAct   = '#14b8a6';

  /* ── Link item used for both anchor and page links ── */
  const NavLink = ({ link }) => {
    const isActive = active === link.id;
    const style = {
      display: 'inline-flex',
      alignItems: 'center',
      height: '64px',
      padding: '0 14px',
      fontSize: '0.72rem',
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: isActive ? linkAct : linkBase,
      borderBottom: `3px solid ${isActive ? linkAct : 'transparent'}`,
      borderTop: '3px solid transparent',
      transition: 'color 0.18s, border-color 0.18s',
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      cursor: 'pointer',
    };
    const handlers = {
      onMouseEnter: (e) => {
        if (!isActive) {
          e.currentTarget.style.color = linkAct;
          e.currentTarget.style.borderBottomColor = linkAct;
        }
      },
      onMouseLeave: (e) => {
        if (!isActive) {
          e.currentTarget.style.color = linkBase;
          e.currentTarget.style.borderBottomColor = 'transparent';
        }
      },
    };

    if (link.page) {
      return <Link to={link.href} style={style} {...handlers}>{link.label}</Link>;
    }
    return <a href={link.href} style={style} {...handlers}>{link.label}</a>;
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: navBg,
        borderBottom: `1px solid ${borderCol}`,
        boxShadow: '0 1px 12px rgba(0,0,0,0.07)',
      }}
    >
      {/* ════════════════ DESKTOP ════════════════ */}
      {/*
        Standard professional layout (GitHub/Stripe/ibex.et style):
        - Whole nav has a max-width wrapper
        - Logo left, links right of logo with a gap, CTA at far right
        - Links are NOT spread across the full width — they sit naturally
          side by side with consistent 0 internal gap (padding handles spacing)
        This avoids the "scattered" look that justify-evenly causes on wide screens
      */}
      <nav
        className="hidden md:block"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
          height: '64px',
          display: 'flex',
          alignItems: 'stretch',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          className="font-logo font-black tracking-[0.2em]"
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: '1.2rem',
            color: logoColor,
            textDecoration: 'none',
            marginRight: '32px',
            flexShrink: 0,
          }}
          aria-label="Home"
        >
          ISA
        </a>

        {/* Nav links — packed together, natural width */}
        <ul
          style={{
            display: 'flex',
            alignItems: 'stretch',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            flex: 1,
          }}
        >
          {desktopLinks.map((link) => (
            <li key={link.href} style={{ display: 'flex', alignItems: 'stretch' }}>
              <NavLink link={link} />
            </li>
          ))}
        </ul>

        {/* Right: theme toggle + Hire Me */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Light mode' : 'Dark mode'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0'}`,
              background: 'transparent',
              color: isDark ? '#94a3b8' : '#6b7280',
              cursor: 'pointer',
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: '38px',
              padding: '0 20px',
              borderRadius: '8px',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#ffffff',
              background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)',
              textDecoration: 'none',
              boxShadow: '0 3px 10px rgba(20,184,166,0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* ════════════════ MOBILE BAR ════════════════ */}
      <nav
        className="md:hidden"
        style={{
          display: 'flex',
          padding: '0 16px',
          height: '56px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a href="#home" className="font-logo font-black tracking-[0.2em]" style={{ fontSize: '1.1rem', color: logoColor, textDecoration: 'none' }}>
          ISA
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{ padding: '8px', border: 'none', background: 'transparent', color: isDark ? '#94a3b8' : '#6b7280', cursor: 'pointer', display: 'flex' }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{ padding: '8px', border: 'none', background: 'transparent', color: isDark ? '#94a3b8' : '#6b7280', cursor: 'pointer', display: 'flex' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ════════════════ MOBILE DROPDOWN ════════════════ */}
      <div
        className="md:hidden"
        style={{
          overflow: 'hidden',
          maxHeight: mobileOpen ? '500px' : '0',
          opacity: mobileOpen ? 1 : 0,
          transition: 'max-height 0.3s ease, opacity 0.3s ease',
        }}
      >
        <div style={{ background: navBg, borderTop: `1px solid ${borderCol}` }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: '8px 16px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {[...navLinks, { href: '/blog', label: 'Blog', id: 'blog', page: true }].map((link) => {
              const isActive = active === link.id;
              const mStyle = {
                display: 'block',
                padding: '10px 14px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: isActive ? '#14b8a6' : (isDark ? '#cbd5e1' : '#374151'),
                background: isActive ? 'rgba(20,184,166,0.08)' : 'transparent',
                textDecoration: 'none',
              };
              return (
                <li key={link.href}>
                  {link.page
                    ? <Link to={link.href} style={mStyle} onClick={() => setMobileOpen(false)}>{link.label}</Link>
                    : <a href={link.href} style={mStyle} onClick={() => setMobileOpen(false)}>{link.label}</a>
                  }
                </li>
              );
            })}
            <li style={{ paddingTop: '8px' }}>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '11px 16px',
                  borderRadius: '8px',
                  fontSize: '0.8125rem',
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)',
                  textDecoration: 'none',
                }}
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
