import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { Card } from '../../../components/ui/Card';
import type { PtapTelemetryData } from '../../../types';
import { formatFlowRate, formatLiters } from '../../../utils/formatters';

interface FlowMeterWidgetProps {
  data: PtapTelemetryData;
}

export const FlowMeterWidget: React.FC<FlowMeterWidgetProps> = ({ data }) => {
  return (
    <Card
      title="Caudal PTAP"
      subtitle="Lectura de flujo de agua tratada"
      className="h-full flex flex-col justify-between"
    >
      <div>
        {/* Main Instant Flow Dial Readout */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] mb-4">
          <div>
            <span className="text-xs font-medium text-[#64748B] block">
              Caudal Instantáneo
            </span>
            <span className="text-3xl font-bold text-[#0F172A] mt-1 block">
              {formatFlowRate(data.instantFlowRateLmin)}
            </span>
          </div>

          <div className="mt-3 sm:mt-0 text-left sm:text-right border-t sm:border-t-0 border-[#E2E8F0] pt-2 sm:pt-0">
            <span className="text-xs text-[#64748B] block">
              Volumen Diario Acumulado
            </span>
            <span className="text-xl font-bold text-[#0F172A] mt-0.5 block">
              {formatLiters(data.dailyVolumeAccumulatedLiters)}
            </span>
          </div>
        </div>

        {/* 30-Minute Chart */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#0F172A]">
              Estabilidad del Caudal (Últimos 30 min)
            </span>
          </div>

          <div className="h-36 w-full bg-white p-2 rounded border border-[#E2E8F0]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.flowHistory30Min} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="time" stroke="#64748B" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={10} domain={['auto', 'auto']} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [`${val} L/min`, 'Caudal']}
                />
                <Line
                  type="monotone"
                  dataKey="flow"
                  stroke="#2563EB"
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
