import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Toggle } from '../../../components/ui/Toggle';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import type { ActuatorState } from '../../../types';
import { useAppStore } from '../../../store/useAppStore';
import { Zap, RefreshCw, AlertOctagon, ShieldCheck } from 'lucide-react';

interface ActuatorsPanelProps {
  actuators: ActuatorState;
}

export const ActuatorsPanel: React.FC<ActuatorsPanelProps> = ({ actuators }) => {
  const { updateActuators, triggerEmergencyStop, isEmergencyModalOpen, setEmergencyModalOpen } = useAppStore();

  const handlePumpToggle = (checked: boolean) => {
    updateActuators({ mainPumpOn: checked });
  };

  const handleAutoFillingToggle = (checked: boolean) => {
    updateActuators({ autoFillingActive: checked });
  };

  const handleConfirmEmergencyStop = () => {
    triggerEmergencyStop(true);
  };

  const handleResetEmergencyStop = () => {
    triggerEmergencyStop(false);
  };

  return (
    <>
      <Card
        title="Control y Actuadores"
        subtitle="Mando de bombas y automatización de la planta"
        className="h-full flex flex-col justify-between"
      >
        <div className="space-y-3.5">
          
          {/* Actuator 1: Bomba Principal */}
          <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded text-white ${actuators.mainPumpOn ? 'bg-[#16A34A]' : 'bg-[#64748B]'}`}>
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Bomba Principal PTAP
                </h4>
                <p className="text-xs text-[#64748B]">
                  {actuators.mainPumpOn ? 'Encendida' : 'Detenida'}
                </p>
              </div>
            </div>
            <Toggle
              checked={actuators.mainPumpOn}
              onChange={handlePumpToggle}
              disabled={actuators.emergencyStop}
              activeColor="green"
            />
          </div>

          {/* Actuator 2: Sistema de Llenado Automático */}
          <div className="p-4 bg-[#F8FAFC] rounded border border-[#E2E8F0] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded text-white ${actuators.autoFillingActive ? 'bg-[#2563EB]' : 'bg-[#64748B]'}`}>
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Llenado Automático
                </h4>
                <p className="text-xs text-[#64748B]">
                  {actuators.autoFillingActive ? 'Modo Automático' : 'Modo Manual'}
                </p>
              </div>
            </div>
            <Toggle
              checked={actuators.autoFillingActive}
              onChange={handleAutoFillingToggle}
              disabled={actuators.emergencyStop}
              activeColor="blue"
            />
          </div>

          {/* Actuator 3: Parada de Emergencia */}
          <div className="p-4 bg-[#FEF2F2] rounded border border-[#FEE2E2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-[#DC2626] text-white">
                <AlertOctagon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#991B1B]">
                  Parada de Emergencia
                </h4>
                <p className="text-xs text-[#64748B]">
                  Corte inmediato de energía del sistema
                </p>
              </div>
            </div>

            {actuators.emergencyStop ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetEmergencyStop}
                icon={<ShieldCheck className="w-4 h-4 text-[#16A34A]" />}
                className="w-full sm:w-auto border-[#16A34A] text-[#16A34A] hover:bg-[#F0FDF4]"
              >
                Rearmar Sistema
              </Button>
            ) : (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setEmergencyModalOpen(true)}
                icon={<AlertOctagon className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Parada Emergencia
              </Button>
            )}
          </div>

        </div>
      </Card>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isEmergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        title="Confirmar Parada de Emergencia"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setEmergencyModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" size="sm" onClick={handleConfirmEmergencyStop}>
              Confirmar Parada
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded bg-[#FEF2F2] text-[#DC2626] shrink-0">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-[#0F172A] mb-1">
              ¿Desea activar la parada de emergencia?
            </p>
            <p className="text-xs text-[#64748B]">
              Se detendrá inmediatamente la bomba principal de la PTAP y se registrará el evento.
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
};
