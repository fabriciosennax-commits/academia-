import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const bgColor =
    toast.type === 'success'
      ? 'bg-[#181818] text-white border border-[#d4ff00]/50'
      : toast.type === 'error'
      ? 'bg-[#181818] text-white border border-red-500/50'
      : 'bg-[#181818] text-[#f5f2ed] border border-white/10';

  const icon =
    toast.type === 'success' ? (
      <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#d4ff00]" />
    ) : toast.type === 'error' ? (
      <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
    ) : (
      <Info className="w-4 h-4 flex-shrink-0 text-[#d4ff00]" />
    );

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between p-3.5 shadow-2xl backdrop-blur-md transition-all duration-300 animate-slide-up text-xs font-mono ${bgColor}`}
    >
      <div className="flex items-center gap-2.5">
        {icon}
        <p>{toast.text}</p>
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="p-1 text-white/50 hover:text-white transition-opacity"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
