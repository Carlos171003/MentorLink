import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import { useNotification } from '../../context/NotificationContext';
import {
  HeartHandshake,
  ShieldCheck,
  Calendar,
  Lock,
  Clock,
  Eye,
  CheckCircle2,
  Video,
  Settings,
  BellRing
} from 'lucide-react';

export const ResponsableLegalPage: React.FC = () => {
  const { legalGuardian, updateLegalGuardianSettings, sessions } = useApp();
  const { addToast } = useNotification();

  const [safeMode, setSafeMode] = useState(legalGuardian.safeModeActive);
  const [schedules, setSchedules] = useState(legalGuardian.allowedSchedules);

  const handleSaveSettings = () => {
    updateLegalGuardianSettings(safeMode, schedules);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <HeartHandshake className="w-7 h-7 text-[#2A4BF2]" />
          Supervisión Parental y Responsable Legal
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Panel de control y acompañamiento para tutores legales de estudiantes menores de edad en MentorLink.
        </p>
      </div>

      {/* Tarjeta de Resumen Familiar */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#2A4BF2] flex items-center justify-center shrink-0 border border-indigo-200">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#0B1220]">
                {legalGuardian.guardianName} ({legalGuardian.relationship})
              </h2>
              <Badge variant="purple">SUPERVISOR AUTORIZADO</Badge>
            </div>
            <p className="text-xs text-[#6B7789] mt-0.5">
              Menor a cargo: <span className="font-semibold text-[#0B1220]">{legalGuardian.minorName}</span> · Teléfono de alerta: {legalGuardian.guardianPhone}
            </p>
            <p className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Consentimiento informado firmado digitalmente
            </p>
          </div>
        </div>

        <div className="bg-[#F8F9FC] p-3 rounded-xl border border-[#E6E8F0] text-center w-full md:w-auto shrink-0">
          <p className="text-xs text-[#6B7789]">Sesiones Supervisadas</p>
          <p className="text-2xl font-extrabold text-[#2A4BF2]">{legalGuardian.totalSessionsWatched}</p>
        </div>
      </div>

      {/* Historial de Sesiones del Menor */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#2A4BF2]" />
            Historial y Clases en Vivo del Menor
          </h3>
          <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            Grabaciones resguardadas por 90 días
          </span>
        </div>

        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="p-4 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-[#0B1220]">{session.tutorSubject}</p>
                  <Badge variant={session.status === 'aceptada' ? 'success' : 'neutral'}>
                    {session.status.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xs text-[#6B7789] mt-0.5">Tutor: {session.tutorName} · Horario: {session.date} ({session.time})</p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => addToast('info', 'Reproductor seguro', 'Abriendo la grabación de auditoría de la clase en modo visor.')}
                  className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#3B4658] hover:bg-white flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-[#2A4BF2]" />
                  Revisar grabación
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Configuración de Controles y Límites */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-5">
        <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#2A4BF2]" />
          Límites de Horario y Protección
        </h3>

        <div className="space-y-3">
          <div className="flex items-start justify-between p-3.5 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC]">
            <div>
              <p className="text-xs font-bold text-[#0B1220]">Modo Seguro Estricto Activo</p>
              <p className="text-xs text-[#6B7789] mt-0.5">
                Impide que el menor pueda interactuar por fuera de las salas con grabación activada y bloquea el intercambio de números telefónicos en el chat.
              </p>
            </div>
            <input
              type="checkbox"
              checked={safeMode}
              onChange={(e) => setSafeMode(e.target.checked)}
              className="w-5 h-5 rounded text-[#2A4BF2] focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="p-3.5 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] space-y-2">
            <p className="text-xs font-bold text-[#0B1220]">Horarios permitidos para tomar asesorías:</p>
            <div className="space-y-1.5 text-xs text-[#3B4658]">
              {schedules.map((sch, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{sch}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleSaveSettings}
            className="px-5 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold shadow-sm transition-all"
          >
            Guardar preferencias de supervisión
          </button>
        </div>
      </div>
    </div>
  );
};

