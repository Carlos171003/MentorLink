import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import {
  Search,
  Filter,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
  BookOpen,
  Video,
  FileCheck2,
  Sparkles,
  Heart,
  ArrowUpDown,
  SlidersHorizontal,
  Info,
  Calendar,
  Building,
  UserCheck
} from 'lucide-react';

export const BuscarTutoresPage: React.FC = () => {
  const { tutors, bookSession, favorites, toggleFavorite, subjects } = useApp();
  const { currentUser } = useAuth();
  const { addToast } = useNotification();

  // Estados de Búsqueda y Filtros
  const [query, setQuery] = useState('');
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('Todas');
  const [selectedLevel, setSelectedLevel] = useState('Todos');
  const [maxPrice, setMaxPrice] = useState(500);
  const [sortBy, setSortBy] = useState<'rating' | 'name' | 'priceAsc'>('rating');

  // Vista activa: Catálogo General, Recomendados (US006) o Favoritos (US030)
  const [activeTab, setActiveTab] = useState<'catalogo' | 'recomendados' | 'favoritos'>('catalogo');

  // Modales
  const [bookingTutorId, setBookingTutorId] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [sessionNotes, setSessionNotes] = useState('');
  const [viewingTutorId, setViewingTutorId] = useState<string | null>(null);

  // CA05 US001: Manejo de Búsqueda Vacía
  const handleExplicitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() && selectedSubject === 'Todas') {
      addToast('info', 'Indica un criterio de búsqueda', 'Escribe el nombre de la materia o del profesor que deseas consultar.');
      return;
    }
    setSearchTriggered(true);
  };

  const handleClearFilters = () => {
    setQuery('');
    setSelectedSubject('Todas');
    setSelectedLevel('Todos');
    setMaxPrice(500);
    setSortBy('rating');
    setActiveTab('catalogo');
    addToast('info', 'Filtros restablecidos', 'Se muestra nuevamente el catálogo completo de tutores.');
  };

  // Filtrado y Ordenamiento
  const filteredTutors = useMemo(() => {
    let list = [...tutors];

    // Pestaña Favoritos (US030)
    if (activeTab === 'favoritos') {
      list = list.filter((t) => favorites.includes(t.id));
    }

    // Pestaña Recomendados para ti (US006)
    if (activeTab === 'recomendados') {
      const studentSubjects = currentUser.interestSubjects || ['Cálculo I y II', 'Física Clásica'];
      const studentLevel = currentUser.academicLevel || 'Bachillerato';
      list = list.filter((tutor) => {
        const matchesSubject = tutor.subjects.some((s) => studentSubjects.includes(s));
        const matchesLevel = tutor.levels.includes(studentLevel);
        return matchesSubject || matchesLevel;
      });
    }

    // Filtro por texto: Materia (US001) y Nombre (US028)
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((tutor) => {
        const matchName = tutor.name.toLowerCase().includes(q);
        const matchSubject = tutor.subjects.some((s) => s.toLowerCase().includes(q));
        const matchTitle = tutor.title.toLowerCase().includes(q);
        return matchName || matchSubject || matchTitle;
      });
    }

    // Filtro por Materia Específica (US012)
    if (selectedSubject !== 'Todas') {
      list = list.filter((tutor) =>
        tutor.subjects.some((s) => s.toLowerCase().includes(selectedSubject.toLowerCase()))
      );
    }

    // Filtro por Nivel Académico (US012)
    if (selectedLevel !== 'Todos') {
      list = list.filter((tutor) => tutor.levels.includes(selectedLevel));
    }

    // Filtro por Precio Máximo
    list = list.filter((tutor) => tutor.hourlyRate <= maxPrice);

    // Ordenamiento (US029)
    list.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'priceAsc') return a.hourlyRate - b.hourlyRate;
      return 0;
    });

    return list;
  }, [tutors, query, selectedSubject, selectedLevel, maxPrice, sortBy, activeTab, favorites, currentUser]);

  const bookingTutor = tutors.find((t) => t.id === bookingTutorId);
  const viewingTutor = tutors.find((t) => t.id === viewingTutorId);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTutor) return;

    const finalSlot = selectedSlot || bookingTutor.availableSlots[0] || 'Hoy, 18:00';

    bookSession({
      tutorId: bookingTutor.id,
      tutorName: bookingTutor.name,
      tutorInitials: bookingTutor.initials,
      tutorSubject: bookingTutor.subjects[0] || 'Asesoría Académica',
      studentId: currentUser.id,
      studentName: currentUser.name,
      date: finalSlot,
      time: '18:00 - 19:00',
      durationMinutes: 60,
      price: bookingTutor.hourlyRate,
      modality: 'Online',
      notes: sessionNotes,
      isUnderageStudent: currentUser.isUnderage
    });

    setBookingTutorId(null);
    setSessionNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight">
          Catálogo de Tutores y Docentes Verificados
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Busca por materia, nombre o nivel académico. Todos los profesores cuentan con cédula profesional cotejada y antecedentes federales limpios.
        </p>
      </div>

      {/* Pestañas de Vista: Catálogo General, Recomendados (US006), Favoritos (US030) */}
      <div className="flex border-b border-[#E6E8F0] gap-4 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('catalogo')}
          className={`pb-3 border-b-2 flex items-center gap-1.5 transition-colors ${
            activeTab === 'catalogo'
              ? 'border-[#2A4BF2] text-[#2A4BF2] font-bold'
              : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
          }`}
        >
          <Search className="w-4 h-4" />
          Todos los Tutores ({tutors.length})
        </button>

        <button
          onClick={() => setActiveTab('recomendados')}
          className={`pb-3 border-b-2 flex items-center gap-1.5 transition-colors ${
            activeTab === 'recomendados'
              ? 'border-[#2A4BF2] text-[#2A4BF2] font-bold'
              : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          Recomendados para ti (US006)
        </button>

        <button
          onClick={() => setActiveTab('favoritos')}
          className={`pb-3 border-b-2 flex items-center gap-1.5 transition-colors ${
            activeTab === 'favoritos'
              ? 'border-[#2A4BF2] text-[#2A4BF2] font-bold'
              : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          Mis Favoritos ({favorites.length})
        </button>
      </div>

      {/* Barra de Filtros, Búsqueda y Ordenamiento */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-4 sm:p-5 shadow-xs space-y-4">
        <form onSubmit={handleExplicitSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Input de Búsqueda por Materia o Nombre (US001, US028) */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#9AA4B2] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por materia (ej. Cálculo) o nombre (ej. Valeria)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          {/* Filtro por Materia (US012, US023) */}
          <div className="md:col-span-3">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            >
              <option value="Todas">Todas las materias</option>
              {subjects.filter((s) => s.active).map((sub) => (
                <option key={sub.id} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por Nivel Académico (US012) */}
          <div className="md:col-span-2">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            >
              <option value="Todos">Todos los niveles</option>
              <option value="Secundaria">Secundaria</option>
              <option value="Bachillerato">Bachillerato</option>
              <option value="Universidad">Universidad</option>
            </select>
          </div>

          {/* Control de Ordenamiento (US029) */}
          <div className="md:col-span-2">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                <option value="rating">Mayor Calificación</option>
                <option value="name">Alfabético (A-Z)</option>
                <option value="priceAsc">Precio: Menor a Mayor</option>
              </select>
            </div>
          </div>
        </form>

        {/* Resumen y botón para limpiar filtros (CA05 US012) */}
        <div className="flex flex-wrap items-center justify-between pt-2 border-t border-[#F1F3F7] text-xs text-[#6B7789] gap-2">
          <div className="flex items-center gap-2">
            <span>Mostrando {filteredTutors.length} tutores disponibles</span>
            {(query || selectedSubject !== 'Todas' || selectedLevel !== 'Todos') && (
              <button
                onClick={handleClearFilters}
                className="text-[#2A4BF2] font-semibold hover:underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>
          <span className="flex items-center gap-1 text-emerald-700 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Cédulas validadas ante la SEP
          </span>
        </div>
      </div>

      {/* ESTADO VACÍO CUANDO NO HAY COINCIDENCIAS (CA04 US001, CA06 US012, CA04 US028) */}
      {filteredTutors.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-12 text-center text-[#6B7789] space-y-3">
          <Info className="w-12 h-12 text-[#CBD5E1] mx-auto" />
          <h3 className="text-base font-bold text-[#0B1220]">No se encontraron tutores con los criterios seleccionados</h3>
          <p className="text-xs text-[#6B7789] max-w-md mx-auto">
            Intenta buscar con otra materia, cambiar el nivel escolar o restablecer los filtros para ver todas las opciones disponibles.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-4 py-2 rounded-xl bg-[#2A4BF2] text-white text-xs font-semibold shadow-xs"
          >
            Ver todos los tutores
          </button>
        </div>
      ) : (
        /* GRID DE TUTORES RESPONSIVO */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => {
            const isFav = favorites.includes(tutor.id);
            return (
              <div
                key={tutor.id}
                className="group relative overflow-hidden rounded-3xl border border-[#E6E8F0] bg-white p-5 sm:p-6 shadow-xs hover:border-[#2A4BF2]/40 hover:shadow-xl hover:shadow-[#2A4BF2]/10 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Línea luminosa superior y ambient light estilo Innovaplay */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/40 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#2A4BF2]/5 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/15 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Botón Favorito (US030) */}
                  <button
                    onClick={() => toggleFavorite(tutor.id)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#F8F9FC] text-[#9AA4B2] transition-colors z-10"
                    title={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                  >
                    <Heart
                      className={`w-5 h-5 transition-transform active:scale-125 ${
                        isFav ? 'text-rose-500 fill-rose-500' : 'hover:text-rose-400'
                      }`}
                    />
                  </button>

                  {/* Encabezado Tutor */}
                  <div className="flex items-start gap-3.5 pr-8">
                    <div className={`w-12 h-12 rounded-2xl ${tutor.avatarBg} text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300 border border-white/20`}>
                      {tutor.initials}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B1220] flex items-center gap-1.5 leading-tight group-hover:text-[#2A4BF2] transition-colors">
                        {tutor.name}
                        <span title="Identidad Verificada">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        </span>
                      </h3>
                      <p className="text-xs text-[#6B7789] line-clamp-1">{tutor.title}</p>
                      <p className="text-[11px] text-[#9AA4B2]">{tutor.university}</p>
                    </div>
                  </div>

                  {/* Precio y Calificaciones (US020) */}
                  <div className="mt-4 flex items-center justify-between text-xs bg-[#F8F9FC] p-2.5 rounded-xl border border-[#E6E8F0]">
                    <div className="flex items-center gap-1 text-amber-600 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{tutor.rating}</span>
                      <span className="text-[#9AA4B2] font-normal">({tutor.reviewsCount})</span>
                    </div>
                    <span className="text-base font-extrabold text-[#2A4BF2]">
                      ${tutor.hourlyRate} <span className="text-[10px] text-[#6B7789] font-normal">MXN/h</span>
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="mt-3 text-xs text-[#3B4658] leading-relaxed line-clamp-2">
                    {tutor.bio}
                  </p>

                  {/* Materias (US001) */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tutor.subjects.map((sub) => (
                      <span key={sub} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-[#EEF2FF] text-[#2A4BF2] font-medium border border-[#2A4BF2]/10">
                        {sub}
                      </span>
                    ))}
                  </div>

                  {/* Disponibilidad Próxima (US013) */}
                  <div className="mt-3 text-[11px] text-[#6B7789] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Próximo horario: <strong className="text-[#0B1220]">{tutor.availableSlots[0] || 'Por acordar'}</strong></span>
                  </div>
                </div>

                {/* Acciones: Consultar Perfil Detallado (US031) y Solicitar Asesoría (US003) */}
                <div className="mt-5 pt-4 border-t border-[#F1F3F7] grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setViewingTutorId(tutor.id)}
                    className="py-2.5 px-3 rounded-xl border border-[#CBD5E1] text-[#3B4658] hover:border-[#2A4BF2]/40 hover:bg-[#F8F9FC] hover:text-[#2A4BF2] text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-[#2A4BF2]" />
                    Ver Perfil
                  </button>
                  <button
                    onClick={() => {
                      setBookingTutorId(tutor.id);
                      setSelectedSlot(tutor.availableSlots[0] || 'Hoy, 18:00');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold shadow-md shadow-[#2A4BF2]/20 hover:shadow-[#2A4BF2]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1"
                  >
                    <Video className="w-3.5 h-3.5" />
                    Agendar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL DE RESERVA / SOLICITUD DE ASESORÍA (US003, US013) */}
      <Modal
        isOpen={!!bookingTutorId}
        onClose={() => setBookingTutorId(null)}
        title={`Solicitar Asesoría con ${bookingTutor?.name}`}
        description="Selecciona un horario disponible y confirma tu sesión en el aula virtual de MentorLink."
        maxWidth="md"
      >
        {bookingTutor && (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="p-3 bg-[#F8F9FC] rounded-xl border border-[#E6E8F0] space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B7789]">Materia:</span>
                <span className="font-bold text-[#0B1220]">{bookingTutor.subjects[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7789]">Tarifa acordada:</span>
                <span className="font-bold text-[#2A4BF2]">${bookingTutor.hourlyRate} MXN / 60 min</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Supervisión y Videollamada:</span>
                <span>Enlace seguro generado automáticamente (US005)</span>
              </div>
            </div>

            {/* Selector de Horarios Disponibles (US013) */}
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">
                Horario disponible del tutor:
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                {bookingTutor.availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">
                ¿Qué tema o ejercicios deseas resolver? (opcional):
              </label>
              <textarea
                rows={3}
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Ej. Revisión para examen de cálculo diferencial..."
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setBookingTutorId(null)}
                className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
              >
                Confirmar y enviar solicitud
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* MODAL PERFIL DETALLADO Y OPINIONES PÚBLICAS (US020, US031, US041, US042) */}
      <Modal
        isOpen={!!viewingTutorId}
        onClose={() => setViewingTutorId(null)}
        title={`Perfil Académico de ${viewingTutor?.name}`}
        description="Información pública autorizada, credenciales verificadas ante la SEP y evaluaciones de estudiantes."
        maxWidth="lg"
      >
        {viewingTutor && (
          <div className="space-y-5">
            {/* Cabecera */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F8F9FC] border border-[#E6E8F0]">
              <div className={`w-14 h-14 rounded-2xl ${viewingTutor.avatarBg} text-white flex items-center justify-center font-bold text-xl shadow-xs shrink-0`}>
                {viewingTutor.initials}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#0B1220]">{viewingTutor.name}</h3>
                  <Badge variant="success">VERIFICADO SEP</Badge>
                </div>
                <p className="text-xs text-[#6B7789]">{viewingTutor.title} · {viewingTutor.university}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-[#0B1220]">
                  <span className="flex items-center gap-1 font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {viewingTutor.rating} ({viewingTutor.reviewsCount} opiniones)
                  </span>
                  <span>·</span>
                  <span className="text-emerald-700 font-semibold">{viewingTutor.punctualityScore}% puntualidad</span>
                </div>
              </div>
            </div>

            {/* Biografía y Especialidades */}
            <div>
              <h4 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider mb-1">Acerca de la experiencia docente:</h4>
              <p className="text-xs text-[#3B4658] leading-relaxed">{viewingTutor.bio}</p>
            </div>

            {/* Credenciales Oficiales (US042) */}
            <div>
              <h4 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider mb-2">Credenciales y Documentación Cotejada:</h4>
              <div className="space-y-2">
                {viewingTutor.credentials.map((cred) => (
                  <div key={cred.id} className="p-3 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-[#0B1220]">{cred.title}</p>
                      <p className="text-[11px] text-[#6B7789]">{cred.issuingBody} · Folio: {cred.documentNumber}</p>
                    </div>
                    <Badge variant="success">OFICIAL SEP</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Opiniones y Calificaciones de Alumnos (US020) */}
            <div>
              <h4 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider mb-2">Evaluaciones Públicas de Estudiantes:</h4>
              {viewingTutor.reviews.length === 0 ? (
                <p className="text-xs text-[#6B7789] italic">Este tutor no tiene evaluaciones registradas todavía.</p>
              ) : (
                <div className="space-y-2.5">
                  {viewingTutor.reviews.map((rev) => (
                    <div key={rev.id} className="p-3 rounded-xl border border-[#E6E8F0] bg-white text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0B1220]">{rev.studentName}</span>
                        <div className="flex items-center text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                          {rev.rating}.0
                        </div>
                      </div>
                      {rev.comment && <p className="text-[#3B4658] leading-relaxed italic">"{rev.comment}"</p>}
                      <p className="text-[10px] text-[#9AA4B2]">{rev.date}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-[#F1F3F7]">
              <button
                onClick={() => setViewingTutorId(null)}
                className="px-4 py-2 rounded-xl border border-[#CBD5E1] text-xs font-semibold text-[#3B4658]"
              >
                Cerrar perfil
              </button>
              <button
                onClick={() => {
                  setViewingTutorId(null);
                  setBookingTutorId(viewingTutor.id);
                  setSelectedSlot(viewingTutor.availableSlots[0] || 'Hoy, 18:00');
                }}
                className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
              >
                Solicitar asesoría
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
