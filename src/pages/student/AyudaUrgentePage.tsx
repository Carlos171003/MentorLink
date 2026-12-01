import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import {
  ShieldAlert,
  AlertTriangle,
  Lock,
  PhoneCall,
  UserCheck,
  Send,
  CheckCircle2,
  HelpCircle,
  FileText
} from 'lucide-react';

export const AyudaUrgentePage: React.FC = () => {
  const { createReport, legalGuardian } = useApp();
  const { addToast, confirm } = useNotification();

  const [category, setCategory] = useState<'conducta_inapropiada' | 'lenguaje_ofensivo' | 'incumplimiento' | 'suplantacion' | 'acoso' | 'otro'>('conducta_inapropiada');
  const [reportedName, setReportedName] = useState('Prof. Juan Medina');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<'baja' | 'media' | 'alta' | 'critica'>('alta');
  const [anonymous, setAnonymous] = useState(false);

  const handlePanicButton = () => {
    confirm({
      title: '¿Activar Botón SOS de Emergencia?',
      message: 'Esto pausará inmediatamente cualquier llamada activa, generará una alerta de máxima prioridad al equipo de seguridad de MentorLink y enviará un mensaje SMS automático a tu tutor legal (' + legalGuardian.guardianName + ').',
      confirmLabel: 'Sí, activar SOS de inmediato',
      cancelLabel: 'Cancelar',
      variant: 'danger',
      onConfirm: () => {
        createReport({
          reporterName: anonymous ? 'Estudiante Protegido (Anónimo)' : 'Mateo Herrera (Menor de edad)',
          reporterRole: 'estudiante',
          reportedName: 'Sesión en curso',
          reportedRole: 'tutor',
          category: 'conducta_inapropiada',
          description: 'ALERTA SOS ACTIVADA DESDE EL BOTÓN DE PÁNICO. Solicitud de intervención y contacto urgente con tutor legal.',
          severity: 'critica',
          actionsTaken: 'Intervención automatizada: Notificación SMS enviada a ' + legalGuardian.guardianPhone
        });
        addToast('error', 'PROTOCOLO SOS ACTIVADO', 'Alerta emitida. Se ha notificado a tu tutor legal y a la mesa de seguridad.', 8000);
      }
    });
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      addToast('warning', 'Campo obligatorio', 'Por favor detalla los hechos ocurridos para investigar el reporte.');
      return;
    }

    createReport({
      reporterName: anonymous ? 'Estudiante Protegido (Anónimo)' : 'Mateo Herrera',
      reporterRole: 'estudiante',
      reportedName: reportedName || 'Persona no especificada',
      reportedRole: 'tutor',
      category,
      description,
      severity,
      actionsTaken: 'Turnado a comisión de disciplina y cumplimiento.'
    });

    setDescription('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <ShieldAlert className="w-7 h-7 text-red-600" />
          Centro de Ayuda Urgente y Reportes de Seguridad
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Canal protegido de denuncia con respuesta prioritaria las 24 horas y supervisión parental activa.
        </p>
      </div>

      {/* TARJETA DE CUENTA PROTEGIDA · MENOR DE EDAD (Fiel al HTML original) */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/30 text-blue-200 text-xs font-semibold backdrop-blur-xs">
              <Lock className="w-3.5 h-3.5" />
              Cuenta protegida · Menor de edad
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Mateo Herrera (16 años)</h2>
            <p className="text-xs sm:text-sm text-blue-200 leading-relaxed max-w-lg">
              Tutor legal registrado: <span className="text-white font-semibold">{legalGuardian.guardianName}</span> ({legalGuardian.guardianPhone}). Todas las sesiones cuentan con supervisión y grabación cifrada para tu seguridad.
            </p>
          </div>

          {/* BOTÓN DE PÁNICO SOS */}
          <div className="shrink-0">
            <button
              onClick={handlePanicButton}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-red-900/40 transition-all flex items-center justify-center gap-2 border-2 border-red-400"
            >
              <ShieldAlert className="w-6 h-6 animate-pulse" />
              BOTÓN SOS · PAUSAR SESIÓN
            </button>
            <p className="text-[11px] text-blue-200 text-center mt-1.5">Aviso inmediato a tu tutor legal</p>
          </div>
        </div>
      </div>

      {/* FORMULARIO DE REPORTE CONFIDENCIAL */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 sm:p-8 shadow-xs">
        <div className="border-b border-[#E6E8F0] pb-4 mb-6">
          <h3 className="text-lg font-bold text-[#0B1220] flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Formulario de Reporte Formal de Incidentes
          </h3>
          <p className="text-xs text-[#6B7789] mt-0.5">
            Si experimentaste o presenciaste una situación incómoda, inapropiada o sospechosa, repórtala aquí. Nuestro equipo investiga cada caso sin represalias.
          </p>
        </div>

        <form onSubmit={handleReportSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
                Nombre de la persona o tutor que deseas reportar:
              </label>
              <input
                type="text"
                value={reportedName}
                onChange={(e) => setReportedName(e.target.value)}
                placeholder="Ej. Nombre del tutor o usuario"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
                Categoría del incidente:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
              >
                <option value="conducta_inapropiada">Conducta inapropiada o fuera de lugar</option>
                <option value="lenguaje_ofensivo">Lenguaje ofensivo o discriminatorio</option>
                <option value="incumplimiento">Incumplimiento de horario o cancelación repetida</option>
                <option value="suplantacion">Suplantación de identidad o perfiles falsos</option>
                <option value="acoso">Hostigamiento o comunicación no solicitada</option>
                <option value="otro">Otro motivo de seguridad</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Nivel de severidad percibido:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'baja', label: 'Baja', desc: 'Dudas menores / puntualidad', color: 'border-slate-300' },
                { id: 'media', label: 'Media', desc: 'Faltas al reglamento', color: 'border-amber-300' },
                { id: 'alta', label: 'Alta', desc: 'Conducta grave o petición externa', color: 'border-orange-400' },
                { id: 'critica', label: 'Crítica', desc: 'Amenaza directa a la integridad', color: 'border-red-500' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeverity(item.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    severity === item.id
                      ? 'border-[#2A4BF2] bg-[#EEF2FF] ring-2 ring-[#2A4BF2]/20'
                      : 'border-[#E6E8F0] hover:bg-[#F8F9FC]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#0B1220] capitalize">{item.label}</p>
                  <p className="text-[10px] text-[#6B7789] mt-0.5">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Descripción detallada de los hechos:
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Por favor describe qué sucedió, en qué fecha/hora y qué actitudes o mensajes se presentaron..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="anonymous-check"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="w-4 h-4 rounded text-[#2A4BF2] focus:ring-[#2A4BF2]"
            />
            <label htmlFor="anonymous-check" className="text-xs text-[#3B4658]">
              Enviar este reporte de manera anónima (el docente no sabrá quién generó la alerta).
            </label>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F1F3F7]">
            <span className="text-[11px] text-[#9AA4B2] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Tus datos están protegidos por el protocolo de confidencialidad MentorLink.
            </span>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all shadow-md shadow-red-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Enviar reporte al comité
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

