import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, CheckCircleIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const consultations = [
  { id: '1', patientName: 'Rahul Verma', doctorName: 'Dr. Priya Sharma', department: 'Cardiology', vitals: { bp: '140/90', pulse: 82, temp: '98.6°F', weight: '78kg' }, diagnosis: 'Stable Angina', prescription: 'Tab. Aspirin 75mg, Tab. Atorvastatin 10mg', status: 'completed', date: '2025-06-17', time: '09:00' },
  { id: '2', patientName: 'Aisha Khan', doctorName: 'Dr. Kavita Nair', department: 'General Medicine', vitals: { bp: '120/80', pulse: 72, temp: '98.4°F', weight: '62kg' }, diagnosis: 'Type 2 Diabetes - Controlled', prescription: 'Tab. Metformin 500mg BD', status: 'completed', date: '2025-06-17', time: '10:00' },
  { id: '3', patientName: 'Suresh Menon', doctorName: 'Dr. Priya Sharma', department: 'Cardiology', vitals: { bp: '130/85', pulse: 76, temp: '98.8°F', weight: '72kg' }, diagnosis: 'Post-CABG Follow-up', prescription: 'Continue current medications', status: 'in_progress', date: '2025-06-17', time: '11:00' },
  { id: '4', patientName: 'Priyanka Joshi', doctorName: 'Dr. Arjun Mehta', department: 'Dermatology', vitals: {}, diagnosis: '', prescription: '', status: 'scheduled', date: '2025-06-17', time: '14:00' },
  { id: '5', patientName: 'Ravi Shankar', doctorName: 'Dr. Meera Singh', department: 'Pediatrics', vitals: {}, diagnosis: '', prescription: '', status: 'scheduled', date: '2025-06-17', time: '15:00' },
  { id: '6', patientName: 'Fatima Begum', doctorName: 'Dr. Anjali Desai', department: 'Gynecology', vitals: { bp: '110/70', pulse: 68, temp: '98.2°F', weight: '58kg' }, diagnosis: 'Routine Check-up', prescription: 'Iron supplements', status: 'completed', date: '2025-06-17', time: '10:30' },
];

const statusColors: Record<string, string> = {
  completed: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  in_progress: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  scheduled: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
};

export default function OPD() {
  const [search, setSearch] = useState('');
  const filtered = consultations.filter((c) => c.patientName.toLowerCase().includes(search.toLowerCase()));
  const activeCount = consultations.filter((c) => c.status === 'in_progress').length;
  const completedCount = consultations.filter((c) => c.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">OPD Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Outpatient department consultations and workflow</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> New Consultation
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active Consultations', value: activeCount, color: 'text-warning-600', icon: ClockIcon },
          { label: 'Completed Today', value: completedCount, color: 'text-success-600', icon: CheckCircleIcon },
          { label: 'Pending', value: consultations.length - activeCount - completedCount, color: 'text-primary-600', icon: ExclamationTriangleIcon },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className="flex items-center gap-3">
              <s.icon className={`w-8 h-8 ${s.color}`} />
              <div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-[var(--text-muted)]">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
          placeholder="Search patients..." />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-sm">{c.patientName.split(' ').map((w) => w[0]).join('')}</span>
                </div>
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">{c.patientName}</div>
                  <div className="text-sm text-[var(--text-muted)]">{c.doctorName} · {c.department}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{c.date} · {c.time}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 lg:gap-8">
                {c.status !== 'scheduled' && (
                  <div className="text-sm">
                    <span className="text-xs font-medium text-[var(--text-muted)] uppercase">Vitals</span>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs">BP: <b>{c.vitals.bp}</b></span>
                      <span className="text-xs">Pulse: <b>{c.vitals.pulse}</b></span>
                      <span className="text-xs">Temp: <b>{c.vitals.temp}</b></span>
                    </div>
                  </div>
                )}
                <div className="text-sm max-w-xs">
                  <span className="text-xs font-medium text-[var(--text-muted)] uppercase">Diagnosis</span>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{c.diagnosis || 'Pending consultation'}</div>
                </div>
                <div className="text-sm max-w-xs">
                  <span className="text-xs font-medium text-[var(--text-muted)] uppercase">Prescription</span>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{c.prescription || '—'}</div>
                </div>
              </div>

              <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColors[c.status]}`}>{c.status.replace('_', ' ')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
