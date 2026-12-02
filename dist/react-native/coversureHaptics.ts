// CoverSure UI Haptics 2.6.0 for React Native / Expo
// npx expo install expo-haptics @react-native-async-storage/async-storage
//
// Rules: fire in the same frame as the visual change, once per user action (never on scroll or per frame),
// and never as the only feedback. Outcome haptics (success / warning / error) fire after the server answers.
// From a Reanimated worklet: scheduleOnRN(haptic, 'selection')  (react-native-worklets).
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Haptic = 'selection' | 'light' | 'medium' | 'success' | 'warning' | 'error' | 'none';

/** Sound cue → haptic. Same names as coversure-sound.js / coversureSound.ts. */
export const CUE_HAPTIC = {
  press: 'light',
  select: 'selection',
  'toggle-on': 'light',
  'toggle-off': 'light',
  open: 'none',
  close: 'none',
  swipe: 'selection',
  'progress-step': 'selection',
  copy: 'light',
  send: 'light',
  delete: 'medium',
  notification: 'none',
  success: 'success',
  warning: 'warning',
  error: 'error',
  complete: 'success',
  purchase: 'success',
  loading: 'none',
} as const satisfies Record<string, Haptic>;

export type Cue = keyof typeof CUE_HAPTIC;

const KEY = 'cs-haptics';
const COOLDOWN = 80;
let enabled = true;
let last = 0;

/** Call once at app start. Haptics default ON; the system "System Haptics" setting still applies. */
export async function initHaptics() {
  enabled = (await AsyncStorage.getItem(KEY)) !== 'off';
}

export function haptic(name: Haptic) {
  if (!enabled || name === 'none') return;
  const now = Date.now();
  if (now - last < COOLDOWN) return; // one haptic per user action
  last = now;
  switch (name) {
    case 'selection': return Haptics.selectionAsync();
    case 'light': return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    case 'medium': return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    case 'success': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    case 'warning': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    case 'error': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  }
}

export const hapticForCue = (cue: Cue) => haptic(CUE_HAPTIC[cue]);

export async function setHapticsEnabled(on: boolean) {
  enabled = on;
  await AsyncStorage.setItem(KEY, on ? 'on' : 'off');
}
export const isHapticsEnabled = () => enabled;

// Examples:
// <Pressable onPress={() => { haptic('selection'); setRelation('spouse'); }}>…</Pressable>   chip
// <Switch onValueChange={(v) => { haptic('light'); setAutoRenew(v); }} />                    toggle
// const res = await pay(); haptic(res.ok ? 'success' : 'error');                             outcome
// pan.onEnd(() => { if (snapped) scheduleOnRN(haptic, 'light'); })                          sheet detent / drag commit
