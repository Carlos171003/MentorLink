import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Modal } from './Modal';
import { Role } from '../../types';
import { Lock, Mail, User, GraduationCap, Award, Shield, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'register' | 'recover';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login'
}) => {
  const { login, registerUser, recoverPassword } = useAuth();
  const { addToast } = useNotification();

  const [tab, setTab] = useState<'login' | 'register' | 'recover'>(defaultTab);

  // Estados Formulario Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRole, setLoginRole] = useState<Role>('estudiante');

  // Estados Formulario Registro
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<Role>('estudiante');
  const [regAcademicLevel, setRegAcademicLevel] = useState('Bachillerato');
  const [regSubject, setRegSubject] = useState('Cálculo I y II');
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptConduct, setAcceptConduct] = useState(false);

  // Estados Formulario Recuperación
  const [recoverEmail, setRecoverEmail] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      addToast('warning', 'Campos obligatorios', 'Por favor ingresa tu correo y contraseña.');
      return;
    }
    const success = login(loginEmail, loginRole);
    if (success) {
      onClose();
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPassword) {
      addToast('warning', 'Campos obligatorios', 'Completa todos los campos obligatorios para registrarte.');
      return;
    }
    if (!acceptPrivacy) {
      addToast('warning', 'Consentimiento requerido', 'Debes aceptar las políticas de privacidad para continuar.');
      return;
    }

    const initials = regName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    registerUser({
      name: regName,
      email: regEmail,
      role: regRole,
      initials,
      verified: false,
      academicLevel: regAcademicLevel,
      interestSubjects: [regSubject],
      privacyAccepted: acceptPrivacy,
      codeOfConductAccepted: acceptConduct,
      studyModality: 'Online'
    });

    onClose();
  };

  const handleRecoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoverEmail || !recoverEmail.includes('@')) {
      addToast('warning', 'Correo no válido', 'Ingresa una dirección de correo válida.');
      return;
    }
    recoverPassword(recoverEmail);
    setTab('login');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        tab === 'login'
          ? 'Iniciar Sesión en MentorLink'
          : tab === 'register'
          ? 'Crear Cuenta en MentorLink'
          : 'Recuperar Contraseña'
      }
      description={
        tab === 'login'
          ? 'Ingresa tus credenciales para acceder a tus asesorías y panel.'
          : tab === 'register'
          ? 'Regístrate como estudiante o tutor para formar parte de la red.'
          : 'Introduce tu correo para recibir un enlace de recuperación seguro.'
      }
      maxWidth="md"
    >
      {/* Pestañas */}
      <div className="flex border-b border-[#E6E8F0] mb-5">
        <button
          type="button"
          onClick={() => setTab('login')}
          className={`flex-1 pb-2.5 text-xs font-semibold text-center border-b-2 transition-colors ${
            tab === 'login'
              ? 'border-[#2A4BF2] text-[#2A4BF2]'
              : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
          }`}
        >
          Iniciar Sesión
        </button>
        <button
          type="button"
          onClick={() => setTab('register')}
          className={`flex-1 pb-2.5 text-xs font-semibold text-center border-b-2 transition-colors ${
            tab === 'register'
              ? 'border-[#2A4BF2] text-[#2A4BF2]'
              : 'border-transparent text-[#6B7789] hover:text-[#0B1220]'
          }`}
        >
          Crear Cuenta
        </button>
      </div>

      {/* FORMULARIO LOGIN (US007) */}
      {tab === 'login' && (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Tipo de cuenta (Rol):</label>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'estudiante', label: 'Estudiante' },
                { id: 'tutor', label: 'Tutor' },
                { id: 'institucion', label: 'Institución' },
                { id: 'admin', label: 'Admin' }
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setLoginRole(r.id as Role)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                    loginRole === r.id
                      ? 'border-[#2A4BF2] bg-[#EEF2FF] text-[#2A4BF2] font-bold shadow-xs'
                      : 'border-[#E6E8F0] text-[#3B4658] hover:bg-[#F8F9FC]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Correo electrónico:</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9AA4B2] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-[#0B1220]">Contraseña:</label>
              <button
                type="button"
                onClick={() => setTab('recover')}
                className="text-[11px] text-[#2A4BF2] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9AA4B2] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658] hover:bg-[#F8F9FC]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs transition-all"
            >
              Iniciar sesión
            </button>
          </div>
        </form>
      )}

      {/* FORMULARIO REGISTRO (US002, US040, US052) */}
      {tab === 'register' && (
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Deseo registrarme como:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRegRole('estudiante')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  regRole === 'estudiante'
                    ? 'border-[#2A4BF2] bg-[#EEF2FF] text-[#2A4BF2] shadow-xs'
                    : 'border-[#E6E8F0] text-[#3B4658]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Estudiante
              </button>
              <button
                type="button"
                onClick={() => setRegRole('tutor')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  regRole === 'tutor'
                    ? 'border-[#2A4BF2] bg-[#EEF2FF] text-[#2A4BF2] shadow-xs'
                    : 'border-[#E6E8F0] text-[#3B4658]'
                }`}
              >
                <Award className="w-4 h-4" />
                Tutor Docente
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Nombre completo:</label>
            <input
              type="text"
              required
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              placeholder="Ej. Juan Pérez"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Correo electrónico:</label>
            <input
              type="email"
              required
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              placeholder="tu.correo@ejemplo.com"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Contraseña segura:</label>
            <input
              type="password"
              required
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          {regRole === 'estudiante' ? (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-[#0B1220] mb-1">Nivel escolar:</label>
                <select
                  value={regAcademicLevel}
                  onChange={(e) => setRegAcademicLevel(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#CBD5E1] text-xs bg-white focus:outline-none"
                >
                  <option value="Secundaria">Secundaria</option>
                  <option value="Bachillerato">Bachillerato</option>
                  <option value="Universidad">Universidad</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B1220] mb-1">Materia de interés:</label>
                <input
                  type="text"
                  value={regSubject}
                  onChange={(e) => setRegSubject(e.target.value)}
                  placeholder="Ej. Matemáticas"
                  className="w-full px-2.5 py-2 rounded-xl border border-[#CBD5E1] text-xs focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Materia principal a impartir:</label>
              <input
                type="text"
                value={regSubject}
                onChange={(e) => setRegSubject(e.target.value)}
                placeholder="Ej. Física Clásica"
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none"
              />
            </div>
          )}

          {/* Consentimientos Obligatorios US040 y US052 */}
          <div className="space-y-2 pt-2 border-t border-[#F1F3F7]">
            <label className="flex items-start gap-2 cursor-pointer text-xs text-[#3B4658]">
              <input
                type="checkbox"
                required
                checked={acceptPrivacy}
                onChange={(e) => setAcceptPrivacy(e.target.checked)}
                className="mt-0.5 rounded text-[#2A4BF2] focus:ring-[#2A4BF2]"
              />
              <span>
                He leído y acepto la{' '}
                <Link to="/privacidad" target="_blank" className="text-[#2A4BF2] font-semibold underline">
                  Política de Privacidad
                </Link>{' '}
                y el tratamiento seguro de mis datos.
              </span>
            </label>

            {regRole === 'tutor' && (
              <label className="flex items-start gap-2 cursor-pointer text-xs text-[#3B4658]">
                <input
                  type="checkbox"
                  required
                  checked={acceptConduct}
                  onChange={(e) => setAcceptConduct(e.target.checked)}
                  className="mt-0.5 rounded text-[#2A4BF2] focus:ring-[#2A4BF2]"
                />
                <span>
                  Acepto el{' '}
                  <Link to="/codigo-conducta" target="_blank" className="text-[#2A4BF2] font-semibold underline">
                    Código de Conducta Profesional
                  </Link>{' '}
                  y protección a menores de MentorLink.
                </span>
              </label>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
            >
              Crear mi cuenta
            </button>
          </div>
        </form>
      )}

      {/* FORMULARIO RECUPERAR CONTRASEÑA (US008) */}
      {tab === 'recover' && (
        <form onSubmit={handleRecoverSubmit} className="space-y-4">
          <p className="text-xs text-[#6B7789] leading-relaxed">
            Te enviaremos un correo con un enlace temporal de un solo uso con vigencia de 15 minutos para crear una nueva contraseña.
          </p>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Correo electrónico registrado:</label>
            <input
              type="email"
              required
              value={recoverEmail}
              onChange={(e) => setRecoverEmail(e.target.value)}
              placeholder="tu.correo@ejemplo.com"
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setTab('login')}
              className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-xs font-medium text-[#3B4658]"
            >
              Volver
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs"
            >
              Enviar enlace de recuperación
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};

