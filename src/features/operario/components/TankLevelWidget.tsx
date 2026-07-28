import React from 'react';
import { Card } from '../../../components/ui/Card';
import type { PtapTelemetryData } from '../../../types';
import { formatLiters, formatPercent } from '../../../utils/formatters';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

interface TankLevelWidgetProps {
  data: PtapTelemetryData;
}

export const TankLevelWidget: React.FC<TankLevelWidgetProps> = ({ data }) => {
  const percentage = Math.min(100, Math.max(0, data.percentage));

  return (
    <Card
      title="Nivel de Tanque PTAP"
      subtitle="Monitoreo de almacenamiento en tiempo real"
      className="h-full"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        
        {/* Tank Cylinder Diagram */}
        <div className="sm:col-span-5 flex flex-col items-center justify-center p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
          <div className="relative w-28 h-48 bg-white border-2 border-[#0F172A] rounded p-1 overflow-hidden shadow-xs flex flex-col justify-end">
            
            {/* Graduated markings */}
            <div className="absolute inset-y-0 left-1.5 w-3 flex flex-col justify-between text-[9px] font-mono text-[#64748B] z-10 py-1 pointer-events-none select-none">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            {/* Liquid Fill */}
            <div
              className="w-full bg-[#2563EB] transition-all duration-500 rounded-b relative overflow-hidden"
              style={{ height: `${percentage}%` }}
            />

            {/* Overlay percentage text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-[#0F172A] bg-white/90 px-2 py-0.5 rounded border border-[#CBD5E1] shadow-xs">
                {formatPercent(percentage)}
              </span>
            </div>
          </div>
          <span className="text-xs text-[#64748B] mt-2.5 font-medium">
            Capacidad Máxima: {formatLiters(data.maxCapacityLiters)}
          </span>
        </div>

        {/* Litrage breakdown */}
        <div className="sm:col-span-7 space-y-3.5">
          
          <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
            <span className="text-xs font-medium text-[#64748B] block">
              Volumen Actual Almacenado
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold text-[#0F172A]">
                {formatLiters(data.currentLevelLiters)}
              </span>
              <span className="text-xs text-[#64748B] font-medium">
                / {formatLiters(data.maxCapacityLiters)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white border border-[#E2E8F0] rounded">
              <span className="text-xs text-[#64748B] block">
                Reserva Disponible
              </span>
              <span className="text-base font-semibold text-[#16A34A] mt-0.5 block">
                {formatLiters(data.currentLevelLiters)}
              </span>
            </div>

            <div className="p-3 bg-white border border-[#E2E8F0] rounded">
              <span className="text-xs text-[#64748B] block">
                Capacidad Vacante
              </span>
              <span className="text-base font-semibold text-[#0F172A] mt-0.5 block">
                {formatLiters(data.maxCapacityLiters - data.currentLevelLiters)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#0F172A] bg-[#F8FAFC] p-3 rounded border border-[#E2E8F0]">
            {percentage >= 25 && percentage <= 90 ? (
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
            )}
            <span>
              {percentage >= 25 && percentage <= 90
                ? 'Nivel dentro del rango operativo normal.'
                : percentage < 25
                ? 'Advertencia: Nivel de reserva bajo.'
                : 'Advertencia: Capacidad cercana al máximo.'}
            </span>
          </div>

        </div>

      </div>
    </Card>
  );
};
