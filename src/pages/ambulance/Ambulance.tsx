import { MagnifyingGlassIcon, PlusIcon, PhoneIcon, TruckIcon } from '@heroicons/react/24/outline';
import { ambulances } from '@/data/dummy';

const statusColors: Record<string, string> = {
  available: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  dispatched: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  maintenance: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
};

export default function Ambulance() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Ambulance Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Vehicle registry, driver management, and emergency dispatch</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Vehicle
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Vehicles', value: ambulances.length, color: 'text-primary-600' },
          { label: 'Available', value: ambulances.filter((a) => a.status === 'available').length, color: 'text-success-600' },
          { label: 'Dispatched', value: ambulances.filter((a) => a.status === 'dispatched').length, color: 'text-warning-600' },
          { label: 'In Maintenance', value: ambulances.filter((a) => a.status === 'maintenance').length, color: 'text-danger-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ambulances.map((a) => (
          <div key={a.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-danger-50 dark:bg-danger-500/10 flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-danger-600" />
                </div>
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">{a.vehicleNumber}</div>
                  <div className="text-sm text-[var(--text-muted)] capitalize">{a.type} Ambulance</div>
                </div>
              </div>
              <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[a.status]}`}>{a.status}</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-[var(--text-muted)]">Driver</div>
                <div className="text-[var(--text-secondary)] font-medium">{a.driverName}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-muted)]">Phone</div>
                <div className="text-[var(--text-secondary)] text-xs">{a.driverPhone}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-muted)]">Current Location</div>
                <div className="text-[var(--text-secondary)] text-xs">{a.currentLocation || '—'}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-muted)]">Last Trip</div>
                <div className="text-[var(--text-secondary)] text-xs">{a.lastTripDate || '—'}</div>
              </div>
            </div>

            {a.status === 'available' && (
              <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                <button className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium bg-danger-50 dark:bg-danger-500/10 text-danger-600 rounded-lg hover:bg-danger-100 dark:hover:bg-danger-500/20 transition-colors">
                  Emergency Dispatch
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
