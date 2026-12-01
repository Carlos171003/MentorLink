import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { BookOpen, ShieldCheck, CheckCircle2, AlertOctagon } from 'lucide-react';

export const ConductCodePage: React.FC = () => {
  const { currentUser, updateCurrentUser } = useAuth();
  const { addToast } = useNotification();
  const [accepted, setAccepted] = useState(currentUser.codeOfConductAccepted || false);

  const handleAccept = () => {
    setAccepted(true);
    updateCurrentUser({ codeOfConductAccepted: true });
    addToast('success', 'Código de Conducta Aceptado', 'Has suscrito formalmente las directrices de integridad pedagógica.');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-[#2A4BF2]" />
          Código de Conducta Profesional y Protección al Estudiante (US052)
        </h1>
        <p className="text-sm text-[#6B7789] mt-0.5">
          Lineamientos éticos obligatorios para tutores, estudiantes y representantes en MentorLink.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 sm:p-8 shadow-xs space-y-5 text-xs text-[#3B4658] leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">1. Compromiso Ético y Rigor Académico</h3>
          <p>
            El tutor se compromete a impartir sus asesorías con puntualidad, honestidad intelectual, empatía y respeto absoluto por la dignidad del estudiante, fomentando el pensamiento crítico y el aprendizaje autónomo.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">2. Protección Integral a Menores de Edad</h3>
          <p>
            Queda estrictamente prohibido solicitar redes sociales personales, números de mensajería instantánea no supervisados o trasladar las clases a plataformas no autorizadas. Toda sesión debe desarrollarse en los canales institucionales.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">3. Cero Tolerancia al Acoso y Discriminación</h3>
          <p>
            Cualquier lenguaje ofensivo, insinuación fuera de lugar, discriminación por origen, género o religión, o conducta intimidatoria derivará en la suspensión inmediata preventiva de la cuenta (US048) y reporte a las autoridades competentes.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1220]">4. Mediación y Derecho de Apelación</h3>
          <p>
            En caso de reportes o controversias, el tutor y el estudiante contarán con acceso a un proceso de arbitraje imparcial y fundamentado a través del Centro de Seguridad y Apelaciones (US055).
          </p>
        </section>

        <div className="pt-4 border-t border-[#F1F3F7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            {accepted ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Código de conducta suscrito y vigente
              </span>
            ) : (
              <span className="text-amber-700 font-medium">
                Suscripción pendiente en tu expediente docente
              </span>
            )}
          </div>

          {!accepted && (
            <button
              onClick={handleAccept}
              className="px-5 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs transition-all"
            >
              Firmar y Aceptar Código de Conducta
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

