import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { NotificationDropdown } from './NotificationDropdown';
import { AuthModal } from './AuthModal';
import {
  GraduationCap,
  ShieldAlert,
  Bell,
  Menu,
  X,
  UserCheck,
  Building2,
  Shield,
  Search,
  MessageSquare,
  HelpCircle,
  User,
  LogOut,
  Sparkles
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, currentRole, isAuthenticated, logout } = useAuth();
  const { unreadCount, confirm } = useNotification();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleLogoutClick = () => {
    confirm({
      title: '¿Deseas cerrar tu sesión?',
      message: 'Tu cuenta y actividades quedarán resguardadas.',
      confirmLabel: 'Sí, cerrar sesión',
      cancelLabel: 'Cancelar',
      variant: 'primary',
      onConfirm: () => {
        logout();
      }
    });
  };

  const navLinks = [
    { label: 'Buscar Tutores', to: '/estudiante/buscar', icon: <Search className="w-4 h-4" /> },
    { label: 'Smart Engine IA', to: '/estudiante/ia', icon: <Sparkles className="w-4 h-4 text-[#2A4BF2]" /> },
    { label: 'Mis Asesorías', to: '/estudiante/asesorias', icon: <GraduationCap className="w-4 h-4" /> },
    { label: 'Mensajes', to: '/mensajeria', icon: <MessageSquare className="w-4 h-4" /> },
    { label: 'Ayuda & FAQ', to: '/ayuda', icon: <HelpCircle className="w-4 h-4" /> }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#E6E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo MentorLink */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#2A4BF2] to-[#7C8CFF] shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-[#0B1220] flex items-center gap-1">
                  MentorLink
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A4BF2]"></span>
                </span>
                <p className="text-[10px] text-[#6B7789] -mt-1 hidden sm:block">Plataforma Educativa Segura</p>
              </div>
            </Link>

            {/* Navegación Escritorio */}
            <nav className="hidden lg:flex items-center gap-1 ml-2">
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF2FF] text-[#2A4BF2] font-semibold'
                        : 'text-[#3B4658] hover:text-[#0B1220] hover:bg-[#F8F9FC]'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            {/* Botón SOS / Ayuda Urgente */}
            <Link
              to="/estudiante/ayuda-urgente"
              className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs sm:text-sm font-bold transition-all shadow-2xs"
            >
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
              <span className="hidden sm:inline">Ayuda urgente</span>
              <span className="sm:hidden">SOS</span>
            </Link>

            {/* Campana Notificaciones */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl text-[#3B4658] hover:text-[#0B1220] hover:bg-[#F8F9FC] transition-colors"
                aria-label="Notificaciones"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>
              <NotificationDropdown
                isOpen={showNotifications}
                onClose={() => setShowNotifications(false)}
              />
            </div>

            {/* Perfil o Iniciar Sesión (US007, US009, US010) */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2 pl-2 border-l border-[#E6E8F0]">
                <Link
                  to="/perfil"
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[#F8F9FC] transition-colors group"
                  title="Ver y editar mi perfil (US010)"
                >
                  <div className="w-8 h-8 rounded-full bg-[#2A4BF2] text-white flex items-center justify-center font-bold text-xs shadow-xs group-hover:scale-105 transition-transform">
                    {currentUser.initials}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-[#0B1220] leading-none">{currentUser.name}</p>
                    <p className="text-[10px] text-[#6B7789] capitalize mt-0.5">{currentRole}</p>
                  </div>
                </Link>

                <button
                  onClick={handleLogoutClick}
                  className="p-1.5 rounded-xl text-[#9AA4B2] hover:text-red-600 hover:bg-red-50 transition-colors hidden sm:block"
                  title="Cerrar sesión (US009)"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-4 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs sm:text-sm font-bold shadow-xs transition-all"
              >
                Ingresar / Registro
              </button>
            )}

            {/* Menú Móvil Botón */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#3B4658] hover:text-[#0B1220] hover:bg-[#F8F9FC] lg:hidden"
              aria-label="Alternar menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E6E8F0] px-4 pt-3 pb-5 space-y-2 shadow-lg animate-fadeIn">
            {isAuthenticated && (
              <Link
                to="/perfil"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 bg-[#F8F9FC] rounded-xl mb-3"
              >
                <div className="w-9 h-9 rounded-full bg-[#2A4BF2] text-white flex items-center justify-center font-bold text-sm">
                  {currentUser.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1220]">{currentUser.name}</p>
                  <p className="text-xs text-[#6B7789] capitalize">{currentRole} · Editar Perfil</p>
                </div>
              </Link>
            )}

            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#3B4658] hover:text-[#0B1220] hover:bg-[#F8F9FC]"
              >
                {link.icon}
                {link.label}
              </Link>
            ))}

            <Link
              to="/estudiante/ayuda-urgente"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100"
            >
              <ShieldAlert className="w-4 h-4 text-red-600" />
              Centro de Ayuda Urgente y Reportes SOS
            </Link>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogoutClick();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión segura (US009)
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowAuthModal(true);
                }}
                className="w-full py-2.5 rounded-xl bg-[#2A4BF2] text-white text-xs sm:text-sm font-bold text-center"
              >
                Iniciar Sesión / Crear Cuenta
              </button>
            )}
          </div>
        )}
      </header>

      {/* Modal Autenticación */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};
