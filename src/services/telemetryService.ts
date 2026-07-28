import { mockTelemetryEngine } from './mock/mockTelemetryEngine';
import { firebaseTelemetryService } from './firebase/firebaseService';
import type { FullSystemTelemetry, ActuatorState } from '../types';

export class UnifiedTelemetryService {
  private useFirebase: boolean = false; // Default to Mock for active development / demonstration

  public setUseFirebase(useFirebase: boolean) {
    this.useFirebase = useFirebase;
  }

  public subscribe(onData: (data: FullSystemTelemetry) => void, onError?: (err: Error) => void): () => void {
    if (this.useFirebase) {
      return firebaseTelemetryService.subscribeTelemetry(onData, onError);
    } else {
      return mockTelemetryEngine.subscribe(onData);
    }
  }

  public async updateActuators(partial: Partial<ActuatorState>): Promise<void> {
    if (this.useFirebase) {
      await firebaseTelemetryService.updateActuatorState(partial);
    } else {
      mockTelemetryEngine.updateActuators(partial);
    }
  }

  public async triggerEmergencyStop(stop: boolean): Promise<void> {
    if (this.useFirebase) {
      await firebaseTelemetryService.triggerEmergencyStop(stop);
    } else {
      mockTelemetryEngine.updateActuators({ emergencyStop: stop, mainPumpOn: stop ? false : true });
    }
  }

  public toggleIrrigationZone(zoneId: number): void {
    mockTelemetryEngine.toggleZoneOverride(zoneId);
  }
}

export const telemetryService = new UnifiedTelemetryService();
