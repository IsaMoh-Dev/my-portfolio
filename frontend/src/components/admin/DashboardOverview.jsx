import { useState, useEffect } from 'react';
import {
  FolderKanban, Wrench, FileText, Quote, Award, Mail, MailOpen,
  TrendingUp, Users, Activity, AlertCircle,
} from 'lucide-react';
import { getAdminStats, getAdminAnalytics } from '../../services/api';

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="card card-hover p-5 flex items-center gap-4">
      <div className="icon-tile shrink-0">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold leading-tight">{value}</p>
        <p className="text-sm text-gray-500 truncate">{label}</p>
        {sub && <p className="text-xs text-gray-600 truncate">{sub}</p>}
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
      .then(([s, a]) => {
        setStats(s.data);
        setAnalytics(a.data);
      })
      .catch(() => setError('Failed to load dashboard data.'));
  }, []);

  if (error) {
    return (
      <div className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-red-500/10 text-red-400">
        <AlertCircle size={16} />
        {error}
      </div>
    );
  }
  if (!stats) return <p className="text-gray-500">Loading statistics...</p>;

  const maxCount = Math.max(1, ...(analytics?.days || []).map((d) => d.count));

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold mb-1">Overview</h2>
        <p className="text-gray-500 text-sm">Content statistics and visitor activity at a glance.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FolderKanban} label="Projects" value={stats.projects} />
        <StatCard icon={Wrench} label="Skills" value={stats.skills} />
        <StatCard icon={FileText} label="Blog Posts" value={stats.posts} />
        <StatCard icon={Award} label="Achievements" value={stats.achievements} />
        <StatCard icon={Quote} label="Testimonials" value={stats.testimonials} />
        <StatCard
          icon={MailOpen}
          label="Unread Messages"
          value={stats.messages.unread}
          sub={`${stats.messages.total} total`}
        />
        <StatCard icon={TrendingUp} label="Visits (30 days)" value={analytics?.last30 ?? '—'} />
        <StatCard icon={Users} label="Total Visits" value={analytics?.total ?? '—'} />
      </div>

      {analytics && analytics.days.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <Activity size={18} className="text-accent" />
            <h3 className="text-sm font-semibold text-gray-300">Daily visits — last 30 days</h3>
          </div>
          <div className="flex items-end gap-1.5 h-40">
            {analytics.days.map((day) => (
              <div
                key={day.day}
                title={`${day.day}: ${day.count} visits`}
                className="flex-1 min-w-[6px] rounded-t bg-gradient-to-t from-accent/40 to-accent hover:to-cyan-glow transition-colors"
                style={{ height: `${Math.max(6, (day.count / maxCount) * 100)}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-3">
            <span>{analytics.days[0]?.day}</span>
            <span>{analytics.days[analytics.days.length - 1]?.day}</span>
          </div>
        </div>
      )}

      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Mail size={18} className="text-accent" />
          <h3 className="text-sm font-semibold text-gray-300">Latest activity</h3>
        </div>
        <p className="text-sm text-gray-500">
          {stats.lastMessageAt
            ? `Last contact message received ${new Date(stats.lastMessageAt).toLocaleString()}`
            : 'No contact messages received yet.'}
        </p>
      </div>
    </div>
  );
}
