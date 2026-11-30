/* ==========================================================================
   PRO PRODUCTION – skripty
   1) mobilné menu  2) generovanie scény  3) dopyt  4) drobnosti
   ========================================================================== */
(function () {
  'use strict';

  var ACCENT = '#FFDF00';
  var BLUE = '#6F8CFF';
  var PINK = '#FF5FA2';

  var EVENT_TYPES = [
    'Koncert', 'Koncertné turné', 'Festival', 'Konferencia / kongres', 'Firemný event',
    'Školenie', 'Teambuilding', 'Večierok', 'Ples', 'Svadba', 'Módna prehliadka',
    'Výstava', 'Tanečné vystúpenie', 'Divadelný projekt', 'Webinár / online prenos',
    'Televízny program', 'Iné'
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, style) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (style) n.setAttribute('style', style);
    return n;
  }

  /* ---------- 1) Mobilné menu ---------- */
  var toggle = $('.menu-toggle');
  var nav = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    $all('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- 2) Scéna ---------- */
  function buildScene() {
    // ekvalizér na LED
    var eq = $('[data-gen="eq"]');
    for (var i = 0; i < 40; i++) {
      eq.appendChild(el('span', '', 'height:' + (30 + ((i * 37) % 70)) + '%;animation-delay:' + (-((i * 0.17) % 1.3)).toFixed(2) + 's'));
    }

    // line array boxy (J-krivka) a subwoofery
    $all('[data-gen="array"]').forEach(function (wrap) {
      // rovný stĺpec – všetky boxy rovnako široké
      for (var j = 0; j < 10; j++) {
        var top = '14%';
        var box = el('div', 'box', 'flex:1 1 0;width:92%');
        box.appendChild(el('span', 'box__top', 'height:' + top));
        box.appendChild(el('span', 'box__grille', 'top:' + top));
        box.appendChild(el('span', 'box__cheek box__cheek--l'));
        box.appendChild(el('span', 'box__cheek box__cheek--r'));
        box.appendChild(el('span', 'box__badge'));
        wrap.appendChild(box);
      }
    });
    // front fill boxy na prednej hrane pódia
    $all('[data-gen="deck-array"]').forEach(function (wrap) {
      var cnt = Number(wrap.dataset.count) || 3;
      for (var d = 0; d < cnt; d++) {
        var box = el('div', 'box');
        box.appendChild(el('span', 'box__top', 'height:14%'));
        box.appendChild(el('span', 'box__grille', 'top:14%'));
        box.appendChild(el('span', 'box__cheek box__cheek--l'));
        box.appendChild(el('span', 'box__cheek box__cheek--r'));
        box.appendChild(el('span', 'box__badge'));
        wrap.appendChild(box);
      }
    });
    $all('[data-gen="subs"]').forEach(function (wrap) {
      var count = Number(wrap.dataset.count) || 3;
      for (var k = 0; k < count; k++) {
        var sub = el('div', 'sub');
        sub.appendChild(el('span', 'sub__cone', 'animation-delay:' + (-k * 0.05) + 's'));
        sub.appendChild(el('span', 'sub__cone', 'animation-delay:' + (-k * 0.05) + 's'));
        wrap.appendChild(sub);
      }
    });

    // pohyblivé hlavy na rampe (lúč je priamo v hlave, takže vždy sedí)
    var heads = $('[data-gen="heads"]');
    var beamX = [12, 27, 41, 59, 73, 88];
    var beamCol = [ACCENT, BLUE, PINK, ACCENT, BLUE, PINK];
    beamX.forEach(function (x, k) {
      var c = beamCol[k];
      var anim = (k % 2 === 0 ? 'pp-sweep' : 'pp-sweep2') + ' ' + (7 + (k % 3) * 1.7) + 's ease-in-out infinite';
      var head = el('span', 'mh', 'left:' + ((x - 3) * 100 / 94).toFixed(2) + '%');
      head.appendChild(el('span', 'mh__beam',
        'background:linear-gradient(180deg,' + c + 'C0,' + c + '40 45%,' + c + '00 92%);animation:' + anim + ';animation-delay:-' + (k * 1.3).toFixed(1) + 's'));
      head.appendChild(el('span', 'mh__yoke'));
      head.appendChild(el('span', 'mh__lens',
        'background:radial-gradient(circle,#fff 0 25%,' + c + ' 45%);box-shadow:0 0 14px ' + c + ',0 0 4px #fff'));
      heads.appendChild(head);
    });

    // pohyblivé hlavy na pódiu
    var floorWrap = $('[data-gen="floor-lights"]');
    var floorBeams = $('[data-gen="floor-beams"]');
    var floorX = [22, 27, 72, 77];
    var floorCol = [ACCENT, PINK, BLUE, ACCENT];
    floorX.forEach(function (x, k) {
      var c = floorCol[k];
      var anim = (k % 2 === 0 ? 'pp-tilt' : 'pp-tilt2') + ' ' + (6 + k * 0.9).toFixed(1) + 's ease-in-out infinite';
      var delay = '-' + (k * 1.1).toFixed(1) + 's';

      floorBeams.appendChild(el('span', 'floor-beam',
        'left:calc(' + x + '% - 7%);background:linear-gradient(0deg,' + c + 'D0,' + c + '50 40%,' + c + '00 95%);animation:' + anim + ';animation-delay:' + delay));

      var a = el('a', 'hit floor-light', 'left:calc(' + x + '% - 1.7%)');
      a.href = '#svetla';
      a.setAttribute('aria-label', 'Pohyblivá hlava na pódiu – prejsť na sekciu osvetlenie');
      a.appendChild(el('span', 'floor-light__base'));
      a.appendChild(el('span', 'floor-light__yoke'));
      var h = el('span', 'floor-light__head', 'animation:' + anim + ';animation-delay:' + delay);
      h.appendChild(el('span', 'floor-light__lens',
        'background:conic-gradient(from 0deg,#fff,' + c + ' 25%,#fff 50%,' + c + ' 75%,#fff);box-shadow:0 0 16px ' + c + ',0 0 4px #fff'));
      a.appendChild(h);
      floorWrap.appendChild(a);
    });

    // publikum – 4 rady do hĺbky
    var crowd = $('[data-gen="crowd"]');
    var isSmall = window.matchMedia('(max-width: 640px)').matches;
    var n = isSmall ? 28 : 44;
    var rowCol = ['#020203', '#050508', '#09090E', '#0E0E15'];
    var rowRim = ['rgba(255,255,255,.05)', 'rgba(255,220,160,.08)', 'rgba(180,190,255,.10)', 'rgba(255,200,140,.12)'];
    var widths = isSmall ? [7, 6, 5, 4] : [5, 4.1, 3.3, 2.6];
    for (var q = 0; q < n; q++) {
      var row = q % 4;
      var left = ((q * (isSmall ? 3.6 : 2.31)) + row * 1.7 + ((q * 7) % 5) * 0.4) % 101 - 1.5;
      var seed = (q * 53) % 11;
      var fan = el('div', 'fan', 'left:' + left.toFixed(2) + '%;bottom:' + [-16, 0, 14, 26][row] + '%;width:' + widths[row] + '%;z-index:' + (4 - row));
      var inner = el('div', 'fan__inner', 'animation-duration:' + (0.47 * (seed % 2 === 0 ? 1 : 2)).toFixed(2) + 's;animation-delay:-' + (seed * 0.07).toFixed(2) + 's');
      var col = rowCol[row];
      if (seed % 4 === 0) inner.appendChild(el('span', 'fan__arm fan__arm--l', 'background:' + col));
      if (seed % 3 === 0) {
        inner.appendChild(el('span', 'fan__arm fan__arm--r', 'background:' + col));
        if (seed % 2 === 0) inner.appendChild(el('span', 'fan__phone'));
      }
      inner.appendChild(el('span', 'fan__head', 'background:' + col + ';box-shadow:inset 0 3px 0 ' + rowRim[row]));
      inner.appendChild(el('span', 'fan__body', 'background:' + col + ';box-shadow:inset 0 3px 0 ' + rowRim[row]));
      fan.appendChild(inner);
      crowd.appendChild(fan);
    }
  }


  /* ---------- 2b) Technické sekcie (pulty, kamera, strih) ---------- */
  function buildDevices() {
    var lightColors = ['#FF3B30', '#FFDF00', '#3DDC84', '#6F8CFF', '#FF5FA2', '#FFFFFF', '#FF9F0A', '#64D2FF'];
    var chNames = ['KICK', 'SNARE', 'HH', 'TOM', 'BASS', 'GTR L', 'GTR R', 'KEYS', 'VOX 1', 'VOX 2', 'VOX 3', 'SAX', 'TPT', 'PB L', 'PB R', 'MC'];

    $all('[data-gen="faders"]').forEach(function (wrap) {
      var count = Number(wrap.dataset.count) || 12;
      var light = wrap.dataset.variant === 'light';
      for (var i = 0; i < count; i++) {
        var strip = el('div', 'strip');
        if (light) {
          var c = lightColors[i % lightColors.length];
          strip.appendChild(el('span', 'strip__btn', '--c:' + c + ';--d:' + (1.4 + (i % 5) * 0.5).toFixed(1) + 's'));
        } else {
          strip.appendChild(el('span', 'strip__btn' + (i % 4 === 0 ? ' strip__btn--on' : '')));
          var lcd = el('span', 'strip__lcd');
          lcd.textContent = chNames[i % chNames.length];
          strip.appendChild(lcd);
        }
        var body = el('div', 'strip__body');
        var meter = el('span', 'strip__meter');
        meter.appendChild(el('span', '', 'animation-duration:' + (0.6 + (i * 37 % 7) / 10).toFixed(1) + 's;animation-delay:-' + ((i * 13 % 9) / 10).toFixed(1) + 's'));
        var track = el('span', 'strip__track');
        var from = 15 + (i * 23 % 40);
        var to = Math.min(70, from + 10 + (i * 17 % 30));
        track.appendChild(el('span', 'strip__cap',
          '--from:' + from + '%;--to:' + to + '%;animation-duration:' + (3 + (i % 5) * 0.8).toFixed(1) + 's;animation-delay:-' + (i * 0.7 % 4).toFixed(1) + 's'));
        body.appendChild(meter);
        body.appendChild(track);
        strip.appendChild(body);
        wrap.appendChild(strip);
      }
    });

    $all('[data-gen="meters"]').forEach(function (wrap) {
      var count = Number(wrap.dataset.count) || 24;
      for (var i = 0; i < count; i++) {
        wrap.appendChild(el('span', '', 'animation-duration:' + (0.5 + (i * 29 % 8) / 10).toFixed(1) + 's;animation-delay:-' + ((i * 11 % 9) / 10).toFixed(1) + 's'));
      }
    });

    $all('[data-gen="knobs"]').forEach(function (wrap) {
      var count = Number(wrap.dataset.count) || 8;
      for (var i = 0; i < count; i++) {
        wrap.appendChild(el('span', 'knob' + (i % 3 === 0 ? ' knob--ring' : ''), '--r:' + (-130 + (i * 47 % 260)) + 'deg'));
      }
    });

    var exec = $('[data-gen="exec"]');
    if (exec) {
      var labels = ['Wash', 'Beam', 'Spot', 'Strobe', 'Blinder', 'Front', 'Back', 'Haze', 'Chase', 'FX 1', 'FX 2', 'Blackout', 'Intro', 'Refrén', 'Finále'];
      labels.forEach(function (t, i) {
        var c = lightColors[i % lightColors.length];
        var on = i % 3 !== 2;
        var cell = el('span', on ? 'is-on' : '', 'background:' + c + (on ? '33' : '12') + ';border-color:' + c + (on ? '99' : '33') + ';animation-delay:-' + (i * 0.3).toFixed(1) + 's');
        cell.textContent = t;
        exec.appendChild(cell);
      });
    }

    var cues = $('[data-gen="cuelist"]');
    var cueNames = ['Príchod hostí', 'Intro', 'Pieseň 1', 'Refrén', 'Pieseň 2', 'Finále'];
    var cueIndex = 2;
    function renderCues() {
      if (!cues) return;
      cues.innerHTML = '';
      cueNames.forEach(function (n, i) {
        var row = el('div', i === cueIndex ? 'is-current' : '');
        var a = el('span'); a.textContent = String(10 + i);
        var b = el('span'); b.textContent = n;
        var c = el('span'); c.textContent = (2 + i % 3) + ' s';
        row.appendChild(a); row.appendChild(b); row.appendChild(c);
        cues.appendChild(row);
      });
      $all('[data-cue]').forEach(function (n) { n.textContent = String(10 + cueIndex); });
    }
    renderCues();

    // časové kódy (kamera + strih)
    var tc = $all('[data-timecode]');
    var tcNle = $all('[data-timecode-nle]');
    var start = Date.now();
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function fmt(ms) {
      var f = Math.floor(ms / 40) % 25, s = Math.floor(ms / 1000);
      return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f);
    }
    var lastCue = 0;
    function tick() {
      var ms = Date.now() - start;
      tc.forEach(function (n) { n.textContent = fmt(ms + 754000); });
      tcNle.forEach(function (n) { n.textContent = fmt((ms % 12000) * 7.5); });
      if (ms - lastCue > 4000) { lastCue = ms; cueIndex = (cueIndex + 1) % cueNames.length; renderCues(); }
      if (prefersMotion()) window.setTimeout(tick, 80); else window.setTimeout(tick, 1000);
    }
    tick();
  }


  /* ---------- 2c) Realistické pulty (SVG) ---------- */
  function f1(n) { return Math.round(n * 10) / 10; }

  function faderCap(cx, y, w, h, range, k, dark) {
    var from = -f1(range * (0.15 + (k * 0.37 % 0.6)));
    var to = -f1(range * (0.35 + (k * 0.53 % 0.6)));
    var dur = f1(3.2 + (k % 5) * 0.9);
    return '<g transform="translate(' + f1(cx) + ' ' + y + ')"><g class="rf" style="--a:' + from + 'px;--b:' + to + 'px;animation-duration:' + dur + 's;animation-delay:-' + f1(k * 0.6 % 4) + 's">' +
      '<rect x="' + f1(-w / 2 - 1) + '" y="' + f1(-h / 2 + 2) + '" width="' + (w + 2) + '" height="' + h + '" rx="3" fill="#000" opacity=".55"/>' +
      '<rect x="' + f1(-w / 2) + '" y="' + f1(-h / 2) + '" width="' + w + '" height="' + h + '" rx="3" fill="url(#' + (dark ? 'capDark' : 'cap') + ')" stroke="#0a0a0b" stroke-width=".8"/>' +
      '<rect x="' + f1(-w / 2 + 2) + '" y="-1" width="' + (w - 4) + '" height="2" fill="' + (dark ? '#ddd' : '#1a1b1e') + '"/>' +
      '<rect x="' + f1(-w / 2 + 2) + '" y="' + f1(-h / 2 + 2) + '" width="' + (w - 4) + '" height="3" rx="1.5" fill="#fff" opacity=".35"/>' +
      '</g></g>';
  }

  function slot(cx, y1, y2, glow) {
    var s = '';
    for (var t = y1 + 8; t < y2 - 4; t += 18) {
      s += '<line x1="' + f1(cx - 12) + '" y1="' + t + '" x2="' + f1(cx - 7) + '" y2="' + t + '" stroke="#5a5d64" stroke-width="1"/>';
    }
    if (glow) s += '<rect x="' + f1(cx - 5) + '" y="' + y1 + '" width="10" height="' + (y2 - y1) + '" rx="5" fill="' + glow + '" opacity=".35" filter="url(#soft)"/>';
    s += '<rect x="' + f1(cx - 2.5) + '" y="' + y1 + '" width="5" height="' + (y2 - y1) + '" rx="2.5" fill="#030304" stroke="' + (glow || '#2c2f35') + '" stroke-opacity="' + (glow ? '.9' : '1') + '" stroke-width="1"/>';
    return s;
  }

  function btn(x, y, w, h, fill, label, lit, cls) {
    var s = '<rect x="' + f1(x) + '" y="' + f1(y + 1.5) + '" width="' + w + '" height="' + h + '" rx="2.5" fill="#000" opacity=".6"/>';
    s += '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f1(x) + '" y="' + f1(y) + '" width="' + w + '" height="' + h + '" rx="2.5" fill="' + fill + '" stroke="#0b0b0c" stroke-width=".8"' + (lit ? ' filter="url(#soft2)"' : '') + '/>';
    if (label) s += '<text x="' + f1(x + w / 2) + '" y="' + f1(y + h / 2 + 2.6) + '" text-anchor="middle" class="rk' + (lit ? ' rk--dark' : '') + '">' + label + '</text>';
    return s;
  }

  function knob(cx, cy, r, ringCol, k) {
    var circ = 2 * Math.PI * (r + 4);
    var on = f1(circ * (0.2 + (k * 0.29 % 0.6)));
    var rot = -130 + (k * 47 % 260);
    return '<circle cx="' + f1(cx) + '" cy="' + cy + '" r="' + (r + 4) + '" fill="none" stroke="#0c0d0f" stroke-width="3"/>' +
      '<circle class="rring" cx="' + f1(cx) + '" cy="' + cy + '" r="' + (r + 4) + '" fill="none" stroke="' + ringCol + '" stroke-width="2.4" stroke-dasharray="' + on + ' ' + f1(circ) + '" transform="rotate(130 ' + f1(cx) + ' ' + cy + ')" style="animation-delay:-' + f1(k * 0.4 % 3) + 's"/>' +
      '<circle cx="' + f1(cx) + '" cy="' + (cy + 1.5) + '" r="' + r + '" fill="#000" opacity=".6"/>' +
      '<circle cx="' + f1(cx) + '" cy="' + cy + '" r="' + r + '" fill="url(#knob)" stroke="#0a0a0b" stroke-width=".8"/>' +
      '<line x1="' + f1(cx) + '" y1="' + (cy - r + 2) + '" x2="' + f1(cx) + '" y2="' + (cy - r / 2.5) + '" stroke="#fff" stroke-width="1.6" stroke-linecap="round" transform="rotate(' + rot + ' ' + f1(cx) + ' ' + cy + ')"/>';
  }

  var SVG_DEFS =
    '<defs>' +
    '<linearGradient id="cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f5f6"/><stop offset=".48" stop-color="#c9ccd1"/><stop offset=".52" stop-color="#9da1a8"/><stop offset="1" stop-color="#d7d9dd"/></linearGradient>' +
    '<linearGradient id="capDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55585e"/><stop offset=".5" stop-color="#2b2d31"/><stop offset="1" stop-color="#3d4045"/></linearGradient>' +
    '<radialGradient id="knob" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#5b5e65"/><stop offset=".6" stop-color="#25272b"/><stop offset="1" stop-color="#15161a"/></radialGradient>' +
    '<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3d43"/><stop offset=".5" stop-color="#2a2c31"/><stop offset="1" stop-color="#34373c"/></linearGradient>' +
    '<filter id="soft" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3"/></filter>' +
    '<filter id="soft2" x="-.5" y="-.5" width="2" height="2"><feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#fff" flood-opacity=".35"/></filter>' +
    '</defs>';

  function soundDesk() {
    var s = SVG_DEFS;
    s += '<linearGradient id="scCh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3036"/><stop offset=".45" stop-color="#1e2126"/><stop offset="1" stop-color="#15171a"/></linearGradient>';
    s += '<linearGradient id="scScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#11233a"/><stop offset="1" stop-color="#0a1626"/></linearGradient>';
    // šasi
    s += '<rect x="0" y="6" width="1200" height="754" rx="22" fill="#000" opacity=".5"/>';
    s += '<rect x="0" y="0" width="1200" height="750" rx="22" fill="url(#scCh)" stroke="#3b3f46"/>';
    s += '<rect x="0" y="0" width="24" height="750" rx="12" fill="#0f1012"/><rect x="1176" y="0" width="24" height="750" rx="12" fill="#0f1012"/>';
    s += '<rect x="24" y="0" width="1152" height="22" fill="#101113"/>';
    for (var v = 40; v < 1160; v += 14) s += '<rect x="' + v + '" y="8" width="8" height="6" rx="1" fill="#05060a"/>';
    // panely
    s += '<rect x="34" y="32" width="842" height="706" rx="10" fill="#1b1e22" stroke="#2c3036"/>';
    s += '<rect x="886" y="32" width="280" height="706" rx="10" fill="#1b1e22" stroke="#2c3036"/>';
    // obrazovka (16 kanálov)
    s += '<rect x="44" y="42" width="822" height="302" rx="8" fill="#050608" stroke="#2a2d33"/>';
    s += '<rect x="52" y="50" width="806" height="286" fill="url(#scScr)"/>';
    var names = ['KICK', 'SNARE', 'HH', 'TOM 1', 'TOM 2', 'BASS', 'GTR L', 'GTR R', 'KEYS L', 'KEYS R', 'VOX 1', 'VOX 2', 'VOX 3', 'SAX', 'PB L', 'PB R'];
    var colW = 806 / 16;
    for (var i = 0; i < 16; i++) {
      var x = 52 + i * colW, cx = x + colW / 2;
      var head = i < 6 ? '#2f6fb5' : i < 10 ? '#2f9d6b' : i < 14 ? '#b5852f' : '#8a4fb5';
      s += '<rect x="' + f1(x + 1) + '" y="52" width="' + f1(colW - 2) + '" height="15" fill="' + head + '"/>';
      s += '<text x="' + f1(cx) + '" y="63" text-anchor="middle" class="rs">' + names[i] + '</text>';
      s += '<circle cx="' + f1(cx) + '" cy="88" r="11" fill="none" stroke="#1e3554" stroke-width="3"/><circle cx="' + f1(cx) + '" cy="88" r="11" fill="none" stroke="#8FD3FF" stroke-width="3" stroke-dasharray="' + (20 + i * 7 % 40) + ' 80" transform="rotate(130 ' + f1(cx) + ' 88)"/>';
      s += '<rect x="' + f1(x + 4) + '" y="108" width="' + f1(colW - 8) + '" height="34" rx="2" fill="#0a1a2d" stroke="#1e3554"/>';
      var y0 = 128 - (i * 5 % 9);
      s += '<path d="M' + f1(x + 5) + ' 130 Q' + f1(x + 14) + ' 130 ' + f1(x + 19) + ' ' + y0 + ' T' + f1(x + 33) + ' ' + (126 + i * 3 % 8) + ' T' + f1(x + colW - 5) + ' 125" fill="none" stroke="#8FD3FF" stroke-width="1.4"/>';
      for (var a = 0; a < 4; a++) {
        var c = ['#FFDF00', '#FF9F0A', '#BF5AF2', '#64D2FF'][a];
        s += '<circle cx="' + f1(cx) + '" cy="' + (162 + a * 26) + '" r="8" fill="none" stroke="#1e3554" stroke-width="2.5"/>';
        s += '<circle cx="' + f1(cx) + '" cy="' + (162 + a * 26) + '" r="8" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="' + (8 + (i + a) * 9 % 30) + ' 60" transform="rotate(130 ' + f1(cx) + ' ' + (162 + a * 26) + ')"/>';
      }
      s += '<rect x="' + f1(cx - 6) + '" y="266" width="12" height="52" fill="#06101c"/>';
      s += '<rect class="rm" x="' + f1(cx - 5) + '" y="267" width="4" height="50" fill="url(#mtr)" style="animation-duration:' + f1(0.5 + (i * 29 % 8) / 10) + 's;animation-delay:-' + f1(i * 0.13) + 's"/>';
      s += '<rect class="rm" x="' + f1(cx + 1) + '" y="267" width="4" height="50" fill="url(#mtr)" style="animation-duration:' + f1(0.6 + (i * 17 % 7) / 10) + 's;animation-delay:-' + f1(i * 0.21) + 's"/>';
      s += '<text x="' + f1(cx) + '" y="331" text-anchor="middle" class="rs rs--dim">' + (i + 1) + '</text>';
      if (i) s += '<line x1="' + f1(x) + '" y1="50" x2="' + f1(x) + '" y2="336" stroke="#1a2c45" stroke-width="1"/>';
    }
    s += '<linearGradient id="mtr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2BD36B"/><stop offset=".65" stop-color="#2BD36B"/><stop offset=".66" stop-color="#FFDF00"/><stop offset=".85" stop-color="#FFDF00"/><stop offset=".86" stop-color="#FF3B30"/></linearGradient>';
    // dva rady enkodérov pod obrazovkou
    for (var e = 0; e < 16; e++) {
      var ecx = 52 + (e + 0.5) * colW;
      s += knob(ecx, 370, 11, '#8FD3FF', e);
      s += knob(ecx, 412, 11, e % 3 ? '#FFDF00' : '#FF9F0A', e + 7);
    }
    // tlačidlá a fadery kanálov
    for (var c2 = 0; c2 < 16; c2++) {
      var fx = 52 + (c2 + 0.5) * colW;
      s += btn(fx - 20, 440, 18, 11, c2 % 5 === 2 ? '#2a2c31' : '#3DDC84', 'ON', c2 % 5 !== 2);
      s += btn(fx + 2, 440, 18, 11, c2 === 10 ? '#FFDF00' : '#2a2c31', 'SOLO', c2 === 10);
      s += btn(fx - 18, 457, 36, 10, c2 === 10 ? '#8FD3FF' : '#2a2c31', '', c2 === 10);
      var glow = c2 < 6 ? '#3b82f6' : c2 < 10 ? '#22c55e' : c2 < 14 ? '#f59e0b' : '#a855f7';
      s += slot(fx, 482, 712, glow);
      s += '<text x="' + f1(fx) + '" y="730" text-anchor="middle" class="rs rs--dim">' + (c2 + 1) + '</text>';
    }
    for (var c3 = 0; c3 < 16; c3++) s += faderCap(52 + (c3 + 0.5) * colW, 700, 34, 24, 200, c3, false);
    // výstupná sekcia vpravo
    s += '<rect x="900" y="46" width="252" height="44" rx="4" fill="#0b1626" stroke="#2a2d33"/>';
    s += '<text x="912" y="66" class="rs">OUTPUT / VCA</text><text x="912" y="81" class="rs rs--dim">Layer A  ·  Snapshot 012</text>';
    var labels = ['LAYER', 'A', 'B', 'C', 'USER', 'VCA', 'AUX', 'MTX', 'FX', 'GEQ', 'MUTE', 'COPY', 'SHIFT', 'STORE', 'RECALL', 'NEXT', 'SOLO', 'TB', 'SEL', 'MENU'];
    for (var b2 = 0; b2 < 20; b2++) {
      var bx = 902 + (b2 % 4) * 62, by = 104 + Math.floor(b2 / 4) * 34;
      var lit = b2 === 1 || b2 === 5 || b2 === 15;
      s += btn(bx, by, 54, 24, lit ? (b2 === 15 ? '#3DDC84' : '#8FD3FF') : '#2a2c31', labels[b2], lit);
    }
    s += '<circle cx="1120" cy="300" r="16" fill="#0b0c0e" stroke="#3a3d44"/><circle cx="1114" cy="296" r="2" fill="#555"/><circle cx="1126" cy="296" r="2" fill="#555"/><circle cx="1120" cy="306" r="2" fill="#555"/>';
    s += '<rect x="902" y="284" width="90" height="32" rx="4" fill="#0b0c0e" stroke="#3a3d44"/><text x="947" y="304" text-anchor="middle" class="rs rs--dim">USB</text>';
    ['PHONES', 'TB', 'MON', 'OSC'].forEach(function (lbl, q) {
      var qx = 930 + q * 62;
      s += knob(qx, 372, 13, q === 1 ? '#FF9F0A' : '#8FD3FF', q + 3);
      s += '<text x="' + qx + '" y="404" text-anchor="middle" class="rs rs--dim">' + lbl + '</text>';
    });
    s += btn(902, 414, 116, 18, '#2a2c31', 'TALKBACK', false);
    s += btn(1026, 414, 116, 18, '#2a2c31', 'MON TO PFL', false);
    for (var o = 0; o < 10; o++) {
      var ox = o < 8 ? 908 + o * 25 : 1112 + (o - 8) * 34;
      var oglow = o < 8 ? '#FF9F0A' : '#FF3B30';
      s += btn(ox - 10, 440, 20, 11, o === 3 ? '#FF3B30' : '#2a2c31', '', o === 3);
      s += btn(ox - 10, 457, 20, 10, o < 8 ? '#2a2c31' : '#8FD3FF', '', o >= 8);
      s += slot(ox, 482, 712, oglow);
      s += '<text x="' + ox + '" y="730" text-anchor="middle" class="rs rs--dim">' + (o < 8 ? 'V' + (o + 1) : (o === 8 ? 'LR' : 'C')) + '</text>';
    }
    for (var o2 = 0; o2 < 10; o2++) {
      var ox2 = o2 < 8 ? 908 + o2 * 25 : 1112 + (o2 - 8) * 34;
      s += faderCap(ox2, 700, o2 < 8 ? 20 : 28, 22, 180, o2 + 3, o2 < 8);
    }
    return s;
  }

  function lightDesk() {
    var s = SVG_DEFS;
    s += '<linearGradient id="lcCh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1e21"/><stop offset="1" stop-color="#0c0d0e"/></linearGradient>';
    s += '<linearGradient id="lcPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2d31"/><stop offset=".5" stop-color="#222427"/><stop offset="1" stop-color="#2a2c30"/></linearGradient>';
    s += '<rect x="0" y="6" width="1200" height="714" rx="20" fill="#000" opacity=".5"/>';
    s += '<rect x="0" y="0" width="1200" height="710" rx="20" fill="url(#lcCh)" stroke="#3a3c41"/>';
    s += '<rect x="14" y="14" width="1172" height="682" rx="12" fill="url(#lcPanel)" stroke="#34363b"/>';
    // dotyková obrazovka v strede
    s += '<rect x="296" y="18" width="608" height="334" rx="12" fill="#08080a" stroke="#2c2e33"/>';
    s += '<rect x="310" y="30" width="580" height="310" fill="#0b0c10"/>';
    s += '<rect x="310" y="30" width="580" height="22" fill="#1b1d24"/>';
    var tabs = ['Fixtures', 'Palettes', 'Groups', 'Playbacks'];
    tabs.forEach(function (t, i) { s += '<text x="' + (322 + i * 72) + '" y="45" class="rs rs--dim">' + t + '</text>'; });
    var fx = ['Spot', 'Beam', 'Wash', 'Blinder', 'Strobe', 'LED Bar'];
    for (var g = 0; g < 30; g++) {
      var gx = 322 + (g % 6) * 71, gy = 62 + Math.floor(g / 6) * 50;
      var sel = g % 7 === 1 || g === 9 || g === 16;
      s += '<rect x="' + gx + '" y="' + gy + '" width="64" height="42" rx="4" fill="' + (sel ? '#2f7bff' : '#161922') + '" fill-opacity="' + (sel ? '.35' : '1') + '" stroke="' + (sel ? '#5c9bff' : '#2a2f3d') + '"/>';
      s += '<text x="' + (gx + 6) + '" y="' + (gy + 15) + '" class="rs">' + fx[Math.floor(g / 6) % 6] + ' ' + (g % 6 + 1) + '</text>';
      s += '<rect x="' + (gx + 6) + '" y="' + (gy + 28) + '" width="' + (12 + (g * 13 % 40)) + '" height="5" rx="2" fill="#FFDF00" opacity=".7"/>';
    }
    var tileCols = ['#FF3B30', '#FFDF00', '#3DDC84', '#6F8CFF', '#FF5FA2', '#FFFFFF', '#FF9F0A', '#64D2FF', '#BF5AF2', '#3DDC84', '#FF3B30', '#6F8CFF'];
    var tileNames = ['Red', 'Yellow', 'Green', 'Blue', 'Pink', 'White', 'Amber', 'Cyan', 'UV', 'Lime', 'Strobe', 'Deep'];
    for (var t = 0; t < 12; t++) {
      var tx = 760 + (t % 2) * 64, ty = 60 + Math.floor(t / 2) * 42;
      s += '<rect class="rb" x="' + tx + '" y="' + ty + '" width="58" height="36" rx="4" fill="' + tileCols[t] + '" fill-opacity=".22" stroke="' + tileCols[t] + '" stroke-opacity=".7" style="animation-delay:-' + f1(t * 0.37) + 's"/>';
      s += '<text x="' + (tx + 5) + '" y="' + (ty + 13) + '" class="rs">' + tileNames[t] + '</text>';
    }
    for (var l = 0; l < 10; l++) {
      s += '<rect x="' + (314 + l * 57.4) + '" y="318" width="54" height="18" rx="2" fill="#151821" stroke="#2a2f3d"/>';
      s += '<text x="' + (341 + l * 57.4) + '" y="331" text-anchor="middle" class="rs rs--dim">' + ['Intro', 'Wash', 'Beam', 'Chase', 'Strobe', 'Blind', 'Front', 'Back', 'Haze', 'Finále'][l] + '</text>';
    }
    // vľavo hore: preset fadery s LCD a modrými tlačidlami
    s += '<rect x="26" y="28" width="258" height="316" rx="8" fill="#1d1f22" stroke="#33363b"/>';
    for (var p = 0; p < 10; p++) {
      var px = 38 + p * 25.4;
      s += '<rect x="' + f1(px - 11) + '" y="38" width="22" height="16" rx="2" fill="#0d2b52"/><text x="' + f1(px) + '" y="49" text-anchor="middle" class="rs rs--lcd">' + (p + 1) + '</text>';
      s += btn(px - 10, 62, 20, 13, p % 3 === 0 ? '#2f7bff' : '#1f3a66', '', p % 3 === 0, p % 3 === 0 ? 'rb' : '');
      s += btn(px - 10, 82, 20, 11, '#3a3c41', '', false);
      s += slot(px, 104, 330, null);
    }
    for (var p2 = 0; p2 < 10; p2++) s += faderCap(38 + p2 * 25.4, 320, 18, 18, 180, p2 + 11, true);
    // vpravo hore: programovacie tlačidlá
    s += '<rect x="916" y="28" width="258" height="316" rx="8" fill="#1d1f22" stroke="#33363b"/>';
    var keys = ['FIXTURE', 'PALETTE', 'GROUP', 'MACRO', 'PLAYBK', 'SHAPE', 'TIMES', 'PATCH', 'LOCATE', 'CLEAR', 'BLIND', 'OFF', 'RECORD', 'COPY', 'MOVE', 'DELETE', 'INCLUDE', 'UNDO', 'SET', 'OPEN', 'FAN', 'HIGHLT', 'PAGE −', 'PAGE +'];
    for (var k = 0; k < 24; k++) {
      var kx = 926 + (k % 4) * 61, ky = 40 + Math.floor(k / 4) * 50;
      var col = k === 12 ? '#c0392b' : k === 9 ? '#d68910' : k === 8 ? '#2f7bff' : '#3a3c41';
      s += btn(kx, ky, 54, 36, col, keys[k], k === 12 || k === 9 || k === 8);
    }
    // dole vľavo: 10 hlavných playback faderov
    s += '<rect x="26" y="364" width="620" height="322" rx="8" fill="#1d1f22" stroke="#33363b"/>';
    for (var m = 0; m < 10; m++) {
      var mx = 60 + m * 61.5;
      s += '<rect x="' + f1(mx - 26) + '" y="374" width="52" height="20" rx="2" fill="#0d2b52"/><text x="' + f1(mx) + '" y="388" text-anchor="middle" class="rs rs--lcd">' + ['Intro', 'Wash', 'Beam', 'Chase', 'Strobe', 'Blind', 'Front', 'Back', 'Haze', 'Finále'][m] + '</text>';
      s += btn(mx - 22, 402, 44, 18, m === 2 || m === 6 ? '#2f7bff' : '#1f3a66', 'SWOP', m === 2 || m === 6, m === 2 || m === 6 ? 'rb' : '');
      s += btn(mx - 22, 426, 44, 16, '#3a3c41', '', false);
      s += slot(mx, 452, 676, null);
    }
    for (var m2 = 0; m2 < 10; m2++) s += faderCap(60 + m2 * 61.5, 664, 34, 24, 200, m2, false);
    // dole v strede: kolieska
    s += '<rect x="658" y="364" width="246" height="322" rx="8" fill="#1d1f22" stroke="#33363b"/>';
    s += '<clipPath id="wheelClip"><rect x="0" y="0" width="58" height="150" rx="26"/></clipPath>';
    var wl = ['PAN', 'TILT', 'DIM'];
    for (var w = 0; w < 3; w++) {
      var wx = 672 + w * 78;
      s += '<rect x="' + wx + '" y="376" width="58" height="22" rx="3" fill="#0d2b52"/><text x="' + (wx + 29) + '" y="391" text-anchor="middle" class="rs rs--lcd">' + wl[w] + '</text>';
      s += '<g transform="translate(' + wx + ' 414)"><rect x="-3" y="-3" width="64" height="156" rx="29" fill="#0a0a0b"/><g clip-path="url(#wheelClip)"><rect width="58" height="150" fill="#2a2c30"/><g class="rw" style="animation-duration:' + (1.4 + w * 0.5) + 's">';
      for (var r = -12; r < 165; r += 6) s += '<rect x="0" y="' + r + '" width="58" height="3" fill="#18191c"/>';
      s += '</g><rect width="58" height="150" fill="url(#wheelShade)"/></g></g>';
    }
    s += '<linearGradient id="wheelShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>';
    var attr = ['POS', 'COL', 'GOBO', 'BEAM', 'FX', 'SPEED'];
    for (var at = 0; at < 6; at++) s += btn(670 + (at % 3) * 78, 592 + Math.floor(at / 3) * 42, 66, 32, at === 0 ? '#2f7bff' : '#3a3c41', attr[at], at === 0);
    // dole vpravo: klávesnica a ovládanie cue
    s += '<rect x="916" y="364" width="258" height="322" rx="8" fill="#1d1f22" stroke="#33363b"/>';
    var num = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', 'ENTER'];
    for (var n = 0; n < 12; n++) s += btn(928 + (n % 3) * 50, 378 + Math.floor(n / 3) * 46, 44, 38, n === 11 ? '#2f7bff' : '#3a3c41', num[n], n === 11);
    s += btn(1084, 378, 78, 38, '#3a3c41', 'CUE LIST', false);
    s += btn(1084, 424, 78, 38, '#3a3c41', 'BACK', false);
    s += btn(1084, 470, 78, 38, '#c0392b', 'STOP', true);
    s += '<rect class="go" x="1084" y="520" width="78" height="152" rx="6" fill="#2BD36B" stroke="#0b0b0c" filter="url(#soft2)"/><text x="1123" y="602" text-anchor="middle" class="rk rk--go">GO</text>';
    s += btn(928, 568, 144, 32, '#3a3c41', 'CONNECT', false);
    s += btn(928, 610, 68, 30, '#3a3c41', 'GO TO', false);
    s += btn(1004, 610, 68, 30, '#3a3c41', 'RELEASE', false);
    s += btn(928, 648, 144, 26, '#3a3c41', 'MENU', false);
    return s;
  }

  function buildConsoles() {
    var sd = $('[data-gen="sound-desk"]');
    if (sd) sd.innerHTML = soundDesk();
    var ld = $('[data-gen="light-desk"]');
    if (ld) ld.innerHTML = lightDesk();
    // na menších obrazovkách je displej s textom v HTML a z kresby sa zobrazí len ovládacia časť
    var mq = window.matchMedia('(max-width: 1100px)');
    function crop() {
      if (sd) sd.setAttribute('viewBox', mq.matches ? '0 350 1200 410' : '0 0 1200 760');
      if (ld) ld.setAttribute('viewBox', mq.matches ? '0 356 1200 364' : '0 0 1200 720');
    }
    crop();
    mq.addEventListener('change', crop);
  }

  /* ---------- 3) Dopyt ---------- */
  var form = $('#inquiry-form');
  var picked = [];
  var services = $all('.service').map(function (s) {
    return { id: s.dataset.service, title: s.dataset.title };
  });

  function buildInquiry() {
    // tlačidlá techniky vo formulári
    var pills = $('[data-gen="pills"]');
    services.forEach(function (s) {
      var b = el('button', 'pill');
      b.type = 'button';
      b.dataset.service = s.id;
      b.setAttribute('aria-pressed', 'false');
      b.textContent = s.title;
      b.addEventListener('click', function () { togglePick(s.id); });
      pills.appendChild(b);
    });

    // typ podujatia – select + čipy v sekcii Podujatia
    var select = $('#f-typ');
    var chips = $('[data-gen="event-chips"]');
    EVENT_TYPES.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t; o.textContent = t;
      select.appendChild(o);
      if (t === 'Iné') return;
      var c = el('button', 'event-chip');
      c.type = 'button';
      c.textContent = t;
      c.dataset.event = t;
      c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', function () {
        select.value = t;
        updateSummary();
        document.getElementById('dopyt').scrollIntoView({ behavior: prefersMotion() ? 'smooth' : 'auto' });
      });
      chips.appendChild(c);
    });

    // tlačidlá „Pridať do dopytu“ v sekciách služieb
    $all('.js-pick').forEach(function (b) {
      b.addEventListener('click', function () { togglePick(b.dataset.service); });
    });

    form.addEventListener('input', updateSummary);
    form.addEventListener('change', updateSummary);
    form.addEventListener('submit', onSubmit);
    updateSummary();
  }

  function togglePick(id) {
    var i = picked.indexOf(id);
    if (i >= 0) picked.splice(i, 1); else picked.push(id);
    $all('[data-service="' + id + '"]').forEach(function (n) {
      if (n.tagName !== 'BUTTON') return;
      var on = picked.indexOf(id) >= 0;
      n.setAttribute('aria-pressed', String(on));
      if (n.classList.contains('js-pick')) n.textContent = on ? '✓ V dopyte' : 'Pridať do dopytu';
    });
    updateSummary();
  }

  function formatDate(v) {
    if (!v) return '—';
    var p = v.split('-');
    return Number(p[2]) + '. ' + Number(p[1]) + '. ' + p[0];
  }

  function data() {
    var f = form.elements;
    return {
      typ: f.typ.value, datum: f.datum.value, miesto: f.miesto.value.trim(), hostia: f.hostia.value,
      priestor: f.priestor.value, meno: f.meno.value.trim(), email: f.email.value.trim(),
      tel: f.tel.value.trim(), pozn: f.pozn.value.trim()
    };
  }

  function pickedTitles() {
    return services.filter(function (s) { return picked.indexOf(s.id) >= 0; }).map(function (s) { return s.title; });
  }

  function updateSummary() {
    var d = data();
    $('[data-sum="typ"]').textContent = d.typ;
    $('[data-sum="datum"]').textContent = formatDate(d.datum);
    $('[data-sum="miesto"]').textContent = d.miesto || '—';
    $('[data-sum="hostia"]').textContent = d.hostia || '—';
    $('[data-sum="priestor"]').textContent = d.priestor;
    var list = $('[data-sum="technika"]');
    list.innerHTML = '';
    var titles = pickedTitles();
    titles.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; list.appendChild(li); });
    $('[data-sum="empty"]').hidden = titles.length > 0;
    $all('.event-chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.event === d.typ)); });
  }

  function showError(name, show) {
    var input = form.elements[name];
    var msg = document.getElementById('err-' + name);
    input.setAttribute('aria-invalid', String(show));
    msg.hidden = !show;
  }

  function onSubmit(e) {
    e.preventDefault();
    var d = data();
    var badName = d.meno.length < 2;
    var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
    showError('meno', badName);
    showError('email', badEmail);
    if (badName || badEmail) {
      (badName ? form.elements.meno : form.elements.email).focus();
      return;
    }
    var titles = pickedTitles();
    var body = [
      'Dobrý deň,', '', 'mám záujem o technické zabezpečenie podujatia.', '',
      'Typ podujatia: ' + d.typ,
      'Dátum: ' + formatDate(d.datum),
      'Miesto: ' + (d.miesto || '—'),
      'Počet hostí: ' + (d.hostia || '—'),
      'Priestor: ' + d.priestor,
      'Technika: ' + (titles.length ? titles.join(', ') : '—'),
      '', 'Poznámka: ' + (d.pozn || '—'), '',
      'Kontakt: ' + d.meno + ', ' + d.email + (d.tel ? ', ' + d.tel : '')
    ].join('\n');
    var subject = 'Dopyt: ' + d.typ + (d.datum ? ' – ' + formatDate(d.datum) : '');
    window.location.href = 'mailto:pro@proproduction.sk?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  /* ---------- 4) Drobnosti ---------- */
  var year = new Date().getFullYear();
  $all('[data-year]').forEach(function (n) { n.textContent = year; });
  $all('[data-years]').forEach(function (n) { n.textContent = year - 1992; });

  function prefersMotion() {
    return !document.documentElement.classList.contains('no-motion') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  var motionBtn = $('.motion-toggle');
  var MOTION_KEY = 'pp-no-motion';
  function setMotion(off) {
    document.documentElement.classList.toggle('no-motion', off);
    motionBtn.setAttribute('aria-pressed', String(off));
    motionBtn.textContent = off ? 'Zapnúť animácie' : 'Vypnúť animácie';
    try { localStorage.setItem(MOTION_KEY, off ? '1' : '0'); } catch (e) { /* súkromný režim */ }
  }
  var savedOff = false;
  try { savedOff = localStorage.getItem(MOTION_KEY) === '1'; } catch (e) { /* ignorovať */ }
  setMotion(savedOff);
  motionBtn.addEventListener('click', function () {
    setMotion(!document.documentElement.classList.contains('no-motion'));
  });

  buildScene();
  buildDevices();
  buildConsoles();
  buildInquiry();
})();
