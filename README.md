# MentorLink · Plataforma de Mentorías Seguras y Verificadas
## Migración a React + TypeScript + Vite + Tailwind CSS

MentorLink es una plataforma educativa integral diseñada con un estándar riguroso de seguridad académica, validación oficial de credenciales (SEP / Antecedentes Penales) y protocolos de supervisión en tiempo real para estudiantes, familias e instituciones.

---

## 🚀 Instrucciones de Instalación y Ejecución

### Prerrequisitos
* Node.js v18+ (probado y validado en Node v24.11)
* npm v9+

### Pasos
1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar el servidor de desarrollo local:**
   ```bash
   npm run dev
   ```
   Abre tu navegador en `http://localhost:3000`.

3. **Compilar para producción (TypeScript + Vite):**
   ```bash
   npm run build
   ```

4. **Previsualizar la compilación de producción:**
   ```bash
   npm run preview
   ```

---

## 🏛️ Arquitectura del Proyecto

```text
MentorLink/
├── dist/                          # Compilación optimizada para producción
├── src/
│   ├── assets/                    # Recursos estáticos
│   ├── components/
│   │   ├── common/                # Botones, Badges, Modales, RoleSwitcher, Navbar, Sidebar
│   │   ├── layout/                # AppLayout responsivo con BottomNav móvil
│   │   └── notifications/         # NotificationDropdown, Toasts interactivos
│   ├── context/
│   │   ├── AuthContext.tsx        # Gestión de roles (Estudiante, Tutor, Institución, Admin)
│   │   ├── NotificationContext.tsx# Motor de toasts (4 variantes, auto-cierre 5s, máx 3) y confirmaciones
│   │   └── AppContext.tsx         # Gestión de asesorías, reportes, vacantes, candidatos y persistencia
│   ├── data/
│   │   └── mockData.ts            # Datos tipados fieles al prototipo original
│   ├── pages/
│   │   ├── public/                # LandingPage (Hero, garantías, catálogo destacado)
│   │   ├── student/               # BuscarTutoresPage, MisAsesoriasPage, AyudaUrgentePage (SOS)
│   │   ├── tutor/                 # VerificacionCredenciales, Reputacion, MiCuenta, ResponsableLegal
│   │   ├── institution/           # Dashboard, BuscarTalento, PublicarVacante, Postulaciones, Comparar
│   │   └── admin/                 # AdminDashboard, Verificaciones, SeguridadReportes, Usuarios, Indicadores
│   ├── routes/
│   │   └── index.tsx              # Configuración de enrutamiento con React Router DOM
│   ├── styles/
│   │   └── index.css              # Directivas Tailwind y estilos de scrollbar
│   ├── types/
│   │   └── index.ts               # Modelos e interfaces TypeScript estrictas
│   ├── App.tsx                    # Proveedores globales de contexto y enrutador
│   └── main.tsx                   # Punto de entrada de React 18
├── Administrador/                 # Archivos originales de referencia conservados
├── Estudiante/                    # Archivos originales de referencia conservados
├── Institucion/                   # Archivos originales de referencia conservados
├── Tutor/                         # Archivos originales de referencia conservados
├── Landing pública-export.html    # Archivo original de referencia conservado
├── Sistema de notificaciones-export.html # Archivo original conservado
├── tailwind.config.js             # Configuración de tokens de color y fuentes
├── vite.config.ts                 # Configuración de Vite
└── package.json                   # Dependencias y scripts
```

---

## 👥 Módulos y Roles Implementados

### 1. Rol Estudiante / Público
* **Landing Page (`/`):** Hero visual fiel al diseño original, métricas de confianza, tarjetas destacadas de tutores (Valeria Ríos) y modal de reserva inmediata.
* **Buscador de Tutores (`/estudiante/buscar`):** Filtros en vivo por materia, nivel escolar, precio máximo y búsqueda por texto. Visualización de expedientes y cédulas SEP.
* **Mis Asesorías (`/estudiante/asesorias`):** Gestión de clases agendadas, ingreso a aulas virtuales protegidas y cancelación de sesiones con diálogo modal de confirmación.
* **Centro de Ayuda Urgente y Reporte (`/estudiante/ayuda-urgente`):** Protección para menores de edad, botón de pánico SOS de alta prioridad y formulario de reporte clasificado.

### 2. Rol Tutor
* **Verificación y Credenciales (`/tutor/verificacion`):** Carga y visualización de cédulas profesionales, antecedentes no penales y validaciones biométricas.
* **Reputación Profesional (`/tutor/reputacion`):** KPIs de puntualidad (99.2%), claridad didáctica (98.5%), satisfacción (99.8%) y opiniones de alumnos auditadas.
* **Mi Cuenta y Apelaciones (`/tutor/cuenta`):** Estado de cuenta en regla y formulario de apelación o mediación ante comisiones de arbitraje.
* **Responsable Legal / Seguimiento (`/tutor/responsable-legal`):** Panel para padres/tutores de menores con configuración de límites de horario y modo seguro.

### 3. Rol Institución Educativa
* **Dashboard Institucional (`/institucion/dashboard`):** Resumen de plazas abiertas, candidatos en proceso y contrataciones del ciclo escolar (Colegio San José).
* **Bolsa de Talento Docente (`/institucion/buscar-talento`):** Búsqueda de profesores con cédula SEP e invitación directa a vacantes.
* **Publicar Vacante (`/institucion/publicar-vacante`):** Formulario reactivo para registrar nuevas convocatorias docentes.
* **Pipeline de Selección (`/institucion/postulaciones`):** Tablero tipo Kanban con etapas (Postulados, En Revisión, Entrevista, Oferta, Contratado) con avance de etapas interactivo.
* **Comparar Candidatos (`/institucion/comparar`):** Matriz comparativa lado a lado de candidatos finalistas con compatibilidad y experiencia.

### 4. Rol Administrador
* **Dashboard Operativo (`/admin/dashboard`):** Resumen de expedientes pendientes y alertas de seguridad prioritarias.
* **Verificaciones de Identidad (`/admin/verificaciones`):** Aprobación y rechazo formal de documentos oficiales con notas de auditoría.
* **Centro de Seguridad y Reportes (`/admin/seguridad`):** Gestión de incidentes con filtros de severidad (Crítica, Alta, Media, Baja) y acciones disciplinarias (suspensión, investigación, resolución).
* **Padrón de Usuarios e Instituciones (`/admin/usuarios`):** Directorio unificado con búsqueda y filtros por rol y estatus.
* **Indicadores de Seguridad (`/admin/indicadores`):** Métricas de SLA, tiempo promedio de respuesta (< 4 min en SOS) y estadísticas trimestrales.

---

## 🔔 Sistema Transversal de Notificaciones

Cumple al 100% con las especificaciones de diseño:
* **Toasts con 4 variantes:**
  * **Éxito (Verde):** Solicitud enviada, vacante publicada, credencial aprobada.
  * **Advertencia (Ámbar):** Horarios no disponibles, campos faltantes.
  * **Error (Rojo):** Protocolo SOS activado, usuario suspendido, fallo en operación.
  * **Información (Azul):** Asesoría confirmada, cambio de etapa, avisos de sistema.
* **Temporizador visual de 5 segundos:** Barra de progreso decreciente animada.
* **Cierre manual:** Botón `X` en cada notificación.
* **Límite de apilamiento:** Máximo 3 notificaciones simultáneas.
* **Diálogos de Confirmación Modales:** Para acciones de impacto (cancelar asesoría, suspender usuario, activar SOS).
* **Centro de Notificaciones Dropdown:** Histórico de avisos con contador de no leídos y botones para probar todas las variantes interactivamente.

---

## 📱 Diseño Responsivo

* **Resoluciones validadas:** 360 px, 390 px, 768 px, 1024 px y 1440 px.
* **Estrategia móvil:**
  * Barra de navegación inferior fija (`BottomNav`) para acceso rápido con una mano en teléfonos.
  * Menú hamburguesa desplegable con atajos de rol y botón SOS accesible.
  * Transformación de tablas rígidas y anchos de 1440px a tarjetas verticales flexibles y fluidas.
  * Modales centrados con scroll interno para evitar desbordes en pantallas pequeñas.

# MentorLink
