import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { radiologyOrders } from '@/data/dummy';

const typeConfig: Record<string, { label: string; color: string }> = {
  xray: { label: 'X-Ray', color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' },
  mri: { label: 'MRI', color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30' },
  ct_scan: { label: 'CT Scan', color: 'bg-success-50 text-success-600 dark:bg-success-500/10' },
  ultrasound: { label: 'Ultrasound', color: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10' },
};

const statusColors: Record<string, string> = {
  scheduled: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  in_progress: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  completed: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  reviewed: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
};

export default function Radiology() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const filtered = radiologyOrders.filter((o) => {
    const matchSearch = o.patientName.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || o.type === typeFilter;
    return matchSearch && matchType;
  });

  const stats = [
    { label: 'Total Orders', value: radiologyOrders.length, color: 'text-primary-600' },
    { label: 'Scheduled', value: radiologyOrders.filter((o) => o.status === 'scheduled').length, color: 'text-blue-600' },
    { label: 'Completed', value: radiologyOrders.filter((o) => o.status === 'completed').length, color: 'text-success-600' },
    { label: 'Reviewed', value: radiologyOrders.filter((o) => o.status === 'reviewed').length, color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Radiology Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">X-Ray, MRI, CT Scan, Ultrasound imaging and reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> New Order
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Imaging Type Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(typeConfig).map(([key, cfg]) => (
          <div key={key} className={`${cfg.color} border border-[var(--border-color)] rounded-xl p-4 text-center`}>
            <div className="text-xl font-bold">{radiologyOrders.filter((o) => o.type === key).length}</div>
            <div className="text-xs font-medium mt-1">{cfg.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
            placeholder="Search by patient name..." />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Types</option>
          <option value="xray">X-Ray</option>
          <option value="mri">MRI</option>
          <option value="ct_scan">CT Scan</option>
          <option value="ultrasound">Ultrasound</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]">
          <ArrowDownTrayIcon className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Order ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Doctor</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Body Part</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Scheduled</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Finding</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => {
                const tc = typeConfig[o.type];
                return (
                  <tr key={o.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">{o.id}</td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{o.patientName}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{o.doctorName}</td>
                    <td className="px-5 py-3.5"><span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${tc.color}`}>{tc.label}</span></td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{o.bodyPart}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{o.scheduledDate}</td>
                    <td className="px-5 py-3.5"><span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[o.status]}`}>{o.status.replace('_', ' ')}</span></td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs max-w-[200px] truncate">{o.finding || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
