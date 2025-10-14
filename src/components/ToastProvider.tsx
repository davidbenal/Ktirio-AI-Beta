import { createContext, useContext, ReactNode } from 'react';

/**
 * Toast Provider - Placeholder para ETAPA 4
 * Será implementado completamente nas próximas etapas
 */

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  showSuccess: (title: string, message?: string) => void;
  showError: (title: string, message?: string) => void;
  showWarning: (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    // Placeholder: apenas console.log por enquanto
    console.log(`[Toast ${type}]:`, message);
  };

  const showSuccess = (title: string, message?: string) => {
    console.log(`[Toast success]: ${title}${message ? ` - ${message}` : ''}`);
  };

  const showError = (title: string, message?: string) => {
    console.log(`[Toast error]: ${title}${message ? ` - ${message}` : ''}`);
  };

  const showWarning = (title: string, message?: string) => {
    console.log(`[Toast warning]: ${title}${message ? ` - ${message}` : ''}`);
  };

  return (
    <ToastContext.Provider value={{ showToast, showSuccess, showError, showWarning }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
