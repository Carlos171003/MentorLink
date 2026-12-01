import React from 'react';
import { Badge } from '../../components/common/Badge';
import {
  BarChart3,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  FileText,
  Lock
} from 'lucide-react';

export const IndicadoresSeguridadPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1220] tracking-tight flex items-center gap-2">
          <BarChart3 className="w-7 h-7 text-[#2A4BF2]" />
          Indicadores de Seguridad, Confianza y SLA
        </h1>
        <p className="text-sm text-[#6B7789] mt-1">
          Métricas de respuesta en tiempo real, auditoría de sesiones y efectividad de las medidas de protección.
        </p>
      </div>

      {/* KPIs de Rendimiento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Tiempo de Respuesta SOS</span>
            <Clock className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">&lt; 4 min</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">SLA 100% cumplido</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Resolución de Reportes</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">1.4 hrs</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Promedio de cierre</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Aulas Supervisadas</span>
            <Lock className="w-4 h-4 text-[#2A4BF2]" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">1,420</p>
          <p className="text-xs text-[#2A4BF2] font-semibold mt-1">Grabaciones resguardadas</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E6E8F0] shadow-xs">
          <div className="flex items-center justify-between text-[#6B7789] text-xs">
            <span>Índice de Confiabilidad</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-[#0B1220] mt-2">99.8%</p>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Tasa libre de incidentes</p>
        </div>
      </div>

      {/* Desglose de Tipologías de Incidentes */}
      <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B1220]">Desglose de Auditoría y Reportes (Último Trimestre)</h3>

        <div className="space-y-4">
          {[
            { label: 'Cancelación o impuntualidad justificada', count: 18, pct: 60, color: 'bg-blue-600' },
            { label: 'Dudas sobre enlace de aula virtual', count: 8, pct: 26, color: 'bg-emerald-600' },
            { label: 'Infracción leve al reglamento de comunicación', count: 3, pct: 10, color: 'bg-amber-500' },
            { label: 'Alertas críticas o de conducta indebida', count: 1, pct: 4, color: 'bg-red-600' }
          ].map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[#0B1220]">{item.label}</span>
                <span className="text-[#6B7789] font-bold">{item.count} casos ({item.pct}%)</span>
              </div>
              <div className="w-full bg-[#F1F3F7] h-2 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

