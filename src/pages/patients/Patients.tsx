import { useState, useMemo } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ArrowDownTrayIcon, EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { patients } from '@/data/dummy';
import type { Patient } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import { useToast } from '@/contexts/ToastContext';

export default function Patients() {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Patient | null>(null);
  const [showEdit, setShowEdit] = useState<Patient | null>(null);
  const [showDelete, setShowDelete] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.patientId.toLowerCase().includes(search.toLowerCase()) || (p.phone && p.phone.includes(search));
    const matchFilter = filter === 'all' || p.gender === filter;
    return matchSearch && matchFilter;
  }), [search, filter]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowAdd(false); setShowEdit(null); addToast('Patient saved successfully!', 'success'); }, 800);
  };

  const handleDelete = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowDelete(null); addToast('Patient deleted successfully.', 'success'); }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Patient Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Manage patient records, medical history, and documents</p>
        </div>
        <Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>Register Patient</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Patients', value: patients.length, variant: 'primary' as const },
          { label: 'Male', value: patients.filter((p) => p.gender === 'male').length, variant: 'info' as const },
          { label: 'Female', value: patients.filter((p) => p.gender === 'female').length, variant: 'primary' as const },
          { label: 'With Insurance', value: patients.filter((p) => p.insuranceProvider).length, variant: 'success' as const },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <Badge variant={s.variant} size="md" dot>{s.value} {s.label}</Badge>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            name="patient-search"
            id="patient-search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all"
            placeholder="Search by name, ID, or phone..."
          />
        </div>
        <select
          value={filter}
          onChange={(e) => { setFilter(e.target.value); setPage(1); }}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-primary-500/30"
        >
          <option value="all">All Genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <Button variant="secondary" icon={<ArrowDownTrayIcon className="w-4 h-4" />} onClick={() => addToast('Export started. File will download shortly.', 'info')}>Export</Button>
      </div>

      {/* Table */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                {['Patient', 'ID', 'Age/Gender', 'Blood', 'Phone', 'Insurance', 'Last Visit', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((p) => (
                <tr key={p.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors duration-150">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-sm">
                        <span className="text-white font-semibold text-xs">{p.name.split(' ').map((w) => w[0]).join('')}</span>
                      </div>
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">{p.name}</div>
                        <div className="text-xs text-[var(--text-muted)]">{p.email || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] font-mono text-xs">{p.patientId}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{p.age} / {p.gender === 'male' ? 'M' : 'F'}</td>
                  <td className="px-5 py-3.5"><Badge variant="danger" dot>{p.bloodGroup || '—'}</Badge></td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] text-xs">{p.phone}</td>
                  <td className="px-5 py-3.5 text-xs">{p.insuranceProvider ? <Badge variant="success">{p.insuranceProvider}</Badge> : <span className="text-[var(--text-muted)]">—</span>}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{p.lastVisit || '—'}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setShowView(p)} className="p-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/30 text-[var(--text-muted)] hover:text-primary-600 transition-colors"><EyeIcon className="w-4 h-4" /></button>
                      <button onClick={() => setShowEdit(p)} className="p-1.5 rounded-lg hover:bg-warning-50 dark:hover:bg-warning-500/10 text-[var(--text-muted)] hover:text-warning-600 transition-colors"><PencilIcon className="w-4 h-4" /></button>
                      <button onClick={() => setShowDelete(p)} className="p-1.5 rounded-lg hover:bg-danger-50 dark:hover:bg-danger-500/10 text-[var(--text-muted)] hover:text-danger-600 transition-colors"><TrashIcon className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={8} className="px-5 py-12 text-center text-[var(--text-muted)]">No patients found matching your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length}
            onPageChange={setPage} itemsPerPage={perPage} onItemsPerPageChange={(n) => { setPerPage(n); setPage(1); }} />
        )}
      </div>

      {/* Add Patient Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Register New Patient" size="lg"
        footer={<><Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button><Button loading={loading} onClick={handleSave}>Save Patient</Button></>}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Full Name', placeholder: 'Enter patient name', type: 'text' },
            { label: 'Phone', placeholder: '+91 XXXXX XXXXX', type: 'tel' },
            { label: 'Email', placeholder: 'email@example.com', type: 'email' },
            { label: 'Age', placeholder: '25', type: 'number' },
            { label: 'Blood Group', placeholder: 'B+', type: 'text' },
            { label: 'Address', placeholder: 'Enter full address', type: 'text', full: true },
          ].map((f) => (
            <div key={f.label} className={f.full ? 'sm:col-span-2' : ''}>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{f.label}</label>
              <input name={f.label.toLowerCase().replace(/\s/g, '-')} type={f.type} placeholder={f.placeholder}
                className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)] placeholder:text-[var(--text-muted)]" />
            </div>
          ))}
        </div>
      </Modal>

      {/* View Patient Modal */}
      <Modal open={!!showView} onClose={() => setShowView(null)} title="Patient Details" size="lg">
        {showView && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-[var(--bg-tertiary)] rounded-xl">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow">
                <span className="text-white font-bold text-lg">{showView.name.split(' ').map((w) => w[0]).join('')}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{showView.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{showView.patientId} · {showView.age} / {showView.gender} · {showView.bloodGroup}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-[var(--text-muted)]">Phone:</span> <span className="text-[var(--text-primary)]">{showView.phone}</span></div>
              <div><span className="text-[var(--text-muted)]">Email:</span> <span className="text-[var(--text-primary)]">{showView.email || '—'}</span></div>
              <div className="col-span-2"><span className="text-[var(--text-muted)]">Address:</span> <span className="text-[var(--text-primary)]">{showView.address}</span></div>
              {showView.allergies && showView.allergies.length > 0 && (
                <div className="col-span-2"><span className="text-[var(--text-muted)]">Allergies:</span> <span className="text-danger-600">{showView.allergies.join(', ')}</span></div>
              )}
              {showView.chronicDiseases && showView.chronicDiseases.length > 0 && (
                <div className="col-span-2"><span className="text-[var(--text-muted)]">Chronic Diseases:</span> <span className="text-warning-600">{showView.chronicDiseases.join(', ')}</span></div>
              )}
              <div><span className="text-[var(--text-muted)]">Emergency Contact:</span> <span className="text-[var(--text-primary)]">{showView.emergencyContact.name} ({showView.emergencyContact.relation})</span></div>
              <div><span className="text-[var(--text-muted)]">Emergency Phone:</span> <span className="text-[var(--text-primary)]">{showView.emergencyContact.phone}</span></div>
              {showView.insuranceProvider && <div><span className="text-[var(--text-muted)]">Insurance:</span> <span className="text-[var(--text-primary)]">{showView.insuranceProvider} ({showView.insurancePolicyNumber})</span></div>}
              <div><span className="text-[var(--text-muted)]">Registered:</span> <span className="text-[var(--text-primary)]">{showView.registrationDate}</span></div>
              <div><span className="text-[var(--text-muted)]">Last Visit:</span> <span className="text-[var(--text-primary)]">{showView.lastVisit || '—'}</span></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Patient Modal */}
      <Modal key={showEdit?.id || 'edit'} open={!!showEdit} onClose={() => setShowEdit(null)} title="Edit Patient" size="lg"
        footer={<><Button variant="secondary" onClick={() => setShowEdit(null)}>Cancel</Button><Button loading={loading} onClick={handleSave}>Update Patient</Button></>}>
        {showEdit && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Full Name</label><input defaultValue={showEdit.name} className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" /></div>
            <div><label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Phone</label><input defaultValue={showEdit.phone} className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" /></div>
            <div><label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Email</label><input defaultValue={showEdit.email || ''} className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" /></div>
            <div><label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Address</label><input defaultValue={showEdit.address} className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" /></div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="Delete Patient"
        footer={<><Button variant="secondary" onClick={() => setShowDelete(null)}>Cancel</Button><Button variant="danger" loading={loading} onClick={handleDelete}>Delete Patient</Button></>}>
        <p className="text-sm text-[var(--text-secondary)]">
          Are you sure you want to delete <strong>{showDelete?.name}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
