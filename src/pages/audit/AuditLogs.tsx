import { useState } from 'react';
import { MagnifyingGlassIcon, ArrowDownTrayIcon, IdentificationIcon } from '@heroicons/react/24/outline';
import { auditLogs } from '@/data/dummy';

const actionColors: Record<string, string> = {
  Login: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  View: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
  Create: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  Update: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  Delete: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

export default function AuditLogs() {
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const modules = [...new Set(auditLogs.map((l) => l.module))];
  const filtered = auditLogs.filter((l) => {
    const matchSearch = l.userName.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase());
    const matchModule = moduleFilter === 'all' || l.module === moduleFilter;
    return matchSearch && matchModule;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Audit Logs</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Track login activity, record changes, billing updates, and prescription changes</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]">
          <ArrowDownTrayIcon className="w-4 h-4" /> Export Logs
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Logs', value: auditLogs.length, color: 'text-primary-600' },
          { label: 'Logins', value: auditLogs.filter((l) => l.action === 'Login').length, color: 'text-success-600' },
          { label: 'Creates', value: auditLogs.filter((l) => l.action === 'Create').length, color: 'text-blue-600' },
          { label: 'Updates', value: auditLogs.filter((l) => l.action === 'Update').length, color: 'text-warning-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
            placeholder="Search logs..." />
        </div>
        <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Modules</option>
          {modules.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">User</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Action</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Module</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Details</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">IP Address</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <IdentificationIcon className="w-4 h-4 text-[var(--text-muted)]" />
                      <span className="font-medium text-[var(--text-primary)]">{log.userName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${actionColors[log.action] || 'bg-gray-100 text-gray-600'}`}>{log.action}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{log.module}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs max-w-[250px] truncate">{log.details}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] font-mono text-xs">{log.ipAddress}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
