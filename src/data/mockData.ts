import {
  TutorProfile,
  JobVacancy,
  CandidateApplication,
  SecurityReport,
  VerificationItem,
  AdvisingSession,
  LegalGuardianFollowUp,
  User,
  SubjectItem,
  InternalMessage
} from '../types';

export const INITIAL_USERS: Record<string, User> = {
  estudiante: {
    id: 'user-std-1',
    name: 'Mateo Herrera',
    email: 'mateo.herrera@alumno.edu',
    role: 'estudiante',
    initials: 'MH',
    verified: true,
    isUnderage: true,
    phone: '+52 55 1234 5678',
    status: 'activa',
    academicLevel: 'Bachillerato',
    interestSubjects: ['Cálculo I y II', 'Física Clásica'],
    learningGoals: ['Aprobar el examen parcial de cálculo diferencial con calificación sobresaliente', 'Entender las leyes de movimiento de Newton aplicadas a vectores'],
    studyModality: 'Online',
    bio: 'Estudiante de preparatoria enfocado en el área de ciencias físico-matemáticas e ingenierías.',
    privacyAccepted: true,
    codeOfConductAccepted: true,
    createdAt: '15 Ene 2024'
  },
  tutor: {
    id: 'user-tut-1',
    name: 'Valeria Ríos',
    email: 'valeria.rios@ciencias.unam.mx',
    role: 'tutor',
    initials: 'VR',
    verified: true,
    phone: '+52 55 9876 5432',
    status: 'activa',
    academicLevel: 'Licenciatura y Maestría',
    interestSubjects: ['Cálculo I y II', 'Física Clásica', 'Álgebra Lineal'],
    studyModality: 'Online',
    bio: 'Docente universitaria con más de 6 años de experiencia en cálculo y física.',
    privacyAccepted: true,
    codeOfConductAccepted: true,
    createdAt: '10 Ene 2024'
  },
  institucion: {
    id: 'user-inst-1',
    name: 'Carla Méndez',
    email: 'c.mendez@sanjose.edu',
    role: 'institucion',
    initials: 'CM',
    verified: true,
    institutionName: 'Colegio San José',
    status: 'activa',
    privacyAccepted: true,
    codeOfConductAccepted: true,
    createdAt: '01 Feb 2024'
  },
  admin: {
    id: 'user-adm-1',
    name: 'Rocío Méndez',
    email: 'rocio.mendez@mentorlink.org',
    role: 'admin',
    initials: 'RM',
    verified: true,
    status: 'activa',
    privacyAccepted: true,
    codeOfConductAccepted: true,
    createdAt: '01 Ene 2024'
  }
};

export const INITIAL_SUBJECTS: SubjectItem[] = [
  { id: 'sub-1', name: 'Cálculo I y II', category: 'Matemáticas', active: true, tutorsCount: 14 },
  { id: 'sub-2', name: 'Física Clásica', category: 'Ciencias Exactas', active: true, tutorsCount: 11 },
  { id: 'sub-3', name: 'Álgebra Lineal', category: 'Matemáticas', active: true, tutorsCount: 9 },
  { id: 'sub-4', name: 'Química Orgánica', category: 'Ciencias Naturales', active: true, tutorsCount: 8 },
  { id: 'sub-5', name: 'Bioquímica', category: 'Ciencias Naturales', active: true, tutorsCount: 6 },
  { id: 'sub-6', name: 'Español y Literatura', category: 'Humanidades', active: true, tutorsCount: 12 },
  { id: 'sub-7', name: 'Programación Python', category: 'Tecnología', active: true, tutorsCount: 15 },
  { id: 'sub-8', name: 'Bases de Datos SQL', category: 'Tecnología', active: true, tutorsCount: 7 }
];

export const INITIAL_TUTORS: TutorProfile[] = [
  {
    id: 'tut-1',
    name: 'Valeria Ríos',
    title: 'Lic. en Matemáticas y Física Aplicada',
    university: 'Universidad Nacional Autónoma de México',
    bio: 'Docente universitaria con más de 6 años de experiencia en cálculo diferencial, álgebra lineal y mecánica clásica. Especialista en olimpiadas de ciencias.',
    hourlyRate: 350,
    rating: 4.95,
    reviewsCount: 128,
    subjects: ['Cálculo I y II', 'Física Clásica', 'Álgebra Lineal'],
    levels: ['Secundaria', 'Bachillerato', 'Universidad'],
    availability: 'Lunes a Viernes (16:00 - 20:00) · Sábados (09:00 - 14:00)',
    availableSlots: ['Hoy, 18:00', 'Mañana, 16:30', 'Viernes, 17:00', 'Sábado, 10:00'],
    studyModalities: ['Online', 'Híbrido'],
    verificationStatus: 'verificado',
    credentials: [
      {
        id: 'c-1',
        title: 'Título Profesional en Matemáticas',
        type: 'titulo',
        status: 'verificado',
        uploadDate: '12 Ene 2024',
        verifiedDate: '14 Ene 2024',
        fileSize: '2.4 MB',
        documentNumber: 'CED-8492018',
        issuingBody: 'SEP - Dirección General de Profesiones'
      },
      {
        id: 'c-2',
        title: 'Constancia de Antecedentes No Penales (Federal)',
        type: 'antecedentes',
        status: 'verificado',
        uploadDate: '10 Feb 2024',
        verifiedDate: '11 Feb 2024',
        fileSize: '1.1 MB',
        documentNumber: 'CNP-2024-9982',
        issuingBody: 'SSPC - Gobierno de México'
      },
      {
        id: 'c-3',
        title: 'Identificación Oficial Vigente (INE)',
        type: 'identificacion',
        status: 'verificado',
        uploadDate: '10 Feb 2024',
        verifiedDate: '11 Feb 2024',
        fileSize: '3.8 MB',
        documentNumber: 'ID-MEX-289410',
        issuingBody: 'INE'
      }
    ],
    badges: ['Identidad Verificada', 'Antecedentes Limpios', 'Top Tutor 2024', 'Menores de Edad Apto'],
    reviews: [
      {
        id: 'rev-1',
        sessionId: 'ses-prev-1',
        studentId: 'user-std-1',
        studentName: 'Mateo H.',
        rating: 5,
        comment: 'Excelente explicación de derivadas y límites. Resolvió todas mis dudas de forma gráfica y muy clara.',
        date: 'Hace 3 días'
      },
      {
        id: 'rev-2',
        sessionId: 'ses-prev-2',
        studentId: 'user-std-2',
        studentName: 'Sofía L.',
        rating: 5,
        comment: 'Muy puntual, paciente y domina ampliamente el cálculo multivariable.',
        date: 'Hace 1 semana'
      }
    ],
    punctualityScore: 99.2,
    clarityScore: 98.5,
    satisfactionRate: 99.8,
    completedSessions: 340,
    initials: 'VR',
    avatarBg: 'bg-emerald-600',
    rankingPosition: 1,
    totalTutorsInSubject: 14
  },
  {
    id: 'tut-2',
    name: 'Rodrigo Vega',
    title: 'Mtro. en Química Orgánica y Bioquímica',
    university: 'Instituto Politécnico Nacional',
    bio: 'Investigador y profesor titular con pasión por hacer la química intuitiva y experimental. Enfoque riguroso y didáctico para bachillerato y universidad.',
    hourlyRate: 380,
    rating: 4.88,
    reviewsCount: 94,
    subjects: ['Química Orgánica', 'Bioquímica'],
    levels: ['Bachillerato', 'Universidad'],
    availability: 'Martes y Jueves (15:00 - 21:00) · Sábados (10:00 - 15:00)',
    availableSlots: ['Mañana, 16:30', 'Jueves, 18:00', 'Sábado, 11:00'],
    studyModalities: ['Online', 'Presencial'],
    verificationStatus: 'verificado',
    credentials: [
      {
        id: 'c-5',
        title: 'Cédula de Maestría en Ciencias Químicas',
        type: 'titulo',
        status: 'verificado',
        uploadDate: '05 Ene 2024',
        verifiedDate: '08 Ene 2024',
        fileSize: '3.1 MB',
        documentNumber: 'CED-9940182',
        issuingBody: 'SEP'
      }
    ],
    badges: ['Identidad Verificada', 'Maestría Acreditada', 'Docente Destacado'],
    reviews: [
      {
        id: 'rev-3',
        sessionId: 'ses-prev-3',
        studentId: 'user-std-3',
        studentName: 'Daniel G.',
        rating: 5,
        comment: 'Los mecanismos de reacción quedan clarísimos con sus modelos moleculares en pantalla.',
        date: 'Hace 2 semanas'
      }
    ],
    punctualityScore: 97.8,
    clarityScore: 96.9,
    satisfactionRate: 98.2,
    completedSessions: 215,
    initials: 'RV',
    avatarBg: 'bg-indigo-600',
    rankingPosition: 2,
    totalTutorsInSubject: 8
  },
  {
    id: 'tut-3',
    name: 'Dra. Elena Salazar',
    title: 'Doctora en Literatura Hispánica y Lingüística',
    university: 'El Colegio de México',
    bio: 'Especialista en redacción académica, comprensión lectora crítica, preparación para exámenes TOEFL/GRE y análisis literario.',
    hourlyRate: 320,
    rating: 4.98,
    reviewsCount: 165,
    subjects: ['Español y Literatura'],
    levels: ['Secundaria', 'Bachillerato', 'Universidad'],
    availability: 'Lunes a Sábado (Horarios flexibles matutinos y vespertinos)',
    availableSlots: ['Miércoles, 10:00', 'Viernes, 16:00', 'Sábado, 12:00'],
    studyModalities: ['Online'],
    verificationStatus: 'verificado',
    credentials: [
      {
        id: 'c-7',
        title: 'Doctorado en Letras Modernas',
        type: 'titulo',
        status: 'verificado',
        uploadDate: '20 Nov 2023',
        verifiedDate: '22 Nov 2023',
        fileSize: '4.2 MB',
        documentNumber: 'CED-DOC-11029',
        issuingBody: 'SEP'
      }
    ],
    badges: ['Doctorado Verificado', 'Identidad Validada', 'Excelente Reseña'],
    reviews: [],
    punctualityScore: 100,
    clarityScore: 99.1,
    satisfactionRate: 99.6,
    completedSessions: 420,
    initials: 'ES',
    avatarBg: 'bg-rose-600',
    rankingPosition: 1,
    totalTutorsInSubject: 12
  },
  {
    id: 'tut-4',
    name: 'Ing. Carlos Bermúdez',
    title: 'Ingeniero en Computación e Inteligencia Artificial',
    university: 'Tecnológico de Monterrey',
    bio: 'Desarrollador de software con especialización en algoritmos, estructuras de datos, Python, Java y preparación para entrevistas técnicas.',
    hourlyRate: 420,
    rating: 4.92,
    reviewsCount: 88,
    subjects: ['Programación Python', 'Bases de Datos SQL'],
    levels: ['Bachillerato', 'Universidad'],
    availability: 'Lunes, Miércoles y Viernes (18:00 - 22:00)',
    availableSlots: ['Lunes, 18:00', 'Miércoles, 19:00', 'Viernes, 20:00'],
    studyModalities: ['Online', 'Híbrido'],
    verificationStatus: 'verificado',
    credentials: [],
    badges: ['Ingeniería Verificada', 'Industria Tech'],
    reviews: [],
    punctualityScore: 98.0,
    clarityScore: 97.4,
    satisfactionRate: 99.0,
    completedSessions: 180,
    initials: 'CB',
    avatarBg: 'bg-blue-600',
    rankingPosition: 2,
    totalTutorsInSubject: 15
  }
];

export const INITIAL_SESSIONS: AdvisingSession[] = [
  {
    id: 'ses-1',
    tutorId: 'tut-1',
    tutorName: 'Valeria Ríos',
    tutorInitials: 'VR',
    tutorSubject: 'Cálculo I y II',
    studentId: 'user-std-1',
    studentName: 'Mateo Herrera',
    date: 'Hoy, 18:00',
    time: '18:00 - 19:00',
    durationMinutes: 60,
    price: 350,
    modality: 'Online',
    status: 'aceptada',
    meetingLink: 'https://meet.google.com/mentorlink-calc-940',
    notes: 'Revisión de derivadas parciales y regla de la cadena para examen parcial.',
    isUnderageStudent: true,
    isRated: false
  },
  {
    id: 'ses-2',
    tutorId: 'tut-2',
    tutorName: 'Rodrigo Vega',
    tutorInitials: 'RV',
    tutorSubject: 'Química Orgánica',
    studentId: 'user-std-1',
    studentName: 'Mateo Herrera',
    date: 'Mañana, 16:30',
    time: '16:30 - 17:30',
    durationMinutes: 60,
    price: 380,
    modality: 'Online',
    status: 'pendiente',
    notes: 'Mecanismos de reacción SN1 y SN2.',
    isUnderageStudent: true,
    isRated: false
  },
  {
    id: 'ses-3',
    tutorId: 'tut-3',
    tutorName: 'Dra. Elena Salazar',
    tutorInitials: 'ES',
    tutorSubject: 'Español y Literatura',
    studentId: 'user-std-1',
    studentName: 'Mateo Herrera',
    date: '12 May 2024',
    time: '11:00 - 12:00',
    durationMinutes: 60,
    price: 320,
    modality: 'Online',
    status: 'completada',
    meetingLink: 'https://meet.google.com/mentorlink-lit-210',
    notes: 'Estructuración de ensayo argumentativo sobre literatura contemporánea.',
    isUnderageStudent: true,
    isRated: false
  }
];

export const INITIAL_MESSAGES: InternalMessage[] = [
  {
    id: 'msg-1',
    senderId: 'user-tut-1',
    senderName: 'Valeria Ríos',
    senderRole: 'tutor',
    receiverId: 'user-std-1',
    receiverName: 'Mateo Herrera',
    sessionId: 'ses-1',
    text: 'Hola Mateo, preparé unos ejercicios de cálculo de la UNAM para nuestra sesión de hoy a las 18:00.',
    timestamp: 'Hoy, 14:10'
  },
  {
    id: 'msg-2',
    senderId: 'user-std-1',
    senderName: 'Mateo Herrera',
    senderRole: 'estudiante',
    receiverId: 'user-tut-1',
    receiverName: 'Valeria Ríos',
    sessionId: 'ses-1',
    text: '¡Muchas gracias profesora! Tengo listos los ejercicios del libro donde me trabé.',
    timestamp: 'Hoy, 14:25'
  }
];

export const INITIAL_REPORTS: SecurityReport[] = [
  {
    id: 'rep-001',
    folio: 'SEG-2024-0041',
    date: 'Hace 2 horas',
    reporterName: 'Mateo Herrera (Menor de edad)',
    reporterRole: 'estudiante',
    reportedName: 'Prof. Juan Medina',
    reportedRole: 'tutor',
    category: 'conducta_inapropiada',
    description: 'El tutor solicitó número de teléfono personal privado y propuso trasladar la clase a una plataforma externa no autorizada sin grabación.',
    status: 'abierto',
    severity: 'alta',
    actionsTaken: 'Sesión suspendida preventivamente. Caso en revisión por comité de seguridad infantil.'
  },
  {
    id: 'rep-002',
    folio: 'SEG-2024-0039',
    date: 'Ayer, 14:20',
    reporterName: 'Lucía Herrera (Tutor Legal)',
    reporterRole: 'tutor',
    reportedName: 'Usuario Anónimo',
    reportedRole: 'estudiante',
    category: 'suplantacion',
    description: 'Intento de contacto en mensajería solicitando información bancaria alegando un error en el pago de la clase.',
    status: 'en_investigacion',
    severity: 'critica',
    actionsTaken: 'Cuenta reportada congelada para investigación de IP y origen.'
  }
];

export const INITIAL_VERIFICATIONS: VerificationItem[] = [
  {
    id: 'ver-1',
    tutorId: 'tut-5',
    tutorName: 'Julián Morales',
    tutorEmail: 'julian.morales@unam.mx',
    documentType: 'Título y Cédula Profesional (Lic. en Historia)',
    documentNumber: 'CED-HIST-49021',
    submissionDate: 'Hoy, 09:15',
    status: 'pendiente',
    issuingBody: 'Secretaría de Educación Pública (SEP)',
    notes: 'Documento escaneado en alta resolución. Código QR verificable.'
  },
  {
    id: 'ver-2',
    tutorId: 'tut-6',
    tutorName: 'Mariana Duarte',
    tutorEmail: 'm.duarte@ibero.mx',
    documentType: 'Constancia Federal de Antecedentes No Penales',
    documentNumber: 'OADPRS-2024-819',
    submissionDate: 'Ayer, 18:30',
    status: 'pendiente',
    issuingBody: 'Gobierno de México - SSPC',
    notes: 'Fecha de emisión vigente dentro de los últimos 60 días.'
  }
];

export const INITIAL_VACANCIES: JobVacancy[] = [
  {
    id: 'vac-1',
    institutionId: 'inst-1',
    institutionName: 'Colegio San José',
    title: 'Docente de Física y Laboratorio · Secundaria y Preparatoria',
    department: 'Ciencias Exactas',
    subjects: ['Física Mecánica', 'Óptica', 'Laboratorio de Ciencias'],
    modality: 'Presencial',
    location: 'Campus Central · CDMX',
    salaryRange: '$22,000 - $28,000 MXN / mes',
    schedule: 'Lunes a Viernes · Turno Matutino (07:30 - 14:30)',
    description: 'Buscamos un docente apasionado por las ciencias experimentales con capacidad de inspirar el método científico.',
    requirements: [
      'Licenciatura o Maestría en Física, Ingeniería o área afín (Cédula indispensable).',
      'Mínimo 2 años de experiencia docente comprobable.',
      'Certificación o experiencia en metodologías activas y laboratorio STEAM.',
      'Historial de antecedentes limpios verificado en MentorLink.'
    ],
    status: 'activa',
    postedDate: '28 Abr 2024',
    totalApplicants: 14
  }
];

export const INITIAL_APPLICATIONS: CandidateApplication[] = [
  {
    id: 'app-1',
    vacancyId: 'vac-1',
    vacancyTitle: 'Docente de Física y Laboratorio',
    tutorId: 'tut-1',
    tutorName: 'Valeria Ríos',
    tutorInitials: 'VR',
    specialty: 'Física Aplicada y Matemáticas',
    experienceYears: 6,
    applicationDate: '29 Abr 2024',
    stage: 'entrevista',
    matchScore: 98,
    academicDegree: 'Licenciatura en Física (UNAM) con honores',
    statusText: 'Entrevista técnica y pedagógica programada para mañana a las 11:00 am.',
    notes: 'Excelente perfil. Evaluaciones estudiantiles en 4.95/5 y acreditación STEAM confirmada.'
  },
  {
    id: 'app-2',
    vacancyId: 'vac-1',
    vacancyTitle: 'Docente de Física y Laboratorio',
    tutorId: 'tut-2',
    tutorName: 'Rodrigo Vega',
    tutorInitials: 'RV',
    specialty: 'Química y Fisicoquímica',
    experienceYears: 8,
    applicationDate: '30 Abr 2024',
    stage: 'revision',
    matchScore: 89,
    academicDegree: 'Maestría en Ciencias (IPN)',
    statusText: 'Revisión curricular y cotejo de antecedentes institucionales en curso.',
    notes: 'Fuerte experiencia en laboratorio, verificar disponibilidad presencial completa.'
  }
];

export const INITIAL_LEGAL_GUARDIAN: LegalGuardianFollowUp = {
  id: 'lg-1',
  minorName: 'Mateo Herrera',
  guardianName: 'Lucía Herrera',
  guardianEmail: 'lucia.herrera@familia.mx',
  guardianPhone: '+52 55 9911 2233',
  relationship: 'Madre y Responsable Legal',
  lastSessionDate: 'Hoy, 18:00 (Cálculo con Valeria Ríos)',
  totalSessionsWatched: 24,
  consentSigned: true,
  safeModeActive: true,
  allowedSchedules: ['Lunes a Viernes de 16:00 a 20:00', 'Sábados de 09:00 a 14:00']
};
