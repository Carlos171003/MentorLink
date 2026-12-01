import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import {
  ShieldAlert,
  ShieldCheck,
  Users,
  Building2,
  AlertTriangle,
  ArrowRight,
  Activity,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { verifications, reports, tutors } = useApp();

  const pendingVerifs = verifications.filter((v) => v.status === 'pendiente');
  const openReports = reports.filter((r) => r.status === 'abierto' || r.status === 'en_investigacion');

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
              Modo Administrador · Mesa de Control e Integridad
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight mt-1">
            Dashboard Operativo de Seguridad y Cumplimiento
          </h1>
          <p className="text-sm text-[#6B7789] mt-0.5">
            Supervisión continua de validaciones documentales, resolución de incidentes y auditoría de la plataforma.
          </p>
        </div>
      </div>

      {/* Tarjetas Principales de Operación */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin/verificaciones"
          className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs hover:border-[#2A4BF2] hover:shadow-md transition-all block group"
        >
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Verificaciones Pendientes</span>
            <FileCheck2 className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2 group-hover:text-[#2A4BF2] transition-colors">
            {pendingVerifs.length}
          </p>
          <p className="text-xs text-amber-600 font-semibold mt-1">Cédulas por validar en SEP</p>
        </Link>

        <Link
          to="/admin/seguridad"
          className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs hover:border-red-500 hover:shadow-md transition-all block group"
        >
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Reportes de Seguridad Activos</span>
            <ShieldAlert className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-extrabold text-red-600 mt-2">
            {openReports.length}
          </p>
          <p className="text-xs text-red-600 font-semibold mt-1">Casos con protocolo urgente</p>
        </Link>

        <Link
          to="/admin/usuarios"
          className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs hover:shadow-md transition-all block"
        >
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Tutores Activos</span>
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">1,280</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">100% antecedentes limpios</p>
        </Link>

        <Link
          to="/admin/usuarios"
          className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs hover:shadow-md transition-all block"
        >
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Instituciones Aliadas</span>
            <Building2 className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">142</p>
          <p className="text-xs text-purple-700 font-semibold mt-1">Colegios y universidades</p>
        </Link>
      </div>

      {/* Cola de Alertas de Seguridad Urgentes */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-base font-bold text-[#0B1220]">Incidentes Recientes con Atención Prioritaria</h3>
          </div>
          <Link to="/admin/seguridad" className="text-xs font-semibold text-[#2A4BF2] hover:underline flex items-center gap-1">
            Ver todos los reportes <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {openReports.map((report) => (
            <div
              key={report.id}
              className="p-4 rounded-xl border border-red-100 bg-red-50/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-red-700">{report.folio}</span>
                  <Badge variant="danger">{report.severity.toUpperCase()}</Badge>
                  <span className="text-xs text-[#6B7789]">{report.date}</span>
                </div>
                <p className="text-xs font-bold text-[#0B1220] mt-1">
                  Reportante: {report.reporterName} → Acusado: {report.reportedName}
                </p>
                <p className="text-xs text-[#3B4658] mt-0.5 leading-relaxed">
                  {report.description}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  to="/admin/seguridad"
                  className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors shadow-xs"
                >
                  Gestionar caso
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

