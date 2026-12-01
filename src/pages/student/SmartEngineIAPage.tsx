import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Modal } from '../../components/common/Modal';
import { TutorProfile } from '../../types';
import {
  Sparkles,
  Zap,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Star,
  ArrowRight,
  RotateCcw,
  BookOpen,
  CalendarDays,
  Target,
  BrainCircuit,
  Compass,
  GraduationCap,
  Clock,
  Video
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const SmartEngineIAPage: React.FC = () => {
  const { tutors, bookSession } = useApp();
  const { currentUser } = useAuth();
  const { addToast } = useNotification();

  // Estados del configurador de IA
  const [subject, setSubject] = useState('Cálculo I y II');
  const [academicLevel, setAcademicLevel] = useState('Universidad / Licenciatura');
  const [goal, setGoal] = useState('Aprobación de examen final / CENEVAL');
  const [modality, setModality] = useState('Online');
  const [intensity, setIntensity] = useState('Intensivo (2 a 3 sesiones semanales)');
  
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<{
    tutor: TutorProfile;
    matchScore: number;
    recommendedPlan: string;
    learningPhases: { phase: string; desc: string }[];
    pros: string;
    cons: string;
    comparison: string;
    alternativeTutors: TutorProfile[];
  } | null>(null);

  // Modal de reserva directa
  const [bookingTutor, setBookingTutor] = useState<TutorProfile | null>(null);
  const [bookingDate, setBookingDate] = useState('Mañana, 17:00');
  const [bookingNotes, setBookingNotes] = useState('');

  const stepsList = [
    'Consultando cédulas y perfiles docentes validados por SEP...',
    'Analizando métricas de efectividad pedagógica y calificaciones...',
    'Calculando compatibilidad de horarios, objetivos y metodología...',
    'Optimizando ruta personalizada de aprendizaje con IA...'
  ];

  const handleAnalyze = () => {
    setIsLoading(true);
    setLoadingStep(0);
    setResult(null);

    // Animación secuencial de pasos de IA
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < stepsList.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 600);

    setTimeout(() => {
      clearInterval(interval);
      setIsLoading(false);

      // Encontrar el mejor tutor según la materia seleccionada
      const matched = tutors.find((t) =>
        t.subjects.some((s) => s.toLowerCase().includes(subject.toLowerCase().split(' ')[0]))
      ) || tutors[0];

      const alternatives = tutors.filter((t) => t.id !== matched.id).slice(0, 2);

      setResult({
        tutor: matched,
        matchScore: 98.4,
        recommendedPlan: `Plan Personalizado de Alto Rendimiento en ${subject}`,
        learningPhases: [
          { phase: 'Fase 1: Diagnóstico', desc: 'Identificación de lagunas conceptuales previas y evaluación de base.' },
          { phase: 'Fase 2: Refuerzo Aplicado', desc: 'Resolución guiada de ejercicios tipo examen y dominio de fórmulas clave.' },
          { phase: 'Fase 3: Simulación CENEVAL', desc: 'Examen de prueba contra reloj con retroalimentación inmediata.' }
        ],
        pros: 'Garantía de Cédula SEP verificada y alta tasa de aprobación estudiantil (>96%).',
        cons: 'Alta demanda en fines de semana; se recomienda reservar con anticipación.',
        comparison: 'Este tutor supera en un 42% la velocidad de aprendizaje comparado con tutorías tradicionales no personalizadas.',
        alternativeTutors: alternatives
      });

      addToast('success', 'Ruta optimizada con IA', 'Se ha generado el emparejamiento con el tutor más compatible a tus metas.');
    }, 2500);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTutor) return;

    bookSession({
      tutorId: bookingTutor.id,
      tutorName: bookingTutor.name,
      tutorInitials: bookingTutor.initials,
      tutorSubject: subject,
      studentId: currentUser?.id || 'std-1',
      studentName: currentUser?.name || 'Estudiante MentorLink',
      date: bookingDate,
      time: '17:00 - 18:00',
      durationMinutes: 60,
      price: bookingTutor.hourlyRate,
      modality: modality as any,
      notes: bookingNotes || `Recomendación generada por Smart Engine IA: ${goal}`,
      isUnderageStudent: currentUser?.isUnderage
    });

    setBookingTutor(null);
    setBookingNotes('');
    addToast('success', 'Asesoría agendada', 'Tu tutor recibirá la notificación de inmediato.');
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] py-8 px-4 sm:px-6 flex flex-col items-center justify-center">
      {/* Luces y ambient glow de fondo centradas */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2A4BF2]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* CONTENEDOR PRINCIPAL: CENTRADO Y ENMEDIO */}
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center relative z-10 space-y-8">
        
        {/* Encabezado centrado */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2A4BF2]/10 border border-[#2A4BF2]/20 text-[#2A4BF2] text-xs font-bold tracking-wide shadow-xs animate-float">
            <Sparkles className="w-3.5 h-3.5 text-[#2A4BF2]" />
            <span>Smart Engine IA · Big Data & Matching</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1220] tracking-tight flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2A4BF2]/10 border border-[#2A4BF2]/20 text-[#2A4BF2] flex items-center justify-center shadow-inner">
              <Zap className="w-5 h-5 fill-[#2A4BF2]" />
            </div>
            <span>Recomendación Inteligente</span>
          </h1>

          <p className="text-sm sm:text-base text-[#6B7789] max-w-lg mx-auto leading-relaxed">
            Nuestra inteligencia artificial analiza tus metas de aprendizaje y encuentra al tutor ideal verificado por SEP en pocos segundos.
          </p>
        </div>

        {/* TARJETA DE CONFIGURACIÓN / PARÁMETROS (CENTRADA EN EL MEDIO) */}
        {!result && (
          <div className="w-full bg-white rounded-3xl border border-[#E6E8F0] shadow-xl hover:shadow-2xl hover:shadow-[#2A4BF2]/10 transition-all duration-500 p-6 sm:p-8 text-left relative overflow-hidden group">
            {/* Línea de luz superior estilo Innovaplay */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/50 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#2A4BF2]/5 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/10 transition-all duration-500 pointer-events-none" />

            <div className="flex items-center gap-2 pb-4 mb-5 border-b border-[#E6E8F0]">
              <BrainCircuit className="w-5 h-5 text-[#2A4BF2]" />
              <h2 className="text-base font-bold text-[#0B1220]">Parámetros de tu Necesidad Académica</h2>
            </div>

            <div className="space-y-4">
              {/* Materia */}
              <div>
                <label className="block text-xs font-bold text-[#6B7789] uppercase tracking-wider mb-1.5">
                  Materia o Área de Estudio
                </label>
                <div className="relative">
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8F9FC] text-sm text-[#0B1220] font-medium focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none transition-all"
                  >
                    <option value="Cálculo I y II">📐 Cálculo Diferencial e Integral</option>
                    <option value="Física Clásica">⚡ Física Clásica y Termodinámica</option>
                    <option value="Química Orgánica">🧪 Química General y Orgánica</option>
                    <option value="Álgebra Lineal">📊 Álgebra Lineal y Geometría</option>
                    <option value="Programación Web">💻 Programación Web y Algoritmos</option>
                  </select>
                </div>
              </div>

              {/* Nivel Académico y Modalidad en 2 columnas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#6B7789] uppercase tracking-wider mb-1.5">
                    Nivel Académico
                  </label>
                  <select
                    value={academicLevel}
                    onChange={(e) => setAcademicLevel(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8F9FC] text-sm text-[#0B1220] font-medium focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
                  >
                    <option value="Secundaria">Secundaria</option>
                    <option value="Preparatoria / Bachillerato">Preparatoria / Bachillerato</option>
                    <option value="Universidad / Licenciatura">Universidad / Licenciatura</option>
                    <option value="Posgrado / Profesional">Posgrado / Profesional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#6B7789] uppercase tracking-wider mb-1.5">
                    Modalidad
                  </label>
                  <select
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8F9FC] text-sm text-[#0B1220] font-medium focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
                  >
                    <option value="Online">💻 En Línea (Videollamada segura)</option>
                    <option value="Presencial">🏫 Presencial en campus</option>
                    <option value="Hibrida">🔄 Híbrida</option>
                  </select>
                </div>
              </div>

              {/* Objetivo de Aprendizaje */}
              <div>
                <label className="block text-xs font-bold text-[#6B7789] uppercase tracking-wider mb-1.5">
                  Objetivo Principal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8F9FC] text-sm text-[#0B1220] font-medium focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
                >
                  <option value="Aprobación de examen final / CENEVAL">🎯 Aprobación de examen final / CENEVAL</option>
                  <option value="Regularización urgente desde cero">⚡ Regularización urgente desde cero</option>
                  <option value="Proyecto práctico o tesis">📁 Desarrollo de proyecto práctico o tesis</option>
                  <option value="Excelencia académica y concurso">🏆 Excelencia académica y olimpiadas</option>
                </select>
              </div>

              {/* Intensidad */}
              <div>
                <label className="block text-xs font-bold text-[#6B7789] uppercase tracking-wider mb-1.5">
                  Ritmo / Intensidad Deseada
                </label>
                <select
                  value={intensity}
                  onChange={(e) => setIntensity(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8F9FC] text-sm text-[#0B1220] font-medium focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
                >
                  <option value="Intensivo (2 a 3 sesiones semanales)">🚀 Intensivo (2 a 3 sesiones semanales)</option>
                  <option value="Estándar (1 sesión semanal)">📅 Estándar (1 sesión semanal)</option>
                  <option value="Puntual (1 sesión de resolución de dudas)">⏱️ Puntual (1 sesión de resolución de dudas)</option>
                </select>
              </div>

              {/* Botón de Acción Centrado y con Glow */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#2A4BF2]/25 hover:shadow-xl hover:shadow-[#2A4BF2]/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 disabled:opacity-75 disabled:pointer-events-none"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analizando con Smart Engine IA...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Analizar y Emparejar con IA</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Estado de carga animado paso a paso en el centro */}
            {isLoading && (
              <div className="mt-6 p-4 rounded-2xl bg-[#F8F9FC] border border-[#E6E8F0] space-y-3 animate-pulse">
                <div className="flex items-center justify-between text-xs font-bold text-[#0B1220]">
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-[#2A4BF2] animate-spin" />
                    Paso {loadingStep + 1} de {stepsList.length}
                  </span>
                  <span className="text-[#2A4BF2] font-mono">{Math.round(((loadingStep + 1) / stepsList.length) * 100)}%</span>
                </div>
                {/* Barra de progreso */}
                <div className="w-full h-1.5 bg-[#E6E8F0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2A4BF2] transition-all duration-500 rounded-full"
                    style={{ width: `${((loadingStep + 1) / stepsList.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[#6B7789] text-center font-medium italic">
                  "{stepsList[loadingStep]}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* RESULTADO DE LA IA: CENTRADO Y ENMEDIO */}
        {result && !isLoading && (
          <div className="w-full space-y-6 animate-in fade-in duration-500">
            {/* Tarjeta Principal de Recomendación */}
            <div className="bg-white rounded-3xl border border-[#E6E8F0] shadow-2xl p-6 sm:p-8 text-left relative overflow-hidden group">
              {/* Línea luminosa superior y ambient glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2] to-transparent" />
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#2A4BF2]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E8F0]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center font-bold text-xl shadow-inner">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2A4BF2] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full border border-[#2A4BF2]/20">
                        {result.matchScore}% Compatibilidad
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#0B1220] mt-0.5">Tutor Recomendado por IA</h2>
                  </div>
                </div>

                <button
                  onClick={() => setResult(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7789] hover:text-[#2A4BF2] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reconfigurar
                </button>
              </div>

              {/* Ficha del Tutor Emparejado */}
              <div className="mt-6 p-5 rounded-2xl bg-[#F8F9FC] border border-[#E6E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#2A4BF2] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    {result.tutor.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#0B1220]">{result.tutor.name}</h3>
                      <span className="p-1 rounded-full bg-emerald-100 text-emerald-700" title="Cédula SEP Verificada">
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-xs text-[#6B7789]">{result.tutor.bio.slice(0, 75)}...</p>
                    <div className="mt-1.5 flex items-center gap-2 text-xs">
                      <div className="flex items-center text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
                        {result.tutor.rating}
                      </div>
                      <span className="text-[#9AA4B2]">·</span>
                      <span className="text-[#6B7789]">{result.tutor.reviewsCount} reseñas</span>
                      <span className="text-[#9AA4B2]">·</span>
                      <span className="font-bold text-[#2A4BF2]">${result.tutor.hourlyRate} MXN/hr</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setBookingTutor(result.tutor)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#2A4BF2]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shrink-0"
                >
                  <CalendarDays className="w-4 h-4" />
                  Agendar con este tutor
                </button>
              </div>

              {/* Ruta de Aprendizaje Generada */}
              <div className="mt-6 space-y-3">
                <h3 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#2A4BF2]" />
                  {result.recommendedPlan}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {result.learningPhases.map((phase, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white border border-[#E6E8F0] shadow-xs space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#2A4BF2] bg-[#EEF2FF] px-2 py-0.5 rounded-md">
                        {phase.phase}
                      </span>
                      <p className="text-xs text-[#3B4658] mt-1 leading-relaxed">
                        {phase.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Justificación y Comparativa */}
              <div className="mt-6 pt-5 border-t border-[#E6E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60">
                  <p className="font-bold text-emerald-800 uppercase text-[10px] tracking-wider mb-1">
                    ✓ Ventaja Pedagógica
                  </p>
                  <p className="text-emerald-950 font-medium leading-relaxed">
                    {result.pros}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/60">
                  <p className="font-bold text-blue-800 uppercase text-[10px] tracking-wider mb-1">
                    ⚡ Índice de Eficiencia
                  </p>
                  <p className="text-blue-950 font-medium leading-relaxed">
                    {result.comparison}
                  </p>
                </div>
              </div>
            </div>

            {/* Alternativas sugeridas en el centro */}
            <div className="w-full text-left space-y-3">
              <h3 className="text-xs font-bold text-[#6B7789] uppercase tracking-wider px-1">
                Otras opciones compatibles analizadas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.alternativeTutors.map((alt) => (
                  <div
                    key={alt.id}
                    className="p-4 rounded-2xl bg-white border border-[#E6E8F0] shadow-xs hover:border-[#2A4BF2]/30 hover:shadow-md transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F1F3F7] text-[#0B1220] flex items-center justify-center font-bold text-sm">
                        {alt.initials}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0B1220]">{alt.name}</h4>
                        <p className="text-xs text-[#6B7789]">{alt.subjects.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setBookingTutor(alt)}
                      className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] hover:border-[#2A4BF2] hover:bg-[#EEF2FF] text-xs font-semibold text-[#0B1220] transition-colors"
                    >
                      Ver
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Botón final para reiniciar */}
            <div className="pt-2 text-center">
              <button
                onClick={() => setResult(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8F9FC] text-xs font-bold text-[#0B1220] shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <RotateCcw className="w-4 h-4 text-[#2A4BF2]" />
                Realizar un nuevo análisis
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal para agendar con el tutor seleccionado */}
      {bookingTutor && (
        <Modal
          isOpen={!!bookingTutor}
          onClose={() => setBookingTutor(null)}
          title={`Agendar asesoría con ${bookingTutor.name}`}
          maxWidth="md"
        >
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#EEF2FF] border border-[#2A4BF2]/20 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#2A4BF2] shrink-0" />
              <p className="text-xs text-[#2A4BF2] font-medium">
                Esta solicitud incluirá la ruta de aprendizaje recomendada por el Smart Engine IA.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Materia</label>
              <input
                type="text"
                readOnly
                value={subject}
                className="w-full px-3 py-2 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] text-xs font-semibold text-[#0B1220]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Fecha y Horario sugerido</label>
              <select
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                <option value="Mañana, 17:00">Mañana, 17:00 a 18:00</option>
                <option value="Mañana, 19:00">Mañana, 19:00 a 20:00</option>
                <option value="Sábado, 10:00">Sábado, 10:00 a 11:00</option>
                <option value="Sábado, 12:00">Sábado, 12:00 a 13:00</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Notas o temas a tratar</label>
              <textarea
                rows={3}
                value={bookingNotes}
                onChange={(e) => setBookingNotes(e.target.value)}
                placeholder="Ej. Quiero revisar derivadas trigonométricas y dudas para mi examen del viernes..."
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setBookingTutor(null)}
                className="px-4 py-2 rounded-xl border border-[#CBD5E1] text-xs font-medium text-[#6B7789] hover:bg-[#F8F9FC]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-md shadow-[#2A4BF2]/20 hover:scale-[1.02] transition-all"
              >
                Confirmar reserva (${bookingTutor.hourlyRate} MXN)
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
