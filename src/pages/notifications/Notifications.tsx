import { useState } from 'react';
import { BellIcon, CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { notifications } from '@/data/dummy';

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  info: { icon: InformationCircleIcon, color: 'text-primary-600', bg: 'bg-primary-50 dark:bg-primary-900/30' },
  warning: { icon: ExclamationTriangleIcon, color: 'text-warning-600', bg: 'bg-warning-50 dark:bg-warning-500/10' },
  success: { icon: CheckCircleIcon, color: 'text-success-600', bg: 'bg-success-50 dark:bg-success-500/10' },
  error: { icon: XCircleIcon, color: 'text-danger-600', bg: 'bg-danger-50 dark:bg-danger-500/10' },
};

export default function Notifications() {
  const [filter, setFilter] = useState('all');
  const filtered = notifications.filter((n) => filter === 'all' || (filter === 'unread' ? !n.read : n.type === filter));
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Notifications</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Email, SMS, and in-app notification management</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2.5 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-900/30 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors">
            Mark All Read
          </button>
        </div>
      </div>

      <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl w-fit">
        {['all', 'unread', 'info', 'warning', 'success', 'error'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors capitalize ${filter === f ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
            {f}{f === 'unread' ? ` (${unread})` : ''}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n) => {
          const cfg = typeConfig[n.type];
          const Icon = cfg.icon;
          return (
            <div key={n.id} className={`bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-md transition-shadow ${!n.read ? 'ring-1 ring-primary-200 dark:ring-primary-800' : ''}`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{n.title}</h3>
                    <span className="text-xs text-[var(--text-muted)]">{new Date(n.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{n.message}</p>
                  <div className="mt-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-muted)]">{n.module}</span>
                  </div>
                </div>
                {!n.read && <div className="w-2.5 h-2.5 bg-primary-500 rounded-full flex-shrink-0 mt-1" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
