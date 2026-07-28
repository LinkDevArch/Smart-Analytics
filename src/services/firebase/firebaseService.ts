import { ref, onValue, update } from 'firebase/database';
import { realtimeDb } from './firebase.config';
import type { FullSystemTelemetry, ActuatorState } from '../../types';

export class FirebaseTelemetryService {
  /**
   * Subscribe to real-time telemetry node from Firebase Realtime Database
   */
  public subscribeTelemetry(onData: (data: FullSystemTelemetry) => void, onError?: (err: Error) => void) {
    const telemetryRef = ref(realtimeDb, 'telemetry/uniajc_sur');
    return onValue(
      telemetryRef,
      (snapshot) => {
        if (snapshot.exists()) {
          onData(snapshot.val() as FullSystemTelemetry);
        }
      },
      (error) => {
        if (onError) onError(error);
      }
    );
  }

  /**
   * Update actuator states (Pumps, Valve, Emergency Stop) in Firebase
   */
  public async updateActuatorState(actuators: Partial<ActuatorState>): Promise<void> {
    const actuatorsRef = ref(realtimeDb, 'telemetry/uniajc_sur/actuators');
    await update(actuatorsRef, actuators);
  }

  /**
   * Trigger emergency stop state in Firebase
   */
  public async triggerEmergencyStop(stop: boolean): Promise<void> {
    const actuatorsRef = ref(realtimeDb, 'telemetry/uniajc_sur/actuators');
    await update(actuatorsRef, {
      mainPumpOn: stop ? false : true,
      emergencyStop: stop,
    });
  }
}

export const firebaseTelemetryService = new FirebaseTelemetryService();
