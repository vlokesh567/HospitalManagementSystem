import { useState } from 'react';
import { MagnifyingGlassIcon, PlusIcon, ShieldCheckIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { insurances, claims } from '@/data/dummy';

const claimStatusColors: Record<string, string> = {
  submitted: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30',
  under_review: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10',
  approved: 'bg-success-50 text-success-600 dark:bg-success-500/10',
  rejected: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10',
  paid: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30',
};

export default function Insurance() {
  const [tab, setTab] = useState<'policies' | 'claims'>('policies');
  const [search, setSearch] = useState('');
  const filteredPolicies = insurances.filter((i) => i.patientName.toLowerCase().includes(search.toLowerCase()));
  const filteredClaims = claims.filter((c) => c.patientName.toLowerCase().includes(search.toLowerCase()));
  const totalCoverage = insurances.reduce((s, i) => s + i.coverageAmount, 0);
  const totalUsed = insurances.reduce((s, i) => s + i.usedAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Insurance Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Insurance providers, claims, approvals, and reimbursements</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <PlusIcon className="w-4 h-4" /> Add Policy
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Policies', value: insurances.length, color: 'text-primary-600' },
          { label: 'Total Coverage', value: `₹${(totalCoverage / 100000).toFixed(0)}L`, color: 'text-success-600' },
          { label: 'Used Amount', value: `₹${(totalUsed / 100000).toFixed(1)}L`, color: 'text-warning-600' },
          { label: 'Pending Claims', value: claims.filter((c) => c.status === 'submitted' || c.status === 'under_review').length, color: 'text-danger-600' },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl w-fit">
        {(['policies', 'claims'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${tab === t ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
            {t === 'policies' ? 'Policies' : 'Claims'}
          </button>
        ))}
      </div>

      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]"
          placeholder="Search by patient name..." />
      </div>

      {tab === 'policies' ? (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Provider</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Policy #</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Coverage</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Used</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Valid Until</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Claims</th>
                </tr>
              </thead>
              <tbody>
                {filteredPolicies.map((p) => (
                  <tr key={p.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <ShieldCheckIcon className="w-4 h-4 text-primary-600" />
                        <span className="font-medium text-[var(--text-primary)]">{p.providerName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{p.patientName}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">{p.policyNumber}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">₹{(p.coverageAmount / 100000).toFixed(0)}L</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                          <div className="h-full bg-primary-500 rounded-full" style={{ width: `${(p.usedAmount / p.coverageAmount) * 100}%` }} />
                        </div>
                        <span className="text-xs text-[var(--text-secondary)]">₹{(p.usedAmount / 100000).toFixed(1)}L</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{p.validUntil}</td>
                    <td className="px-5 py-3.5 text-[var(--text-secondary)]">{p.claimsCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Claim ID</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Patient</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Amount</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Submitted</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {filteredClaims.map((c) => (
                  <tr key={c.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-primary-600 font-medium">{c.id}</td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">{c.patientName}</td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">₹{c.amount.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs">{c.submittedDate}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${claimStatusColors[c.status]}`}>{c.status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] text-xs max-w-[200px] truncate">{c.remarks || '—'}</td>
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
