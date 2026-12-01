import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import {
  FileCheck2,
  ShieldCheck,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Building,
  Plus
} from 'lucide-react';

export const VerificacionCredencialesPage: React.FC = () => {
  const { tutors } = useApp();
  const { addToast } = useNotification();

  // Usamos el tutor Valeria Ríos como perfil activo
  const tutor = tutors[0];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState<'titulo' | 'identificacion' | 'antecedentes' | 'certificacion'>('titulo');
  const [docNumber, setDocNumber] = useState('');

  const [credentialsList, setCredentialsList] = useState(tutor.credentials);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim() || !docNumber.trim()) {
      addToast('warning', 'Campos obligatorios', 'Completa el título y número de documento.');
      return;
    }

    const newCred = {
      id: `c-${Date.now()}`,
      title: docTitle,
      type: docType,
      status: 'pendiente' as const,
      uploadDate: 'Hoy',
      fileSize: '2.1 MB',
      documentNumber: docNumber
    };

    setCredentialsList((prev) => [newCred, ...prev]);
    setIsModalOpen(false);
    setDocTitle('');
    setDocNumber('');
    addToast('info', 'Documento en revisión', 'Tu comprobante fue enviado al equipo de validación institucional.');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
            <FileCheck2 className="w-7 h-7 text-[#2A4BF2]" />
            Verificación y Credenciales Académicas
          </h1>
          <p className="text-sm text-[#6B7789] mt-1">
            Gestiona tus cédulas profesionales, cartas de antecedentes no penales y certificaciones con validez oficial.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-sm font-semibold transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Subir nueva credencial
        </button>
      </div>

      {/* Tarjeta de Estatus de Verificación General */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-9 h-9" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#0B1220]">Perfil Docente Verificado Oficialmente</h2>
                <Badge variant="success">ACTIVO</Badge>
              </div>
              <p className="text-xs text-[#6B7789] mt-1 max-w-xl">
                Has acreditado satisfactoriamente el cotejo de antecedentes federales y la verificación de cédula profesional con el Registro Nacional de Profesionistas (SEP).
              </p>
            </div>
          </div>
          <div className="bg-[#F8F9FC] p-3 rounded-xl border border-[#E6E8F0] text-center w-full md:w-auto">
            <p className="text-xs text-[#6B7789]">Vigencia de antecedentes</p>
            <p className="text-sm font-bold text-emerald-700">Diciembre 2024</p>
          </div>
        </div>
      </div>

      {/* Lista de Documentos Oficiales Registrados */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B1220]">Documentos en Expediente</h3>
        <div className="divide-y divide-[#F1F3F7]">
          {credentialsList.map((doc) => (
            <div key={doc.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#EEF2FF] text-[#2A4BF2] shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0B1220]">{doc.title}</h4>
                  <p className="text-xs text-[#6B7789] mt-0.5">
                    Folio / Cédula: <span className="font-semibold text-[#0B1220]">{doc.documentNumber}</span> · Tamaño: {doc.fileSize}
                  </p>
                  <p className="text-[11px] text-[#9AA4B2] mt-0.5">
                    Cargado el {doc.uploadDate} {doc.verifiedDate ? `· Validado el ${doc.verifiedDate}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <Badge variant={doc.status === 'verificado' ? 'success' : doc.status === 'pendiente' ? 'warning' : 'danger'}>
                  {doc.status === 'verificado' ? 'COTEJADO CON SEP' : doc.status.toUpperCase()}
                </Badge>
                <button
                  onClick={() => addToast('info', 'Descarga iniciada', `Descargando comprobante oficial ${doc.documentNumber}.`)}
                  className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#3B4658] hover:bg-[#F8F9FC]"
                >
                  Ver PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal para subir nuevo documento */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Subir documento para verificación"
        description="Los documentos deben ser legibles y estar expedidos por autoridades oficiales reconocidas."
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0B1220] mb-1">Nombre o título del documento:</label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Ej. Cédula de Maestría en Educación"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1220] mb-1">Tipo de documento:</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            >
              <option value="titulo">Título o Cédula Profesional</option>
              <option value="antecedentes">Constancia de Antecedentes No Penales</option>
              <option value="identificacion">Identificación Oficial (INE / Pasaporte)</option>
              <option value="certificacion">Certificación Docente / Pedagógica</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1220] mb-1">Número de cédula o folio oficial:</label>
            <input
              type="text"
              value={docNumber}
              onChange={(e) => setDocNumber(e.target.value)}
              placeholder="Ej. CED-984021"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="border-2 border-dashed border-[#CBD5E1] rounded-2xl p-6 text-center bg-[#F8F9FC]">
            <Upload className="w-8 h-8 text-[#9AA4B2] mx-auto mb-2" />
            <p className="text-xs font-semibold text-[#0B1220]">Arrastra tu archivo aquí o haz clic para explorar</p>
            <p className="text-[11px] text-[#9AA4B2] mt-0.5">Formatos admitidos: PDF, JPG o PNG (Máximo 10 MB)</p>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-sm text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-sm font-semibold"
            >
              Enviar a revisión
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

