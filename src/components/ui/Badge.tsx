import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

const variants = {
  primary: 'bg-[#d3e3fd] text-[#062e6f] dark:bg-[#1a73e8]/20 dark:text-[#9ec0fa]',
  success: 'bg-[#e6f4ea] text-[#0d652d] dark:bg-[#1e8e3e]/20 dark:text-[#81c995]',
  warning: 'bg-[#fef7e0] text-[#c26200] dark:bg-[#f9ab00]/20 dark:text-[#fdd663]',
  danger: 'bg-[#fce8e6] text-[#a50e0e] dark:bg-[#d93025]/20 dark:text-[#f28b82]',
  info: 'bg-[#e8f0fe] text-[#062e6f] dark:bg-[#1a73e8]/20 dark:text-[#9ec0fa]',
  neutral: 'bg-[var(--md-surface-container-high)] text-[var(--md-on-surface-variant)]',
};

const dotColors = {
  primary: 'bg-[#1a73e8]',
  success: 'bg-[#1e8e3e]',
  warning: 'bg-[#f9ab00]',
  danger: 'bg-[#d93025]',
  info: 'bg-[#1a73e8]',
  neutral: 'bg-[var(--md-outline)]',
};

export default function Badge({ variant = 'primary', size = 'sm', dot, children, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full capitalize
      ${size === 'sm' ? 'px-3 py-0.5 text-[11px]' : 'px-4 py-1 text-xs'}
      ${variants[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}
