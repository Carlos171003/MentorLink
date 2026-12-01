import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { User, Role } from '../../types';
import {
  Users,
  Search,
  Building2,
  GraduationCap,
  UserCheck,
  Shield,
  UserX,
  RotateCcw,
  Plus,
  Lock,
  CheckCircle2
} from 'lucide-react';

export const UsuariosInstitucionesPage: React.FC = () => {
  const { allUsers, toggleUserSuspension } = useApp();
  const { confirm, addToast } = useNotification();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'todos' | 'tutor' | 'institucion' | 'estudiante'>('todos');

  // Modal para suspender usuario con motivo (US026)
  const [suspendingUser, setSuspendingUser] = useState<User | null>(null);
  const [suspensionReason, setSuspensionReason] = useState('');

  // Modal para registrar nueva institución (US060)
  const [isRegisteringInst, setIsRegisteringInst] = useState(false);
  const [instName, setInstName] = useState('');
  const [instEmail, setInstEmail] = useState('');
  const [instPhone, setInstPhone] = useState('');

  const filtered = allUsers.filter((u) => {
    const matchRole = roleFilter === 'todos' || u.role === roleFilter;
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.institutionName && u.institutionName.toLowerCase().includes(search.toLowerCase()));
    return matchRole && matchSearch;
  });

  const handleSuspensionConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suspendingUser) return;
    toggleUserSuspension(suspendingUser.id, suspensionReason || 'Incumplimiento de términos y condiciones');
    setSuspendingUser(null);
    setSuspensionReason('');
  };

  const handleRegisterInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instName.trim() || !instEmail.trim()) {
      addToast('warning', 'Campos obligatorios', 'Completa los datos de la institución.');
      return;
    }
    addToast('success', 'Institución registrada (US060)', `La cuenta de "${instName}" fue creada y acreditada exitosamente.`);
    setIsRegisteringInst(false);
    setInstName('');
    setInstEmail('');
    setInstPhone('');
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
            <Users className="w-7 h-7 text-[#2A4BF2]" />
            Administración de Cuentas y Padrón General (US021)
          </h1>
          <p className="text-sm text-[#6B7789] mt-0.5">
            Consulta el padrón de usuarios, administra suspensiones/reactivaciones (US026) y acredita nuevas instituciones (US060).
          </p>
        </div>

        <button
          onClick={() => setIsRegisteringInst(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Registrar institución (US060)
        </button>
      </div>

      {/* Buscador y Filtros */}
      <div className="bg-white p-4 rounded-2xl border border-[#E6E8F0] shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#9AA4B2] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, correo o entidad..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'tutor', label: 'Tutores' },
            { id: 'institucion', label: 'Instituciones' },
            { id: 'estudiante', label: 'Estudiantes' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setRoleFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                roleFilter === tab.id
                  ? 'bg-[#2A4BF2] text-white shadow-xs'
                  : 'bg-[#F1F3F7] text-[#3B4658] hover:bg-[#E2E8F0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Cuentas */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] shadow-xs overflow-hidden divide-y divide-[#F1F3F7]">
        {filtered.map((user) => {
          const isSuspended = user.status === 'suspendida';
          return (
            <div
              key={user.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8F9FC] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    user.role === 'tutor'
                      ? 'bg-emerald-100 text-emerald-800'
                      : user.role === 'institucion'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {user.role === 'tutor' ? (
                    <UserCheck className="w-5 h-5" />
                  ) : user.role === 'institucion' ? (
                    <Building2 className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#0B1220]">{user.name}</h4>
                    <span className="capitalize text-xs font-semibold text-[#6B7789]">
                      ({user.role})
                    </span>
                    <Badge variant={isSuspended ? 'danger' : 'success'}>
                      {isSuspended ? 'SUSPENDIDA' : 'ACTIVA'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#6B7789]">{user.email}</p>
                  {user.suspensionReason && (
                    <p className="text-[11px] text-red-600 font-medium mt-0.5">
                      Motivo de suspensión: "{user.suspensionReason}"
                    </p>
                  )}
                </div>
              </div>

              {/* Acciones Administrativas (US026) */}
              <div className="flex items-center gap-2 justify-end">
                {isSuspended ? (
                  <button
                    onClick={() => toggleUserSuspension(user.id)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 shadow-2xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reactivar cuenta
                  </button>
                ) : (
                  <button
                    onClick={() => setSuspendingUser(user)}
                    className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    Suspender
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL SUSPENDER CUENTA CON MOTIVO (US026, US048) */}
      <Modal
        isOpen={!!suspendingUser}
        onClose={() => setSuspendingUser(null)}
        title={`Suspender cuenta de ${suspendingUser?.name}`}
        description="Esta medida restringirá temporalmente el acceso y las funciones de la cuenta."
        maxWidth="md"
      >
        <form onSubmit={handleSuspensionConfirm} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">
              Motivo formal de la suspensión (obligatorio):
            </label>
            <textarea
              rows={3}
              required
              value={suspensionReason}
              onChange={(e) => setSuspensionReason(e.target.value)}
              placeholder="Ej. Incumplimiento reiterado del código de conducta o investigación en curso..."
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSuspendingUser(null)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs"
            >
              Confirmar suspensión
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL REGISTRAR INSTITUCIÓN EDUCATIVA (US060) */}
      <Modal
        isOpen={isRegisteringInst}
        onClose={() => setIsRegisteringInst(false)}
        title="Registrar Cuenta Institucional (US060)"
        description="Acredita una escuela, colegio o universidad para contratación docente."
        maxWidth="md"
      >
        <form onSubmit={handleRegisterInstitution} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Nombre oficial de la institución:</label>
            <input
              type="text"
              required
              value={instName}
              onChange={(e) => setInstName(e.target.value)}
              placeholder="Ej. Colegio México Central"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Correo electrónico institucional:</label>
            <input
              type="email"
              required
              value={instEmail}
              onChange={(e) => setInstEmail(e.target.value)}
              placeholder="contacto@colegiomexico.edu"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Teléfono administrativo:</label>
            <input
              type="text"
              value={instPhone}
              onChange={(e) => setInstPhone(e.target.value)}
              placeholder="+52 55 4433 2211"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2A4BF2]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsRegisteringInst(false)}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
            >
              Acreditar institución
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
