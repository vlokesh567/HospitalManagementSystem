import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, UsersIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';
import { departments } from '@/data/dummy';

export default function Departments() {
  const [search, setSearch] = useState('');
  const filtered = departments.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()));
  const totalDoctors = departments.reduce((s, d) => s + d.doctorCount, 0);
  const totalNurses = departments.reduce((s, d) => s + d.nurseCount, 0);
  const totalRevenue = departments.reduce((s, d) => s + d.revenue, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Departments</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage hospital departments, staff, and analytics</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Doctors', value: totalDoctors, color: 'text-primary-600' },
          { label: 'Total Nurses', value: totalNurses, color: 'text-pink-600' },
          { label: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(1)}L`, color: 'text-success-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
          placeholder="Search departments..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((d) => (
          <div key={d.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-[var(--text-primary)]">{d.name}</h3>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-success-50 text-success-600 dark:bg-success-500/10 capitalize">{d.status}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mb-4">{d.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <UsersIcon className="w-4 h-4 text-primary-600" />
                <div>
                  <div className="text-[var(--text-secondary)] font-medium">{d.doctorCount} Doctors</div>
                  <div className="text-[var(--text-muted)] text-xs">{d.nurseCount} Nurses</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CurrencyRupeeIcon className="w-4 h-4 text-success-600" />
                <div>
                  <div className="text-[var(--text-secondary)] font-medium">₹{(d.revenue / 100000).toFixed(1)}L</div>
                  <div className="text-[var(--text-muted)] text-xs">Revenue</div>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
              <div className="text-xs text-[var(--text-muted)]">Head: <span className="text-[var(--text-secondary)] font-medium">{d.head}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
