// CoverSure UI Sound 2.6.0 for React Native / Expo
// npx expo install expo-audio expo-haptics @react-native-async-storage/async-storage
// Copy the 18 files from dist/assets/sounds/ into your app at assets/sounds/.
//
// On mobile, sound defaults ON but follows the iOS silent switch. Haptics (coversureHaptics.ts) play even when sound is off.
// Call initHaptics() from coversureHaptics.ts at start too.
// Play success / purchase / complete only after the server confirms, never on the tap.
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { hapticForCue } from './coversureHaptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CUES = {
  press:          { src: require('../assets/sounds/press.mp3'),         v: 0.20 },
  select:         { src: require('../assets/sounds/select.mp3'),        v: 0.20 },
  'toggle-on':    { src: require('../assets/sounds/toggle-on.mp3'),     v: 0.20 },
  'toggle-off':   { src: require('../assets/sounds/toggle-off.mp3'),    v: 0.18 },
  open:           { src: require('../assets/sounds/open.mp3'),          v: 0.18 },
  close:          { src: require('../assets/sounds/close.mp3'),         v: 0.17 },
  swipe:          { src: require('../assets/sounds/swipe.mp3'),         v: 0.14 },
  'progress-step':{ src: require('../assets/sounds/progress-step.mp3'), v: 0.12 },
  copy:           { src: require('../assets/sounds/copy.mp3'),          v: 0.15 },
  send:           { src: require('../assets/sounds/send.mp3'),          v: 0.20 },
  delete:         { src: require('../assets/sounds/delete.mp3'),        v: 0.22 },
  notification:   { src: require('../assets/sounds/notification.mp3'),  v: 0.20 },
  success:        { src: require('../assets/sounds/success.mp3'),       v: 0.23 },
  warning:        { src: require('../assets/sounds/warning.mp3'),       v: 0.22 },
  error:          { src: require('../assets/sounds/error.mp3'),         v: 0.22 },
  complete:       { src: require('../assets/sounds/complete.mp3'),      v: 0.24 },
  purchase:       { src: require('../assets/sounds/purchase.mp3'),      v: 0.22 },
  loading:        { src: require('../assets/sounds/loading.mp3'),       v: 0.10 },
} as const satisfies Record<string, { src: number; v: number }>;

export type Cue = keyof typeof CUES;

const KEY = 'cs-sound';
const MASTER = 0.5;
const COOLDOWN = 80;
const players = {} as Record<Cue, AudioPlayer>;
const last: Partial<Record<Cue, number>> = {};
let enabled = true;

/** Call once at app start (e.g. in the root layout). Preloads every cue. */
export async function initSound() {
  await setAudioModeAsync({ playsInSilentMode: false });
  enabled = (await AsyncStorage.getItem(KEY)) !== 'off';
  (Object.keys(CUES) as Cue[]).forEach((k) => {
    const p = createAudioPlayer(CUES[k].src);
    p.volume = CUES[k].v * MASTER; // same level as the web player (cue volume x master 0.5)
    if (k === 'loading') p.loop = true;
    players[k] = p;
  });
}

export function play(cue: Cue) {
  const now = Date.now();
  if (last[cue] && now - last[cue]! < COOLDOWN) return;
  last[cue] = now;
  hapticForCue(cue); // haptic plays even when sound is off (see coversureHaptics.ts)
  if (!enabled) return;
  const p = players[cue];
  if (!p) return;
  p.seekTo(0);
  p.play();
}

/** For waits over 2 s. Call the returned function when the wait ends. */
export function loop(cue: Cue = 'loading') {
  const p = players[cue];
  if (enabled && p) { p.seekTo(0); p.play(); }
  return () => p?.pause();
}

export async function setSoundEnabled(on: boolean) {
  enabled = on;
  await AsyncStorage.setItem(KEY, on ? 'on' : 'off');
}
export const isSoundEnabled = () => enabled;

// Example:
// <Pressable onPress={() => { play('press'); pay(); }}>…</Pressable>
// const res = await pay(); if (res.ok) play('purchase'); else play('error');
