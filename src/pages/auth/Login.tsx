import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm">
            <span className="text-white font-bold text-2xl">H+</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Hospital Management<br />System</h1>
          <p className="text-primary-100 text-lg leading-relaxed max-w-md">
            A complete SaaS platform for clinics, hospitals, and healthcare providers. Manage patients, billing, pharmacy, labs, and more — all in one place.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { num: '12,450+', label: 'Patients' },
              { num: '85+', label: 'Doctors' },
              { num: '99.9%', label: 'Uptime' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white">{s.num}</div>
                <div className="text-sm text-primary-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold">H+</span>
            </div>
            <span className="font-bold text-xl text-[var(--text-primary)]">HMS Pro</span>
          </div>

          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Welcome back</h2>
          <p className="text-[var(--text-muted)] mt-1 mb-8">Sign in to your account to continue</p>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Email address</label>
              <input
                type="email"
                defaultValue="rajesh@citygeneral.in"
                className="w-full px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
                  text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="password123"
                  className="w-full px-4 py-2.5 pr-10 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl
                    focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
                    text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                >
                  {showPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-[var(--border-color)] text-primary-600 focus:ring-primary-500" />
                <span className="text-sm text-[var(--text-secondary)]">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm font-medium text-primary-600 hover:text-primary-700">
                Forgot password?
              </Link>
            </div>

            <Link
              to="/"
              className="w-full py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl
                transition-colors flex items-center justify-center"
            >
              Sign In
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
