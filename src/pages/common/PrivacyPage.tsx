import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ShieldCheck, Lock, CheckCircle2, FileText } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  const { currentUser, updateCurrentUser } = useAuth();
  const { addToast } = useNotification();
  const [accepted, setAccepted] = useState(currentUser.privacyAccepted || false);

  const handleAccept = () => {
    setAccepted(true);
    updateCurrentUser({ privacyAccepted: true });
    addToast('success', 'Consentimiento registrado', 'Has aceptado la Política de Privacidad vigente (v2.1 - 2024).');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-7 h-7 text-emerald-600" />
          Políticas de Privacidad y Tratamiento de Datos Personales (US040)
        </h1>
        <p className="text-sm text-[#6B7789] mt-0.5">
          Versión vigente 2.1 · Última actualización: Mayo 2024
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 sm:p-8 shadow-xs space-y-5 text-xs text-[#3B4658] leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">1. Responsable del Tratamiento</h3>
          <p>
            MentorLink actúa como responsable de los datos personales recabados de estudiantes, tutores, padres de familia e instituciones educativas, garantizando que su tratamiento se apegue a la normativa vigente en materia de protección de datos personales.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">2. Datos Personales Recabados</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Estudiantes:</strong> Nombre, correo electrónico, nivel académico, materias de interés y objetivos de aprendizaje.</li>
            <li><strong>Tutores:</strong> Cédula profesional, títulos académicos validados ante la SEP, cartas de antecedentes no penales e identificación oficial.</li>
            <li><strong>Menores de edad:</strong> Nombre y datos de contacto de su responsable legal debidamente acreditado.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">3. Finalidades Primarias y Videollamadas Seguras</h3>
          <p>
            La información se utiliza para vincular a estudiantes con tutores calificados, coordinar horarios de asesoría, generar enlaces protegidos de videollamada y procesar reportes de seguridad escolar. No comercializamos datos personales con terceros.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">4. Confidencialidad y Derechos ARCO</h3>
          <p>
            Los usuarios pueden ejercer sus derechos de acceso, rectificación, cancelación u oposición a través de la sección de perfil o mediante solicitud directa al comité de privacidad institucional.
          </p>
        </section>

        <div className="pt-4 border-t border-[#F1F3F7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            {accepted ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Política aceptada en tu cuenta
              </span>
            ) : (
              <span className="text-amber-700 font-medium">
                Pendiente de confirmación de lectura en tu perfil
              </span>
            )}
          </div>

          {!accepted && (
            <button
              onClick={handleAccept}
              className="px-5 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs transition-all"
            >
              Aceptar Política de Privacidad
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

