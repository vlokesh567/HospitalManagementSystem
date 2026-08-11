import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ClockIcon } from '@heroicons/react/24/outline';
import { employees } from '@/data/dummy';

const nurses = employees.filter((e) => e.role === 'Nurse');
const allNurses = [
  ...nurses,
  { id: '9', employeeId: 'EMP-009', name: 'Asha Kumari', role: 'Senior Nurse', department: 'ICU', phone: '+91 98001 43218', email: 'asha@citygeneral.in', joiningDate: '2021-05-10', salary: 38000, status: 'active' as const, attendance: 93 },
  { id: '10', employeeId: 'EMP-010', name: 'Lakshmi Devi', role: 'Nurse', department: 'Maternity', phone: '+91 98001 43219', email: 'lakshmi@citygeneral.in', joiningDate: '2022-08-15', salary: 33000, status: 'active' as const, attendance: 90 },
  { id: '11', employeeId: 'EMP-011', name: 'Rekha Sharma', role: 'Nurse', department: 'Pediatrics', phone: '+91 98001 43220', email: 'rekha@citygeneral.in', joiningDate: '2023-02-01', salary: 31000, status: 'on_leave' as const, attendance: 85 },
  { id: '12', employeeId: 'EMP-012', name: 'Sarojini Naidu', role: 'Head Nurse', department: 'General Ward A', phone: '+91 98001 43221', email: 'sarojini@citygeneral.in', joiningDate: '2020-01-15', salary: 42000, status: 'active' as const, attendance: 96 },
];

const shifts = ['Morning (6AM-2PM)', 'Afternoon (2PM-10PM)', 'Night (10PM-6AM)'];

export default function Nurses() {
  const [search, setSearch] = useState('');
  const filtered = allNurses.filter((n) => n.name.toLowerCase().includes(search.toLowerCase()) || n.department.toLowerCase().includes(search.toLowerCase()));
  const activeCount = allNurses.filter((n) => n.status === 'active').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Nurse Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Nurse profiles, shifts, and patient assignments</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Nurse
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Nurses', value: allNurses.length, color: 'text-primary-600' },
          { label: 'Active', value: activeCount, color: 'text-success-600' },
          { label: 'On Leave', value: allNurses.length - activeCount, color: 'text-warning-600' },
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
          placeholder="Search nurses by name or department..." />
      </div>

      {/* Shift Overview */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Today&apos;s Shift Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {shifts.map((shift, i) => (
            <div key={shift} className="p-3 rounded-lg bg-[var(--bg-tertiary)]">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="w-4 h-4 text-primary-600" />
                <span className="text-xs font-medium text-[var(--text-secondary)]">{shift}</span>
              </div>
              <div className="text-xl font-bold text-[var(--text-primary)]">{[4, 3, 3][i]}</div>
              <div className="text-xs text-[var(--text-muted)]">nurses on duty</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Nurse</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Employee ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Department</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Attendance</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((n) => (
                <tr key={n.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                        <span className="text-pink-600 font-semibold text-xs">{n.name.split(' ').map((w) => w[0]).join('')}</span>
                      </div>
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">{n.name}</div>
                        <div className="text-xs text-[var(--text-muted)]">{n.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] font-mono text-xs">{n.employeeId}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{n.department}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{n.role}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                        <div className="h-full bg-success-500 rounded-full" style={{ width: `${n.attendance}%` }} />
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">{n.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                      n.status === 'active' ? 'bg-success-50 text-success-600' : 'bg-warning-50 text-warning-600'
                    }`}>{n.status === 'active' ? 'On Duty' : 'On Leave'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
