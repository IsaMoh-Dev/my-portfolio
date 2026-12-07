import { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const allNavLinks = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#skills', label: 'Skills', id: 'skills' },
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#testimonials', label: 'Testimonials', id: 'testimonials' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

export default function Navbar({ profile, sections = {} }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');
  const sectionsRef = useRef([]);
  const { theme, toggleTheme } = useTheme();

  const navLinks = allNavLinks.filter((link) => {
    if (link.id === 'skills' && !sections.skills) return false;
    if (link.id === 'projects' && !sections.projects) return false;
    if (link.id === 'testimonials' && !sections.testimonials) return false;
    return true;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is currently in view for nav highlighting.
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
  }, []);

  const name = profile?.name?.split(' ')[0] || 'Portfolio';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-950/85 backdrop-blur-md border-b border-white/10 shadow-glow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between py-4">
        <a href="#home" className="text-lg font-bold text-white tracking-tight group">
          {name}
          <span className="text-gradient">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative px-3 py-2 text-sm rounded-lg transition-colors ${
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
            <a href="/blog" className="relative px-3 py-2 text-sm rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
              Blog
            </a>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="social-link"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#contact" className="btn-primary text-sm py-2 px-4">Hire Me</a>
        </div>

        <div className="md:hidden flex items-center gap-1">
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
            className="md:hidden p-2 text-gray-400 hover:text-accent-light transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mb-3 rounded-xl border border-white/10 bg-dark-900/95 backdrop-blur-md shadow-glow-sm">
          <ul className="flex flex-col p-2 gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    active === link.id
                      ? 'text-accent-light bg-accent/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a
                href="#contact"
                className="block text-center rounded-lg px-3 py-2.5 text-sm font-semibold text-dark-950 bg-gradient-to-r from-accent to-cyan-glow"
                onClick={() => setMobileOpen(false)}
              >
                Hire Me
              </a>
            </li>
            <li>
              <a
                href="/blog"
                className="block rounded-lg px-3 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/5"
                onClick={() => setMobileOpen(false)}
              >
                Blog
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
