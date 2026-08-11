import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, RectangleStackIcon, ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const admissions = [
  { id: '1', patientName: 'Anand Krishnan', doctorName: 'Dr. Priya Sharma', department: 'Cardiology', ward: 'Cardiac ICU', bed: 'CICU-01', admissionDate: '2025-06-14', diagnosis: 'Post-CABG recovery', treatment: 'Cardiac monitoring, IV medications', status: 'active', days: 3, expectedDischarge: '2025-06-20' },
  { id: '2', patientName: 'Suresh Menon', doctorName: 'Dr. Amit Patel', department: 'Orthopedics', ward: 'Surgical Ward', bed: 'SW-012', admissionDate: '2025-06-15', diagnosis: 'Left knee replacement', treatment: 'Post-surgical physiotherapy', status: 'active', days: 2, expectedDischarge: '2025-06-22' },
  { id: '3', patientName: 'Ravi Shankar', doctorName: 'Dr. Sneha Reddy', department: 'Neurology', ward: 'General Ward A', bed: 'GWA-008', admissionDate: '2025-06-16', diagnosis: 'Migraine with aura', treatment: 'IV pain management, observation', status: 'active', days: 1, expectedDischarge: '2025-06-18' },
  { id: '4', patientName: 'Fatima Begum', doctorName: 'Dr. Anjali Desai', department: 'Gynecology', ward: 'Maternity Ward', bed: 'MW-005', admissionDate: '2025-06-13', diagnosis: 'Normal delivery', treatment: 'Post-natal care', status: 'discharged', days: 4, expectedDischarge: '2025-06-17' },
  { id: '5', patientName: 'Meena Devi', doctorName: 'Dr. Kavita Nair', department: 'General Medicine', ward: 'General Ward B', bed: 'GWB-015', admissionDate: '2025-06-17', diagnosis: 'Severe dehydration', treatment: 'IV fluids, electrolyte monitoring', status: 'active', days: 0, expectedDischarge: '2025-06-19' },
];

const statusColors: Record<string, string> = {
  active: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  discharged: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  transferred: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
};

export default function IPD() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = admissions.filter((a) => {
    const matchSearch = a.patientName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const activeCount = admissions.filter((a) => a.status === 'active').length;
  const dischargedCount = admissions.filter((a) => a.status === 'discharged').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">IPD Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">In-patient department admissions, transfers, and discharges</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> New Admission
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Admissions', value: activeCount, color: 'text-warning-600' },
          { label: 'Discharged Today', value: dischargedCount, color: 'text-success-600' },
          { label: 'Total Beds Occupied', value: '185/240', color: 'text-primary-600' },
          { label: 'Avg Stay', value: '3.2 days', color: 'text-[var(--text-primary)]' },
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
            placeholder="Search patients..." />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="discharged">Discharged</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((a) => (
          <div key={a.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center flex-shrink-0">
                  <RectangleStackIcon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">{a.patientName}</div>
                  <div className="text-sm text-[var(--text-muted)]">{a.doctorName} · {a.department}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Diagnosis: <span className="text-[var(--text-secondary)]">{a.diagnosis}</span></div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase font-medium">Ward / Bed</div>
                  <div className="text-[var(--text-secondary)] font-medium">{a.ward} / {a.bed}</div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase font-medium">Admission</div>
                  <div className="text-[var(--text-secondary)]">{a.admissionDate}</div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase font-medium">Days</div>
                  <div className="text-[var(--text-secondary)]">{a.days} days</div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] uppercase font-medium">Exp. Discharge</div>
                  <div className="text-[var(--text-secondary)]">{a.expectedDischarge}</div>
                </div>
              </div>

              <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColors[a.status]}`}>{a.status}</span>
            </div>
            <div className="mt-3 pt-3 border-t border-[var(--border-color)] text-sm">
              <span className="text-xs text-[var(--text-muted)]">Treatment: </span>
              <span className="text-[var(--text-secondary)]">{a.treatment}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
