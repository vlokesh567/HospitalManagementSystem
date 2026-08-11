import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, FunnelIcon, ArrowDownTrayIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import { hospitals } from '@/data/dummy';
import { useToast } from '@/contexts/ToastContext';

const statusStyles: Record<string, string> = {
  active: 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400',
  inactive: 'bg-[var(--bg-tertiary)] text-[var(--text-muted)]',
  suspended: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10 dark:text-danger-400',
};

export default function Hospitals() {
  const [search, setSearch] = useState('');
  const { addToast } = useToast();
  const filtered = hospitals.filter(
    (h) => h.name.toLowerCase().includes(search.toLowerCase()) || h.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">Hospital Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Manage all registered hospitals and their subscriptions</p>
        </div>
        <button
          onClick={() => addToast('Hospital form coming soon!', 'info')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
        >
          <PlusIcon className="w-4 h-4" /> Add Hospital
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Hospitals', value: hospitals.length, dotBg: 'bg-primary-500' },
          { label: 'Active', value: hospitals.filter((h) => h.status === 'active').length, dotBg: 'bg-success-500' },
          { label: 'Suspended', value: hospitals.filter((h) => h.status === 'suspended').length, dotBg: 'bg-danger-500' },
          { label: 'Total Revenue', value: `₹${(hospitals.reduce((s, h) => s + h.revenue, 0) / 100000).toFixed(0)}L`, dotBg: 'bg-warning-500' },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 shadow-sm">
            <div className={`w-2 h-2 rounded-full ${s.dotBg} mb-3`} />
            <div className="text-2xl font-bold text-[var(--text-primary)]">{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all"
            placeholder="Search hospitals by name or city..."
          />
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">
          <FunnelIcon className="w-4 h-4" /> Filter
        </button>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">
          <ArrowDownTrayIcon className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Hospital</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Location</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Plan</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Patients</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Doctors</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Revenue</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((h) => (
                <tr key={h.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)]/50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-xs flex-shrink-0">
                        {h.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-[var(--text-primary)] text-[13px] truncate">{h.name}</div>
                        <div className="text-[11px] text-[var(--text-muted)] truncate">{h.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-[13px]">{h.city}, {h.state}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400 capitalize">{h.subscription.plan}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-[13px] font-medium">{h.patientCount.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-[13px]">{h.doctorCount}</td>
                  <td className="px-5 py-3.5 text-[var(--text-primary)] text-[13px] font-semibold">₹{(h.revenue / 100000).toFixed(1)}L</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusStyles[h.status]}`}>{h.status}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => addToast(`Viewing ${h.name}`, 'info')}
                        className="p-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10 text-[var(--text-muted)] hover:text-primary-500 transition-colors"
                        title="View"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => addToast(`Editing ${h.name}`, 'info')}
                        className="p-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10 text-[var(--text-muted)] hover:text-primary-500 transition-colors"
                        title="Edit"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => addToast(`Deleted ${h.name}`, 'warning')}
                        className="p-1.5 rounded-lg hover:bg-danger-50 dark:hover:bg-danger-500/10 text-[var(--text-muted)] hover:text-danger-500 transition-colors"
                        title="Delete"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-5 py-3 border-t border-[var(--border-color)] flex items-center justify-between text-[12px] text-[var(--text-muted)]">
          <span>Showing {filtered.length} of {hospitals.length} hospitals</span>
          <div className="flex items-center gap-1">
            <button className="px-2.5 py-1 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] font-medium">Previous</button>
            <span className="px-2.5 py-1 rounded-lg bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 font-medium">1</span>
            <button className="px-2.5 py-1 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
