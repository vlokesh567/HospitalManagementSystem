import { Link } from 'react-router-dom';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-primary)]">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <span className="text-white font-bold">H+</span>
          </div>
          <span className="font-bold text-xl text-[var(--text-primary)]">HMS Pro</span>
        </div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Forgot password?</h2>
        <p className="text-[var(--text-muted)] mt-1 mb-8">Enter your email and we&apos;ll send you a reset link.</p>
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Email address</label>
            <div className="relative">
              <EnvelopeIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="email"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 text-[var(--text-primary)]"
                placeholder="Enter your email"
              />
            </div>
          </div>
          <button type="submit" className="w-full py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
            Send Reset Link
          </button>
          <Link to="/login" className="block text-center text-sm text-primary-600 hover:underline">Back to Sign In</Link>
        </form>
      </div>
    </div>
  );
}
