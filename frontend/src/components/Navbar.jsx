import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const BASE_LINKS = [
  { href: '#home',     label: 'Home',     id: 'home',    page: false },
  { href: '#about',    label: 'About',    id: 'about',   page: false },
  { href: '/services', label: 'Services', id: 'services',page: true  },
  { href: '#skills',   label: 'Skills',   id: 'skills',  page: false },
  { href: '#projects', label: 'Projects', id: 'projects',page: false },
  { href: '#contact',  label: 'Contact',  id: 'contact', page: false },
  { href: '/blog',     label: 'Blog',     id: 'blog',    page: true  },
];

export default function Navbar({ profile, sections = {} }) {
  const [open, setOpen]     = useState(false);
  const [active, setActive] = useState('home');
  const obsRef              = useRef([]);
  const { theme, toggleTheme } = useTheme();
  const location            = useLocation();
  const dark = theme === 'dark';
  const isHome = location.pathname === '/';

  // Filter out sections that don't exist — only on the home page
  const links = BASE_LINKS.filter((l) => {
    if (!isHome) return true; // show all links on sub-pages
    if (l.id === 'skills'   && !sections.skills)   return false;
    if (l.id === 'projects' && !sections.projects)  return false;
    return true;
  });

  // Track active section (only on home page)
  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return;
    obsRef.current = links
      .filter((l) => !l.page)
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    obsRef.current.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome, sections.skills, sections.projects]);

  /* ─── styles ─────────────────────────────────────────── */
  const bg       = dark ? '#0c0e1a' : '#ffffff';
  const border   = dark ? 'rgba(255,255,255,0.08)' : '#e8edf5';
  const logoClr  = dark ? '#f1f5f9' : '#1a2340';

  // For hash links: on sub-pages prefix with '/' so they navigate home first
  const resolveHref = (link) => {
    if (link.page) return link.href;
    if (!isHome) return `/${link.href}`;
    return link.href;
  };

  /* ─── single link item ───────────────────────────────── */
  const NavItem = ({ link, onClick }) => {
    const isActive = isHome && active === link.id;
    const cls = `
      inline-flex items-center px-3 lg:px-4
      text-xs font-bold tracking-widest uppercase
      border-b-2 border-t-2 border-t-transparent
      transition-colors duration-150 h-full
      ${isActive
        ? 'border-b-teal-500 text-teal-500'
        : dark
          ? 'border-b-transparent text-slate-300 hover:text-teal-400 hover:border-b-teal-400'
          : 'border-b-transparent text-slate-500 hover:text-teal-500 hover:border-b-teal-500'
      }
    `;
    if (link.page) {
      return <Link to={link.href} className={cls} onClick={onClick}>{link.label}</Link>;
    }
    return <a href={resolveHref(link)} className={cls} onClick={onClick}>{link.label}</a>;
  };

  const logoHref = isHome ? '#home' : '/';

  return (
    <header
      className="fixed top-0 inset-x-0 z-50"
      style={{ background: bg, borderBottom: `1px solid ${border}`, boxShadow: '0 1px 12px rgba(0,0,0,0.07)' }}
    >
      {/* ─── DESKTOP (md and above) ─────────────────────── */}
      <div className="hidden md:flex items-stretch h-16 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Logo — fixed width so links can be truly centered */}
        <a
          href={logoHref}
          className="font-logo font-black tracking-widest text-xl flex items-center shrink-0"
          style={{ color: logoClr, textDecoration: 'none', minWidth: '80px' }}
        >
          ISA
        </a>

        {/* Links — centered as a group in the available space */}
        <nav className="flex items-stretch flex-1 justify-center">
          {links.map((link) => (
            <NavItem key={link.href} link={link} />
          ))}
        </nav>

        {/* Right actions — fixed min-width matching logo side */}
        <div className="flex items-center gap-3 shrink-0" style={{ minWidth: '80px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Light mode' : 'Dark mode'}
            className="flex items-center justify-center w-9 h-9 rounded-lg border transition-colors"
            style={{ borderColor: dark ? 'rgba(255,255,255,0.1)' : '#e2e8f0', color: dark ? '#94a3b8' : '#6b7280', background: 'transparent', cursor: 'pointer' }}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={isHome ? '#contact' : '/#contact'}
            className="flex items-center h-9 px-5 rounded-lg text-xs font-black tracking-widest uppercase text-white shrink-0"
            style={{ background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)', boxShadow: '0 3px 10px rgba(20,184,166,0.3)', textDecoration: 'none' }}
          >
            Hire Me
          </a>
        </div>
      </div>

      {/* ─── MOBILE bar (below md) ───────────────────────── */}
      <div className="flex md:hidden items-center justify-between h-14 px-4">
        <a
          href={logoHref}
          className="font-logo font-black tracking-widest text-lg"
          style={{ color: logoClr, textDecoration: 'none' }}
        >
          ISA
        </a>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg"
            style={{ color: dark ? '#94a3b8' : '#6b7280', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="p-2 rounded-lg"
            style={{ color: dark ? '#94a3b8' : '#6b7280', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ─── MOBILE dropdown ─────────────────────────────── */}
      {open && (
        <div
          className="flex md:hidden flex-col border-t"
          style={{ background: bg, borderColor: border }}
        >
          {links.map((link) => {
            const isAct = active === link.id;
            const cls = `block px-5 py-3 text-sm font-bold tracking-wide uppercase transition-colors ${
              isAct
                ? 'text-teal-500 bg-teal-50'
                : dark ? 'text-slate-300 hover:text-teal-400' : 'text-slate-500 hover:text-teal-500'
            }`;
            return link.page
              ? <Link key={link.href} to={link.href} className={cls} onClick={() => setOpen(false)}>{link.label}</Link>
              : <a key={link.href} href={link.href} className={cls} onClick={() => setOpen(false)}>{link.label}</a>;
          })}
          <a
            href={isHome ? '#contact' : '/#contact'}
            className="mx-4 my-3 py-3 rounded-lg text-center text-sm font-black tracking-widest uppercase text-white"
            style={{ background: 'linear-gradient(135deg,#14b8a6,#0ea5e9)', textDecoration: 'none' }}
            onClick={() => setOpen(false)}
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
