import React from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import {
  Award,
  Star,
  Clock,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  ThumbsUp,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const ReputacionProfesionalPage: React.FC = () => {
  const { tutors } = useApp();
  const tutor = tutors[0]; // Valeria Ríos

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <Award className="w-7 h-7 text-[#2A4BF2]" />
          Reputación Profesional y Métricas de Calidad
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Indicadores de desempeño calculados con base en las calificaciones y evaluaciones de sesiones auditadas.
        </p>
      </div>

      {/* Tarjetas Principales de KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Calificación Global</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{tutor.rating}</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Basado en {tutor.reviewsCount} evaluaciones</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Tasa de Puntualidad</span>
            <Clock className="w-4 h-4 text-[#2A4BF2]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{tutor.punctualityScore}%</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Ingreso a tiempo a la sala virtual</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Claridad Didáctica</span>
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{tutor.clarityScore}%</p>
          <p className="text-xs text-purple-700 font-semibold mt-1">Metodología valorada por alumnos</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Sesiones Concluidas</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">{tutor.completedSessions}</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">0 cancelaciones sin justificar</p>
        </div>
      </div>

      {/* Insignias Obtenidas */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B1220]">Insignias y Reconocimientos Institucionales</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {tutor.badges.map((badge, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-950">{badge}</p>
                <p className="text-[10px] text-emerald-700">Acreditación activa</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evaluaciones y Testimonios Recientes */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B1220]">Opiniones de Alumnos Verificados</h3>
          <span className="text-xs text-[#6B7789]">Últimas 3 sesiones evaluadas</span>
        </div>

        <div className="space-y-3">
          {[
            {
              author: 'Mateo H. (Estudiante Bachillerato)',
              date: 'Hace 3 días',
              rating: 5,
              comment: 'La profesora Valeria explica cálculo como nadie más. En una sola sesión entendí la regla de la cadena y pasé mi examen parcial con 10.'
            },
            {
              author: 'Sofía L. (Estudiante Universidad)',
              date: 'Hace 1 semana',
              rating: 5,
              comment: 'Súper puntual y muy paciente con los ejercicios de álgebra lineal. El material que comparte en pantalla es excelente.'
            },
            {
              author: 'Daniel G. (Preparatoria)',
              date: 'Hace 2 semanas',
              rating: 4.9,
              comment: 'Muy buena clase de física clásica. Despejó todas mis dudas sobre vectores y leyes de Newton.'
            }
          ].map((rev, i) => (
            <div key={i} className="p-4 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#0B1220]">{rev.author}</p>
                <div className="flex items-center text-amber-500 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                  {rev.rating}.0
                </div>
              </div>
              <p className="text-xs text-[#3B4658] leading-relaxed">"{rev.comment}"</p>
              <p className="text-[10px] text-[#9AA4B2]">{rev.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

