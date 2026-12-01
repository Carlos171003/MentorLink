import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Video, Calendar, Star, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HelpFaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Búsqueda y Asesorías',
      q: '¿Cómo busco y solicito una asesoría con un tutor?',
      a: 'Puedes ingresar a la sección "Explorar Tutores" e indicar la materia o el nombre del profesor que necesitas. Podrás filtrar por nivel académico y tarifa por hora. Al seleccionar un tutor, pulsa "Agendar" para elegir un horario disponible de su agenda.'
    },
    {
      category: 'Búsqueda y Asesorías',
      q: '¿Cómo accedo a la videollamada de mi asesoría (US005)?',
      a: 'Una vez que el tutor acepte tu solicitud, tu sesión aparecerá en "Mis Asesorías" con el enlace activo de videollamada externa (Google Meet / Zoom). Podrás ingresar pulsando "Entrar a videollamada".'
    },
    {
      category: 'Seguridad y Verificación',
      q: '¿Qué significa que un tutor tenga el sello "Verificado SEP" (US041, US042)?',
      a: 'Significa que el equipo de cumplimiento de MentorLink cotejó de manera oficial su cédula profesional en el Registro Nacional de Profesionistas de la SEP y validó su constancia de antecedentes no penales federales vigente.'
    },
    {
      category: 'Seguridad y Verificación',
      q: '¿Qué medidas de seguridad existen para estudiantes menores de edad (US045, US054)?',
      a: 'Los menores cuentan con un perfil protegido que requiere el consentimiento de su tutor legal. Los tutores legales disponen de un panel especial donde pueden consultar las clases programadas, grabaciones resguardadas y limitar los horarios de interacción.'
    },
    {
      category: 'Calificaciones y Reputación',
      q: '¿Cómo y cuándo puedo calificar una sesión recibida (US004, US020)?',
      a: 'Podrás calificar una sesión únicamente cuando haya sido marcada como "Completada". Podrás otorgar de 1 a 5 estrellas y escribir un comentario público opcional que se reflejará en el perfil del tutor.'
    },
    {
      category: 'Cancelaciones y Reprogramaciones',
      q: '¿Puedo cancelar o solicitar un cambio de horario (US016, US036)?',
      a: 'Sí, desde la vista "Mis Asesorías" puedes cancelar una sesión con confirmación previa para liberar el espacio o enviar una propuesta de reprogramación indicando el nuevo horario deseado.'
    }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-[#2A4BF2]" />
          Centro de Ayuda y Preguntas Frecuentes (US039)
        </h1>
        <p className="text-sm text-[#6B7789] mt-0.5">
          Resuelve tus dudas sobre el agendamiento de clases, políticas de seguridad y uso de la plataforma.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="border border-[#E6E8F0] rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full p-4 text-left flex items-center justify-between gap-3 bg-[#F8F9FC] hover:bg-white transition-colors"
              >
                <div>
                  <span className="text-[10px] font-bold text-[#2A4BF2] uppercase tracking-wider block mb-0.5">
                    {faq.category}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0B1220]">{faq.q}</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-[#2A4BF2] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#9AA4B2] shrink-0" />}
              </button>

              {isOpen && (
                <div className="p-4 bg-white border-t border-[#E6E8F0] text-xs text-[#3B4658] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Enlaces a Políticas y Código de Conducta */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/privacidad"
          className="p-5 rounded-2xl border border-[#E6E8F0] bg-white hover:border-[#2A4BF2] hover:shadow-sm transition-all block space-y-1"
        >
          <p className="text-xs font-bold text-[#0B1220] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Políticas de Privacidad y Tratamiento de Datos (US040)
          </p>
          <p className="text-[11px] text-[#6B7789]">Consulta cómo protegemos tu información y consentimientos.</p>
        </Link>

        <Link
          to="/codigo-conducta"
          className="p-5 rounded-2xl border border-[#E6E8F0] bg-white hover:border-[#2A4BF2] hover:shadow-sm transition-all block space-y-1"
        >
          <p className="text-xs font-bold text-[#0B1220] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-[#2A4BF2]" />
            Código de Conducta y Protección Infantil (US052)
          </p>
          <p className="text-[11px] text-[#6B7789]">Reglas éticas de interacción profesional entre tutores y alumnos.</p>
        </Link>
      </div>
    </div>
  );
};

