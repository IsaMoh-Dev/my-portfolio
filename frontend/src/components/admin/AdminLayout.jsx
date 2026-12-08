import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LogOut, LayoutDashboard, Menu, X, ChevronRight,
  User, Wrench, FolderKanban, Briefcase, Award, Quote,
  FileText, MessageSquare, ExternalLink, BarChart3,
} from 'lucide-react';
import LoadingSpinner from '../LoadingSpinner';

export const adminTabs = [
  { id: 'overview',     label: 'Overview',      icon: BarChart3 },
  { id: 'profile',      label: 'Profile',       icon: User },
  { id: 'skills',       label: 'Skills',        icon: Wrench },
  { id: 'projects',     label: 'Projects',      icon: FolderKanban },
  { id: 'services',     label: 'Services',      icon: Briefcase },
  { id: 'achievements', label: 'Achievements',  icon: Award },
  { id: 'testimonials', label: 'Testimonials',  icon: Quote },
  { id: 'blog',         label: 'Blog',          icon: FileText },
  { id: 'messages',     label: 'Messages',      icon: MessageSquare },
];

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-admin', 'true');
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
    return () => {
      document.documentElement.removeAttribute('data-admin');
      meta.setAttribute('content', 'index, follow');
    };
  }, []);

  if (loading) return <LoadingSpinner label="Verifying session..." />;
  if (!user) return <Navigate to="/admin/login" replace />;

  const NavItem = ({ tab }) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => { onTabChange(tab.id); setMenuOpen(false); }}
        className={`w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
          isActive
            ? 'bg-teal-500 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
      >
        <Icon size={16} className={isActive ? 'text-white' : 'text-slate-400'} />
        {tab.label}
        {isActive && <ChevronRight size={14} className="ml-auto opacity-70" />}
      </button>
    );
  };

  const sidebar = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-sm">
            <LayoutDashboard size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm leading-tight">Control Panel</p>
            <p className="text-xs text-slate-400 truncate max-w-[130px]">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {adminTabs.map((tab) => <NavItem key={tab.id} tab={tab} />)}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-200 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <ExternalLink size={16} className="text-slate-400" />
          View Portfolio
        </a>
        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex" style={{ colorScheme: 'light' }}>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-white border-r border-slate-200 shadow-sm">
        {sidebar}
      </aside>

      {/* Mobile drawer overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <aside className="relative w-72 flex flex-col bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <LayoutDashboard size={14} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">Control Panel</span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </header>

        {/* Page header breadcrumb */}
        <div className="hidden md:flex items-center gap-2 px-8 py-3 bg-white border-b border-slate-100 text-xs text-slate-400">
          <span>Admin</span>
          <ChevronRight size={12} />
          <span className="text-slate-700 font-medium capitalize">{activeTab}</span>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
