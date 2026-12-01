import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { Bell, CheckCircle2, AlertTriangle, AlertCircle, Info, Trash2, Sparkles } from 'lucide-react';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ isOpen, onClose }) => {
  const { notificationHistory, unreadCount, clearHistory, addToast } = useNotification();

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#E6E8F0] z-50 overflow-hidden animate-fadeIn">
      {/* Encabezado */}
      <div className="p-4 border-b border-[#E6E8F0] flex items-center justify-between bg-[#F8F9FC]">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#2A4BF2]" />
          <h4 className="text-sm font-semibold text-[#0B1220]">Centro de Notificaciones</h4>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-xs bg-[#2A4BF2] text-white rounded-full font-medium">
              {unreadCount}
            </span>
          )}
        </div>
        {notificationHistory.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-xs text-[#6B7789] hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Limpiar
          </button>
        )}
      </div>

      {/* Lista de Notificaciones */}
      <div className="max-h-72 overflow-y-auto divide-y divide-[#F1F3F7]">
        {notificationHistory.length === 0 ? (
          <div className="p-8 text-center text-[#6B7789]">
            <Bell className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
            <p className="text-sm font-medium">No hay notificaciones recientes</p>
            <p className="text-xs text-[#9AA4B2] mt-1">Los avisos importantes aparecerán aquí.</p>
          </div>
        ) : (
          notificationHistory.map((item) => (
            <div key={item.id} className="p-3.5 hover:bg-[#F8F9FC] transition-colors flex gap-3 items-start">
              <div className="mt-0.5 shrink-0">
                {item.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                {item.type === 'warning' && <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />}
                {item.type === 'error' && <AlertCircle className="w-4 h-4 text-[#EF4444]" />}
                {item.type === 'info' && <Info className="w-4 h-4 text-[#2A4BF2]" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-[#0B1220] leading-snug">{item.title}</p>
                <p className="text-xs text-[#6B7789] mt-0.5 leading-relaxed">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Probador interactivo de toasts (Fiel a Sistema de notificaciones-export.html) */}
      <div className="p-3 bg-[#F8F9FC] border-t border-[#E6E8F0]">
        <div className="flex items-center gap-1 text-[11px] font-medium text-[#6B7789] mb-2">
          <Sparkles className="w-3 h-3 text-[#2A4BF2]" />
          <span>Probar variantes del sistema de notificaciones:</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          <button
            onClick={() => addToast('success', 'Solicitud enviada correctamente', 'El tutor revisará tu propuesta en menos de 24 horas.')}
            className="px-2 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-[10px] font-medium border border-emerald-200 transition-colors"
          >
            Éxito
          </button>
          <button
            onClick={() => addToast('warning', 'Este horario ya no está disponible', 'Otro alumno reservó las 18:00 hrs. Elige otro horario.')}
            className="px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg text-[10px] font-medium border border-amber-200 transition-colors"
          >
            Aviso
          </button>
          <button
            onClick={() => addToast('error', 'No se pudo completar la operación', 'Error de conexión con la pasarela. Intenta de nuevo.')}
            className="px-2 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-[10px] font-medium border border-red-200 transition-colors"
          >
            Error
          </button>
          <button
            onClick={() => addToast('info', 'Asesoría confirmada · hoy 18:00', 'Tu enlace de aula virtual ya está disponible.')}
            className="px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-[10px] font-medium border border-blue-200 transition-colors"
          >
            Info
          </button>
        </div>
      </div>
    </div>
  );
};

