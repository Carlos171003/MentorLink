import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { AdvisingSession } from '../../types';
import {
  CalendarDays,
  Clock,
  Video,
  XCircle,
  CheckCircle2,
  ShieldAlert,
  Star,
  ExternalLink,
  MessageSquare,
  HelpCircle,
  AlertCircle,
  RotateCcw,
  UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const MisAsesoriasPage: React.FC = () => {
  const {
    sessions,
    cancelSession,
    respondSessionRequest,
    completeSession,
    requestReschedule,
    rateSession,
    createReport
  } = useApp();
  const { currentUser } = useAuth();
  const { confirm, addToast } = useNotification();

  // Estados de modales
  const [ratingSession, setRatingSession] = useState<AdvisingSession | null>(null);
  const [selectedRating, setSelectedRating] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  const [detailSession, setDetailSession] = useState<AdvisingSession | null>(null);

  const [reschedulingSession, setReschedulingSession] = useState<AdvisingSession | null>(null);
  const [newProposedTime, setNewProposedTime] = useState('');

  const [problemSession, setProblemSession] = useState<AdvisingSession | null>(null);
  const [problemDesc, setProblemDesc] = useState('');

  // Filtro por estado
  const [statusFilter, setStatusFilter] = useState<'todas' | 'proximas' | 'completadas' | 'canceladas'>('todas');

  const filteredSessions = sessions.filter((s) => {
    if (statusFilter === 'proximas') return s.status === 'aceptada' || s.status === 'pendiente';
    if (statusFilter === 'completadas') return s.status === 'completada';
    if (statusFilter === 'canceladas') return s.status === 'cancelada' || s.status === 'rechazada';
    return true;
  });

  // Cancelar (US016)
  const handleCancelClick = (session: AdvisingSession) => {
    confirm({
      title: `¿Cancelar la asesoría del ${session.date}?`,
      message: `Estás a punto de cancelar tu clase de ${session.tutorSubject} con ${session.tutorName}. El horario se liberará inmediatamente en la agenda.`,
      confirmLabel: 'Sí, cancelar asesoría',
      cancelLabel: 'Mantener asesoría',
      variant: 'danger',
      onConfirm: () => {
        cancelSession(session.id, 'Cancelado por el usuario');
      }
    });
  };

  // Abrir videollamada externa (US005)
  const handleOpenMeeting = (link?: string) => {
    if (link) {
      window.open(link, '_blank');
      addToast('info', 'Accediendo a videollamada externa', 'Recuerda que la sesión se imparte en un entorno seguro y con protocolo de respeto.');
    } else {
      addToast('warning', 'Enlace no disponible', 'El enlace se habilitará cuando la sesión esté confirmada.');
    }
  };

  // Enviar Calificación (US004, US020)
  const handleSubmitRating = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingSession) return;
    rateSession(ratingSession.id, ratingSession.tutorId, selectedRating, ratingComment);
    setRatingSession(null);
    setRatingComment('');
  };

  // Enviar Solicitud de Cambio de Horario (US036)
  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reschedulingSession || !newProposedTime.trim()) return;
    requestReschedule(reschedulingSession.id, newProposedTime.trim());
    setReschedulingSession(null);
    setNewProposedTime('');
  };

  // Reportar Problema en la Asesoría (US037)
  const handleProblemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemSession || !problemDesc.trim()) return;
    createReport({
      reporterName: currentUser.name,
      reporterRole: currentUser.role,
      reportedName: problemSession.tutorName,
      reportedRole: 'tutor',
      category: 'incumplimiento',
      description: `Incidencia en sesión ${problemSession.id} (${problemSession.tutorSubject}): ${problemDesc}`,
      severity: 'media',
      sessionId: problemSession.id,
      actionsTaken: 'Registrado por reporte directo de usuario.'
    });
    setProblemSession(null);
    setProblemDesc('');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight">
            Mis Asesorías Académicas
          </h1>
          <p className="text-sm text-[#6B7789] mt-0.5">
            Gestiona tus solicitudes, enlaces de videollamada (US005), reprogramaciones y calificaciones.
          </p>
        </div>

        <Link
          to="/estudiante/buscar"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
        >
          <CalendarDays className="w-4 h-4" />
          Solicitar nueva asesoría
        </Link>
      </div>

      {/* Filtro por Estado (US017) */}
      <div className="flex border-b border-[#E6E8F0] gap-4 text-xs font-semibold">
        {[
          { id: 'todas', label: `Todas (${sessions.length})` },
          { id: 'proximas', label: `Próximas y Pendientes (${sessions.filter((s) => s.status === 'aceptada' || s.status === 'pendiente').length})` },
          { id: 'completadas', label: `Completadas (${sessions.filter((s) => s.status === 'completada').length})` },
          { id: 'canceladas', label: `Canceladas (${sessions.filter((s) => s.status === 'cancelada').length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id as any)}
            className={`pb-3 border-b-2 transition-colors ${
              statusFilter === tab.id
                ? 'border-[#2A4BF2] text-[#2A4BF2] font-bold'
                : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Lista de Asesorías (US017) */}
      <div className="space-y-4">
        {filteredSessions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6E8F0] p-12 text-center text-[#6B7789] space-y-3">
            <CalendarDays className="w-12 h-12 text-[#CBD5E1] mx-auto" />
            <h3 className="text-base font-bold text-[#0B1220]">No tienes asesorías en esta sección</h3>
            <p className="text-xs text-[#6B7789]">Explora nuestro catálogo para agendar tu primera sesión.</p>
            <Link
              to="/estudiante/buscar"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2A4BF2] text-white text-xs font-semibold"
            >
              Explorar tutores
            </Link>
          </div>
        ) : (
          filteredSessions.map((session) => (
            <div
              key={session.id}
              className="group relative overflow-hidden bg-white rounded-3xl border border-[#E6E8F0] p-5 sm:p-6 shadow-xs hover:border-[#2A4BF2]/40 hover:shadow-xl hover:shadow-[#2A4BF2]/10 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Línea luminosa superior y ambient light estilo Innovaplay */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/40 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#2A4BF2]/5 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/15 transition-all duration-500 pointer-events-none" />

              {/* Información */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2A4BF2] to-indigo-700 text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300 border border-white/20">
                  {session.tutorInitials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-[#0B1220]">{session.tutorSubject}</h3>
                    <Badge
                      variant={
                        session.status === 'aceptada'
                          ? 'success'
                          : session.status === 'pendiente'
                          ? 'warning'
                          : session.status === 'completada'
                          ? 'neutral'
                          : 'danger'
                      }
                    >
                      {session.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#6B7789] mt-0.5">Profesor: {session.tutorName} · Alumno: {session.studentName}</p>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#3B4658]">
                    <span className="flex items-center gap-1 font-semibold text-[#0B1220]">
                      <CalendarDays className="w-3.5 h-3.5 text-[#2A4BF2]" /> {session.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#6B7789]" /> {session.time} ({session.durationMinutes} min)
                    </span>
                    <span className="font-bold text-[#2A4BF2]">${session.price} MXN</span>
                  </div>

                  {session.rescheduleProposedTime && (
                    <p className="mt-2 text-xs text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
                      <strong>Reprogramación propuesta:</strong> {session.rescheduleProposedTime}
                    </p>
                  )}
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                {/* Botón Ver Detalles (US034) */}
                <button
                  onClick={() => setDetailSession(session)}
                  className="px-3 py-2 rounded-xl border border-[#CBD5E1] text-[#3B4658] hover:bg-[#F8F9FC] text-xs font-semibold"
                >
                  Detalles
                </button>

                {/* Si es Tutor y está pendiente: Aceptar / Rechazar (US015) */}
                {currentUser.role === 'tutor' && session.status === 'pendiente' && (
                  <>
                    <button
                      onClick={() => respondSessionRequest(session.id, 'aceptada')}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Aceptar
                    </button>
                    <button
                      onClick={() => respondSessionRequest(session.id, 'rechazada')}
                      className="px-3 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      Rechazar
                    </button>
                  </>
                )}

                {/* Si está Aceptada / Confirmada: Entrar a Videollamada Externa (US005) */}
                {session.status === 'aceptada' && (
                  <>
                    <button
                      onClick={() => handleOpenMeeting(session.meetingLink)}
                      className="px-4 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                    >
                      <Video className="w-4 h-4" />
                      Entrar a videollamada
                      <ExternalLink className="w-3 h-3" />
                    </button>

                    {/* Marcar como Realizada / Completada (US035) */}
                    <button
                      onClick={() => completeSession(session.id)}
                      className="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 text-xs font-semibold flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Marcar realizada
                    </button>

                    {/* Solicitar Cambio de Horario (US036) */}
                    <button
                      onClick={() => setReschedulingSession(session)}
                      className="px-3 py-2 rounded-xl border border-[#CBD5E1] text-[#3B4658] hover:bg-[#F8F9FC] text-xs font-semibold flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reprogramar
                    </button>

                    {/* Cancelar (US016) */}
                    <button
                      onClick={() => handleCancelClick(session)}
                      className="px-3 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancelar
                    </button>
                  </>
                )}

                {/* Si está Completada: Calificar Asesoría (US004) */}
                {session.status === 'completada' && (
                  <>
                    {!session.isRated ? (
                      <button
                        onClick={() => setRatingSession(session)}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                      >
                        <Star className="w-4 h-4 fill-white" />
                        Calificar asesoría
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Calificada
                      </span>
                    )}
                  </>
                )}

                {/* Reportar Problema en la Asesoría (US037) */}
                <button
                  onClick={() => setProblemSession(session)}
                  className="p-2 rounded-xl text-[#9AA4B2] hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Reportar problema durante la asesoría (US037)"
                >
                  <ShieldAlert className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL DETALLES DE ASESORÍA (US034) */}
      <Modal
        isOpen={!!detailSession}
        onClose={() => setDetailSession(null)}
        title="Detalles de la Asesoría Académica"
        description="Ficha completa de la sesión y enlace de videollamada externa."
        maxWidth="md"
      >
        {detailSession && (
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-[#F8F9FC] rounded-xl border border-[#E6E8F0] space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Materia:</span>
                <span className="font-bold text-[#0B1220]">{detailSession.tutorSubject}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Tutor Asignado:</span>
                <span className="font-bold text-[#0B1220]">{detailSession.tutorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Estudiante:</span>
                <span className="font-bold text-[#0B1220]">{detailSession.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Fecha y Horario:</span>
                <span className="font-bold text-[#2A4BF2]">{detailSession.date} ({detailSession.time})</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Modalidad:</span>
                <span>{detailSession.modality}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#6B7789]">Estado actual:</span>
                <Badge variant="info">{detailSession.status.toUpperCase()}</Badge>
              </div>
            </div>

            {detailSession.meetingLink && (
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
                <p className="font-bold text-blue-900 mb-1">Enlace de Videollamada Externa (US005):</p>
                <a
                  href={detailSession.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2A4BF2] font-semibold break-all underline flex items-center gap-1"
                >
                  {detailSession.meetingLink}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setDetailSession(null)}
                className="px-4 py-2 rounded-xl bg-[#2A4BF2] text-white text-xs font-semibold"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* MODAL CALIFICAR ASESORÍA (US004, US020) */}
      <Modal
        isOpen={!!ratingSession}
        onClose={() => setRatingSession(null)}
        title={`Calificar asesoría con ${ratingSession?.tutorName}`}
        description="Comparte tu experiencia para ayudar a otros estudiantes a elegir a sus tutores."
        maxWidth="md"
      >
        <form onSubmit={handleSubmitRating} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-2 text-center">
              Puntuación general (1 a 5 estrellas):
            </label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelectedRating(star)}
                  className="p-1.5 focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= selectedRating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-[#CBD5E1]'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-center text-xs font-bold text-amber-600 mt-1">
              {selectedRating} de 5 estrellas
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">
              Comentario u opinión pública (opcional):
            </label>
            <textarea
              rows={3}
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
              placeholder="¿Qué tal explicó los temas el docente? ¿Fue puntual y claro?..."
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRatingSession(null)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs"
            >
              Publicar calificación
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL REPROGRAMAR / SOLICITAR CAMBIO DE HORARIO (US036) */}
      <Modal
        isOpen={!!reschedulingSession}
        onClose={() => setReschedulingSession(null)}
        title="Solicitar Cambio de Horario"
        description="Propón una nueva fecha y hora para reorganizar tu asesoría."
        maxWidth="md"
      >
        <form onSubmit={handleRescheduleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">
              Nuevo horario propuesto:
            </label>
            <input
              type="text"
              required
              value={newProposedTime}
              onChange={(e) => setNewProposedTime(e.target.value)}
              placeholder="Ej. Viernes, 17:00 hrs"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setReschedulingSession(null)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
            >
              Enviar propuesta de cambio
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL REPORTAR PROBLEMA EN LA SESIÓN (US037) */}
      <Modal
        isOpen={!!problemSession}
        onClose={() => setProblemSession(null)}
        title="Reportar Problema en la Asesoría"
        description="Informa cualquier eventualidad técnica, inasistencia o dificultad ocurrida."
        maxWidth="md"
      >
        <form onSubmit={handleProblemSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">
              Describe lo sucedido:
            </label>
            <textarea
              rows={3}
              required
              value={problemDesc}
              onChange={(e) => setProblemDesc(e.target.value)}
              placeholder="Ej. El enlace de videollamada no abrió o el tutor no se presentó..."
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setProblemSession(null)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs"
            >
              Enviar reporte de incidencia
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
