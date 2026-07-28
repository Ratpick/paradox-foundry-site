/* ==========================================================================
   Paradoxicon Synth — phase oscillator
   Deterministic. Runs locally. Stores nothing, sends nothing, reads nothing
   about the visitor. Honours prefers-reduced-motion by drawing a still state
   and redrawing only when the fader is moved.
   ========================================================================== */
(function () {
  'use strict';

  var TARGET = 'WHERE SUPREME MEANING OSCILLATES BETWEEN PARABLE AND PROOF';
  var NONSENSE = 'XZQ#%&*?¿§∆Ω✧~^†‡'.split('');

  var slider   = document.getElementById('phaseSlider');
  var resolveEl = document.getElementById('resolveText');
  var leds     = Array.prototype.slice.call(document.querySelectorAll('#synth .led'));
  var stateNum = document.getElementById('stateNum');
  var captions = Array.prototype.slice.call(document.querySelectorAll('#synth .stop-caption'));
  var scope    = document.getElementById('scopePath');
  if (!slider || !scope || !resolveEl) return;

  var reduced = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var value = Number(slider.value) || 50;
  slider.addEventListener('input', function (e) {
    value = Number(e.target.value);
    if (reduced) draw(false);
  });

  function grayCode(n) { return n ^ (n >> 1); }

  function readouts(t) {
    var idx = Math.min(63, Math.floor(t * 63));
    var g = grayCode(idx);
    leds.forEach(function (el, i) { el.classList.toggle('on', !!((g >> i) & 1)); });
    if (stateNum) stateNum.textContent = String(idx + 1).length < 2
      ? '0' + (idx + 1) : String(idx + 1);

    var stop = Math.min(5, Math.floor(t * 6));
    captions.forEach(function (el, i) { el.classList.toggle('active', i === stop); });

    var out = '', len = TARGET.length;
    for (var i = 0; i < len; i++) {
      var ch = TARGET[i];
      if (ch === ' ') { out += ' '; continue; }
      var revealAt = (i / (len - 1)) * 0.92;
      out += (t >= revealAt)
        ? ch
        : (reduced ? '·' : NONSENSE[Math.floor(Math.random() * NONSENSE.length)]);
    }
    resolveEl.textContent = out;
  }

  var phase = 0;
  function draw(advance) {
    if (advance) phase += 0.09;
    var t = value / 100, d = '';
    for (var x = 0; x <= 300; x += 4) {
      var sineY = 50 - Math.sin((x / 300) * Math.PI * 4 + phase) * 32 * t;
      var noise = reduced ? 0 : (Math.random() - 0.5) * 60 * (1 - t);
      d += (x === 0 ? 'M ' : 'L ') + x + ' ' + (sineY + noise).toFixed(1) + ' ';
    }
    scope.setAttribute('d', d);
    readouts(t);
  }

  if (reduced) {
    draw(false);
  } else {
    (function loop() { draw(true); requestAnimationFrame(loop); })();
  }
})();
