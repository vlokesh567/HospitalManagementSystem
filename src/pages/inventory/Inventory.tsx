import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ArchiveBoxIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { inventoryItems } from '@/data/dummy';

const statusColors: Record<string, string> = {
  in_stock: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  low_stock: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  out_of_stock: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const categories = [...new Set(inventoryItems.map((i) => i.category))];
  const filtered = inventoryItems.filter((i) => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === 'all' || i.category === catFilter;
    return matchSearch && matchCat;
  });

  const lowStock = inventoryItems.filter((i) => i.status === 'low_stock' || i.status === 'out_of_stock');
  const totalValue = inventoryItems.reduce((s, i) => s + i.quantity * i.unitPrice, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Inventory Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Medical supplies, consumables, equipment tracking, and vendor management</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Item
        </button>
      </div>

      {lowStock.length > 0 && (
        <div className="flex items-center gap-3 p-4 bg-warning-50 dark:bg-warning-500/10 border border-warning-200 dark:border-warning-500/20 rounded-xl">
          <ExclamationTriangleIcon className="w-5 h-5 text-warning-600" />
          <div>
            <div className="text-sm font-semibold text-warning-600">{lowStock.length} items need reorder</div>
            <div className="text-xs text-warning-500">{lowStock.map((i) => i.name).join(', ')}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Items', value: inventoryItems.length, color: 'text-primary-600' },
          { label: 'In Stock', value: inventoryItems.filter((i) => i.status === 'in_stock').length, color: 'text-success-600' },
          { label: 'Low Stock', value: lowStock.length, color: 'text-warning-600' },
          { label: 'Stock Value', value: `₹${(totalValue / 1000).toFixed(0)}K`, color: 'text-blue-600' },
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
            placeholder="Search inventory..." />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Item</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Quantity</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Unit Price</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Supplier</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Reorder Level</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Last Ordered</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <ArchiveBoxIcon className="w-4 h-4 text-[var(--text-muted)]" />
                      <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{item.category}</td>
                  <td className="px-5 py-3.5">
                    <span className={`font-medium ${item.quantity <= item.reorderLevel ? 'text-danger-600' : 'text-[var(--text-secondary)]'}`}>
                      {item.quantity} {item.unit}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">₹{item.unitPrice}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{item.supplier}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{item.reorderLevel} {item.unit}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[item.status]}`}>{item.status.replace('_', ' ')}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{item.lastOrdered}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
