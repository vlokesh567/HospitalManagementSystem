import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { SunIcon, MoonIcon, BellIcon, ShieldCheckIcon, BuildingOffice2Icon, UserIcon } from '@heroicons/react/24/outline';

export default function Settings() {
  const { isDark, toggle } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Settings</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">Hospital profile, notifications, security, and appearance preferences</p>
      </div>

      <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl w-fit">
        {(['profile', 'notifications', 'security', 'appearance'] as const).map((t) => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${activeTab === t ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 space-y-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2"><BuildingOffice2Icon className="w-4 h-4" /> Hospital Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Hospital Name', value: 'City General Hospital' },
              { label: 'Email', value: 'info@citygeneral.in' },
              { label: 'Phone', value: '+91 22 2345 6789' },
              { label: 'Address', value: '123 Medical Lane, Mumbai' },
              { label: 'City', value: 'Mumbai' },
              { label: 'State', value: 'Maharashtra' },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">{f.label}</label>
                <input defaultValue={f.value}
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" />
              </div>
            ))}
          </div>
          <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">Save Changes</button>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2"><BellIcon className="w-4 h-4" /> Notification Preferences</h3>
          {[
            { label: 'Email Notifications', desc: 'Receive appointment and payment reminders via email', enabled: true },
            { label: 'SMS Notifications', desc: 'Receive critical alerts via SMS', enabled: true },
            { label: 'WhatsApp Notifications', desc: 'Receive updates on WhatsApp', enabled: false },
            { label: 'Desktop Notifications', desc: 'Browser push notifications', enabled: true },
          ].map((n) => (
            <div key={n.label} className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-tertiary)]">
              <div>
                <div className="text-sm font-medium text-[var(--text-primary)]">{n.label}</div>
                <div className="text-xs text-[var(--text-muted)]">{n.desc}</div>
              </div>
              <label className="relative inline-flex cursor-pointer">
                <input type="checkbox" defaultChecked={n.enabled} className="sr-only peer" />
                <div className="w-10 h-5 bg-gray-200 dark:bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary-500/30 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-600" />
              </label>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'security' && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2"><ShieldCheckIcon className="w-4 h-4" /> Security Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Current Password</label>
              <input type="password" className="w-full max-w-md px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" placeholder="Enter current password" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">New Password</label>
              <input type="password" className="w-full max-w-md px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" placeholder="Enter new password" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">Confirm Password</label>
              <input type="password" className="w-full max-w-md px-3 py-2 text-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-[var(--text-primary)]" placeholder="Confirm new password" />
            </div>
            <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">Update Password</button>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Appearance</h3>
          <div className="p-4 rounded-lg bg-[var(--bg-tertiary)]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-[var(--text-primary)]">Dark Mode</div>
                <div className="text-xs text-[var(--text-muted)]">Toggle between light and dark theme</div>
              </div>
              <button onClick={toggle}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${isDark ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-white transition-transform ${isDark ? 'translate-x-6' : 'translate-x-1'}`}>
                  {isDark ? <MoonIcon className="w-3 h-3 text-primary-600" /> : <SunIcon className="w-3 h-3 text-warning-500" />}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
