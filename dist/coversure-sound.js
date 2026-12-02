/*! CoverSure UI Sound 2.6.0 | code MIT | audio CC0-1.0 (uisfx 0.4.0, https://uisfx.com) */
/*
  One small player for CoverSure UI sounds on the web.
  - Sound is OFF by default. The user turns it on; the choice is remembered (localStorage "cs-sound").
  - Every cue is preloaded once at start. Nothing is fetched on tap.
  - Audio unlocks on the first tap or key press (browser autoplay rule).
  - The same cue never plays twice within 80 ms, so fast tapping doesn't stack sounds.
  - Sound only confirms what the screen already shows. Never use it as the only signal.

  Use:
    <script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.6.0/dist/coversure-sound.js" defer></script>
    <button class="cs-btn cs-btn--primary cs-btn--l" data-cs-sound="press">Pay now</button>
    CoverSureSound.play('purchase');          // after the server confirms
    CoverSureSound.enabled = true;            // from your Sound setting
*/
(function (root) {
  'use strict';

  // cue: file, volume (0-1, before master), mobile haptic, loop
  var CUES = {
    'press':         { v: 0.20, haptic: 'impactLight' },
    'select':        { v: 0.20, haptic: 'selection' },
    'toggle-on':     { v: 0.20, haptic: 'impactLight' },
    'toggle-off':    { v: 0.18, haptic: 'impactLight' },
    'open':          { v: 0.18, haptic: null },
    'close':         { v: 0.17, haptic: null },
    'swipe':         { v: 0.14, haptic: 'selection' },
    'progress-step': { v: 0.12, haptic: 'selection' },
    'copy':          { v: 0.15, haptic: 'impactLight' },
    'send':          { v: 0.20, haptic: 'impactLight' },
    'delete':        { v: 0.22, haptic: 'impactMedium' },
    'notification':  { v: 0.20, haptic: null },
    'success':       { v: 0.23, haptic: 'notificationSuccess' },
    'warning':       { v: 0.22, haptic: 'notificationWarning' },
    'error':         { v: 0.22, haptic: 'notificationError' },
    'complete':      { v: 0.24, haptic: 'notificationSuccess' },
    'purchase':      { v: 0.22, haptic: 'notificationSuccess' },
    'loading':       { v: 0.10, haptic: null, loop: true }
  };
  var KEY = 'cs-sound', COOLDOWN = 80, MAX_MASTER = 0.5;

  var doc = root.document;
  var script = doc && doc.currentScript;
  var base = (script && script.getAttribute('data-base')) ||
    (script && script.src ? new URL('assets/sounds/', script.src).href : 'assets/sounds/');

  function readPref() { try { return root.localStorage.getItem(KEY); } catch (e) { return null; } }
  function writePref(v) { try { root.localStorage.setItem(KEY, v); } catch (e) {} }

  var state = {
    enabled: readPref() === 'on',
    master: MAX_MASTER,
    last: {},
    ctx: null, gain: null, buffers: {}, loading: null, unlocked: false
  };

  function context() {
    if (state.ctx) return state.ctx;
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    state.ctx = new AC();
    state.gain = state.ctx.createGain();
    state.gain.gain.value = state.master;
    state.gain.connect(state.ctx.destination);
    return state.ctx;
  }

  function preload() {
    if (state.loading) return state.loading;
    var ctx = context();
    if (!ctx || !root.fetch) return (state.loading = Promise.resolve());
    state.loading = Promise.all(Object.keys(CUES).map(function (name) {
      return root.fetch(base + name + '.mp3')
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(function (ab) { return new Promise(function (res, rej) { ctx.decodeAudioData(ab, res, rej); }); })
        .then(function (buf) { state.buffers[name] = buf; })
        .catch(function () { /* a missing cue stays silent */ });
    }));
    return state.loading;
  }

  function unlock() {
    var ctx = context();
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    state.unlocked = true;
  }

  function source(name, opts) {
    var cue = CUES[name], ctx = state.ctx, buf = state.buffers[name];
    if (!cue || !ctx || !buf) return null;
    var src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = buf;
    src.loop = !!cue.loop;
    g.gain.value = Math.max(0, Math.min(1, (opts && opts.volume != null) ? opts.volume : cue.v));
    src.connect(g); g.connect(state.gain);
    src.start(0);
    return src;
  }

  function play(name, opts) {
    // The paired haptic fires even while sound is off (needs coversure-haptics.js).
    if (CUES[name] && root.CoverSureHaptics && !(opts && opts.haptic === false)) root.CoverSureHaptics.forCue(name);
    if (!state.enabled || !CUES[name] || (doc && doc.hidden)) return false;
    var now = Date.now();
    if (state.last[name] && now - state.last[name] < COOLDOWN) return false;
    state.last[name] = now;
    unlock();
    return !!source(name, opts);
  }

  // Loop a cue (use only for waits over 2 s). Returns { stop() }.
  function loop(name, opts) {
    var src = state.enabled ? (unlock(), source(name, opts)) : null;
    return { stop: function () { if (src) { try { src.stop(); } catch (e) {} src = null; } } };
  }

  // Audition a cue even while sound is off (docs, settings preview). Call from a tap.
  function preview(name, opts) {
    if (!CUES[name]) return Promise.resolve(false);
    unlock();
    return preload().then(function () {
      var src = source(name, opts);
      if (src && CUES[name].loop) setTimeout(function () { try { src.stop(); } catch (e) {} }, 2400);
      return !!src;
    });
  }

  function setEnabled(on) {
    on = !!on;
    state.enabled = on;
    writePref(on ? 'on' : 'off');
    if (on) { unlock(); preload(); }
    if (doc) doc.dispatchEvent(new CustomEvent('cs-sound-change', { detail: { enabled: on } }));
    syncSwitches();
  }

  // ---- declarative wiring ----
  // data-cs-sound="press" plays on click.
  // data-cs-sound="toggle" plays toggle-on / toggle-off from the element's state after the click.
  // data-cs-sound-switch on a cs-toggle turns sound itself on and off.
  function isOn(el) {
    return el.getAttribute('aria-checked') === 'true' || el.getAttribute('aria-pressed') === 'true' ||
      /(^|\s)(cs-toggle--on|cs-is-on)(\s|$)/.test(el.className);
  }
  function syncSwitches() {
    if (!doc) return;
    var els = doc.querySelectorAll('[data-cs-sound-switch]');
    for (var i = 0; i < els.length; i++) {
      els[i].setAttribute('aria-checked', state.enabled ? 'true' : 'false');
      if (els[i].classList.contains('cs-toggle')) els[i].classList.toggle('cs-toggle--on', state.enabled);
    }
  }
  if (doc) {
    var first = function () { unlock(); doc.removeEventListener('pointerdown', first, true); doc.removeEventListener('keydown', first, true); };
    doc.addEventListener('pointerdown', first, true);
    doc.addEventListener('keydown', first, true);
    doc.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var sw = t.closest('[data-cs-sound-switch]');
      if (sw) { setEnabled(!state.enabled); if (state.enabled) setTimeout(function () { play('toggle-on'); }, 0); return; }
      var el = t.closest('[data-cs-sound]'); if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      var name = el.getAttribute('data-cs-sound');
      // read state after the app's own click handlers have run
      setTimeout(function () { play(name === 'toggle' ? (isOn(el) ? 'toggle-on' : 'toggle-off') : name); }, 0);
    });
    var ready = function () { syncSwitches(); if (state.enabled) preload(); };
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', ready); else ready();
  }

  var api = {
    version: '2.6.0',
    cues: CUES,
    play: play,
    loop: loop,
    preview: preview,
    preload: preload,
    unlock: unlock,
    haptic: function (name) { return CUES[name] ? CUES[name].haptic : null; },
    get enabled() { return state.enabled; },
    set enabled(v) { setEnabled(v); },
    get volume() { return state.master; },
    set volume(v) { state.master = Math.max(0, Math.min(MAX_MASTER, +v || 0)); if (state.gain) state.gain.gain.value = state.master; }
  };
  root.CoverSureSound = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
