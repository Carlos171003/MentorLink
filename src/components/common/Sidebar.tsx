import React from 'react';
import { NavLink } from 'react-router-dom';
import { Role } from '../../types';
import {
  LayoutDashboard,
  ShieldCheck,
  ShieldAlert,
  Users,
  BarChart3,
  Search,
  Briefcase,
  GitPullRequest,
  Scale,
  Award,
  FileCheck2,
  AlertOctagon,
  HeartHandshake,
  CalendarDays,
  LifeBuoy,
  MessageSquare,
  BookOpen,
  User,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  role: Role;
}

interface NavSection {
  title: string;
  items: {
    label: string;
    to: string;
    icon: React.ReactNode;
    badge?: string | number;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const getNavSections = (): NavSection[] => {
    switch (role) {
      case 'admin':
        return [
          {
            title: 'OPERACIÓN Y GENERAL',
            items: [
              { label: 'Dashboard General', to: '/admin/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { label: 'Padrón de Usuarios', to: '/admin/usuarios', icon: <Users className="w-4 h-4" /> },
              { label: 'Catálogo de Materias', to: '/admin/materias', icon: <BookOpen className="w-4 h-4 text-[#2A4BF2]" /> }
            ]
          },
          {
            title: 'CONFIANZA E INTEGRIDAD',
            items: [
              { label: 'Verificaciones SEP', to: '/admin/verificaciones', icon: <ShieldCheck className="w-4 h-4" />, badge: '3' },
              { label: 'Reportes de Seguridad', to: '/admin/seguridad', icon: <ShieldAlert className="w-4 h-4 text-red-500" />, badge: '7' },
              { label: 'Indicadores de Seguridad', to: '/admin/indicadores', icon: <BarChart3 className="w-4 h-4" /> }
            ]
          }
        ];

      case 'institucion':
        return [
          {
            title: 'GESTIÓN INSTITUCIONAL',
            items: [
              { label: 'Dashboard Institucional', to: '/institucion/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { label: 'Buscar Talento Docente', to: '/institucion/buscar-talento', icon: <Search className="w-4 h-4" /> },
              { label: 'Publicar Vacante', to: '/institucion/publicar-vacante', icon: <Briefcase className="w-4 h-4" /> }
            ]
          },
          {
            title: 'SELECCIÓN Y CONTRATACIONES',
            items: [
              { label: 'Pipeline y Etapas', to: '/institucion/postulaciones', icon: <GitPullRequest className="w-4 h-4" />, badge: '3' },
              { label: 'Comparar Candidatos', to: '/institucion/comparar', icon: <Scale className="w-4 h-4" /> }
            ]
          }
        ];

      case 'tutor':
        return [
          {
            title: 'PERFIL PROFESIONAL',
            items: [
              { label: 'Credenciales SEP', to: '/tutor/verificacion', icon: <FileCheck2 className="w-4 h-4" /> },
              { label: 'Reputación y Ranking', to: '/tutor/reputacion', icon: <Award className="w-4 h-4" /> },
              { label: 'Mi Cuenta y Apelaciones', to: '/tutor/cuenta', icon: <AlertOctagon className="w-4 h-4" /> },
              { label: 'Mi Perfil y Agenda', to: '/perfil', icon: <User className="w-4 h-4" /> }
            ]
          },
          {
            title: 'COMUNICACIÓN Y FAMILIA',
            items: [
              { label: 'Mensajería Protegida', to: '/mensajeria', icon: <MessageSquare className="w-4 h-4 text-[#2A4BF2]" /> },
              { label: 'Responsable Legal (Menor)', to: '/tutor/responsable-legal', icon: <HeartHandshake className="w-4 h-4" /> }
            ]
          }
        ];

      case 'estudiante':
      default:
        return [
          {
            title: 'APRENDIZAJE',
            items: [
              { label: 'Buscar Tutores', to: '/estudiante/buscar', icon: <Search className="w-4 h-4" /> },
              { label: 'Smart Engine IA', to: '/estudiante/ia', icon: <Sparkles className="w-4 h-4 text-[#2A4BF2]" />, badge: 'AI' },
              { label: 'Mis Asesorías', to: '/estudiante/asesorias', icon: <CalendarDays className="w-4 h-4" />, badge: '1' },
              { label: 'Mensajería Protegida', to: '/mensajeria', icon: <MessageSquare className="w-4 h-4 text-[#2A4BF2]" /> },
              { label: 'Mi Perfil y Metas', to: '/perfil', icon: <User className="w-4 h-4" /> }
            ]
          },
          {
            title: 'PROTECCIÓN Y SOPORTE',
            items: [
              { label: 'Ayuda Urgente y Reporte', to: '/estudiante/ayuda-urgente', icon: <LifeBuoy className="w-4 h-4 text-red-500" /> },
              { label: 'Preguntas Frecuentes', to: '/ayuda', icon: <HelpCircle className="w-4 h-4" /> }
            ]
          }
        ];
    }
  };

  const sections = getNavSections();

  return (
    <aside className="w-64 bg-white border-r border-[#E6E8F0] shrink-0 hidden md:flex flex-col min-h-[calc(100vh-100px)]">
      <div className="p-4 space-y-6 flex-1">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-1.5">
            <h3 className="text-[11px] font-semibold text-[#9AA4B2] tracking-wider uppercase px-3">
              {section.title}
            </h3>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#EEF2FF] text-[#2A4BF2] font-semibold shadow-xs'
                        : 'text-[#3B4658] hover:text-[#0B1220] hover:bg-[#F8F9FC]'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#2A4BF2]">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-[#E6E8F0] bg-[#F8F9FC]/60">
        <div className="flex items-center gap-2 text-xs text-[#6B7789]">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Verificación Oficial SEP y Antecedentes</span>
        </div>
      </div>
    </aside>
  );
};
