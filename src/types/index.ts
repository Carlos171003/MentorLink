export type Role = 'estudiante' | 'tutor' | 'institucion' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  initials: string;
  verified: boolean;
  phone?: string;
  status: 'activa' | 'revision' | 'suspendida';
  suspensionReason?: string;
  institutionName?: string;
  isUnderage?: boolean;
  academicLevel?: string;
  interestSubjects?: string[];
  learningGoals?: string[];
  studyModality?: 'Online' | 'Presencial' | 'Híbrido';
  bio?: string;
  privacyAccepted?: boolean;
  codeOfConductAccepted?: boolean;
  createdAt: string;
}

export interface CredentialDocument {
  id: string;
  title: string;
  type: 'titulo' | 'identificacion' | 'antecedentes' | 'certificacion';
  status: 'verificado' | 'pendiente' | 'rechazado';
  uploadDate: string;
  verifiedDate?: string;
  fileSize: string;
  documentNumber?: string;
  issuingBody?: string;
  rejectionReason?: string;
}

export interface Review {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  rating: number; // 1 a 5
  comment?: string;
  date: string;
}

export interface TutorProfile {
  id: string;
  name: string;
  title: string;
  university: string;
  bio: string;
  hourlyRate: number;
  rating: number;
  reviewsCount: number;
  subjects: string[];
  levels: string[];
  availability: string;
  availableSlots: string[]; // Ej: ['Lunes 16:00', 'Lunes 18:00', 'Miércoles 17:00']
  studyModalities: ('Online' | 'Presencial' | 'Híbrido')[];
  verificationStatus: 'verificado' | 'pendiente' | 'en_revision' | 'rechazado';
  credentials: CredentialDocument[];
  badges: string[];
  reviews: Review[];
  punctualityScore: number;
  clarityScore: number;
  satisfactionRate: number;
  completedSessions: number;
  initials: string;
  avatarBg: string;
  rankingPosition?: number;
  totalTutorsInSubject?: number;
}

export interface AdvisingSession {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorInitials: string;
  tutorSubject: string;
  studentId: string;
  studentName: string;
  date: string;
  time: string;
  durationMinutes: number;
  price: number;
  modality: 'Online' | 'Presencial' | 'Híbrido';
  status: 'pendiente' | 'aceptada' | 'completada' | 'cancelada' | 'rechazada';
  meetingLink?: string;
  notes?: string;
  cancelReason?: string;
  rescheduleProposedTime?: string;
  isUnderageStudent?: boolean;
  isRated?: boolean;
}

export interface SecurityReport {
  id: string;
  folio: string;
  date: string;
  reporterName: string;
  reporterRole: Role;
  reportedName: string;
  reportedRole: Role;
  category: 'conducta_inapropiada' | 'lenguaje_ofensivo' | 'incumplimiento' | 'suplantacion' | 'acoso' | 'otro';
  description: string;
  status: 'abierto' | 'en_investigacion' | 'resuelto' | 'descartado';
  severity: 'baja' | 'media' | 'alta' | 'critica';
  resolution?: string;
  actionsTaken?: string;
  evidenceFiles?: string[];
  sessionId?: string;
}

export interface VerificationItem {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorEmail: string;
  documentType: string;
  documentNumber: string;
  submissionDate: string;
  status: 'pendiente' | 'aprobada' | 'rechazada';
  issuingBody: string;
  notes?: string;
}

export interface SubjectItem {
  id: string;
  name: string;
  category: string;
  active: boolean;
  tutorsCount: number;
}

export interface InternalMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  receiverId: string;
  receiverName: string;
  sessionId?: string;
  text: string;
  timestamp: string;
  reported?: boolean;
}

export interface JobVacancy {
  id: string;
  institutionId: string;
  institutionName: string;
  title: string;
  department: string;
  subjects: string[];
  modality: 'Presencial' | 'Remoto' | 'Híbrido';
  location: string;
  salaryRange: string;
  schedule: string;
  description: string;
  requirements: string[];
  status: 'activa' | 'pausada' | 'cerrada';
  postedDate: string;
  totalApplicants: number;
}

export interface CandidateApplication {
  id: string;
  vacancyId: string;
  vacancyTitle: string;
  tutorId: string;
  tutorName: string;
  tutorInitials: string;
  specialty: string;
  experienceYears: number;
  applicationDate: string;
  stage: 'postulado' | 'revision' | 'entrevista' | 'oferta' | 'contratado' | 'descartado';
  matchScore: number;
  academicDegree: string;
  statusText: string;
  notes?: string;
}

export interface LegalGuardianFollowUp {
  id: string;
  minorName: string;
  guardianName: string;
  guardianEmail: string;
  guardianPhone: string;
  relationship: string;
  lastSessionDate: string;
  totalSessionsWatched: number;
  consentSigned: boolean;
  safeModeActive: boolean;
  allowedSchedules: string[];
}

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastVariant;
  title: string;
  message: string;
  durationMs?: number;
}

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => void;
  onCancel?: () => void;
}
