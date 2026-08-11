import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, CalendarDaysIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { appointments } from '@/data/dummy';

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  scheduled: { bg: 'bg-primary-50 dark:bg-primary-900/30', text: 'text-primary-600', icon: ClockIcon },
  confirmed: { bg: 'bg-success-50 dark:bg-success-500/10', text: 'text-success-600', icon: CheckCircleIcon },
  in_progress: { bg: 'bg-warning-50 dark:bg-warning-500/10', text: 'text-warning-600', icon: ClockIcon },
  completed: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600', icon: CheckCircleIcon },
  cancelled: { bg: 'bg-danger-50 dark:bg-danger-500/10', text: 'text-danger-600', icon: XCircleIcon },
  no_show: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600', icon: XCircleIcon },
};

export default function Appointments() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = appointments.filter((a) => {
    const matchSearch = a.patientName.toLowerCase().includes(search.toLowerCase()) || a.doctorName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const todayCount = appointments.filter((a) => a.date === '2025-06-17').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const cancelledCount = appointments.filter((a) => a.status === 'cancelled').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Appointments</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Schedule, manage, and track patient appointments</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Book Appointment
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: appointments.length, color: 'text-primary-600', bg: 'bg-primary-50 dark:bg-primary-900/20' },
          { label: 'Today', value: todayCount, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Completed', value: completedCount, color: 'text-success-600', bg: 'bg-success-50 dark:bg-success-500/10' },
          { label: 'Cancelled', value: cancelledCount, color: 'text-danger-600', bg: 'bg-danger-50 dark:bg-danger-500/10' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} border border-[var(--border-color)] rounded-xl p-4`}>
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
            placeholder="Search by patient or doctor name..." />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="confirmed">Confirmed</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Doctor</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Department</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Date & Time</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Reason</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => {
                const st = statusConfig[a.status] || statusConfig.scheduled;
                const Icon = st.icon;
                return (
                  <tr key={a.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{a.patientName}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{a.doctorName}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{a.department}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                        <CalendarDaysIcon className="w-3.5 h-3.5" />
                        <span className="text-xs">{a.date}</span>
                        <span className="text-[var(--text-muted)]">·</span>
                        <ClockIcon className="w-3.5 h-3.5" />
                        <span className="text-xs">{a.time}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] capitalize">{a.type.replace('_', ' ')}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${st.bg} ${st.text} capitalize`}>
                        <Icon className="w-3 h-3" /> {a.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs max-w-[200px] truncate">{a.reason}</td>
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
