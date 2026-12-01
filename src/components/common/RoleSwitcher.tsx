import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { UserCheck, GraduationCap, Building2, Shield, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const RoleSwitcher: React.FC = () => {
  const { currentRole, setRole, currentUser } = useAuth();
  const { resetAllData } = useApp();
  const navigate = useNavigate();

  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    switch (newRole) {
      case 'estudiante':
        navigate('/estudiante/buscar');
        break;
      case 'tutor':
        navigate('/tutor/verificacion');
        break;
      case 'institucion':
        navigate('/institucion/dashboard');
        break;
      case 'admin':
        navigate('/admin/dashboard');
        break;
    }
  };

  const roles: { id: Role; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'estudiante', label: 'Estudiante', icon: <GraduationCap className="w-3.5 h-3.5" />, color: 'hover:border-blue-400' },
    { id: 'tutor', label: 'Tutor', icon: <UserCheck className="w-3.5 h-3.5" />, color: 'hover:border-emerald-400' },
    { id: 'institucion', label: 'Institución', icon: <Building2 className="w-3.5 h-3.5" />, color: 'hover:border-purple-400' },
    { id: 'admin', label: 'Administrador', icon: <Shield className="w-3.5 h-3.5" />, color: 'hover:border-red-400' }
  ];

  return (
    <aside
      aria-label="Panel de navegación rápida por roles"
      className="bg-[#0B1220] text-white px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#1E293B]"
    >
      <div className="flex items-center gap-2">
        <span className="font-semibold text-[#94A3B8] hidden sm:inline">Modo Activo:</span>
        <div className="flex items-center bg-[#1E293B] rounded-xl p-0.5 gap-1">
          {roles.map((r) => {
            const isActive = currentRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => handleRoleChange(r.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-all ${
                  isActive
                    ? 'bg-[#2A4BF2] text-white shadow-sm'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[#334155]'
                }`}
              >
                {r.icon}
                <span className="hidden md:inline">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 text-[#94A3B8]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {currentUser.name} {currentUser.institutionName ? `(${currentUser.institutionName})` : ''}
          </span>
        </div>
        <button
          onClick={resetAllData}
          title="Restablecer datos originales"
          className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1E293B] text-[#94A3B8] hover:text-white hover:bg-[#334155] transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden lg:inline">Reiniciar datos</span>
        </button>
      </div>
    </aside>
  );
};

