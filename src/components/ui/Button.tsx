import { type ButtonHTMLAttributes, type ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outlined' | 'tonal' | 'text' | 'danger' | 'success' | 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  loading?: boolean;
}

const variants: Record<string, string> = {
  filled: 'bg-[#1a73e8] hover:bg-[#1557b0] active:bg-[#0d47a1] text-white shadow-[var(--md-shadow)] hover:shadow-[var(--md-shadow-1)]',
  outlined: 'bg-transparent border-2 border-[var(--md-outline)] text-[#1a73e8] hover:bg-[#1a73e8]/8 active:bg-[#1a73e8]/12',
  tonal: 'bg-[#d3e3fd] text-[#062e6f] hover:bg-[#c2d9fc] active:bg-[#9ec0fa] shadow-none',
  text: 'bg-transparent text-[#1a73e8] hover:bg-[#1a73e8]/8 active:bg-[#1a73e8]/12 shadow-none',
  danger: 'bg-[#d93025] hover:bg-[#c5221f] active:bg-[#a50e0e] text-white shadow-[var(--md-shadow)]',
  success: 'bg-[#1e8e3e] hover:bg-[#137333] active:bg-[#0d652d] text-white shadow-[var(--md-shadow)]',
  primary: 'bg-[#1a73e8] hover:bg-[#1557b0] active:bg-[#0d47a1] text-white shadow-[var(--md-shadow)] hover:shadow-[var(--md-shadow-1)]',
  secondary: 'bg-transparent border-2 border-[var(--md-outline)] text-[#1a73e8] hover:bg-[#1a73e8]/8 active:bg-[#1a73e8]/12',
  ghost: 'bg-transparent text-[var(--md-on-surface-variant)] hover:bg-black/8 active:bg-black/12 shadow-none',
};

const sizes = {
  sm: 'px-4 py-2 text-xs gap-1.5 rounded-full',
  md: 'px-6 py-2.5 text-sm gap-2 rounded-full',
  lg: 'px-8 py-3 text-sm gap-2 rounded-full',
};

export default function Button({ variant = 'filled', size = 'md', icon, loading, children, className = '', disabled, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]
        disabled:opacity-38 disabled:cursor-not-allowed
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]
        ${variants[variant] || variants.filled} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
      ) : icon ? <span className="flex-shrink-0">{icon}</span> : null}
      {children}
    </button>
  );
}
