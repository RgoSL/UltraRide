import { Vibration } from 'react-native';

/** Vibração ao atingir a meta. */
export function vibrateGoalReached() {
  Vibration.vibrate([0, 400, 150, 400, 150, 600]);
}
