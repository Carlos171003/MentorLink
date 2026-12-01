import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNotification } from '../../context/NotificationContext';
import { Badge } from '../../components/common/Badge';
import { BookOpen, Plus, CheckCircle2, XCircle, Search } from 'lucide-react';

export const MateriasAdminPage: React.FC = () => {
  const { subjects, addSubject, toggleSubjectActive } = useApp();
  const { addToast } = useNotification();

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Ciencias Exactas');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      addToast('warning', 'Campo obligatorio', 'Escribe el nombre de la materia.');
      return;
    }
    addSubject(newName.trim(), newCategory);
    setNewName('');
  };

  const filtered = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-[#2A4BF2]" />
          Catálogo Centralizado de Materias y Especialidades (US023)
        </h1>
        <p className="text-sm text-[#6B7789] mt-0.5">
          Estandariza los nombres y categorías para la búsqueda de tutores y el registro de perfiles académicos.
        </p>
      </div>

      {/* Formulario de Alta Rápida */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B1220]">Registrar Nueva Materia Oficial</h3>
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6">
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nombre de la materia (ej. Cálculo Multivariable)..."
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm focus:ring-2 focus:ring-[#2A4BF2] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-white focus:outline-none"
            >
              <option value="Ciencias Exactas">Ciencias Exactas</option>
              <option value="Matemáticas">Matemáticas</option>
              <option value="Ciencias Naturales">Ciencias Naturales</option>
              <option value="Humanidades">Humanidades y Lengua</option>
              <option value="Tecnología">Tecnología y Software</option>
              <option value="Idiomas">Idiomas</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-2 px-3 rounded-xl bg-[#2A4BF2] hover:bg-[#1D3BBF] text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Agregar
            </button>
          </div>
        </form>
      </div>

      {/* Lista de Materias */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F3F7]">
          <h3 className="text-base font-bold text-[#0B1220]">Materias en el Catálogo ({subjects.length})</h3>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#9AA4B2] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar materias..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#CBD5E1] text-xs focus:outline-none"
            />
          </div>
        </div>

        <div className="divide-y divide-[#F1F3F7]">
          {filtered.map((sub) => (
            <div key={sub.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-[#0B1220]">{sub.name}</h4>
                  <Badge variant={sub.active ? 'success' : 'neutral'}>
                    {sub.active ? 'ACTIVA' : 'DESACTIVADA'}
                  </Badge>
                </div>
                <p className="text-xs text-[#6B7789]">{sub.category} · {sub.tutorsCount} tutores imparten esta materia</p>
              </div>

              <button
                onClick={() => toggleSubjectActive(sub.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  sub.active
                    ? 'border-red-200 text-red-600 hover:bg-red-50'
                    : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                {sub.active ? 'Desactivar' : 'Reactivar'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

