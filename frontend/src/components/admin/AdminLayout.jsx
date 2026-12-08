import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, LayoutDashboard, Menu, X, ChevronRight } from 'lucide-react';
import LoadingSpinner from '../LoadingSpinner';

export const adminTabs = [
  { id: 'overview',      label: 'Overview' },
  { id: 'profile',       label: 'Profile' },
  { id: 'skills',        label: 'Skills' },
  { id: 'projects',      label: 'Projects' },
  { id: 'services',      label: 'Services' },
  { id: 'achievements',  label: 'Achievements' },
  { id: 'testimonials',  label: 'Testimonials' },
  { id: 'blog',          label: 'Blog' },
  { id: 'messages',      label: 'Messages' },
];

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep the admin panel out of search engines.
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
    return () => meta.setAttribute('content', 'index, follow');
  }, []);

  // Wait for the auth verification request to finish before deciding to redirect.
  if (loading) return <LoadingSpinner label="Verifying session..." />;
  if (!user) return <Navigate to="/admin/login" replace />;

  const nav = (
    <nav className="flex-1 space-y-1">
      {adminTabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => {
            onTabChange(tab.id);
            setMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
            activeTab === tab.id
              ? 'bg-accent/15 text-accent-light font-medium'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          {tab.label}
          {activeTab === tab.id && <ChevronRight size={14} className="opacity-50" />}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-white/10 bg-dark-900 p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <LayoutDashboard size={20} className="text-accent" />
          <span className="font-semibold">Control Panel</span>
        </div>
        {nav}
        <div className="border-t border-white/10 pt-4 space-y-2">
          <p className="text-xs text-gray-500 px-2 truncate">{user.email}</p>
          <a href="/" className="block px-3 py-2 text-sm text-gray-400 hover:text-white">
            View Site
          </a>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:text-red-300"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative w-64 flex flex-col border-r border-white/10 bg-dark-900 p-4">
            <div className="flex items-center justify-between mb-8 px-2">
              <div className="flex items-center gap-2">
                <LayoutDashboard size={20} className="text-accent" />
                <span className="font-semibold">Control Panel</span>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            {nav}
            <div className="border-t border-white/10 pt-4 space-y-2">
              <a href="/" className="block px-3 py-2 text-sm text-gray-400">View Site</a>
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-white/10 bg-dark-900/80 backdrop-blur-sm sticky top-0 z-40">
          <span className="font-semibold flex items-center gap-2">
            <LayoutDashboard size={18} className="text-accent" />
            Control Panel
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="p-2 text-gray-400"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
