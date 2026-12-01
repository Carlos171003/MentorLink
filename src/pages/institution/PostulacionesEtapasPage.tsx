import React from 'react';
import { useApp } from '../../context/AppContext';
import { CandidateApplication } from '../../types';
import { Badge } from '../../components/common/Badge';
import {
  GitPullRequest,
  CheckCircle2,
  Clock,
  UserCheck,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const PostulacionesEtapasPage: React.FC = () => {
  const { applications, updateApplicationStage } = useApp();

  const stages: { id: CandidateApplication['stage']; label: string; color: string }[] = [
    { id: 'postulado', label: 'Postulados', color: 'border-slate-300' },
    { id: 'revision', label: 'En Revisión', color: 'border-blue-400' },
    { id: 'entrevista', label: 'Entrevista', color: 'border-amber-400' },
    { id: 'oferta', label: 'Oferta', color: 'border-purple-400' },
    { id: 'contratado', label: 'Contratado', color: 'border-emerald-500' }
  ];

  const advanceStage = (app: CandidateApplication) => {
    const stageFlow: CandidateApplication['stage'][] = ['postulado', 'revision', 'entrevista', 'oferta', 'contratado'];
    const currentIndex = stageFlow.indexOf(app.stage);
    if (currentIndex < stageFlow.length - 1) {
      updateApplicationStage(app.id, stageFlow[currentIndex + 1]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
            <GitPullRequest className="w-7 h-7 text-[#2A4BF2]" />
            Pipeline de Selección y Etapas de Contratación
          </h1>
          <p className="text-sm text-[#6B7789] mt-1">
            Vacante: <span className="font-semibold text-[#0B1220]">Docente de Física y Laboratorio · Secundaria y Preparatoria</span>
          </p>
        </div>

        <Link
          to="/institucion/comparar"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8F9FC] text-xs font-semibold text-[#0B1220] transition-colors"
        >
          Comparar candidatos lado a lado
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Tablero Kanban Responsivo (columnas en escritorio, apilado en móvil) */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const appsInStage = applications.filter((a) => a.stage === stage.id);
          return (
            <div
              key={stage.id}
              className="bg-[#F8F9FC] rounded-2xl border border-[#E6E8F0] p-3.5 flex flex-col min-w-[220px]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E8F0] mb-3">
                <span className="text-xs font-bold text-[#0B1220] tracking-wide uppercase">
                  {stage.label}
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white text-[#2A4BF2] border border-[#E6E8F0]">
                  {appsInStage.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {appsInStage.length === 0 ? (
                  <div className="h-28 flex items-center justify-center text-xs text-[#9AA4B2] border border-dashed border-[#CBD5E1] rounded-xl">
                    Sin aspirantes en esta etapa
                  </div>
                ) : (
                  appsInStage.map((app) => (
                    <div
                      key={app.id}
                      className="bg-white rounded-xl border border-[#E6E8F0] p-4 shadow-2xs hover:shadow-sm transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-[#2A4BF2] text-white flex items-center justify-center font-bold text-xs">
                            {app.tutorInitials}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-[#0B1220] flex items-center gap-1">
                              {app.tutorName}
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            </h4>
                            <p className="text-[10px] text-[#6B7789]">{app.specialty}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] bg-emerald-50 px-2 py-1 rounded-md text-emerald-800 font-semibold">
                        <span>Compatibilidad:</span>
                        <span>{app.matchScore}%</span>
                      </div>

                      <p className="text-[11px] text-[#6B7789] leading-snug">
                        {app.notes || app.statusText}
                      </p>

                      <div className="pt-2 border-t border-[#F1F3F7] flex items-center justify-between">
                        <span className="text-[10px] text-[#9AA4B2]">{app.experienceYears} años exp.</span>
                        {app.stage !== 'contratado' && (
                          <button
                            onClick={() => advanceStage(app)}
                            className="px-2 py-1 rounded-lg bg-[#EEF2FF] text-[#2A4BF2] hover:bg-[#2A4BF2] hover:text-white text-[11px] font-semibold transition-all flex items-center gap-0.5"
                          >
                            Avanzar etapa
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                        {app.stage === 'contratado' && (
                          <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Contratado
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

