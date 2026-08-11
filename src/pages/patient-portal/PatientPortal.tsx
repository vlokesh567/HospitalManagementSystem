import { useState } from 'react';
import { CalendarDaysIcon, DocumentTextIcon, CurrencyRupeeIcon, UserIcon, ArrowDownTrayIcon, EyeIcon } from '@heroicons/react/24/outline';

const myAppointments = [
  { id: '1', doctor: 'Dr. Priya Sharma', dept: 'Cardiology', date: '2025-06-20', time: '10:00 AM', status: 'upcoming' },
  { id: '2', doctor: 'Dr. Kavita Nair', dept: 'General Medicine', date: '2025-05-15', time: '11:00 AM', status: 'completed' },
  { id: '3', doctor: 'Dr. Arjun Mehta', dept: 'Dermatology', date: '2025-04-20', time: '02:00 PM', status: 'completed' },
];

const myPrescriptions = [
  { id: '1', doctor: 'Dr. Priya Sharma', date: '2025-06-10', medicines: ['Tab. Aspirin 75mg', 'Tab. Atorvastatin 10mg'], diagnosis: 'Stable Angina' },
  { id: '2', doctor: 'Dr. Kavita Nair', date: '2025-05-15', medicines: ['Tab. Metformin 500mg BD'], diagnosis: 'Type 2 Diabetes' },
];

const myBills = [
  { id: 'INV-001', date: '2025-06-10', amount: 2950, paid: 2950, status: 'paid' },
  { id: 'INV-002', date: '2025-05-15', amount: 1540, paid: 1540, status: 'paid' },
];

const statusColors: Record<string, string> = {
  upcoming: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  completed: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  paid: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  pending: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
};

export default function PatientPortal() {
  const [activeTab, setActiveTab] = useState('appointments');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Patient Portal</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Book appointments, download reports, view prescriptions and bills</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">RV</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Rahul Verma</h2>
            <p className="text-sm text-[var(--text-muted)]">Patient ID: P-2024-001 · Blood Group: B+</p>
            <p className="text-sm text-[var(--text-muted)]">+91 99001 10001 · rahul.verma@email.com</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl w-fit">
        {(['appointments', 'prescriptions', 'bills'] as const).map((t) => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${activeTab === t ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'appointments' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">My Appointments</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
              <CalendarDaysIcon className="w-4 h-4" /> Book New
            </button>
          </div>
          {myAppointments.map((a) => (
            <div key={a.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CalendarDaysIcon className="w-5 h-5 text-primary-600" />
                <div>
                  <div className="font-medium text-[var(--text-primary)]">{a.doctor}</div>
                  <div className="text-xs text-[var(--text-muted)]">{a.dept} · {a.date} at {a.time}</div>
                </div>
              </div>
              <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[a.status]}`}>{a.status}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">My Prescriptions</h3>
          {myPrescriptions.map((p) => (
            <div key={p.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-[var(--text-primary)]">{p.doctor}</div>
                <span className="text-xs text-[var(--text-muted)]">{p.date}</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mb-2">Diagnosis: {p.diagnosis}</div>
              <div className="flex flex-wrap gap-1.5">
                {p.medicines.map((m) => (
                  <span key={m} className="text-[10px] px-2 py-0.5 bg-primary-50 dark:bg-primary-900/30 text-primary-600 rounded-full">{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'bills' && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">My Bills</h3>
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Invoice</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Date</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Amount</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Paid</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {myBills.map((b) => (
                  <tr key={b.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)]">
                    <td className="px-5 py-3.5 font-mono text-xs text-primary-600">{b.id}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{b.date}</td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">₹{b.amount.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-success-600 text-xs">₹{b.paid.toLocaleString()}</td>
                    <td className="px-5 py-3.5"><span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[b.status]}`}>{b.status}</span></td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-muted)]"><EyeIcon className="w-4 h-4" /></button>
                        <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-muted)]"><ArrowDownTrayIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
