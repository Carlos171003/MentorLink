import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import {
  Search,
  Building2,
  ShieldCheck,
  Star,
  GraduationCap,
  Send,
  Eye,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const BuscarTalentoPage: React.FC = () => {
  const { tutors } = useApp();
  const { addToast } = useNotification();

  const [query, setQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Todas');

  const filtered = tutors.filter((tutor) => {
    const matchQ =
      tutor.name.toLowerCase().includes(query.toLowerCase()) ||
      tutor.title.toLowerCase().includes(query.toLowerCase()) ||
      tutor.university.toLowerCase().includes(query.toLowerCase());
    const matchSub =
      selectedSubject === 'Todas' || tutor.subjects.some((s) => s.toLowerCase().includes(selectedSubject.toLowerCase()));
    return matchQ && matchSub;
  });

  const handleInviteToJob = (tutorName: string) => {
    addToast('success', 'Invitación laboral enviada', `Se envió la propuesta de vacante formal a ${tutorName}.`);
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <Search className="w-7 h-7 text-[#2A4BF2]" />
          Bolsa de Talento Docente Verificado
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Explora perfiles docentes con cédulas verificadas por la SEP y antecedentes penales auditados para contrataciones en tu institución.
        </p>
      </div>

      {/* Buscador */}
      <div className="bg-white p-4 rounded-2xl border border-[#E6E8F0] shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#9AA4B2] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, especialidad o universidad..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
          />
        </div>

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
        >
          <option value="Todas">Todas las especialidades</option>
          <option value="Física">Física y Matemáticas</option>
          <option value="Química">Química y Biología</option>
          <option value="Literatura">Lenguaje y Humanidades</option>
          <option value="Programación">Tecnología y Computación</option>
        </select>
      </div>

      {/* Grid de Candidatos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((tutor) => (
          <div
            key={tutor.id}
            className="bg-white rounded-2xl border border-[#E6E8F0] p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${tutor.avatarBg} text-white flex items-center justify-center font-bold text-lg shrink-0`}>
                    {tutor.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B1220] flex items-center gap-1.5">
                      {tutor.name}
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </h3>
                    <p className="text-xs text-[#6B7789]">{tutor.title}</p>
                    <p className="text-[11px] text-[#9AA4B2]">{tutor.university}</p>
                  </div>
                </div>
                <Badge variant="success">CÉDULA SEP</Badge>
              </div>

              <p className="text-xs text-[#3B4658] mt-3 leading-relaxed line-clamp-2">
                {tutor.bio}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {tutor.subjects.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-md bg-[#F1F3F7] text-[#3B4658] text-[11px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F1F3F7] flex items-center justify-between">
              <span className="text-xs text-[#6B7789]">
                Rating: <strong className="text-[#0B1220]">{tutor.rating}</strong> ({tutor.completedSessions} horas clase)
              </span>
              <button
                onClick={() => handleInviteToJob(tutor.name)}
                className="px-3.5 py-1.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-semibold flex items-center gap-1 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                Invitar a vacante
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

