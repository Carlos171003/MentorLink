import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  User,
  GraduationCap,
  Target,
  Clock,
  Sparkles,
  Save,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  Plus,
  Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ProfilePage: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { updateCurrentUserProfile, tutors, addTutorSlot, removeTutorSlot } = useApp();
  const { confirm, addToast } = useNotification();
  const navigate = useNavigate();

  // Estados del formulario
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [bio, setBio] = useState(currentUser.bio || '');
  const [academicLevel, setAcademicLevel] = useState(currentUser.academicLevel || 'Bachillerato');
  const [studyModality, setStudyModality] = useState(currentUser.studyModality || 'Online');

  // Objetivos de aprendizaje (US032)
  const [learningGoals, setLearningGoals] = useState<string[]>(
    currentUser.learningGoals || ['Aprobar examen parcial', 'Dominar vectores en física']
  );
  const [newGoal, setNewGoal] = useState('');

  // Disponibilidad de tutor (US014)
  const tutorData = tutors.find((t) => t.id === 'tut-1');
  const [newSlot, setNewSlot] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({
      name,
      phone,
      bio,
      academicLevel,
      studyModality: studyModality as any,
      learningGoals
    });
  };

  const handleAddGoal = () => {
    if (!newGoal.trim()) return;
    setLearningGoals([...learningGoals, newGoal.trim()]);
    setNewGoal('');
  };

  const handleRemoveGoal = (index: number) => {
    setLearningGoals(learningGoals.filter((_, i) => i !== index));
  };

  const handleLogoutClick = () => {
    confirm({
      title: '¿Deseas cerrar tu sesión?',
      message: 'Tu información, asesorías y configuraciones quedarán guardadas de forma segura.',
      confirmLabel: 'Sí, cerrar sesión',
      cancelLabel: 'Cancelar',
      variant: 'primary',
      onConfirm: () => {
        logout();
        navigate('/');
      }
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
            <User className="w-7 h-7 text-[#2A4BF2]" />
            Mi Perfil y Preferencias Académicas
          </h1>
          <p className="text-sm text-[#6B7789] mt-0.5">
            Administra tus datos personales, nivel escolar, metas de estudio y modalidades preferidas.
          </p>
        </div>

        {/* Botón Cerrar Sesión Segura (US009) */}
        <button
          onClick={handleLogoutClick}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Cerrar sesión segura
        </button>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Datos Personales Básicos */}
        <div className="group relative overflow-hidden bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-xs hover:border-[#2A4BF2]/40 hover:shadow-xl hover:shadow-[#2A4BF2]/10 transition-all duration-300 space-y-4">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2A4BF2]/40 to-transparent group-hover:via-[#2A4BF2] transition-all duration-500" />
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#2A4BF2]/5 rounded-full blur-2xl group-hover:bg-[#2A4BF2]/15 transition-all duration-500 pointer-events-none" />

          <div className="flex items-center justify-between border-b border-[#F1F3F7] pb-3">
            <h3 className="text-base font-bold text-[#0B1220]">Información General</h3>
            <Badge variant="success">CUENTA ACTIVA Y VERIFICADA</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Nombre completo:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Correo electrónico registrado:</label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full px-3 py-2 rounded-xl border border-[#E6E8F0] text-sm text-[#6B7789] bg-[#F8F9FC] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Teléfono de contacto:</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1">Nivel académico / Escolaridad:</label>
              <select
                value={academicLevel}
                onChange={(e) => setAcademicLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                <option value="Secundaria">Secundaria</option>
                <option value="Bachillerato">Bachillerato / Preparatoria</option>
                <option value="Universidad">Universidad / Licenciatura</option>
                <option value="Posgrado">Posgrado / Maestría</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1">Semblanza o biografía:</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>
        </div>

        {/* MODALIDAD DE ESTUDIO PREFERIDA (US033) */}
        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#2A4BF2]" />
            Modalidad de Estudio Preferida
          </h3>
          <p className="text-xs text-[#6B7789]">
            Esta preferencia se utilizará en el motor de recomendaciones personalizadas de tutores (US006).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {[
              { id: 'Online', title: '100% En Línea', desc: 'Videollamada segura con aula virtual grabada.' },
              { id: 'Presencial', title: 'Presencial', desc: 'En instalaciones autorizadas o campus escolar.' },
              { id: 'Híbrido', title: 'Híbrido', desc: 'Combinación flexible de sesiones virtuales y presenciales.' }
            ].map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setStudyModality(mod.id as any)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  studyModality === mod.id
                    ? 'border-[#2A4BF2] bg-[#EEF2FF] ring-2 ring-[#2A4BF2]/20'
                    : 'border-[#E6E8F0] hover:bg-[#F8F9FC]'
                }`}
              >
                <p className="text-xs font-bold text-[#0B1220]">{mod.title}</p>
                <p className="text-[11px] text-[#6B7789] mt-0.5">{mod.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* OBJETIVOS DE APRENDIZAJE (US032) */}
        <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                Mis Objetivos de Aprendizaje
              </h3>
              <p className="text-xs text-[#6B7789] mt-0.5">
                Define qué deseas reforzar para que tus tutores preparen sesiones a la medida.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Ej. Dominar derivadas parciales para examen extraordinario..."
              className="flex-1 px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddGoal}
              className="px-4 py-2 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold flex items-center gap-1 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              Agregar meta
            </button>
          </div>

          <div className="space-y-2">
            {learningGoals.map((goal, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#F8F9FC] border border-[#E6E8F0] flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-[#0B1220]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  {goal}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveGoal(idx)}
                  className="text-[#9AA4B2] hover:text-red-600 p-1 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* DISPONIBILIDAD DEL TUTOR (US014) */}
        {currentUser.role === 'tutor' && tutorData && (
          <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#2A4BF2]" />
              Gestión de Horarios y Disponibilidad de Asesorías
            </h3>
            <p className="text-xs text-[#6B7789]">
              Agrega o retira espacios de tu agenda para que los estudiantes solo soliciten asesorías en horarios válidos.
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSlot}
                onChange={(e) => setNewSlot(e.target.value)}
                placeholder="Ej. Martes, 19:00 hrs"
                className="flex-1 px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newSlot.trim()) return;
                  addTutorSlot(tutorData.id, newSlot.trim());
                  setNewSlot('');
                }}
                className="px-4 py-2 rounded-xl bg-[#2A4BF2] text-white text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Habilitar horario
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {tutorData.availableSlots.map((slot) => (
                <div
                  key={slot}
                  className="p-2.5 rounded-xl border border-[#E6E8F0] bg-[#F8F9FC] flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-[#0B1220]">{slot}</span>
                  <button
                    type="button"
                    onClick={() => removeTutorSlot(tutorData.id, slot)}
                    className="text-[#9AA4B2] hover:text-red-600 p-0.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botón Guardar Cambios */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-bold text-sm shadow-lg shadow-[#2A4BF2]/25 hover:shadow-xl hover:shadow-[#2A4BF2]/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Guardar cambios del perfil
          </button>
        </div>
      </form>
    </div>
  );
};

