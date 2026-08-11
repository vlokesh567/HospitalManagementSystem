import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, BeakerIcon, CheckCircleIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { labOrders, labTests } from '@/data/dummy';

const statusColors: Record<string, string> = {
  pending: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
  sample_collected: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  processing: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  completed: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  reviewed: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
};

export default function Laboratory() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'orders' | 'catalog'>('orders');
  const filteredOrders = labOrders.filter((o) => o.patientName.toLowerCase().includes(search.toLowerCase()));
  const filteredTests = labTests.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Laboratory Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Test catalog, sample collection, results, and PDF reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> New Lab Order
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Tests', value: labTests.length, color: 'text-primary-600', icon: BeakerIcon },
          { label: 'Pending Orders', value: labOrders.filter((o) => o.status === 'pending').length, color: 'text-warning-600', icon: ClockIcon },
          { label: 'Completed Today', value: labOrders.filter((o) => o.status === 'completed').length, color: 'text-success-600', icon: CheckCircleIcon },
          { label: 'Under Review', value: labOrders.filter((o) => o.status === 'reviewed').length, color: 'text-blue-600', icon: ExclamationTriangleIcon },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className="flex items-center gap-3">
              <s.icon className={`w-8 h-8 ${s.color}`} />
              <div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-[var(--text-muted)]">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl w-fit">
        {(['orders', 'catalog'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${tab === t ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
            {t === 'orders' ? 'Lab Orders' : 'Test Catalog'}
          </button>
        ))}
      </div>

      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
          placeholder={tab === 'orders' ? 'Search orders by patient name...' : 'Search tests...'} />
      </div>

      {tab === 'orders' ? (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Order ID</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Doctor</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Tests</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Date</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Result</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">{o.id}</td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{o.patientName}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{o.doctorName}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {o.testNames.map((t) => (
                          <span key={t} className="text-[10px] px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full text-[var(--text-secondary)]">{t}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{o.orderDate}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[o.status]}`}>{o.status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs max-w-[200px] truncate">{o.result || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Test Name</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Category</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Sample</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Price</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">TAT</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Normal Range</th>
                </tr>
              </thead>
              <tbody>
                {filteredTests.map((t) => (
                  <tr key={t.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{t.name}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{t.category}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{t.sampleType}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">₹{t.price}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{t.turnaroundTime}</td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{t.normalRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
