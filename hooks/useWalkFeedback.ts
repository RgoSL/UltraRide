import { vibrateGoalReached } from '@/integration/device/haptics';
import { playBeep, releaseSound } from '@/integration/device/sound';
import { useEffect, useRef } from 'react';

type Params = {
  distance: number; // km
  goal: number; // km
  soundInterval: number; // km
  sound: boolean;
  vibration: boolean;
};

/** Som a cada X km e vibração ao atingir a meta. Mobile. */
export function useWalkFeedback({ distance, goal, soundInterval, sound, vibration }: Params) {
  const lastBlock = useRef(0);
  const goalNotified = useRef(false);

  useEffect(() => {
    if (sound && soundInterval > 0) {
      const block = Math.floor(distance / soundInterval);
      if (block > lastBlock.current) {
        lastBlock.current = block;
        playBeep();
      }
    }
    if (!goalNotified.current && distance >= goal) {
      goalNotified.current = true;
      if (vibration) vibrateGoalReached();
    }
  }, [distance, goal, soundInterval, sound, vibration]);

  useEffect(() => releaseSound, []);
}
