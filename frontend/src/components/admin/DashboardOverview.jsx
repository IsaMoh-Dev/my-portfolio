import { useState, useEffect } from 'react';
import {
  FolderKanban, Wrench, FileText, Quote, Award, Mail, MailOpen,
  TrendingUp, Users, Activity, AlertCircle, Briefcase,
} from 'lucide-react';
import { getAdminStats, getAdminAnalytics } from '../../services/api';

// Each stat card gets its own color palette
const STAT_CONFIG = [
  { key: 'projects',    icon: FolderKanban, label: 'Projects',      bg: '#eff6ff', icon_bg: '#3b82f6', text: '#1d4ed8' },
  { key: 'skills',      icon: Wrench,       label: 'Skills',        bg: '#f0fdf4', icon_bg: '#22c55e', text: '#15803d' },
  { key: 'posts',       icon: FileText,     label: 'Blog Posts',    bg: '#fefce8', icon_bg: '#eab308', text: '#a16207' },
  { key: 'achievements',icon: Award,        label: 'Achievements',  bg: '#fff7ed', icon_bg: '#f97316', text: '#c2410c' },
  { key: 'testimonials',icon: Quote,        label: 'Testimonials',  bg: '#fdf4ff', icon_bg: '#a855f7', text: '#7e22ce' },
  { key: 'services',    icon: Briefcase,    label: 'Services',      bg: '#f0fdfa', icon_bg: '#14b8a6', text: '#0f766e' },
];

function StatCard({ icon: Icon, label, value, sub, bg, iconBg, textColor }) {
  return (
    <div
      className="rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-transparent hover:shadow-md transition-all duration-200"
      style={{ background: bg }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
        style={{ background: iconBg }}
      >
        <Icon size={22} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-3xl font-black leading-tight" style={{ color: textColor }}>{value}</p>
        <p className="text-sm font-medium text-slate-600 truncate">{label}</p>
        {sub && <p className="text-xs text-slate-400 truncate">{sub}</p>}
      </div>
    </div>
  );
}

export default function DashboardOverview() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getAdminStats(), getAdminAnalytics()])
      .then(([s, a]) => { setStats(s.data); setAnalytics(a.data); })
      .catch(() => setError('Failed to load dashboard data.'));
  }, []);

  if (error) {
    return (
      <div className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl bg-red-50 text-red-600 border border-red-200">
        <AlertCircle size={16} /> {error}
      </div>
    );
  }
  if (!stats) {
    return (
      <div className="flex items-center gap-3 text-slate-400 text-sm">
        <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
        Loading statistics...
      </div>
    );
  }

  const maxCount = Math.max(1, ...(analytics?.days || []).map((d) => d.count));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Overview</h2>
        <p className="text-slate-500 text-sm mt-1">Your portfolio content and visitor statistics at a glance.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {STAT_CONFIG.map(({ key, icon, label, bg, icon_bg, text }) => (
          <StatCard
            key={key}
            icon={icon}
            label={label}
            value={stats[key] ?? 0}
            bg={bg}
            iconBg={icon_bg}
            textColor={text}
          />
        ))}
      </div>

      {/* Messages + Visits row */}
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard
          icon={MailOpen}
          label="Unread Messages"
          value={stats.messages.unread}
          sub={`${stats.messages.total} total`}
          bg="#fef2f2"
          iconBg="#ef4444"
          textColor="#b91c1c"
        />
        <StatCard
          icon={TrendingUp}
          label="Visits (30 days)"
          value={analytics?.last30 ?? '—'}
          bg="#f0fdfa"
          iconBg="#14b8a6"
          textColor="#0f766e"
        />
        <StatCard
          icon={Users}
          label="Total Visits"
          value={analytics?.total ?? '—'}
          bg="#eff6ff"
          iconBg="#3b82f6"
          textColor="#1d4ed8"
        />
      </div>

      {/* Chart */}
      {analytics && analytics.days.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                <Activity size={16} className="text-teal-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Daily Visits</h3>
                <p className="text-xs text-slate-400">Last 30 days</p>
              </div>
            </div>
            <span className="text-sm font-bold text-teal-600">{analytics.last30} total</span>
          </div>
          <div className="flex items-end gap-1 h-36">
            {analytics.days.map((day) => (
              <div
                key={day.day}
                title={`${day.day}: ${day.count} visits`}
                className="flex-1 min-w-[4px] rounded-t-sm transition-all duration-200 hover:opacity-80 cursor-default"
                style={{
                  height: `${Math.max(4, (day.count / maxCount) * 100)}%`,
                  background: `linear-gradient(to top, #0d9488, #22d3ee)`,
                }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-400 mt-3">
            <span>{analytics.days[0]?.day}</span>
            <span>{analytics.days[analytics.days.length - 1]?.day}</span>
          </div>
        </div>
      )}

      {/* Last activity */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
            <Mail size={16} className="text-blue-500" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Latest Contact</h3>
        </div>
        <p className="text-sm text-slate-500">
          {stats.lastMessageAt
            ? `Last message received on ${new Date(stats.lastMessageAt).toLocaleString()}`
            : 'No contact messages received yet.'}
        </p>
      </div>
    </div>
  );
}
