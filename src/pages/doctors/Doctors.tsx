import { useState, useMemo } from 'react';
import { MagnifyingGlassIcon, PlusIcon, StarIcon, EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { doctors } from '@/data/dummy';
import type { Doctor } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import { useToast } from '@/contexts/ToastContext';

const statusVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  available: 'success',
  on_leave: 'warning',
  busy: 'danger',
};

export default function Doctors() {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(9);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Doctor | null>(null);
  const [showEdit, setShowEdit] = useState<Doctor | null>(null);
  const [showDelete, setShowDelete] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(false);

  const departments = [...new Set(doctors.map((d) => d.department))];
  const filtered = useMemo(() => doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || d.department === deptFilter;
    return matchSearch && matchDept;
  }), [search, deptFilter]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowAdd(false); setShowEdit(null); addToast('Doctor saved successfully!', 'success'); }, 800);
  };

  const handleDelete = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowDelete(null); addToast('Doctor removed successfully.', 'success'); }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Doctor Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Doctor profiles, schedules, and consultation fees</p>
        </div>
        <Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>Add Doctor</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: doctors.length, variant: 'primary' as const },
          { label: 'Available', value: doctors.filter((d) => d.status === 'available').length, variant: 'success' as const },
          { label: 'On Leave', value: doctors.filter((d) => d.status === 'on_leave').length, variant: 'warning' as const },
          { label: 'Busy', value: doctors.filter((d) => d.status === 'busy').length, variant: 'danger' as const },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-md transition-all duration-200">
            <Badge variant={s.variant} size="md" dot>{s.value} {s.label}</Badge>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input name="doctor-search" id="doctor-search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
            placeholder="Search doctors..." />
        </div>
        <select value={deptFilter} onChange={(e) => { setDeptFilter(e.target.value); setPage(1); }}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl">
          <button onClick={() => setViewMode('grid')} className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[var(--bg-secondary)] shadow-sm text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>Grid</button>
          <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[var(--bg-secondary)] shadow-sm text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>List</button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginated.map((doc) => (
            <div key={doc.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5 hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform">
                  <span className="text-white font-bold text-lg">{doc.name.split(' ').slice(1).map((w) => w[0]).join('')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[var(--text-primary)] truncate">{doc.name}</h3>
                    <Badge variant={statusVariant[doc.status]} dot>{doc.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">{doc.specialization}</p>
                  <p className="text-xs text-[var(--text-muted)]">{doc.department}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="p-2 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[10px] text-[var(--text-muted)] uppercase">Experience</div><div className="text-[var(--text-secondary)] font-medium">{doc.experience} yrs</div></div>
                <div className="p-2 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[10px] text-[var(--text-muted)] uppercase">Fee</div><div className="text-[var(--text-secondary)] font-medium">₹{doc.consultationFee}</div></div>
                <div className="p-2 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[10px] text-[var(--text-muted)] uppercase">Patients</div><div className="text-[var(--text-secondary)] font-medium">{doc.patientCount}</div></div>
                <div className="p-2 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[10px] text-[var(--text-muted)] uppercase">Rating</div><div className="flex items-center gap-1"><StarIcon className="w-3.5 h-3.5 text-warning-500 fill-warning-500" /><span className="text-[var(--text-secondary)] font-medium">{doc.rating}</span></div></div>
              </div>

              <div className="mt-3 pt-3 border-t border-[var(--border-color)] flex gap-1.5">
                <button onClick={() => setShowView(doc)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-600 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"><EyeIcon className="w-3.5 h-3.5" /> View</button>
                <button onClick={() => setShowEdit(doc)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-warning-50 dark:bg-warning-500/10 text-warning-600 rounded-lg hover:bg-warning-100 dark:hover:bg-warning-500/20 transition-colors"><PencilIcon className="w-3.5 h-3.5" /> Edit</button>
                <button onClick={() => setShowDelete(doc)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-danger-50 dark:bg-danger-500/10 text-danger-600 rounded-lg hover:bg-danger-100 dark:hover:bg-danger-500/20 transition-colors"><TrashIcon className="w-3.5 h-3.5" /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
              {['Doctor', 'Department', 'Fee', 'Patients', 'Rating', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {paginated.map((doc) => (
                <tr key={doc.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors">
                  <td className="px-5 py-3.5"><div className="font-medium text-[var(--text-primary)]">{doc.name}</div><div className="text-xs text-[var(--text-muted)]">{doc.specialization}</div></td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{doc.department}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">₹{doc.consultationFee}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{doc.patientCount}</td>
                  <td className="px-5 py-3.5"><span className="text-warning-500">★</span> {doc.rating}</td>
                  <td className="px-5 py-3.5"><Badge variant={statusVariant[doc.status]} dot>{doc.status.replace('_', ' ')}</Badge></td>
                  <td className="px-5 py-3.5"><div className="flex gap-1"><button onClick={() => setShowView(doc)} className="p-1.5 rounded-lg hover:bg-primary-50 text-[var(--text-muted)] hover:text-primary-600 transition-colors"><EyeIcon className="w-4 h-4" /></button><button onClick={() => setShowEdit(doc)} className="p-1.5 rounded-lg hover:bg-warning-50 text-[var(--text-muted)] hover:text-warning-600 transition-colors"><PencilIcon className="w-4 h-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > perPage && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length} onPageChange={setPage} itemsPerPage={perPage} onItemsPerPageChange={(n) => { setPerPage(n); setPage(1); }} />
        </div>
      )}

      {/* View Modal */}
      <Modal open={!!showView} onClose={() => setShowView(null)} title="Doctor Profile" size="lg">
        {showView && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-[var(--bg-tertiary)] rounded-xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">{showView.name.split(' ').slice(1).map((w) => w[0]).join('')}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{showView.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{showView.specialization} · {showView.department}</p>
                <p className="text-xs text-[var(--text-muted)]">{showView.qualification}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[var(--text-muted)] text-xs mb-1">Experience</div><div className="font-medium">{showView.experience} years</div></div>
              <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[var(--text-muted)] text-xs mb-1">Consultation Fee</div><div className="font-medium">₹{showView.consultationFee}</div></div>
              <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[var(--text-muted)] text-xs mb-1">Total Patients</div><div className="font-medium">{showView.patientCount}</div></div>
              <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]"><div className="text-[var(--text-muted)] text-xs mb-1">Rating</div><div className="font-medium flex items-center gap-1"><StarIcon className="w-4 h-4 text-warning-500 fill-warning-500" />{showView.rating}</div></div>
              <div className="col-span-2"><div className="text-[var(--text-muted)] text-xs mb-1">Available Days</div><div className="flex gap-1.5">{showView.availableDays.map((d) => <Badge key={d} variant="primary">{d}</Badge>)}</div></div>
              <div className="col-span-2"><div className="text-[var(--text-muted)] text-xs mb-1">Time Slots</div><div className="flex gap-1.5 flex-wrap">{showView.availableTimeSlots.map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</div></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Add/Edit Modal */}
      <Modal key={showEdit?.id || 'add'} open={showAdd || !!showEdit} onClose={() => { setShowAdd(false); setShowEdit(null); }} title={showEdit ? 'Edit Doctor' : 'Add New Doctor'} size="lg"
        footer={<><Button variant="secondary" onClick={() => { setShowAdd(false); setShowEdit(null); }}>Cancel</Button><Button loading={loading} onClick={handleSave}>{showEdit ? 'Update' : 'Save'} Doctor</Button></>}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Full Name', placeholder: 'Dr. Name', value: showEdit?.name || '' },
            { label: 'Specialization', placeholder: 'Cardiologist', value: showEdit?.specialization || '' },
            { label: 'Department', placeholder: 'Cardiology', value: showEdit?.department || '' },
            { label: 'Phone', placeholder: '+91 XXXXX XXXXX', value: showEdit?.phone || '' },
            { label: 'Email', placeholder: 'doctor@hospital.in', value: showEdit?.email || '' },
            { label: 'Qualification', placeholder: 'MD, DM', value: showEdit?.qualification || '' },
            { label: 'Experience (years)', placeholder: '10', value: showEdit?.experience?.toString() || '', type: 'number' },
            { label: 'Consultation Fee (₹)', placeholder: '1500', value: showEdit?.consultationFee?.toString() || '', type: 'number' },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{f.label}</label>
              <input defaultValue={f.value} placeholder={f.placeholder} type={f.type || 'text'}
                className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)] placeholder:text-[var(--text-muted)]" />
            </div>
          ))}
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="Remove Doctor"
        footer={<><Button variant="secondary" onClick={() => setShowDelete(null)}>Cancel</Button><Button variant="danger" loading={loading} onClick={handleDelete}>Remove Doctor</Button></>}>
        <p className="text-sm text-[var(--text-secondary)]">Remove <strong>{showDelete?.name}</strong> from the system? This action cannot be undone.</p>
      </Modal>
    </div>
  );
}
