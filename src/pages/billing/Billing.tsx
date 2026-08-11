import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, CurrencyRupeeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { bills } from '@/data/dummy';

const statusColors: Record<string, string> = {
  pending: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  partial: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  paid: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  overdue: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
  refunded: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
};

export default function Billing() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = bills.filter((b) => {
    const matchSearch = b.patientName.toLowerCase().includes(search.toLowerCase()) || b.billNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = bills.reduce((s, b) => s + b.paidAmount, 0);
  const totalDue = bills.reduce((s, b) => s + b.dueAmount, 0);
  const totalBilled = bills.reduce((s, b) => s + b.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Billing Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Invoices, payments, GST support, and financial tracking</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Create Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Billed', value: `₹${(totalBilled / 1000).toFixed(1)}K`, color: 'text-primary-600' },
          { label: 'Collected', value: `₹${(totalRevenue / 1000).toFixed(1)}K`, color: 'text-success-600' },
          { label: 'Pending Dues', value: `₹${(totalDue / 1000).toFixed(1)}K`, color: 'text-danger-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
            <div className="flex items-center gap-3">
              <CurrencyRupeeIcon className={`w-8 h-8 ${s.color}`} />
              <div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
            placeholder="Search by patient or invoice number..." />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="partial">Partial</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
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
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Invoice</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Items</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Total</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Paid</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Due</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-primary-600 font-medium">{b.billNumber}</td>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{b.patientName}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{b.items.length} items</td>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">₹{b.total.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-success-600 text-xs">₹{b.paidAmount.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-danger-600 text-xs">₹{b.dueAmount.toLocaleString()}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[b.status]}`}>{b.status}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{b.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
