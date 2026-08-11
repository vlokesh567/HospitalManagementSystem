import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ExclamationTriangleIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { medicines } from '@/data/dummy';

const statusColors: Record<string, string> = {
  in_stock: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  low_stock: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  out_of_stock: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
  expired: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
};

export default function Pharmacy() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const categories = [...new Set(medicines.map((m) => m.category))];
  const filtered = medicines.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.genericName.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === 'all' || m.category === catFilter;
    return matchSearch && matchCat;
  });

  const lowStock = medicines.filter((m) => m.status === 'low_stock' || m.status === 'out_of_stock').length;
  const expired = medicines.filter((m) => m.status === 'expired').length;
  const totalStock = medicines.reduce((s, m) => s + m.quantity, 0);
  const totalValue = medicines.reduce((s, m) => s + m.quantity * m.mrp, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Pharmacy Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Medicine inventory, stock tracking, and expiry management</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Medicine
        </button>
      </div>

      {/* Alerts */}
      {(lowStock > 0 || expired > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lowStock > 0 && (
            <div className="flex items-center gap-3 p-4 bg-warning-50 dark:bg-warning-500/10 border border-warning-200 dark:border-warning-500/20 rounded-xl">
              <ExclamationTriangleIcon className="w-5 h-5 text-warning-600" />
              <div>
                <div className="text-sm font-semibold text-warning-600">{lowStock} medicines low on stock</div>
                <div className="text-xs text-warning-500">Reorder soon to avoid stockouts</div>
              </div>
            </div>
          )}
          {expired > 0 && (
            <div className="flex items-center gap-3 p-4 bg-danger-50 dark:bg-danger-500/10 border border-danger-200 dark:border-danger-500/20 rounded-xl">
              <ExclamationTriangleIcon className="w-5 h-5 text-danger-600" />
              <div>
                <div className="text-sm font-semibold text-danger-600">{expired} medicines expired</div>
                <div className="text-xs text-danger-500">Remove from inventory immediately</div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Medicines', value: medicines.length, color: 'text-primary-600' },
          { label: 'Total Stock', value: totalStock.toLocaleString(), color: 'text-blue-600' },
          { label: 'Stock Value', value: `₹${(totalValue / 1000).toFixed(0)}K`, color: 'text-success-600' },
          { label: 'Low/Out of Stock', value: lowStock, color: 'text-warning-600' },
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
            placeholder="Search medicines..." />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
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
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Medicine</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Batch</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Qty</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">MRP</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Expiry</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Supplier</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-[var(--text-primary)]">{m.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{m.genericName}</div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{m.category}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] font-mono text-xs">{m.batchNumber}</td>
                  <td className="px-5 py-3.5">
                    <span className={`font-medium ${m.quantity <= m.reorderLevel ? 'text-danger-600' : 'text-[var(--text-secondary)]'}`}>{m.quantity}</span>
                    <span className="text-xs text-[var(--text-muted)] ml-1">/ {m.reorderLevel}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">₹{m.mrp}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{m.expiryDate}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${statusColors[m.status]}`}>{m.status.replace('_', ' ')}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{m.supplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
