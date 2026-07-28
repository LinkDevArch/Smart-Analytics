import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import type { PtarTertiaryFilterData } from '../../../types';
import { formatFlowRateLh } from '../../../utils/formatters';
import { ArrowRight } from 'lucide-react';

interface PtarTertiaryFilterModuleProps {
  ptar: PtarTertiaryFilterData;
}

export const PtarTertiaryFilterModule: React.FC<PtarTertiaryFilterModuleProps> = ({ ptar }) => {
  return (
    <Card
      title="Módulo PTAR y Filtro Terciario"
      subtitle="Tratamiento avanzado de efluentes servidos para reuso"
      action={
        <Badge variant={ptar.filterSaturationPercent > 75 ? 'warning' : 'success'} dot>
          Filtro Operativo ({ptar.filterSaturationPercent}% Saturación)
        </Badge>
      }
    >
      <div className="space-y-6">
        
        {/* Flow Diagram */}
        <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#0F172A]">
              Flujo Físico de Tratamiento
            </span>
            <span className="text-xs text-[#64748B]">
              Filtración: Grava + Arena Silícea + Carbón Activado
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-3">
            
            {/* Step 1: PTAR Existente */}
            <div className="p-3 bg-white border border-[#CBD5E1] rounded text-center">
              <span className="text-[10px] font-semibold text-[#64748B] block">Paso 1</span>
              <h4 className="text-xs font-semibold text-[#0F172A] mt-0.5">PTAR Existente</h4>
              <p className="text-xs font-bold text-[#2563EB] mt-1">
                {formatFlowRateLh(ptar.rawWastewaterInflowLh)}
              </p>
              <span className="text-[10px] text-[#64748B]">Entrada Servidas</span>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center text-[#2563EB]">
              <ArrowRight className="w-5 h-5" />
            </div>

            {/* Step 2: Filtro Terciario */}
            <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded text-center">
              <span className="text-[10px] font-semibold text-[#2563EB] block">Paso 2</span>
              <h4 className="text-xs font-semibold text-[#0F172A] mt-0.5">Filtro Terciario</h4>
              <p className="text-[10px] text-[#64748B] mt-0.5">Grava / Arena / Carbón</p>
              <div className="mt-2 w-full bg-[#E2E8F0] rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#2563EB] h-full rounded-full"
                  style={{ width: `${ptar.filterSaturationPercent}%` }}
                />
              </div>
              <span className="text-[10px] font-medium text-[#0F172A] block mt-1">
                Saturación: {ptar.filterSaturationPercent}%
              </span>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center text-[#16A34A]">
              <ArrowRight className="w-5 h-5" />
            </div>

            {/* Step 3: Tanque de Reuso */}
            <div className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded text-center">
              <span className="text-[10px] font-semibold text-[#16A34A] block">Paso 3</span>
              <h4 className="text-xs font-semibold text-[#16A34A] mt-0.5">Tanque de Reuso</h4>
              <p className="text-xs font-bold text-[#16A34A] mt-1">
                {formatFlowRateLh(ptar.tertiaryFilteredOutflowLh)}
              </p>
              <span className="text-[10px] text-[#16A34A]">Agua para Riego</span>
            </div>

          </div>
        </div>

        {/* Balance de Caudal */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-[#0F172A]">
              Balance de Caudal Hídrico (Entrada Servidas vs. Salida Filtrada L/h)
            </h4>
            <span className="text-xs text-[#16A34A] font-medium">
              Eficiencia de Recuperación: 95.1%
            </span>
          </div>

          <div className="h-56 w-full bg-white p-2 rounded border border-[#E2E8F0]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ptar.historyFlowComparison} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <XAxis dataKey="time" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} unit=" L/h" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [`${val} L/h`]}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line
                  type="monotone"
                  name="Entrada Aguas Servidas (PTAR)"
                  dataKey="servidasIn"
                  stroke="#2563EB"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  name="Salida Agua Filtrada (Riego)"
                  dataKey="filtradaOut"
                  stroke="#16A34A"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </Card>
  );
};
