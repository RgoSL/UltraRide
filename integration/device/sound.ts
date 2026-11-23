import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

let player: AudioPlayer | null = null;

/** Aviso sonoro a cada X km. */
export async function playBeep() {
  try {
    if (!player) {
      await setAudioModeAsync({ playsInSilentMode: true });
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      player = createAudioPlayer(require('../../assets/sounds/beep.wav'));
    }
    await player.seekTo(0);
    player.play();
  } catch {
    // som é opcional: nunca derruba a caminhada
  }
}

export function releaseSound() {
  player?.remove();
  player = null;
}
