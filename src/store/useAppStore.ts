import { create } from 'zustand';
import type { UserRole, FullSystemTelemetry, ActuatorState } from '../types';
import { telemetryService } from '../services/telemetryService';

interface AppStore {
  // Role State
  activeRole: UserRole | null;
  hasSelectedRole: boolean;
  setActiveRole: (role: UserRole) => void;
  resetRole: () => void;

  // Realtime Telemetry State
  telemetry: FullSystemTelemetry | null;
  setTelemetry: (data: FullSystemTelemetry) => void;

  // Actuators Control
  updateActuators: (partial: Partial<ActuatorState>) => Promise<void>;
  triggerEmergencyStop: (stop: boolean) => Promise<void>;
  toggleZone: (zoneId: number) => void;

  // Emergency Modal UI state
  isEmergencyModalOpen: boolean;
  setEmergencyModalOpen: (open: boolean) => void;

  // Connection mode toggle (Mock vs Firebase)
  isFirebaseConnected: boolean;
  setUseFirebase: (useFb: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  activeRole: null,
  hasSelectedRole: false,
  setActiveRole: (role) => set({ activeRole: role, hasSelectedRole: true }),
  resetRole: () => set({ activeRole: null, hasSelectedRole: false }),

  telemetry: null,
  setTelemetry: (data) => set({ telemetry: data }),

  updateActuators: async (partial) => {
    await telemetryService.updateActuators(partial);
  },

  triggerEmergencyStop: async (stop) => {
    await telemetryService.triggerEmergencyStop(stop);
    if (stop) {
      set({ isEmergencyModalOpen: false });
    }
  },

  toggleZone: (zoneId) => {
    telemetryService.toggleIrrigationZone(zoneId);
  },

  isEmergencyModalOpen: false,
  setEmergencyModalOpen: (open) => set({ isEmergencyModalOpen: open }),

  isFirebaseConnected: false,
  setUseFirebase: (useFb) => {
    telemetryService.setUseFirebase(useFb);
    set({ isFirebaseConnected: useFb });
  },
}));
