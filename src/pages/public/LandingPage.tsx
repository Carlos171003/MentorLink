import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Modal } from '../../components/common/Modal';
import {
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  Search,
  Star,
  Users,
  Building2,
  Lock,
  ArrowRight,
  Video,
  Clock,
  Sparkles,
  Award,
  Zap
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { tutors, bookSession } = useApp();
  const { setRole } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [selectedTutorId, setSelectedTutorId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('Hoy, 18:00');
  const [sessionNotes, setSessionNotes] = useState('');

  const selectedTutor = tutors.find((t) => t.id === selectedTutorId);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTutor) return;

    bookSession({
      tutorId: selectedTutor.id,
      tutorName: selectedTutor.name,
      tutorInitials: selectedTutor.initials,
      tutorSubject: selectedTutor.subjects[0] || 'Asesoría Académica',
      studentId: 'user-std-1',
      studentName: 'Mateo Herrera',
      date: selectedDate,
      time: '18:00 - 19:00',
      durationMinutes: 60,
      price: selectedTutor.hourlyRate,
      modality: 'Online',
      notes: sessionNotes,
      isUnderageStudent: true
    });

    setSelectedTutorId(null);
    setSessionNotes('');
  };

  return (
    <div className="w-full bg-white">
      {/* SECCIÓN HERO (Fiel a Landing pública-export.html) */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-[#E6E8F0] bg-gradient-to-b from-[#F8F9FC] via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Texto Hero */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Antetítulo */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold tracking-wide">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Identidad y credenciales verificadas oficialmente</span>
              </div>

              {/* Titular */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B1220] tracking-tight leading-[1.15]">
                Aprende con un tutor <br />
                <span className="font-serif italic text-[#2A4BF2] font-normal">en quien puedes confiar.</span>
              </h1>

              {/* Subtítulo */}
              <p className="text-base sm:text-lg text-[#3B4658] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                MentorLink es la plataforma líder en educación segura. Cada docente pasa por validación de antecedentes penales federales, títulos oficiales y protocolos de supervisión en tiempo real para estudiantes y familias.
              </p>

              {/* Botones de Acción */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/estudiante/buscar"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-semibold text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Buscar un tutor
                </Link>
                <button
                  onClick={() => {
                    setRole('tutor');
                    navigate('/tutor/verificacion');
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8F9FC] text-[#0B1220] font-semibold text-base transition-colors flex items-center justify-center gap-2"
                >
                  <Award className="w-5 h-5 text-[#2A4BF2]" />
                  Soy tutor profesional
                </button>
              </div>

              {/* Métricas de confianza */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#E6E8F0] max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">100%</p>
                  <p className="text-xs text-[#6B7789] mt-0.5">Cédulas verificadas</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">0%</p>
                  <p className="text-xs text-[#6B7789] mt-0.5">Tolerancia a incidentes</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">4.95 / 5</p>
                  <p className="text-xs text-[#6B7789] mt-0.5">Satisfacción promedio</p>
                </div>
              </div>
            </div>

            {/* Tarjeta Destacada Tutor (Valeria Ríos - Fiel al diseño) */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden bg-white rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl hover:shadow-[#2A4BF2]/10 border border-[#E6E8F0] hover:border-[#2A4BF2]/40 transition-all duration-500">
                {/* Línea luminosa superior y ambient glow estilo Innovaplay */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/50 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
                <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#2A4BF2]/10 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/20 transition-all duration-500 pointer-events-none" />

                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-300 border border-white/20">
                      VR
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-[#0B1220] group-hover:text-[#2A4BF2] transition-colors">Valeria Ríos</h3>
                        <span className="p-1 rounded-full bg-emerald-100 text-emerald-700" title="Verificada Oficialmente">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                      </div>
                      <p className="text-xs text-[#6B7789]">Lic. en Matemáticas y Física · UNAM</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-[#2A4BF2] bg-[#EEF2FF] px-3 py-1 rounded-xl border border-[#2A4BF2]/15 shadow-xs">
                    $350 <span className="text-xs text-[#6B7789] font-normal">/ hora</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#0B1220] font-medium">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="ml-1 font-bold">4.95</span>
                  </div>
                  <span className="text-[#9AA4B2]">·</span>
                  <span className="text-[#6B7789]">128 reseñas verificadas</span>
                  <span className="text-[#9AA4B2]">·</span>
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/50">
                    Top Tutor 2024
                  </span>
                </div>

                <p className="mt-3.5 text-xs text-[#3B4658] leading-relaxed">
                  "Docente universitaria con más de 6 años de experiencia en cálculo diferencial, álgebra lineal y preparación preuniversitaria."
                </p>

                {/* Materias */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Cálculo I y II', 'Física Clásica', 'Álgebra Lineal'].map((sub) => (
                    <span key={sub} className="px-2.5 py-1 rounded-lg bg-[#F1F3F7] text-[#3B4658] text-xs font-medium border border-slate-200/50">
                      {sub}
                    </span>
                  ))}
                </div>

                {/* Credenciales certificadas */}
                <div className="mt-5 p-3 rounded-2xl bg-[#F8F9FC] border border-[#E6E8F0] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#0B1220]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Cédula Profesional SEP
                    </span>
                    <span className="text-emerald-700 font-semibold text-[11px]">Validada</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#0B1220]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Antecedentes No Penales
                    </span>
                    <span className="text-emerald-700 font-semibold text-[11px]">Vigente 2024</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedTutorId('tut-1')}
                  className="mt-5 w-full py-3.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-bold text-sm shadow-lg shadow-[#2A4BF2]/25 hover:shadow-xl hover:shadow-[#2A4BF2]/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Video className="w-4 h-4" />
                  Agendar asesoría de prueba
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4 PILARES DE SEGURIDAD MENTORLINK */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E6E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-[#2A4BF2] tracking-wider uppercase">Confianza Total</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1220] tracking-tight mt-2">
              Un estándar riguroso de seguridad académica
            </p>
            <p className="text-base text-[#6B7789] mt-3">
              Diseñado en colaboración con instituciones educativas y comités de protección de menores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
                title: 'Verificación Oficial 100%',
                desc: 'Cotejo automatizado con el registro nacional de profesionistas SEP y cartas de antecedentes no penales vigentes.'
              },
              {
                icon: <Lock className="w-6 h-6 text-[#2A4BF2]" />,
                title: 'Aulas Seguras y Grabadas',
                desc: 'Salas de videoconferencia institucionales con supervisión de grabaciones para protección del estudiante y del tutor.'
              },
              {
                icon: <Users className="w-6 h-6 text-purple-600" />,
                title: 'Control Parental Activo',
                desc: 'Los tutores legales reciben reportes de asistencia en tiempo real y configuran horarios y consentimientos aprobados.'
              },
              {
                icon: <Sparkles className="w-6 h-6 text-amber-600" />,
                title: 'Botón SOS y Mediación',
                desc: 'Canal de auxilio inmediato y comisiones de honor para investigar cualquier reporte de conducta en menos de 2 horas.'
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl border border-[#E6E8F0] bg-[#F8F9FC]/60 hover:bg-white hover:shadow-lg transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E6E8F0] flex items-center justify-center shadow-xs">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0B1220]">{feature.title}</h3>
                <p className="text-sm text-[#6B7789] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* BANNER SMART ENGINE IA (CENTRADO Y ENMEDIO CON ESTILO INNOVAPLAY) */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#F8F9FC] to-white border border-[#2A4BF2]/20 p-8 sm:p-10 text-center shadow-lg hover:shadow-2xl hover:shadow-[#2A4BF2]/10 transition-all duration-500">
              {/* Línea de luz y glow ambiental */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2] to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2A4BF2]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2A4BF2]/10 border border-[#2A4BF2]/20 text-[#2A4BF2] text-xs font-bold tracking-wide shadow-xs mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#2A4BF2]" />
                <span>Nuevo: Inteligencia Artificial Pedagógica</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center justify-center gap-2">
                <Zap className="w-6 h-6 text-[#2A4BF2] fill-[#2A4BF2]" />
                <span>¿No sabes qué tutor elegir? Deja que la IA lo resuelva</span>
              </h3>

              <p className="mt-2.5 text-sm sm:text-base text-[#6B7789] max-w-xl mx-auto leading-relaxed">
                Ingresa tus materias, nivel académico y objetivos. Nuestro <strong>Smart Engine IA</strong> generará una ruta de aprendizaje personalizada y el emparejamiento óptimo con tutores validados por SEP.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/estudiante/ia"
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-bold text-sm shadow-lg shadow-[#2A4BF2]/25 hover:shadow-xl hover:shadow-[#2A4BF2]/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Probar Smart Engine IA Ahora
                </Link>
                <Link
                  to="/estudiante/buscar"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8F9FC] text-[#0B1220] hover:text-[#2A4BF2] font-semibold text-sm transition-all flex items-center justify-center gap-2"
                >
                  Explorar manualmente
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO RÁPIDO DE TUTORES DISPONIBLES */}
      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220]">Tutores Verificados Destacados</h2>
              <p className="text-sm text-[#6B7789] mt-1">Profesores listos para acompañarte en tus metas académicas.</p>
            </div>
            <Link
              to="/estudiante/buscar"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A4BF2] hover:underline"
            >
              Ver todos los tutores ({tutors.length})
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutors.slice(0, 3).map((tutor) => (
              <div
                key={tutor.id}
                className="group relative overflow-hidden bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-xs hover:border-[#2A4BF2]/40 hover:shadow-xl hover:shadow-[#2A4BF2]/10 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Línea luminosa superior y ambient light estilo Innovaplay */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/40 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#2A4BF2]/5 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/15 transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl ${tutor.avatarBg} text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300 border border-white/20`}>
                        {tutor.initials}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0B1220] flex items-center gap-1.5 group-hover:text-[#2A4BF2] transition-colors">
                          {tutor.name}
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        </h3>
                        <p className="text-xs text-[#6B7789] line-clamp-1">{tutor.title}</p>
                      </div>
                    </div>
                    <span className="font-bold text-[#0B1220] text-sm">${tutor.hourlyRate}/h</span>
                  </div>

                  <p className="text-xs text-[#3B4658] mt-3 line-clamp-2 leading-relaxed">{tutor.bio}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tutor.subjects.slice(0, 3).map((sub) => (
                      <span key={sub} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-[#EEF2FF] text-[#2A4BF2] font-medium border border-[#2A4BF2]/10">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F3F7] flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-[#0B1220]">{tutor.rating}</span>
                    <span className="text-[#9AA4B2]">({tutor.reviewsCount})</span>
                  </div>
                  <button
                    onClick={() => setSelectedTutorId(tutor.id)}
                    className="px-4 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold shadow-md shadow-[#2A4BF2]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Agendar asesoría
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL DE RESERVA / AGENDAR ASESORÍA */}
      <Modal
        isOpen={!!selectedTutorId}
        onClose={() => setSelectedTutorId(null)}
        title={`Solicitar asesoría con ${selectedTutor?.name}`}
        description="Selecciona un horario disponible y confirma tu sesión en el aula virtual segura."
        maxWidth="lg"
      >
        {selectedTutor && (
          <form onSubmit={handleBookSubmit} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#F8F9FC] border border-[#E6E8F0] flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#6B7789]">Tarifa acordada</p>
                <p className="text-lg font-bold text-[#0B1220]">${selectedTutor.hourlyRate} MXN / 60 min</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-[#6B7789]">Supervisión</p>
                <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                  Aula institucional protegida
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1220] mb-1.5">
                Materia o tema principal:
              </label>
              <select className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]">
                {selectedTutor.subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1220] mb-1.5">
                Horario propuesto:
              </label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
              >
                <option value="Hoy, 18:00">Hoy · 18:00 - 19:00 hrs (Disponible)</option>
                <option value="Mañana, 16:30">Mañana · 16:30 - 17:30 hrs (Disponible)</option>
                <option value="Sábado, 10:00">Sábado · 10:00 - 11:00 hrs (Disponible)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1220] mb-1.5">
                Notas previas para el docente (opcional):
              </label>
              <textarea
                rows={3}
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Indica qué ejercicios o temario te gustaría repasar durante la clase..."
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] placeholder:text-[#9AA4B2] focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedTutorId(null)}
                className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-sm font-medium text-[#3B4658] hover:bg-[#F8F9FC]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/10"
              >
                Confirmar y enviar solicitud
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

