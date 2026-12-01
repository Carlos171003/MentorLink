import React, { useState } from 'react';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  AlertOctagon,
  ShieldCheck,
  FileText,
  Send,
  HelpCircle,
  AlertTriangle,
  History,
  CheckCircle2
} from 'lucide-react';

export const MiCuentaApelacionPage: React.FC = () => {
  const { addToast } = useNotification();

  const [incidentFolio, setIncidentFolio] = useState('');
  const [appealReason, setAppealReason] = useState('');
  const [evidenceNotes, setEvidenceNotes] = useState('');

  const [submittedAppeals, setSubmittedAppeals] = useState([
    {
      id: 'apl-102',
      folio: 'SEG-2024-0035',
      date: '04 May 2024',
      reason: 'Aclaración de inasistencia por corte de suministro eléctrico en la zona con reporte oficial de CFE.',
      status: 'Aprobada · Penalización removida',
      resolutionDate: '05 May 2024'
    }
  ]);

  const handleAppealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentFolio.trim() || !appealReason.trim()) {
      addToast('warning', 'Campos requeridos', 'Por favor ingresa el folio del reporte y el motivo de la apelación.');
      return;
    }

    const newAppeal = {
      id: `apl-${Date.now()}`,
      folio: incidentFolio,
      date: 'Hoy',
      reason: appealReason,
      status: 'En revisión por comité de honor',
      resolutionDate: 'Tiempo est. 24 a 48 hrs'
    };

    setSubmittedAppeals([newAppeal, ...submittedAppeals]);
    setIncidentFolio('');
    setAppealReason('');
    setEvidenceNotes('');
    addToast('success', 'Apelación registrada', 'El comité de arbitraje e integridad fue notificado para revaluar el caso.');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <AlertOctagon className="w-7 h-7 text-[#2A4BF2]" />
          Estado de Cuenta, Mediación y Apelaciones
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Garantizamos el debido proceso para tutores y estudiantes. Si recibiste un reporte o sanción injustificada, puedes solicitar una revisión arbitral.
        </p>
      </div>

      {/* Estado Actual de la Cuenta */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#0B1220]">Estado de Cuenta: En Regla y Sin Sanciones</h2>
              <Badge variant="success">BUEN HISTORIAL</Badge>
            </div>
            <p className="text-xs text-[#6B7789] mt-1">
              Cumplimiento del código de conducta: 100%. Sin faltas activas ni advertencias de comportamiento.
            </p>
          </div>
        </div>

        <div className="bg-[#F8F9FC] p-3 rounded-xl border border-[#E6E8F0] text-center shrink-0">
          <p className="text-xs text-[#6B7789]">Nivel de Confianza</p>
          <p className="text-sm font-bold text-[#2A4BF2]">Nivel 4 · Excelente</p>
        </div>
      </div>

      {/* Historial de Apelaciones */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
          <History className="w-4 h-4 text-[#2A4BF2]" />
          Historial de Procedimientos de Apelación
        </h3>
        <div className="space-y-3">
          {submittedAppeals.map((item) => (
            <div key={item.id} className="p-4 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0B1220]">Folio asociado: {item.folio}</span>
                <Badge variant={item.status.includes('Aprobada') ? 'success' : 'info'}>
                  {item.status}
                </Badge>
              </div>
              <p className="text-xs text-[#3B4658] leading-relaxed">"{item.reason}"</p>
              <div className="text-[11px] text-[#9AA4B2] flex items-center justify-between pt-1">
                <span>Ingresada el {item.date}</span>
                <span>Resolución: {item.resolutionDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formulario para Ingresar Nueva Apelación */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 sm:p-8 shadow-xs">
        <h3 className="text-base font-bold text-[#0B1220] mb-1">Iniciar Nueva Apelación o Deslinde</h3>
        <p className="text-xs text-[#6B7789] mb-5">
          El comité revisará la grabación del aula institucional, los registros de conexión y las notas presentadas en un plazo no mayor a 48 horas.
        </p>

        <form onSubmit={handleAppealSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Folio de la incidencia o reporte a apelar:
            </label>
            <input
              type="text"
              value={incidentFolio}
              onChange={(e) => setIncidentFolio(e.target.value)}
              placeholder="Ej. SEG-2024-0041"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Argumentación y motivos de la aclaración:
            </label>
            <textarea
              rows={4}
              value={appealReason}
              onChange={(e) => setAppealReason(e.target.value)}
              placeholder="Explica detalladamente por qué consideras que el reporte no corresponde a los hechos ocurridos..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Evidencias adicionales o aclaraciones técnicas (opcional):
            </label>
            <input
              type="text"
              value={evidenceNotes}
              onChange={(e) => setEvidenceNotes(e.target.value)}
              placeholder="Ej. Se anexará captura de chat institucional y comprobante de conexión..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/10 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Enviar solicitud de arbitraje
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

