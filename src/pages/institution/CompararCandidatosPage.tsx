import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  Scale,
  CheckCircle2,
  Star,
  Award,
  Clock,
  ShieldCheck,
  Send,
  Building2
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const CompararCandidatosPage: React.FC = () => {
  const { applications, tutors, updateApplicationStage } = useApp();
  const { addToast } = useNotification();

  const handleHire = (appId: string, tutorName: string) => {
    updateApplicationStage(appId, 'contratado');
    addToast('success', 'Oferta formal de contratación emitida', `Se generó la carta oferta para ${tutorName}.`);
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
            <Scale className="w-7 h-7 text-[#2A4BF2]" />
            Comparativa de Candidatos Docentes
          </h1>
          <p className="text-sm text-[#6B7789] mt-1">
            Matriz de decisión para la plaza: <span className="font-semibold text-[#0B1220]">Docente de Física y Laboratorio</span>
          </p>
        </div>

        <Link
          to="/institucion/postulaciones"
          className="text-xs font-semibold text-[#2A4BF2] hover:underline"
        >
          ← Volver al tablero de selección
        </Link>
      </div>

      {/* Matriz Comparativa Responsiva (tarjetas en móvil, tabla lado a lado en escritorio) */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] shadow-xs overflow-hidden">
        <div className="p-4 bg-[#F8F9FC] border-b border-[#E6E8F0] flex items-center justify-between">
          <span className="text-xs font-bold text-[#0B1220] uppercase tracking-wider">
            Criterios Institucionales Cotejados
          </span>
          <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Todas las cédulas auditadas en SEP
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6E8F0]">
          {applications.map((app) => (
            <div key={app.id} className="p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Perfil */}
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#2A4BF2] text-white flex items-center justify-center font-bold text-xl mx-auto shadow-md">
                    {app.tutorInitials}
                  </div>
                  <h3 className="text-base font-bold text-[#0B1220] mt-3 flex items-center justify-center gap-1">
                    {app.tutorName}
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </h3>
                  <p className="text-xs text-[#6B7789]">{app.specialty}</p>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Compatibilidad: {app.matchScore}%
                  </div>
                </div>

                {/* Métricas clave */}
                <div className="space-y-3 pt-2 text-xs border-t border-[#F1F3F7]">
                  <div>
                    <span className="text-[#9AA4B2] block">Grado Académico:</span>
                    <span className="font-semibold text-[#0B1220]">{app.academicDegree}</span>
                  </div>
                  <div>
                    <span className="text-[#9AA4B2] block">Años de Experiencia:</span>
                    <span className="font-semibold text-[#0B1220]">{app.experienceYears} años comprobados</span>
                  </div>
                  <div>
                    <span className="text-[#9AA4B2] block">Etapa actual:</span>
                    <Badge variant={app.stage === 'contratado' ? 'success' : 'info'}>
                      {app.stage.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-[#9AA4B2] block">Cotejo de Antecedentes:</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Federal Vigente
                    </span>
                  </div>
                </div>
              </div>

              {/* Botón de Selección */}
              <div className="pt-4 border-t border-[#F1F3F7]">
                {app.stage === 'contratado' ? (
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold text-center border border-emerald-200">
                    ✓ Oferta Formal Aceptada
                  </div>
                ) : (
                  <button
                    onClick={() => handleHire(app.id, app.tutorName)}
                    className="w-full py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Award className="w-4 h-4" />
                    Emitir Oferta de Contratación
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

