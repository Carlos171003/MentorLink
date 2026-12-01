import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  MessageSquare,
  Send,
  ShieldCheck,
  ShieldAlert,
  UserX,
  AlertTriangle,
  Lock,
  CheckCircle2
} from 'lucide-react';

export const MensajeriaPage: React.FC = () => {
  const {
    messages,
    sendInternalMessage,
    reportMessage,
    blockedUserIds,
    blockUser,
    unblockUser,
    tutors
  } = useApp();
  const { currentUser } = useAuth();
  const { confirm, addToast } = useNotification();

  const [selectedTutorId, setSelectedTutorId] = useState('tut-1');
  const [inputText, setInputText] = useState('');

  const activeTutor = tutors.find((t) => t.id === selectedTutorId) || tutors[0];
  const isBlocked = blockedUserIds.includes(activeTutor.id);

  const tutorMessages = messages.filter(
    (m) =>
      (m.senderId === currentUser.id && m.receiverId === activeTutor.id) ||
      (m.senderId === activeTutor.id && m.receiverId === currentUser.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    if (isBlocked) {
      addToast('warning', 'Usuario bloqueado', 'No puedes enviar mensajes a un usuario que tienes bloqueado.');
      return;
    }

    sendInternalMessage(activeTutor.id, activeTutor.name, inputText.trim());
    setInputText('');
  };

  const handleBlockClick = () => {
    confirm({
      title: `¿Bloquear a ${activeTutor.name}?`,
      message: 'Al bloquear a este usuario, no podrá enviarte mensajes ni realizar solicitudes de asesoría. Puedes revertir esta acción en cualquier momento.',
      confirmLabel: 'Sí, bloquear usuario',
      cancelLabel: 'Cancelar',
      variant: 'danger',
      onConfirm: () => {
        blockUser(activeTutor.id, activeTutor.name);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <MessageSquare className="w-7 h-7 text-[#2A4BF2]" />
          Mensajería Interna Protegida (US044)
        </h1>
        <p className="text-sm text-[#6B7789] mt-0.5">
          Canal seguro y cifrado. La comunicación se mantiene exclusivamente con fines académicos sin exponer datos privados ni teléfonos personales.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E8F0] shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        {/* Contactos Disponibles */}
        <div className="md:col-span-4 border-r border-[#E6E8F0] p-4 bg-[#F8F9FC] space-y-2">
          <h3 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider mb-2">Docentes y Tutores:</h3>
          {tutors.map((tut) => {
            const hasBlocked = blockedUserIds.includes(tut.id);
            return (
              <button
                key={tut.id}
                onClick={() => setSelectedTutorId(tut.id)}
                className={`w-full p-3 rounded-xl text-left flex items-center justify-between transition-all ${
                  selectedTutorId === tut.id
                    ? 'bg-white shadow-xs border border-[#CBD5E1]'
                    : 'hover:bg-white/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl ${tut.avatarBg} text-white flex items-center justify-center font-bold text-xs`}>
                    {tut.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1220]">{tut.name}</p>
                    <p className="text-[10px] text-[#6B7789]">{tut.subjects[0]}</p>
                  </div>
                </div>
                {hasBlocked && (
                  <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md border border-red-200">
                    Bloqueado
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Ventana de Conversación */}
        <div className="md:col-span-8 flex flex-col justify-between p-4 sm:p-6">
          {/* Cabecera del Chat */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F1F3F7]">
            <div className="flex items-center gap-2.5">
              <div className={`w-10 h-10 rounded-xl ${activeTutor.avatarBg} text-white flex items-center justify-center font-bold text-sm`}>
                {activeTutor.initials}
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0B1220] flex items-center gap-1.5">
                  {activeTutor.name}
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </h4>
                <p className="text-[11px] text-[#6B7789]">{activeTutor.title}</p>
              </div>
            </div>

            {/* Botón de Bloqueo / Desbloqueo (US049) */}
            <div>
              {isBlocked ? (
                <button
                  onClick={() => unblockUser(activeTutor.id)}
                  className="px-3 py-1.5 rounded-xl border border-[#CBD5E1] text-xs font-semibold text-[#3B4658] hover:bg-[#F8F9FC]"
                >
                  Desbloquear
                </button>
              ) : (
                <button
                  onClick={handleBlockClick}
                  className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1"
                >
                  <UserX className="w-3.5 h-3.5" />
                  Bloquear usuario
                </button>
              )}
            </div>
          </div>

          {/* Mensajes del Chat */}
          <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-[350px]">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-900 border border-blue-200 text-[11px] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#2A4BF2] shrink-0" />
              <span>
                Canal protegido institucionalmente. No intercambies contraseñas ni números telefónicos privados.
              </span>
            </div>

            {tutorMessages.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-xs text-[#9AA4B2]">
                Inicia una conversación académica segura con este profesor.
              </div>
            ) : (
              tutorMessages.map((msg) => {
                const isMine = msg.senderId === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-md p-3 rounded-2xl text-xs space-y-1 ${
                        isMine
                          ? 'bg-[#2A4BF2] text-white rounded-br-xs'
                          : 'bg-[#F1F3F7] text-[#0B1220] rounded-bl-xs'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div className="flex items-center justify-between gap-3 text-[10px] opacity-80 pt-1">
                        <span>{msg.timestamp}</span>
                        {!isMine && !msg.reported && (
                          <button
                            onClick={() => reportMessage(msg.id)}
                            className="hover:underline flex items-center gap-0.5 text-red-500"
                            title="Reportar mensaje inapropiado (US044)"
                          >
                            <AlertTriangle className="w-3 h-3" /> Reportar
                          </button>
                        )}
                        {msg.reported && (
                          <span className="text-red-500 font-bold">Reportado</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Input de Mensaje */}
          <form onSubmit={handleSend} className="pt-3 border-t border-[#F1F3F7] flex gap-2">
            <input
              type="text"
              disabled={isBlocked}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isBlocked ? 'Este usuario está bloqueado.' : 'Escribe tu mensaje académico...'}
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2] disabled:bg-[#F8F9FC] disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled={isBlocked}
              className="px-4 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5" />
              Enviar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

