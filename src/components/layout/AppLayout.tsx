import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../common/Navbar';
import { Sidebar } from '../common/Sidebar';
import { RoleSwitcher } from '../common/RoleSwitcher';
import { useAuth } from '../../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { Search, Calendar, Briefcase, Shield, UserCheck, LayoutDashboard } from 'lucide-react';

export const AppLayout: React.FC = () => {
  const { currentRole } = useAuth();
  const location = useLocation();

  // En la landing page pública '/' no mostramos barra lateral fija
  const isLanding = location.pathname === '/';

  // Configuración de barra inferior móvil según el rol
  const getMobileNavItems = () => {
    switch (currentRole) {
      case 'admin':
        return [
          { to: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
          { to: '/admin/verificaciones', icon: <UserCheck className="w-5 h-5" />, label: 'Verificaciones' },
          { to: '/admin/seguridad', icon: <Shield className="w-5 h-5" />, label: 'Seguridad' }
        ];
      case 'institucion':
        return [
          { to: '/institucion/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Inicio' },
          { to: '/institucion/buscar-talento', icon: <Search className="w-5 h-5" />, label: 'Talento' },
          { to: '/institucion/postulaciones', icon: <Briefcase className="w-5 h-5" />, label: 'Etapas' }
        ];
      case 'tutor':
        return [
          { to: '/tutor/verificacion', icon: <UserCheck className="w-5 h-5" />, label: 'Credenciales' },
          { to: '/tutor/reputacion', icon: <Calendar className="w-5 h-5" />, label: 'Reputación' },
          { to: '/tutor/cuenta', icon: <Shield className="w-5 h-5" />, label: 'Mi Cuenta' }
        ];
      case 'estudiante':
      default:
        return [
          { to: '/estudiante/buscar', icon: <Search className="w-5 h-5" />, label: 'Buscar' },
          { to: '/estudiante/asesorias', icon: <Calendar className="w-5 h-5" />, label: 'Asesorías' },
          { to: '/estudiante/ayuda-urgente', icon: <Shield className="w-5 h-5 text-red-500" />, label: 'SOS' }
        ];
    }
  };

  const mobileNavItems = getMobileNavItems();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#0B1220]">
      {/* Selector rápido de rol para pruebas y demostración */}
      <RoleSwitcher />

      {/* Navbar principal */}
      <Navbar />

      {/* Contenedor con Sidebar y Contenido */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-0">
        {!isLanding && <Sidebar role={currentRole} />}

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Barra de navegación inferior para Móviles (360px - 768px) */}
      {!isLanding && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E6E8F0] z-40 px-3 py-2 flex items-center justify-around shadow-lg"
        >
          {mobileNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[11px] font-medium p-1.5 rounded-lg transition-colors ${
                  isActive ? 'text-[#2A4BF2] font-semibold' : 'text-[#6B7789] hover:text-[#0B1220]'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
};

