import { useState } from 'react';
import { MagnifyingGlassIcon, RectangleStackIcon } from '@heroicons/react/24/outline';
import { beds, wards } from '@/data/dummy';

const typeColors: Record<string, string> = {
  general: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
  semi_private: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30',
  private: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  icu: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
  emergency: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
};

const statusColors: Record<string, string> = {
  available: 'bg-success-50 text-success-600',
  occupied: 'bg-danger-50 text-danger-600',
  maintenance: 'bg-warning-50 text-warning-600',
  reserved: 'bg-primary-50 text-primary-600',
};

export default function Beds() {
  const [wardFilter, setWardFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = beds.filter((b) => {
    const matchWard = wardFilter === 'all' || b.ward === wardFilter;
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchWard && matchStatus;
  });

  const totalBeds = wards.reduce((s, w) => s + w.totalBeds, 0);
  const totalOccupied = wards.reduce((s, w) => s + w.occupiedBeds, 0);
  const occupancyRate = Math.round((totalOccupied / totalBeds) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Bed Management</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Track bed availability, ward occupancy, and room assignments</p>
      </div>

      {/* Ward Occupancy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {wards.map((w) => {
          const pct = Math.round((w.occupiedBeds / w.totalBeds) * 100);
          return (
            <div key={w.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{w.name}</h3>
                <span className="text-xs text-[var(--text-muted)]">{w.department}</span>
              </div>
              <div className="flex items-end justify-between mb-2">
                <div className="text-2xl font-bold text-[var(--text-primary)]">{w.occupiedBeds}/{w.totalBeds}</div>
                <span className={`text-xs font-semibold ${pct > 85 ? 'text-danger-600' : pct > 60 ? 'text-warning-600' : 'text-success-600'}`}>{pct}%</span>
              </div>
              <div className="w-full h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${pct > 85 ? 'bg-danger-500' : pct > 60 ? 'bg-warning-500' : 'bg-success-500'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Beds', value: totalBeds, color: 'text-primary-600' },
          { label: 'Occupied', value: totalOccupied, color: 'text-danger-600' },
          { label: 'Available', value: totalBeds - totalOccupied, color: 'text-success-600' },
          { label: 'Occupancy Rate', value: `${occupancyRate}%`, color: 'text-warning-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <select value={wardFilter} onChange={(e) => setWardFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Wards</option>
          {wards.map((w) => <option key={w.id} value={w.name}>{w.name}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
          <option value="maintenance">Maintenance</option>
        </select>
      </div>

      {/* Bed Grid */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Bed</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Ward</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Room</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Rate/Day</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 30).map((b) => (
                <tr key={b.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <RectangleStackIcon className="w-4 h-4 text-[var(--text-muted)]" />
                      <span className="font-medium text-[var(--text-primary)]">{b.bedNumber}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{b.ward}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{b.room}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${typeColors[b.type]}`}>{b.type.replace('_', ' ')}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${statusColors[b.status]}`}>{b.status}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{b.patientName || '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">₹{b.rate.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
