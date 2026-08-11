import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface ToastContextType {
  addToast: (message: string, type?: Toast['type']) => void;
}

const ToastContext = createContext<ToastContextType>({ addToast: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const removeToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const icons = {
    success: <CheckCircleIcon className="w-5 h-5 text-success-600" />,
    error: <XCircleIcon className="w-5 h-5 text-danger-600" />,
    warning: <ExclamationTriangleIcon className="w-5 h-5 text-warning-600" />,
    info: <InformationCircleIcon className="w-5 h-5 text-primary-600" />,
  };

  const bgColors = {
    success: 'border-success-200 dark:border-success-800',
    error: 'border-danger-200 dark:border-danger-800',
    warning: 'border-warning-200 dark:border-warning-800',
    info: 'border-primary-200 dark:border-primary-800',
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-20 right-4 z-[200] flex flex-col gap-2 w-80">
        {toasts.map((t) => (
          <div key={t.id}
            className={`flex items-start gap-3 p-4 bg-[var(--bg-secondary)] border ${bgColors[t.type]} rounded-xl shadow-lg
              animate-in slide-in-from-right duration-300`}>
            {icons[t.type]}
            <p className="text-sm text-[var(--text-primary)] flex-1">{t.message}</p>
            <button onClick={() => removeToast(t.id)} className="text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
