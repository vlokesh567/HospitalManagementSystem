import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { surgeries } from '@/data/dummy';

const statusColors: Record<string, string> = {
  scheduled: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  in_progress: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  completed: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  cancelled: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

const otRooms = [
  { id: 'OT-1', name: 'Operation Theatre 1', status: 'in_use', currentSurgery: 'Carotid Endarterectomy', surgeon: 'Dr. Sneha Reddy', startTime: '14:00' },
  { id: 'OT-2', name: 'Operation Theatre 2', status: 'available', currentSurgery: null, surgeon: null, startTime: null },
  { id: 'OT-3', name: 'Operation Theatre 3', status: 'completed', currentSurgery: 'Laparoscopic Cholecystectomy', surgeon: 'Dr. Anjali Desai', startTime: '09:00' },
];

const otStatusColors: Record<string, string> = {
  available: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  in_use: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  completed: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
  maintenance: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

export default function OperationTheatre() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Operation Theatre</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Surgery scheduling, OT allocation, and procedure tracking</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Schedule Surgery
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total OTs', value: 3, color: 'text-primary-600' },
          { label: 'In Use', value: otRooms.filter((o) => o.status === 'in_use').length, color: 'text-warning-600' },
          { label: 'Available', value: otRooms.filter((o) => o.status === 'available').length, color: 'text-success-600' },
          { label: 'Surgeries Today', value: surgeries.length, color: 'text-blue-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* OT Room Status */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">OT Room Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otRooms.map((ot) => (
            <div key={ot.id} className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-[var(--text-primary)]">{ot.name}</h4>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${otStatusColors[ot.status]}`}>{ot.status.replace('_', ' ')}</span>
              </div>
              {ot.currentSurgery ? (
                <div className="text-sm text-[var(--text-secondary)]">
                  <div className="flex items-center gap-1 mt-2"><ClockIcon className="w-3.5 h-3.5" /> {ot.startTime}</div>
                  <div className="mt-1 font-medium">{ot.currentSurgery}</div>
                  <div className="text-xs text-[var(--text-muted)]">{ot.surgeon}</div>
                </div>
              ) : (
                <div className="text-sm text-[var(--text-muted)] mt-2">No surgeries scheduled</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Surgery Schedule */}
      <div>
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Surgery Schedule</h3>
        <div className="space-y-3">
          {surgeries.map((s) => (
            <div key={s.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
                    <span className="text-primary-600 font-bold text-xs">{s.otNumber}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{s.procedureName}</div>
                    <div className="text-sm text-[var(--text-muted)]">{s.patientName} · {s.doctorName}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-[var(--text-secondary)]">{s.scheduledDate} at {s.scheduledTime}</span>
                  <span className="text-[var(--text-muted)]">{s.duration}</span>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[s.status]}`}>{s.status.replace('_', ' ')}</span>
                </div>
              </div>
              {s.postOpNotes && (
                <div className="mt-3 pt-3 border-t border-[var(--border-color)] text-sm">
                  <span className="text-xs text-[var(--text-muted)]">Post-Op Notes: </span>
                  <span className="text-[var(--text-secondary)]">{s.postOpNotes}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
