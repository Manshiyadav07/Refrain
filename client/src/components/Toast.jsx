import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Toast = ({ id, message, type = 'success' }) => {
  const { removeToast } = useApp();

  const icons = {
    success: <CheckCircle className="text-emerald-500 shrink-0" size={18} />,
    error: <AlertCircle className="text-rose-500 shrink-0" size={18} />,
    info: <Info className="text-indigo-500 shrink-0" size={18} />,
  };

  const styles = {
    success: 'bg-emerald-50 border-emerald-100 text-emerald-900',
    error: 'bg-rose-50 border-rose-100 text-rose-900',
    info: 'bg-indigo-50 border-indigo-100 text-indigo-900',
  };

  return (
    <div
      className={`flex items-start gap-3 p-3.5 border rounded-xl shadow-md ${styles[type]} max-w-sm w-full animate-scale-in`}
    >
      <div className="mt-0.5">{icons[type]}</div>
      <p className="text-sm font-medium flex-1">{message}</p>
      <button
        onClick={() => removeToast(id)}
        className="text-slate-400 hover:text-slate-600 transition-colors shrink-0 mt-0.5"
      >
        <X size={15} />
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[999] flex flex-col gap-2 w-full max-w-xs sm:max-w-sm pointer-events-auto">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
};
