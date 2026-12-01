import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  FileText,
  Building,
  Eye,
  AlertCircle
} from 'lucide-react';

export const VerificacionesAdminPage: React.FC = () => {
  const { verifications, reviewVerification } = useApp();
  const { confirm, addToast } = useNotification();

  const [rejectingItem, setRejectingItem] = useState<{ id: string; tutorName: string } | null>(null);
  const [rejectNotes, setRejectNotes] = useState('');

  const handleApprove = (id: string, tutorName: string) => {
    confirm({
      title: `¿Validar y certificar documento de ${tutorName}?`,
      message: 'Al aprobar este documento, se otorgará el distintivo oficial de identidad/cédula verificada con validez pública en el perfil del tutor.',
      confirmLabel: 'Sí, aprobar credencial',
      cancelLabel: 'Cancelar',
      variant: 'primary',
      onConfirm: () => {
        reviewVerification(id, 'aprobada', 'Documento validado satisfactoriamente contra el padrón nacional de profesiones.');
      }
    });
  };

  const handleRejectConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingItem) return;

    reviewVerification(rejectingItem.id, 'rechazada', rejectNotes || 'Documento no legible o no coincide con los registros oficiales.');
    setRejectingItem(null);
    setRejectNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-7 h-7 text-emerald-600" />
          Módulo de Verificaciones de Identidad y Cédulas
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Cotejo y acreditación oficial de documentos oficiales emitidos por la Secretaría de Educación Pública y autoridades competentes.
        </p>
      </div>

      {/* Lista de Solicitudes */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E8F0]">
          <h3 className="text-base font-bold text-[#0B1220]">Expedientes en Cola de Acreditación</h3>
          <span className="text-xs text-[#6B7789] font-medium">Total: {verifications.length} documentos</span>
        </div>

        <div className="divide-y divide-[#F1F3F7]">
          {verifications.map((item) => (
            <div key={item.id} className="py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#0B1220]">{item.tutorName}</h4>
                    <span className="text-xs text-[#6B7789]">({item.tutorEmail})</span>
                    <Badge variant={item.status === 'aprobada' ? 'success' : item.status === 'rechazada' ? 'danger' : 'warning'}>
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs font-semibold text-[#3B4658] mt-1">{item.documentType}</p>
                  <p className="text-xs text-[#6B7789]">
                    Folio / Cédula: <strong className="text-[#0B1220]">{item.documentNumber}</strong> · Emisor: {item.issuingBody}
                  </p>
                  <p className="text-[11px] text-[#9AA4B2] mt-0.5">
                    Recibido el {item.submissionDate} {item.notes ? `· Notas: "${item.notes}"` : ''}
                  </p>
                </div>
              </div>

              {/* Botones de revisión */}
              <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
                {item.status === 'pendiente' ? (
                  <>
                    <button
                      onClick={() => handleApprove(item.id, item.tutorName)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Aprobar credencial
                    </button>
                    <button
                      onClick={() => setRejectingItem({ id: item.id, tutorName: item.tutorName })}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      Rechazar
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-[#6B7789] italic">Revisión concluida</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal para rechazar credencial */}
      <Modal
        isOpen={!!rejectingItem}
        onClose={() => setRejectingItem(null)}
        title={`Rechazar credencial de ${rejectingItem?.tutorName}`}
        description="Indica los motivos del rechazo para que el docente pueda subsanar el documento."
      >
        <form onSubmit={handleRejectConfirm} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Motivo u observaciones del rechazo:
            </label>
            <textarea
              rows={3}
              required
              value={rejectNotes}
              onChange={(e) => setRejectNotes(e.target.value)}
              placeholder="Ej. El código QR no dirige al portal de profesiones o la fecha de la carta no penal está vencida..."
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRejectingItem(null)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-sm text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
            >
              Confirmar rechazo
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

