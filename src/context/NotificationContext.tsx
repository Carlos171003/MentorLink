import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { ToastMessage, ToastVariant, ConfirmDialogState } from '../types';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

interface NotificationContextType {
  toasts: ToastMessage[];
  addToast: (type: ToastVariant, title: string, message: string, durationMs?: number) => void;
  removeToast: (id: string) => void;
  confirm: (options: Omit<ConfirmDialogState, 'isOpen'>) => void;
  closeConfirm: () => void;
  unreadCount: number;
  notificationHistory: ToastMessage[];
  clearHistory: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [notificationHistory, setNotificationHistory] = useState<ToastMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(3);
  const [confirmState, setConfirmState] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    variant: 'danger',
    onConfirm: () => {}
  });

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((type: ToastVariant, title: string, message: string, durationMs = 5000) => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      type,
      title,
      message,
      durationMs
    };

    setToasts((prev) => {
      // Máximo 3 notificaciones simultáneas (del diseño original)
      const updated = [newToast, ...prev];
      return updated.slice(0, 3);
    });

    setNotificationHistory((prev) => [newToast, ...prev].slice(0, 20));
    setUnreadCount((prev) => prev + 1);
  }, []);

  const confirm = useCallback((options: Omit<ConfirmDialogState, 'isOpen'>) => {
    setConfirmState({
      isOpen: true,
      ...options
    });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const clearHistory = useCallback(() => {
    setNotificationHistory([]);
    setUnreadCount(0);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        toasts,
        addToast,
        removeToast,
        confirm,
        closeConfirm,
        unreadCount,
        notificationHistory,
        clearHistory
      }}
    >
      {children}

      {/* TOAST CONTAINER: Fiel a Sistema de notificaciones-export.html */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
        ))}
      </div>

      {/* CONFIRM DIALOG MODAL */}
      {confirmState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1220]/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E6E8F0] transform transition-all">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  confirmState.variant === 'danger'
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : confirmState.variant === 'warning'
                    ? 'bg-amber-50 text-amber-600 border border-amber-200'
                    : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                }`}
              >
                {confirmState.variant === 'danger' ? (
                  <AlertCircle className="w-6 h-6" />
                ) : confirmState.variant === 'warning' ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <Info className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-[#0B1220] tracking-tight">{confirmState.title}</h3>
                <p className="mt-1 text-sm text-[#6B7789] leading-relaxed">{confirmState.message}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  if (confirmState.onCancel) confirmState.onCancel();
                  closeConfirm();
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#E6E8F0] text-sm font-medium text-[#3B4658] hover:bg-[#F8F9FC] transition-colors"
              >
                {confirmState.cancelLabel || 'Volver'}
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmState.onConfirm();
                  closeConfirm();
                }}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all shadow-sm ${
                  confirmState.variant === 'danger'
                    ? 'bg-red-600 hover:bg-red-700 active:scale-95'
                    : confirmState.variant === 'warning'
                    ? 'bg-amber-600 hover:bg-amber-700 active:scale-95'
                    : 'bg-[#2A4BF2] hover:bg-[#1D3BBF] active:scale-95'
                }`}
              >
                {confirmState.confirmLabel || 'Sí, confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: () => void }> = ({ toast, onDismiss }) => {
  const [progress, setProgress] = useState(100);
  const startTimeRef = useRef(Date.now());
  const duration = toast.durationMs || 5000;

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) {
        clearInterval(timer);
        onDismiss();
      }
    }, 50);

    return () => clearInterval(timer);
  }, [duration, onDismiss]);

  const config = {
    success: {
      bg: 'bg-white',
      border: 'border-[#10B981]',
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      barColor: 'bg-[#10B981]',
      Icon: CheckCircle2
    },
    warning: {
      bg: 'bg-white',
      border: 'border-[#F59E0B]',
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      barColor: 'bg-[#F59E0B]',
      Icon: AlertTriangle
    },
    error: {
      bg: 'bg-white',
      border: 'border-[#EF4444]',
      iconBg: 'bg-[#FEF2F2]',
      iconColor: 'text-[#DC2626]',
      barColor: 'bg-[#EF4444]',
      Icon: AlertCircle
    },
    info: {
      bg: 'bg-white',
      border: 'border-[#2A4BF2]',
      iconBg: 'bg-[#EEF2FF]',
      iconColor: 'text-[#2A4BF2]',
      barColor: 'bg-[#2A4BF2]',
      Icon: Info
    }
  }[toast.type];

  const IconComponent = config.Icon;

  return (
    <div
      role="alert"
      className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${config.border} ${config.bg} p-4 shadow-lg flex flex-col gap-2 transition-all transform animate-slideIn`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-xl shrink-0 ${config.iconBg} ${config.iconColor}`}>
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0 pr-2">
          <h4 className="text-sm font-semibold text-[#0B1220] tracking-tight">{toast.title}</h4>
          <p className="text-xs text-[#6B7789] mt-0.5 leading-relaxed">{toast.message}</p>
        </div>
        <button
          onClick={onDismiss}
          className="text-[#9AA4B2] hover:text-[#0B1220] p-1 rounded-lg hover:bg-[#F1F3F7] transition-colors"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Temporizador de 5s barra */}
      <div className="w-full bg-[#F1F3F7] h-1 rounded-full overflow-hidden mt-1">
        <div
          className={`h-full ${config.barColor} transition-all duration-75 ease-linear`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

