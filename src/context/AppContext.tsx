import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  TutorProfile,
  AdvisingSession,
  SecurityReport,
  VerificationItem,
  JobVacancy,
  CandidateApplication,
  LegalGuardianFollowUp,
  User,
  SubjectItem,
  InternalMessage,
  Review
} from '../types';
import {
  INITIAL_TUTORS,
  INITIAL_SESSIONS,
  INITIAL_REPORTS,
  INITIAL_VERIFICATIONS,
  INITIAL_VACANCIES,
  INITIAL_APPLICATIONS,
  INITIAL_LEGAL_GUARDIAN,
  INITIAL_USERS,
  INITIAL_SUBJECTS,
  INITIAL_MESSAGES
} from '../data/mockData';
import { useNotification } from './NotificationContext';
import { useAuth } from './AuthContext';

interface AppContextType {
  tutors: TutorProfile[];
  sessions: AdvisingSession[];
  reports: SecurityReport[];
  verifications: VerificationItem[];
  vacancies: JobVacancy[];
  applications: CandidateApplication[];
  legalGuardian: LegalGuardianFollowUp;
  favorites: string[];
  subjects: SubjectItem[];
  allUsers: User[];
  messages: InternalMessage[];
  blockedUserIds: string[];
  
  // Asesorías y Solicitudes
  bookSession: (data: Omit<AdvisingSession, 'id' | 'status' | 'isRated'>) => void;
  cancelSession: (sessionId: string, reason?: string) => void;
  respondSessionRequest: (sessionId: string, status: 'aceptada' | 'rechazada') => void;
  completeSession: (sessionId: string) => void;
  requestReschedule: (sessionId: string, newTime: string) => void;
  rateSession: (sessionId: string, tutorId: string, rating: number, comment?: string) => void;
  
  // Favoritos
  toggleFavorite: (tutorId: string) => void;
  
  // Disponibilidad de Tutores
  addTutorSlot: (tutorId: string, slot: string) => void;
  removeTutorSlot: (tutorId: string, slot: string) => void;
  
  // Reportes y Seguridad
  createReport: (data: Omit<SecurityReport, 'id' | 'folio' | 'date' | 'status'>) => void;
  updateReportStatus: (id: string, status: SecurityReport['status'], resolution?: string) => void;
  blockUser: (userId: string, userName: string) => void;
  unblockUser: (userId: string) => void;
  
  // Verificaciones y Acreditación
  reviewVerification: (id: string, status: 'aprobada' | 'rechazada', notes?: string) => void;
  
  // Vacantes e Instituciones
  createVacancy: (data: Omit<JobVacancy, 'id' | 'postedDate' | 'totalApplicants' | 'status'>) => void;
  updateApplicationStage: (id: string, newStage: CandidateApplication['stage']) => void;
  
  // Materias (Admin)
  addSubject: (name: string, category: string) => void;
  toggleSubjectActive: (id: string) => void;
  
  // Usuarios y Suspensión (Admin)
  toggleUserSuspension: (userId: string, reason?: string) => void;
  updateCurrentUserProfile: (data: Partial<User>) => void;
  
  // Mensajería Protegida
  sendInternalMessage: (receiverId: string, receiverName: string, text: string, sessionId?: string) => void;
  reportMessage: (messageId: string) => void;
  
  // Supervisión Parental
  updateLegalGuardianSettings: (safeMode: boolean, schedules: string[]) => void;
  
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addToast } = useNotification();
  const { currentUser, updateCurrentUser } = useAuth();

  const [tutors, setTutors] = useState<TutorProfile[]>(() => {
    const s = localStorage.getItem('ml_tutors');
    return s ? JSON.parse(s) : INITIAL_TUTORS;
  });

  const [sessions, setSessions] = useState<AdvisingSession[]>(() => {
    const s = localStorage.getItem('ml_sessions');
    return s ? JSON.parse(s) : INITIAL_SESSIONS;
  });

  const [reports, setReports] = useState<SecurityReport[]>(() => {
    const s = localStorage.getItem('ml_reports');
    return s ? JSON.parse(s) : INITIAL_REPORTS;
  });

  const [verifications, setVerifications] = useState<VerificationItem[]>(() => {
    const s = localStorage.getItem('ml_verifications');
    return s ? JSON.parse(s) : INITIAL_VERIFICATIONS;
  });

  const [vacancies, setVacancies] = useState<JobVacancy[]>(() => {
    const s = localStorage.getItem('ml_vacancies');
    return s ? JSON.parse(s) : INITIAL_VACANCIES;
  });

  const [applications, setApplications] = useState<CandidateApplication[]>(() => {
    const s = localStorage.getItem('ml_applications');
    return s ? JSON.parse(s) : INITIAL_APPLICATIONS;
  });

  const [legalGuardian, setLegalGuardian] = useState<LegalGuardianFollowUp>(() => {
    const s = localStorage.getItem('ml_legal_guardian');
    return s ? JSON.parse(s) : INITIAL_LEGAL_GUARDIAN;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const s = localStorage.getItem('ml_favorites');
    return s ? JSON.parse(s) : ['tut-1'];
  });

  const [subjects, setSubjects] = useState<SubjectItem[]>(() => {
    const s = localStorage.getItem('ml_subjects');
    return s ? JSON.parse(s) : INITIAL_SUBJECTS;
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const s = localStorage.getItem('ml_all_users');
    return s ? JSON.parse(s) : Object.values(INITIAL_USERS);
  });

  const [messages, setMessages] = useState<InternalMessage[]>(() => {
    const s = localStorage.getItem('ml_messages');
    return s ? JSON.parse(s) : INITIAL_MESSAGES;
  });

  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(() => {
    const s = localStorage.getItem('ml_blocked');
    return s ? JSON.parse(s) : [];
  });

  // Guardar en LocalStorage
  useEffect(() => { localStorage.setItem('ml_tutors', JSON.stringify(tutors)); }, [tutors]);
  useEffect(() => { localStorage.setItem('ml_sessions', JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem('ml_reports', JSON.stringify(reports)); }, [reports]);
  useEffect(() => { localStorage.setItem('ml_verifications', JSON.stringify(verifications)); }, [verifications]);
  useEffect(() => { localStorage.setItem('ml_vacancies', JSON.stringify(vacancies)); }, [vacancies]);
  useEffect(() => { localStorage.setItem('ml_applications', JSON.stringify(applications)); }, [applications]);
  useEffect(() => { localStorage.setItem('ml_legal_guardian', JSON.stringify(legalGuardian)); }, [legalGuardian]);
  useEffect(() => { localStorage.setItem('ml_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('ml_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('ml_all_users', JSON.stringify(allUsers)); }, [allUsers]);
  useEffect(() => { localStorage.setItem('ml_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('ml_blocked', JSON.stringify(blockedUserIds)); }, [blockedUserIds]);

  // US003, US013, US019: Solicitar asesoría
  const bookSession = (data: Omit<AdvisingSession, 'id' | 'status' | 'isRated'>) => {
    const newSession: AdvisingSession = {
      ...data,
      id: `ses-${Date.now()}`,
      status: 'pendiente',
      isRated: false,
      meetingLink: `https://meet.google.com/mentorlink-${Math.floor(100 + Math.random() * 900)}`
    };
    setSessions((prev) => [newSession, ...prev]);
    addToast('success', 'Solicitud de asesoría enviada', `Se notificó a ${data.tutorName}. Puedes consultar el estado en tus asesorías.`);
  };

  // US015, US019: Tutor acepta o rechaza
  const respondSessionRequest = (sessionId: string, status: 'aceptada' | 'rechazada') => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status } : s))
    );
    if (status === 'aceptada') {
      addToast('success', 'Asesoría aceptada', 'La sesión ha quedado confirmada y el enlace de videollamada fue generado.');
    } else {
      addToast('info', 'Asesoría rechazada', 'La solicitud ha sido rechazada y el estudiante fue notificado.');
    }
  };

  // US016: Cancelar asesoría
  const cancelSession = (sessionId: string, reason?: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: 'cancelada', cancelReason: reason } : s))
    );
    addToast('info', 'Asesoría cancelada', 'La sesión fue cancelada con éxito y se liberó el horario en la agenda.');
  };

  // US035: Confirmar sesión completada
  const completeSession = (sessionId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: 'completada' } : s))
    );
    addToast('success', 'Sesión completada', 'Se ha registrado la finalización de la asesoría. Ahora está disponible para calificar.');
  };

  // US036: Solicitar cambio de horario
  const requestReschedule = (sessionId: string, newTime: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, rescheduleProposedTime: newTime } : s))
    );
    addToast('info', 'Propuesta de horario enviada', `Se solicitó reprogramar la sesión para ${newTime}.`);
  };

  // US004, US020: Calificar asesoría completada
  const rateSession = (sessionId: string, tutorId: string, rating: number, comment?: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      sessionId,
      studentId: currentUser.id,
      studentName: currentUser.name,
      rating,
      comment,
      date: 'Hoy'
    };

    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, isRated: true } : s))
    );

    setTutors((prev) =>
      prev.map((tut) => {
        if (tut.id === tutorId) {
          const updatedReviews = [newReview, ...tut.reviews];
          const newAvg = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(2)
          );
          return {
            ...tut,
            reviews: updatedReviews,
            reviewsCount: updatedReviews.length,
            rating: newAvg
          };
        }
        return tut;
      })
    );

    addToast('success', '¡Gracias por tu opinión!', `Tu calificación de ${rating} estrellas fue registrada con éxito.`);
  };

  // US030: Favoritos
  const toggleFavorite = (tutorId: string) => {
    setFavorites((prev) => {
      const isFav = prev.includes(tutorId);
      if (isFav) {
        addToast('info', 'Eliminado de favoritos', 'El tutor fue retirado de tu lista personal.');
        return prev.filter((id) => id !== tutorId);
      } else {
        addToast('success', 'Guardado en favoritos', 'Tutor agregado a tu lista personal de favoritos.');
        return [...prev, tutorId];
      }
    });
  };

  // US014: Administrar disponibilidad
  const addTutorSlot = (tutorId: string, slot: string) => {
    setTutors((prev) =>
      prev.map((t) => (t.id === tutorId ? { ...t, availableSlots: [...t.availableSlots, slot] } : t))
    );
    addToast('success', 'Horario habilitado', `El horario "${slot}" está ahora disponible para estudiantes.`);
  };

  const removeTutorSlot = (tutorId: string, slot: string) => {
    setTutors((prev) =>
      prev.map((t) =>
        t.id === tutorId
          ? { ...t, availableSlots: t.availableSlots.filter((s) => s !== slot) }
          : t
      )
    );
    addToast('info', 'Horario retirado', `Se removió el horario de tu agenda.`);
  };

  // US024, US046: Crear reporte de seguridad
  const createReport = (data: Omit<SecurityReport, 'id' | 'folio' | 'date' | 'status'>) => {
    const newReport: SecurityReport = {
      ...data,
      id: `rep-${Date.now()}`,
      folio: `SEG-2024-${Math.floor(100 + Math.random() * 900)}`,
      date: 'Hace un momento',
      status: 'abierto'
    };
    setReports((prev) => [newReport, ...prev]);
    addToast('warning', 'Reporte registrado', `Folio generado: ${newReport.folio}. Nuestro comité de seguridad iniciará la revisión.`);
  };

  // US025, US047: Actualizar estado de reporte
  const updateReportStatus = (id: string, status: SecurityReport['status'], resolution?: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, resolution: resolution || r.resolution } : r))
    );
    addToast('info', 'Reporte actualizado', `El estado del caso cambió a "${status}".`);
  };

  // US049: Bloquear / Desbloquear usuario
  const blockUser = (userId: string, userName: string) => {
    setBlockedUserIds((prev) => [...new Set([...prev, userId])]);
    addToast('warning', 'Usuario bloqueado', `${userName} ha sido bloqueado. No podrá enviarte mensajes ni solicitudes.`);
  };

  const unblockUser = (userId: string) => {
    setBlockedUserIds((prev) => prev.filter((id) => id !== userId));
    addToast('info', 'Usuario desbloqueado', 'Se ha restablecido la posibilidad de contacto.');
  };

  // US022, US041, US042: Revisión de credencial
  const reviewVerification = (id: string, status: 'aprobada' | 'rechazada', notes?: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status, notes: notes || v.notes } : v))
    );
    if (status === 'aprobada') {
      addToast('success', 'Credencial aprobada', 'Documento validado oficialmente ante la SEP.');
    } else {
      addToast('error', 'Documento rechazado', 'Se notificaron las observaciones al tutor.');
    }
  };

  // US059, US061: Vacantes
  const createVacancy = (data: Omit<JobVacancy, 'id' | 'postedDate' | 'totalApplicants' | 'status'>) => {
    const newVacancy: JobVacancy = {
      ...data,
      id: `vac-${Date.now()}`,
      postedDate: 'Hoy',
      totalApplicants: 0,
      status: 'activa'
    };
    setVacancies((prev) => [newVacancy, ...prev]);
    addToast('success', 'Vacante publicada', `Convocatoria "${data.title}" registrada con éxito.`);
  };

  // US065: Pipeline de postulaciones
  const updateApplicationStage = (id: string, newStage: CandidateApplication['stage']) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, stage: newStage } : app))
    );
    addToast('info', 'Etapa actualizada', `El candidato avanzó a: ${newStage.toUpperCase()}.`);
  };

  // US023: Administrar catálogo de materias
  const addSubject = (name: string, category: string) => {
    const exists = subjects.some((s) => s.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      addToast('warning', 'Materia existente', 'Esta materia ya se encuentra en el catálogo.');
      return;
    }
    const newSub: SubjectItem = {
      id: `sub-${Date.now()}`,
      name,
      category,
      active: true,
      tutorsCount: 0
    };
    setSubjects((prev) => [...prev, newSub]);
    addToast('success', 'Materia agregada', `"${name}" incorporada al catálogo oficial.`);
  };

  const toggleSubjectActive = (id: string) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
    addToast('info', 'Estado de materia actualizado', 'Los cambios se reflejan en los formularios y filtros.');
  };

  // US021, US026, US048: Suspender / reactivar cuentas
  const toggleUserSuspension = (userId: string, reason?: string) => {
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const isSuspended = u.status === 'suspendida';
          const newStatus = isSuspended ? 'activa' : 'suspendida';
          addToast(
            isSuspended ? 'success' : 'error',
            isSuspended ? 'Cuenta reactivada' : 'Cuenta suspendida',
            `La cuenta de ${u.name} ahora se encuentra ${newStatus}.`
          );
          return { ...u, status: newStatus, suspensionReason: isSuspended ? undefined : reason };
        }
        return u;
      })
    );
  };

  // US010, US032, US033: Editar perfil de usuario
  const updateCurrentUserProfile = (data: Partial<User>) => {
    updateCurrentUser(data);
    setAllUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...data } : u))
    );
    addToast('success', 'Perfil actualizado', 'Tus cambios fueron guardados exitosamente.');
  };

  // US044: Mensajería protegida
  const sendInternalMessage = (receiverId: string, receiverName: string, text: string, sessionId?: string) => {
    const newMsg: InternalMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      receiverId,
      receiverName,
      sessionId,
      text,
      timestamp: 'Ahora'
    };
    setMessages((prev) => [...prev, newMsg]);
    addToast('success', 'Mensaje enviado', `Enviado a ${receiverName} por el canal protegido.`);
  };

  const reportMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, reported: true } : m))
    );
    createReport({
      reporterName: currentUser.name,
      reporterRole: currentUser.role,
      reportedName: 'Mensaje en chat institucional',
      reportedRole: 'tutor',
      category: 'conducta_inapropiada',
      description: `Reporte de mensaje en chat protegido. ID: ${messageId}`,
      severity: 'alta',
      actionsTaken: 'Copia del mensaje canalizada al área de moderación.'
    });
  };

  // US045, US054: Supervisión parental
  const updateLegalGuardianSettings = (safeMode: boolean, schedules: string[]) => {
    setLegalGuardian((prev) => ({
      ...prev,
      safeModeActive: safeMode,
      allowedSchedules: schedules
    }));
    addToast('success', 'Configuración guardada', 'Límites de horario y supervisión actualizados.');
  };

  const resetAllData = () => {
    setTutors(INITIAL_TUTORS);
    setSessions(INITIAL_SESSIONS);
    setReports(INITIAL_REPORTS);
    setVerifications(INITIAL_VERIFICATIONS);
    setVacancies(INITIAL_VACANCIES);
    setApplications(INITIAL_APPLICATIONS);
    setLegalGuardian(INITIAL_LEGAL_GUARDIAN);
    setSubjects(INITIAL_SUBJECTS);
    setAllUsers(Object.values(INITIAL_USERS));
    setMessages(INITIAL_MESSAGES);
    setBlockedUserIds([]);
    setFavorites(['tut-1']);
    localStorage.clear();
    addToast('info', 'Datos restablecidos', 'Valores de prueba reiniciados.');
  };

  return (
    <AppContext.Provider
      value={{
        tutors,
        sessions,
        reports,
        verifications,
        vacancies,
        applications,
        legalGuardian,
        favorites,
        subjects,
        allUsers,
        messages,
        blockedUserIds,
        bookSession,
        cancelSession,
        respondSessionRequest,
        completeSession,
        requestReschedule,
        rateSession,
        toggleFavorite,
        addTutorSlot,
        removeTutorSlot,
        createReport,
        updateReportStatus,
        blockUser,
        unblockUser,
        reviewVerification,
        createVacancy,
        updateApplicationStage,
        addSubject,
        toggleSubjectActive,
        toggleUserSuspension,
        updateCurrentUserProfile,
        sendInternalMessage,
        reportMessage,
        updateLegalGuardianSettings,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
