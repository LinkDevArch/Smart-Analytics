import React from 'react';
import { Card } from '../../../components/ui/Card';
import type { ExecutiveKPIs } from '../../../types';
import { formatPercent } from '../../../utils/formatters';
import { ArrowDownRight } from 'lucide-react';

interface ExecutiveKpiStripProps {
  kpis: ExecutiveKPIs;
}

export const ExecutiveKpiStrip: React.FC<ExecutiveKpiStripProps> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      
      {/* KPI 1: IANC */}
      <Card>
        <span className="text-xs font-medium text-[#64748B]">
          Índice Agua No Contabilizada (IANC)
        </span>
        <div className="mt-2.5 flex items-baseline justify-between">
          <span className="text-3xl font-bold text-[#0F172A]">
            {formatPercent(kpis.iancPercent)}
          </span>
          <span className="text-xs font-medium text-[#16A34A] flex items-center gap-0.5 bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#DCFCE7]">
            <ArrowDownRight className="w-3.5 h-3.5" />
            {kpis.iancReductionTrend}%
          </span>
        </div>
        <p className="text-xs text-[#64748B] mt-2">
          Pérdidas por fugas reducidas en red
        </p>
      </Card>

      {/* KPI 2: EAR */}
      <Card>
        <span className="text-xs font-medium text-[#64748B]">
          Eficiencia Riego Nocturno (EAR)
        </span>
        <div className="mt-2.5 flex items-baseline justify-between">
          <span className="text-3xl font-bold text-[#0F172A]">
            {formatPercent(kpis.earPercent)}
          </span>
        </div>
        <p className="text-xs text-[#64748B] mt-2">
          Evapotranspiración mínima (6 Cañones)
        </p>
      </Card>

      {/* KPI 3: Volumen Diario Reciclado */}
      <Card>
        <span className="text-xs font-medium text-[#16A34A]">
          Volumen Reciclado PTAR
        </span>
        <div className="mt-2.5 flex items-baseline justify-between">
          <span className="text-3xl font-bold text-[#16A34A]">
            13,000 <span className="text-sm font-normal text-[#64748B]">L/día</span>
          </span>
        </div>
        <p className="text-xs text-[#64748B] mt-2">
          Efluente servido filtrado para riego
        </p>
      </Card>

      {/* KPI 4: Rendimiento Filtro Terciario */}
      <Card>
        <span className="text-xs font-medium text-[#2563EB]">
          Eficiencia Filtro Terciario
        </span>
        <div className="mt-2.5 flex items-baseline justify-between">
          <span className="text-3xl font-bold text-[#2563EB]">
            95.1%
          </span>
        </div>
        <p className="text-xs text-[#64748B] mt-2">
          Grava + Arena + Carbón activado
        </p>
      </Card>

    </div>
  );
};
