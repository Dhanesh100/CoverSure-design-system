/*! CoverSure UI Haptics 2.6.0 | MIT */
/*
  Haptic feedback for CoverSure web UIs.
  - Uses the Vibration API. It works in Chrome / Edge / Samsung Internet on Android.
    iPhone browsers have no web haptics, so on iOS this does nothing (the native app uses real haptics).
  - On by default where the device supports it; the choice is remembered (localStorage "cs-haptics").
  - At most one haptic per user action; the same haptic never fires twice within 80 ms.
  - A haptic only confirms what the screen already shows. Never use it as the only signal.

  Use:
    <script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.6.0/dist/coversure-haptics.js" defer></script>
    <button class="cs-choice-chip" data-cs-haptic="selection">Spouse</button>
    CoverSureHaptics.trigger('success');   // after the server confirms
    CoverSureHaptics.forCue('purchase');    // the haptic paired with a sound cue
  Load it with coversure-sound.js and every CoverSureSound.play() also fires its paired haptic,
  even while sound is off.
*/
(function (root) {
  'use strict';

  // Seven haptics. Patterns are milliseconds for navigator.vibrate (on, off, on…).
  var HAPTICS = {
    selection: { web: [8],               ios: 'UISelectionFeedbackGenerator · .selection',                  android: 'CLOCK_TICK',                    expo: 'selectionAsync()' },
    light:     { web: [12],              ios: 'UIImpactFeedbackGenerator(.light) · .impact(weight: .light)', android: 'VIRTUAL_KEY',                   expo: 'impactAsync(Light)' },
    medium:    { web: [22],              ios: 'UIImpactFeedbackGenerator(.medium) · .impact(weight: .medium)', android: 'LONG_PRESS',                  expo: 'impactAsync(Medium)' },
    success:   { web: [12, 70, 18],      ios: 'UINotificationFeedbackGenerator .success · .success',        android: 'CONFIRM (API 30+)',             expo: 'notificationAsync(Success)' },
    warning:   { web: [20, 90, 20],      ios: 'UINotificationFeedbackGenerator .warning · .warning',        android: 'LONG_PRESS',                    expo: 'notificationAsync(Warning)' },
    error:     { web: [30, 60, 30, 60, 30], ios: 'UINotificationFeedbackGenerator .error · .error',         android: 'REJECT (API 30+)',              expo: 'notificationAsync(Error)' },
    none:      { web: null,              ios: '—',                                                          android: '—',                             expo: '—' }
  };

  // Sound cue → haptic (same names as coversure-sound.js).
  var CUE = {
    'press': 'light', 'select': 'selection', 'toggle-on': 'light', 'toggle-off': 'light',
    'open': 'none', 'close': 'none', 'swipe': 'selection', 'progress-step': 'selection',
    'copy': 'light', 'send': 'light', 'delete': 'medium', 'notification': 'none',
    'success': 'success', 'warning': 'warning', 'error': 'error', 'complete': 'success',
    'purchase': 'success', 'loading': 'none'
  };

  var KEY = 'cs-haptics', COOLDOWN = 80;
  var nav = root.navigator;
  var supported = !!(nav && typeof nav.vibrate === 'function');
  function readPref() { try { return root.localStorage.getItem(KEY); } catch (e) { return null; } }
  function writePref(v) { try { root.localStorage.setItem(KEY, v); } catch (e) {} }
  var state = { enabled: readPref() !== 'off', last: 0, lastName: null };
  var doc = root.document;

  function vibrate(pattern) {
    if (!supported || !pattern) return false;
    try { return nav.vibrate(pattern); } catch (e) { return false; }
  }

  function trigger(name) {
    var h = HAPTICS[name];
    if (!h || !h.web || !state.enabled || (doc && doc.hidden)) return false;
    var now = Date.now();
    if (now - state.last < COOLDOWN) return false; // one haptic per action
    state.last = now; state.lastName = name;
    return vibrate(h.web);
  }

  // Try a haptic even while haptics are off (docs, settings preview). Call from a tap.
  function preview(name) { var h = HAPTICS[name]; return !!(h && h.web && vibrate(h.web)); }

  function forCue(cue) { return CUE[cue] ? trigger(CUE[cue]) : false; }

  function setEnabled(on) {
    state.enabled = !!on;
    writePref(on ? 'on' : 'off');
    if (doc) doc.dispatchEvent(new CustomEvent('cs-haptics-change', { detail: { enabled: state.enabled } }));
    syncSwitches();
  }

  function syncSwitches() {
    if (!doc) return;
    var els = doc.querySelectorAll('[data-cs-haptics-switch]');
    for (var i = 0; i < els.length; i++) {
      els[i].setAttribute('aria-checked', state.enabled ? 'true' : 'false');
      if (els[i].classList.contains('cs-toggle')) els[i].classList.toggle('cs-toggle--on', state.enabled);
    }
  }

  if (doc) {
    doc.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var sw = t.closest('[data-cs-haptics-switch]');
      if (sw) { setEnabled(!state.enabled); if (state.enabled) trigger('light'); return; }
      var el = t.closest('[data-cs-haptic]');
      if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      trigger(el.getAttribute('data-cs-haptic'));
    });
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', syncSwitches); else syncSwitches();
  }

  var api = {
    version: '2.6.0',
    haptics: HAPTICS,
    cues: CUE,
    supported: supported,
    trigger: trigger,
    forCue: forCue,
    preview: preview,
    get enabled() { return state.enabled; },
    set enabled(v) { setEnabled(v); }
  };
  root.CoverSureHaptics = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
