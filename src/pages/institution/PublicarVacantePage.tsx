import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Send, Building2, CheckCircle2 } from 'lucide-react';

export const PublicarVacantePage: React.FC = () => {
  const { createVacancy } = useApp();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Ciencias Exactas');
  const [modality, setModality] = useState<'Presencial' | 'Remoto' | 'Híbrido'>('Presencial');
  const [location, setLocation] = useState('Campus Central · CDMX');
  const [salaryRange, setSalaryRange] = useState('$24,000 - $30,000 MXN / mes');
  const [schedule, setSchedule] = useState('Lunes a Viernes · Turno Matutino');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    createVacancy({
      institutionId: 'inst-1',
      institutionName: 'Colegio San José',
      title,
      department,
      subjects: [department],
      modality,
      location,
      salaryRange,
      schedule,
      description,
      requirements: requirements
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean)
    });

    navigate('/institucion/postulaciones');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <Briefcase className="w-7 h-7 text-[#2A4BF2]" />
          Publicar Convocatoria Docente
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Difunde oportunidades académicas para profesores con cédula validada y acreditaciones en la red de MentorLink.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 sm:p-8 shadow-xs">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Título del puesto o plaza académica:
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Profesor de Química General y Laboratorio"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">Departamento académico:</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                <option value="Ciencias Exactas">Ciencias Exactas</option>
                <option value="Ciencias Naturales">Ciencias Naturales y Salud</option>
                <option value="Humanidades y Letras">Humanidades y Letras</option>
                <option value="Tecnología y Computación">Tecnología y Computación</option>
                <option value="Idiomas">Idiomas y Lenguas Extranjeras</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">Modalidad de impartición:</label>
              <select
                value={modality}
                onChange={(e) => setModality(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] bg-white focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              >
                <option value="Presencial">Presencial en campus</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Remoto">En línea / Remoto</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">Ubicación del campus:</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej. Campus Central · CDMX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1220] mb-1.5">Rango salarial estimado:</label>
              <input
                type="text"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                placeholder="Ej. $20,000 - $26,000 MXN / mes"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">Descripción de responsabilidades:</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Indica las asignaturas a impartir, perfil del grupo de alumnos y enfoque pedagógico institucional..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1220] mb-1.5">
              Requisitos (uno por línea):
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="- Licenciatura o Maestría afín con cédula&#10;- Mínimo 2 años de docencia&#10;- Antecedentes limpios cotejados"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1220] focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none font-mono text-xs"
            />
          </div>

          <div className="pt-3 flex justify-end gap-3 border-t border-[#F1F3F7]">
            <button
              type="button"
              onClick={() => navigate('/institucion/dashboard')}
              className="px-4 py-2.5 rounded-xl border border-[#E6E8F0] text-sm text-[#3B4658]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/10 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Publicar vacante ahora
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

