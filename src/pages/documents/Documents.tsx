import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, DocumentTextIcon, ArrowDownTrayIcon, EyeIcon } from '@heroicons/react/24/outline';
import { documents } from '@/data/dummy';

const typeColors: Record<string, string> = {
  prescription: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  report: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  insurance: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
  consent: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  other: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
};

export default function Documents() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const filtered = documents.filter((d) => {
    const matchSearch = d.patientName.toLowerCase().includes(search.toLowerCase()) || d.name.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || d.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Document Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Prescriptions, reports, insurance documents, and consent forms</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Upload Document
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Documents', value: documents.length, color: 'text-primary-600' },
          { label: 'Reports', value: documents.filter((d) => d.type === 'report').length, color: 'text-success-600' },
          { label: 'Prescriptions', value: documents.filter((d) => d.type === 'prescription').length, color: 'text-blue-600' },
          { label: 'Insurance', value: documents.filter((d) => d.type === 'insurance').length, color: 'text-warning-600' },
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
            placeholder="Search documents..." />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[var(--text-secondary)] focus:outline-none">
          <option value="all">All Types</option>
          <option value="prescription">Prescriptions</option>
          <option value="report">Reports</option>
          <option value="insurance">Insurance</option>
          <option value="consent">Consent Forms</option>
        </select>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Document</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Uploaded By</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Size</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <DocumentTextIcon className="w-5 h-5 text-primary-600" />
                      <span className="font-medium text-[var(--text-primary)]">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{d.patientName}</td>
                  <td className="px-5 py-3.5"><span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${typeColors[d.type]}`}>{d.type}</span></td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{d.uploadedBy}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{d.uploadedAt}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{d.fileSize}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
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
    </div>
  );
}
