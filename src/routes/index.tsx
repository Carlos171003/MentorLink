import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LandingPage } from '../pages/public/LandingPage';

// Rutas de Estudiante
import { BuscarTutoresPage } from '../pages/student/BuscarTutoresPage';
import { MisAsesoriasPage } from '../pages/student/MisAsesoriasPage';
import { AyudaUrgentePage } from '../pages/student/AyudaUrgentePage';
import { MensajeriaPage } from '../pages/student/MensajeriaPage';
import { SmartEngineIAPage } from '../pages/student/SmartEngineIAPage';

// Rutas de Tutor
import { VerificacionCredencialesPage } from '../pages/tutor/VerificacionCredencialesPage';
import { ReputacionProfesionalPage } from '../pages/tutor/ReputacionProfesionalPage';
import { MiCuentaApelacionPage } from '../pages/tutor/MiCuentaApelacionPage';
import { ResponsableLegalPage } from '../pages/tutor/ResponsableLegalPage';

// Rutas de Institución
import { InstitutionDashboardPage } from '../pages/institution/InstitutionDashboardPage';
import { BuscarTalentoPage } from '../pages/institution/BuscarTalentoPage';
import { PublicarVacantePage } from '../pages/institution/PublicarVacantePage';
import { PostulacionesEtapasPage } from '../pages/institution/PostulacionesEtapasPage';
import { CompararCandidatosPage } from '../pages/institution/CompararCandidatosPage';

// Rutas de Administrador
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { VerificacionesAdminPage } from '../pages/admin/VerificacionesAdminPage';
import { SeguridadReportesPage } from '../pages/admin/SeguridadReportesPage';
import { UsuariosInstitucionesPage } from '../pages/admin/UsuariosInstitucionesPage';
import { IndicadoresSeguridadPage } from '../pages/admin/IndicadoresSeguridadPage';
import { MateriasAdminPage } from '../pages/admin/MateriasAdminPage';

// Rutas Transversales / Comunes
import { ProfilePage } from '../pages/common/ProfilePage';
import { HelpFaqPage } from '../pages/common/HelpFaqPage';
import { PrivacyPage } from '../pages/common/PrivacyPage';
import { ConductCodePage } from '../pages/common/ConductCodePage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Landing pública */}
        <Route path="/" element={<LandingPage />} />

        {/* Estudiante */}
        <Route path="/estudiante/buscar" element={<BuscarTutoresPage />} />
        <Route path="/estudiante/asesorias" element={<MisAsesoriasPage />} />
        <Route path="/estudiante/ia" element={<SmartEngineIAPage />} />
        <Route path="/ia" element={<SmartEngineIAPage />} />
        <Route path="/estudiante/ayuda-urgente" element={<AyudaUrgentePage />} />

        {/* Tutor */}
        <Route path="/tutor/verificacion" element={<VerificacionCredencialesPage />} />
        <Route path="/tutor/reputacion" element={<ReputacionProfesionalPage />} />
        <Route path="/tutor/cuenta" element={<MiCuentaApelacionPage />} />
        <Route path="/tutor/responsable-legal" element={<ResponsableLegalPage />} />

        {/* Institución */}
        <Route path="/institucion/dashboard" element={<InstitutionDashboardPage />} />
        <Route path="/institucion/buscar-talento" element={<BuscarTalentoPage />} />
        <Route path="/institucion/publicar-vacante" element={<PublicarVacantePage />} />
        <Route path="/institucion/postulaciones" element={<PostulacionesEtapasPage />} />
        <Route path="/institucion/comparar" element={<CompararCandidatosPage />} />

        {/* Administrador */}
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/verificaciones" element={<VerificacionesAdminPage />} />
        <Route path="/admin/seguridad" element={<SeguridadReportesPage />} />
        <Route path="/admin/usuarios" element={<UsuariosInstitucionesPage />} />
        <Route path="/admin/materias" element={<MateriasAdminPage />} />
        <Route path="/admin/indicadores" element={<IndicadoresSeguridadPage />} />

        {/* Comunes / Transversales */}
        <Route path="/perfil" element={<ProfilePage />} />
        <Route path="/mensajeria" element={<MensajeriaPage />} />
        <Route path="/ayuda" element={<HelpFaqPage />} />
        <Route path="/privacidad" element={<PrivacyPage />} />
        <Route path="/codigo-conducta" element={<ConductCodePage />} />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};
