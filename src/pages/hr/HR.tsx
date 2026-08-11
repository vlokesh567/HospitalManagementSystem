import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, UserGroupIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';
import { employees } from '@/data/dummy';

const statusColors: Record<string, string> = {
  active: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  on_leave: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  terminated: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

export default function HR() {
  const [search, setSearch] = useState('');
  const filtered = employees.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.department.toLowerCase().includes(search.toLowerCase()));
  const totalSalary = employees.reduce((s, e) => s + e.salary, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Human Resources</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Employee management, attendance, payroll, and leave tracking</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Employee
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Employees', value: employees.length, color: 'text-primary-600', icon: UserGroupIcon },
          { label: 'Active', value: employees.filter((e) => e.status === 'active').length, color: 'text-success-600' },
          { label: 'On Leave', value: employees.filter((e) => e.status === 'on_leave').length, color: 'text-warning-600' },
          { label: 'Monthly Payroll', value: `₹${(totalSalary / 1000).toFixed(0)}K`, color: 'text-danger-600', icon: CurrencyRupeeIcon },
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
          placeholder="Search employees..." />
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Employee</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Department</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Salary</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Attendance</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-xs">{e.name.split(' ').map((w) => w[0]).join('')}</span>
                      </div>
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">{e.name}</div>
                        <div className="text-xs text-[var(--text-muted)]">{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">{e.employeeId}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{e.role}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{e.department}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] font-medium">₹{e.salary.toLocaleString()}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${e.attendance >= 90 ? 'bg-success-500' : e.attendance >= 80 ? 'bg-warning-500' : 'bg-danger-500'}`} style={{ width: `${e.attendance}%` }} />
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">{e.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[e.status]}`}>{e.status.replace('_', ' ')}</span>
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
