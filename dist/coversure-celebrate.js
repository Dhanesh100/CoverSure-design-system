/*! CoverSure UI Celebrate 2.7.0 | MIT */
/*
  One celebration for the rare moments: policy bought, claim approved, renewal done, family fully covered.
  It replays the success choreography from the final Home flow (icon pop, titles rise with a 0.1 s stagger,
  confetti), plays the `purchase` sound (if coversure-sound.js is on the page) and its `success` haptic.

    CoverSureCelebrate.run(document.querySelector('.cs-success'), { key: 'policy-bought-' + policyId });

  - Call it after the server confirms, never on the tap.
  - `key` makes it play once per moment (stored for the session), so a refresh doesn't celebrate again.
  - Reduced motion: no confetti and no movement; the sound and haptic still confirm.
*/
(function (root) {
  'use strict';
  var doc = root.document;
  function seen(key) { try { return key && root.sessionStorage.getItem('cs-celebrated:' + key) === '1'; } catch (e) { return false; } }
  function mark(key) { try { if (key) root.sessionStorage.setItem('cs-celebrated:' + key, '1'); } catch (e) {} }
  var reduced = function () { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  function run(el, opts) {
    opts = opts || {};
    if (!el || seen(opts.key)) return false;
    mark(opts.key);
    // replay the entrance animations inside the container
    var anims = el.querySelectorAll('[class*="cs-anim-"]');
    for (var i = 0; i < anims.length; i++) { var a = anims[i]; a.style.animation = 'none'; void a.offsetWidth; a.style.animation = ''; }
    if (!reduced() && opts.confetti !== false) {
      var old = el.querySelector(':scope > .cs-confetti'); if (old) old.remove();
      var c = doc.createElement('span'); c.className = 'cs-confetti'; c.setAttribute('aria-hidden', 'true');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.appendChild(c);
      setTimeout(function () { c.remove(); }, 4000);
    }
    var S = root.CoverSureSound;
    if (opts.sound !== false) {
      if (S) S.play(opts.sound || 'purchase');               // also fires the success haptic
      else if (root.CoverSureHaptics) root.CoverSureHaptics.trigger('success');
    }
    return true;
  }
  var api = { version: '2.7.0', run: run };
  root.CoverSureCelebrate = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
