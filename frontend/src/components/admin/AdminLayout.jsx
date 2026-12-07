import { Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, LayoutDashboard } from 'lucide-react';
import LoadingSpinner from '../LoadingSpinner';

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'messages', label: 'Messages' },
];

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const { user, loading, logout } = useAuth();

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
  // Without this, every page refresh would bounce the user to /admin/login while
  // the token is still being validated (user starts as null during loading).
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-dark-950 flex">
      <aside className="w-56 shrink-0 border-r border-white/10 bg-dark-900 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8 px-2">
          <LayoutDashboard size={20} className="text-accent" />
          <span className="font-semibold">Control Panel</span>
        </div>

        <nav className="flex-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-accent/15 text-accent font-medium'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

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

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
