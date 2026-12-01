import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import {
  Building2,
  Briefcase,
  Users,
  CheckCircle2,
  Plus,
  ArrowRight,
  TrendingUp,
  Search,
  GitPullRequest
} from 'lucide-react';

export const InstitutionDashboardPage: React.FC = () => {
  const { vacancies, applications, tutors } = useApp();

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
              Colegio San José · Bachillerato y Secundaria
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight mt-1 flex items-center gap-2">
            <Building2 className="w-7 h-7 text-[#2A4BF2]" />
            Panel de Gestión Institucional y Docente
          </h1>
          <p className="text-sm text-[#6B7789] mt-0.5">
            Monitorea el reclutamiento de profesores certificados, expedientes de contratación y convocatorias abiertas.
          </p>
        </div>

        <Link
          to="/institucion/publicar-vacante"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-sm font-semibold transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Publicar vacante docente
        </Link>
      </div>

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Vacantes Abiertas</span>
            <Briefcase className="w-4 h-4 text-[#2A4BF2]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{vacancies.length}</p>
          <p className="text-xs text-purple-700 font-semibold mt-1">Convocatorias activas</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Candidatos en Proceso</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{applications.length}</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">100% con cédulas auditadas</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Docentes en Entrevista</span>
            <GitPullRequest className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">
            {applications.filter((a) => a.stage === 'entrevista').length}
          </p>
          <p className="text-xs text-amber-700 font-semibold mt-1">Etapa final de selección</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Profesores Contratados</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">24</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Ciclo escolar en curso</p>
        </div>
      </div>

      {/* Vacantes Activas y Acceso Rápido */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B1220]">Convocatorias Docentes Publicadas</h3>
          <Link to="/institucion/postulaciones" className="text-xs font-semibold text-[#2A4BF2] hover:underline flex items-center gap-1">
            Ver pipeline de selección <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[#F1F3F7]">
          {vacancies.map((vac) => (
            <div key={vac.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-[#0B1220]">{vac.title}</h4>
                  <Badge variant="purple">{vac.modality}</Badge>
                </div>
                <p className="text-xs text-[#6B7789] mt-0.5">
                  {vac.department} · {vac.location} · {vac.salaryRange}
                </p>
                <div className="mt-1 flex items-center gap-3 text-xs text-[#9AA4B2]">
                  <span>Publicada: {vac.postedDate}</span>
                  <span>·</span>
                  <span className="font-semibold text-[#2A4BF2]">{vac.totalApplicants} postulaciones recibidas</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/institucion/postulaciones"
                  className="px-3 py-1.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold transition-colors shadow-xs"
                >
                  Gestionar aspirantes
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

