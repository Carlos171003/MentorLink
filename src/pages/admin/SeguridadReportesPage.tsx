import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  ShieldAlert,
  AlertTriangle,
  UserX,
  CheckCircle2,
  Clock,
  Filter,
  FileText,
  Search
} from 'lucide-react';

export const SeguridadReportesPage: React.FC = () => {
  const { reports, updateReportStatus } = useApp();
  const { confirm, addToast } = useNotification();

  const [severityFilter, setSeverityFilter] = useState('todos');

  const filteredReports = reports.filter((r) => {
    return severityFilter === 'todos' || r.severity === severityFilter;
  });

  const handleSuspendUser = (reportId: string, reportedName: string) => {
    confirm({
      title: `¿Suspender preventivamente la cuenta de ${reportedName}?`,
      message: 'Esta acción cancelará inmediatamente todas las asesorías pendientes del usuario, bloqueará su acceso a la plataforma y turnará el expediente al comité jurídico.',
      confirmLabel: 'Sí, suspender usuario',
      cancelLabel: 'Cancelar',
      variant: 'danger',
      onConfirm: () => {
        updateReportStatus(reportId, 'resuelto');
        addToast('error', 'Usuario suspendido', `La cuenta de ${reportedName} ha sido inhabilitada de forma preventiva.`);
      }
    });
  };

  const handleResolve = (reportId: string) => {
    updateReportStatus(reportId, 'resuelto');
    addToast('success', 'Caso resuelto', 'El reporte ha sido archivado con resolución satisfactoria.');
  };

  const handleInvestigate = (reportId: string) => {
    updateReportStatus(reportId, 'en_investigacion');
    addToast('info', 'Caso en investigación', 'Se asignó un auditor de confianza para revisar grabaciones y chats.');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <ShieldAlert className="w-7 h-7 text-red-600" />
          Centro de Seguridad, Auditoría e Incidentes
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Mesa de intervención disciplinaria para denuncias de estudiantes, tutores e instituciones aliadas.
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-2xl border border-[#E6E8F0] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#6B7789]" />
          <span className="text-xs font-bold text-[#0B1220]">Filtrar por severidad:</span>
          <div className="flex gap-1.5">
            {['todos', 'critica', 'alta', 'media', 'baja'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSeverityFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors ${
                  severityFilter === lvl
                    ? 'bg-[#2A4BF2] text-white shadow-xs'
                    : 'bg-[#F1F3F7] text-[#3B4658] hover:bg-[#E2E8F0]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-[#6B7789]">Mostrando {filteredReports.length} casos registrados</span>
      </div>

      {/* Lista de Reportes */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <div
            key={report.id}
            className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-xs space-y-3 ${
              report.severity === 'critica'
                ? 'border-red-300 ring-1 ring-red-200'
                : 'border-[#E6E8F0]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-red-700 bg-red-50 px-2.5 py-1 rounded-md border border-red-200">
                  {report.folio}
                </span>
                <Badge variant={report.severity === 'critica' ? 'danger' : report.severity === 'alta' ? 'warning' : 'neutral'}>
                  SEVERIDAD: {report.severity.toUpperCase()}
                </Badge>
                <Badge variant={report.status === 'resuelto' ? 'success' : report.status === 'en_investigacion' ? 'info' : 'warning'}>
                  ESTADO: {report.status.toUpperCase()}
                </Badge>
              </div>
              <span className="text-xs text-[#9AA4B2]">{report.date}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[#F8F9FC] p-3 rounded-xl border border-[#E6E8F0]">
              <p>
                <strong className="text-[#0B1220]">Reportante:</strong> {report.reporterName} ({report.reporterRole})
              </p>
              <p>
                <strong className="text-[#0B1220]">Acusado / Sujeto:</strong> {report.reportedName} ({report.reportedRole})
              </p>
            </div>

            <p className="text-xs text-[#3B4658] leading-relaxed">
              <strong className="text-[#0B1220] block mb-0.5">Descripción de los hechos:</strong>
              {report.description}
            </p>

            {report.actionsTaken && (
              <p className="text-xs text-blue-900 bg-blue-50 p-2.5 rounded-lg border border-blue-200">
                <strong>Medidas adoptadas:</strong> {report.actionsTaken}
              </p>
            )}

            {/* Acciones del Administrador */}
            <div className="pt-3 border-t border-[#F1F3F7] flex flex-wrap items-center justify-end gap-2">
              {report.status !== 'en_investigacion' && report.status !== 'resuelto' && (
                <button
                  onClick={() => handleInvestigate(report.id)}
                  className="px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold"
                >
                  Abrir investigación
                </button>
              )}

              {report.status !== 'resuelto' && (
                <button
                  onClick={() => handleResolve(report.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Marcar como resuelto
                </button>
              )}

              <button
                onClick={() => handleSuspendUser(report.id, report.reportedName)}
                className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1 shadow-xs"
              >
                <UserX className="w-3.5 h-3.5" />
                Suspender cuenta
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

