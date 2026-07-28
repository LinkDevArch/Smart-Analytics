import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { IrrigationZone } from '../../../types';
import { useAppStore } from '../../../store/useAppStore';
import { Clock, ToggleLeft, ToggleRight } from 'lucide-react';

interface IrrigationControllerGridProps {
  zones: IrrigationZone[];
}

export const IrrigationControllerGrid: React.FC<IrrigationControllerGridProps> = ({ zones }) => {
  const { toggleZone } = useAppStore();

  const getStatusBadge = (status: IrrigationZone['status']) => {
    switch (status) {
      case 'REGANDO':
        return <Badge variant="success" dot>Regando</Badge>;
      case 'PROGRAMADO':
        return <Badge variant="info">Programado</Badge>;
      default:
        return <Badge variant="neutral">Inactivo</Badge>;
    }
  };

  return (
    <Card
      title="Controlador de Riego Perimetral (6 Zonas)"
      subtitle="Programación nocturna automatizada con sensores de humedad de suelo"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {zones.map((zone) => (
          <div
            key={zone.id}
            className={`p-4 rounded border transition-all ${
              zone.status === 'REGANDO'
                ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                : 'bg-[#F8FAFC] border-[#E2E8F0]'
            }`}
          >
            {/* Card Header */}
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-bold text-[#0F172A]">
                {zone.name}
              </h4>
              {getStatusBadge(zone.status)}
            </div>

            {/* Scheduled Time */}
            <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-3">
              <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Horario Riego: <strong className="text-[#0F172A]">{zone.scheduledTime}</strong></span>
            </div>

            {/* Soil Moisture Meter */}
            <div className="p-3 bg-white rounded border border-[#E2E8F0] mb-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#64748B] font-medium">
                  Humedad del Suelo:
                </span>
                <span className="font-bold text-[#0F172A]">
                  {zone.soilMoisturePercent}%
                </span>
              </div>
              <div className="w-full bg-[#E2E8F0] rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    zone.soilMoisturePercent < 50
                      ? 'bg-[#D97706]'
                      : zone.soilMoisturePercent > 70
                      ? 'bg-[#2563EB]'
                      : 'bg-[#16A34A]'
                  }`}
                  style={{ width: `${zone.soilMoisturePercent}%` }}
                />
              </div>
            </div>

            {/* Manual Action */}
            <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
              <span className="text-[11px] text-[#64748B]">
                {zone.manualOverride ? 'Anulación Manual' : 'Automático'}
              </span>
              <Button
                variant={zone.status === 'REGANDO' ? 'danger' : 'outline'}
                size="sm"
                onClick={() => toggleZone(zone.id)}
                icon={zone.status === 'REGANDO' ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                className="text-xs py-1 px-2.5"
              >
                {zone.status === 'REGANDO' ? 'Detener' : 'Activar'}
              </Button>
            </div>

          </div>
        ))}
      </div>
    </Card>
  );
};
