import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import type { OperationalAlert } from '../../../types';
import { Info, AlertTriangle, AlertOctagon } from 'lucide-react';

interface OperationalAlertsBannerProps {
  alerts: OperationalAlert[];
}

export const OperationalAlertsBanner: React.FC<OperationalAlertsBannerProps> = ({ alerts }) => {
  const getIcon = (level: OperationalAlert['level']) => {
    switch (level) {
      case 'critical':
        return <AlertOctagon className="w-4 h-4 text-[#DC2626]" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-[#D97706]" />;
      default:
        return <Info className="w-4 h-4 text-[#2563EB]" />;
    }
  };

  const getBadgeVariant = (level: OperationalAlert['level']) => {
    switch (level) {
      case 'critical':
        return 'danger';
      case 'warning':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <Card
      title="Alertas Operativas"
      subtitle="Registro cronológico de eventos del sistema"
      action={
        <span className="text-xs text-[#64748B] font-medium">
          {alerts.length} Eventos
        </span>
      }
    >
      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex items-start justify-between gap-3 p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0]"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5">{getIcon(alert.level)}</span>
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">
                  {alert.message}
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Origen: {alert.source}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <Badge variant={getBadgeVariant(alert.level)}>
                {alert.level === 'critical' ? 'Crítico' : alert.level === 'warning' ? 'Advertencia' : 'Informativo'}
              </Badge>
              <span className="text-[10px] text-[#64748B] mt-1 font-mono">
                {alert.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
