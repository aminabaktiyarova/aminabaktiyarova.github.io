// AB:E learning paths. The map, the panel and the dates are built from the step
// list on the page, so _data/abe/<path>.yml stays the only source. Progress is
// kept in this browser under the key "abe-<path>".
(function () {
  var RU = document.documentElement.lang === 'ru';
  var TONES = ['#2B3A66', '#1F4A52', '#2F6B63', '#7A3B4B', '#A9504A', '#CF7E5B', '#E9B07A'];
  var NS = 'http://www.w3.org/2000/svg';
  function rng(a) { return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var n1 = function (v) { return Math.round(v * 10) / 10; };

  // Points of the route: half of the width is shared equally, half follows the hours.
  function route(steps, W, H, theme) {
    var T = steps.reduce(function (a, s) { return a + s.h; }, 0), N = steps.length, L = W * 0.045 + 24, R = W * 0.07 + 30, c = 0, r = rng(5);
    return steps.map(function (s, i) {
      var w = 0.6 / N + 0.4 * s.h / T, x = L + (W - L - R) * (c + w / 2); c += w;
      var p = i / (N - 1), top = H * 0.3, base = H * 0.82, y;
      if (theme === 'mathematics') y = base - (base - top) * (1 / (1 + Math.exp(-(p - 0.52) * 6.4)) - 0.035) / 0.93;
      else y = base - (base - top) * Math.pow(p, 1.12) + (s.last ? -H * 0.03 : s.first ? H * 0.022 : (r() - 0.5) * H * 0.03);
      return { x: x, y: y, st: s.st, last: s.last };
    });
  }
  function scene(P, W, H, theme, card) {
    var o = '', r = rng(9), i, math = theme === 'mathematics';
    var sky = math ? ['#0D1E3C', '#131F47', '#1F2552', '#2F2B5A', '#43315C'] : ['#152649', '#2A2F58', '#4A3158', '#74304A', '#A14B48', '#CF7E5B', '#EDB67E'];
    o += '<rect width="' + W + '" height="' + H + '" fill="' + sky[0] + '"/>';
    for (i = 1; i < sky.length; i++) { var y0 = H * (0.16 + 0.7 * i / sky.length), d = 'M0 ' + H + 'V' + n1(y0); for (var x = 0; x <= W + 60; x += 60) d += 'L' + x + ' ' + n1(y0 + Math.sin(x * 0.006 + i * 2) * 9); o += '<path d="' + d + 'V' + H + 'z" fill="' + sky[i] + '"/>'; }
    for (i = 0; i < 70; i++) o += '<rect x="' + n1(r() * W) + '" y="' + n1(r() * H * 0.36) + '" width="1.8" height="1.8" fill="#F4F2ED" opacity="' + n1(0.3 + r() * 0.6) + '"/>';
    var end = P[P.length - 1], ix = P.length;
    if (math) {
      // the area under a curve, filled with bars; circles and a ruler grid behind it
      var mx = W * (card ? 0.62 : 0.2), my = H * (card ? 0.41 : 0.34), R = H * (card ? 0.16 : 0.22);
      o += '<g fill="none" stroke="#F1C592" stroke-width="2"><circle cx="' + mx + '" cy="' + my + '" r="' + R + '"/><path d="M' + [0, 1, 2, 3, 4, 5].map(function (k) { return n1(mx + R * Math.cos(k * 1.0472 - 0.5)) + ' ' + n1(my + R * Math.sin(k * 1.0472 - 0.5)); }).join('L') + 'z"/><path d="M' + [0, 1, 2].map(function (k) { return n1(mx + R * Math.cos(k * 2.0944 - 0.5)) + ' ' + n1(my + R * Math.sin(k * 2.0944 - 0.5)); }).join('L') + 'z" fill="#E0545F" fill-opacity="0.85" stroke="none"/></g><circle cx="' + mx + '" cy="' + my + '" r="5" fill="#F4F2ED"/>';
      var at = function (x) { for (var k = 1; k < ix; k++) if (x <= P[k].x) { var a = P[k - 1], b = P[k], t = (x - a.x) / (b.x - a.x); t = t < 0 ? 0 : t; return { y: a.y + (b.y - a.y) * (t * t * (3 - 2 * t)), st: t < 0.5 ? a.st : b.st }; } return { y: end.y, st: end.st }; };
      var bw = Math.max(13, W / 84);
      for (x = 0; x < W; x += bw) { var q = at(x + bw / 2); o += '<rect x="' + n1(x) + '" y="' + n1(q.y) + '" width="' + n1(bw - 2.5) + '" height="' + n1(H - q.y) + '" fill="' + TONES[q.st] + '"/><rect x="' + n1(x) + '" y="' + n1(q.y) + '" width="' + n1(bw - 2.5) + '" height="5" fill="#F4F2ED" opacity="0.5"/>'; }
    } else {
      o += '<circle cx="' + n1(end.x - W * 0.17) + '" cy="' + n1(H * 0.4) + '" r="' + n1(H * 0.13) + '" fill="#FBE7C4"/>';
      [[0.56, 0.2, '#5B2F50', 4], [0.7, 0.15, '#3A2A4C', 8]].forEach(function (m) { var R2 = rng(m[3]), d = 'M0 ' + H, k = 22; for (var j = 0; j <= k; j++) d += 'L' + n1(W * j / k) + ' ' + n1(H * m[0] - H * m[1] * R2()); o += '<path d="' + d + 'L' + W + ' ' + H + 'z" fill="' + m[2] + '"/>'; });
      // the mountain, one tone per stage, lit from the left
      var pts = [{ x: -10, y: P[0].y + H * 0.05, st: 0 }]; P.forEach(function (p, k) { if (k) { var a = P[k - 1]; pts.push({ x: (a.x + p.x) / 2, y: (a.y + p.y) / 2 + H * (0.008 + r() * 0.022), st: p.st }); } pts.push({ x: p.x, y: p.y + 13, st: p.st, p: 1 }); });
      pts.push({ x: end.x + W * 0.03, y: end.y + H * 0.11, st: end.st }, { x: W + 10, y: end.y + H * 0.24, st: end.st });
      for (i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i]; o += '<path d="M' + n1(a.x) + ' ' + n1(a.y) + 'L' + n1(b.x + 0.7) + ' ' + n1(b.y) + 'V' + H + 'H' + n1(a.x) + 'z" fill="' + TONES[b.st] + '"/>'; }
      for (i = 1; i < pts.length - 1; i++) if (pts[i].p) { var h1 = (H - pts[i].y) * (0.35 + r() * 0.4), w1 = 14 + r() * 30; o += '<path d="M' + n1(pts[i].x) + ' ' + n1(pts[i].y) + 'l' + n1(w1) + ' ' + n1(h1) + 'l' + n1(-w1 * 1.5) + ' ' + n1(h1 * 0.5) + 'z" fill="#0A1730" opacity="0.2"/>'; if (pts[i].st >= 5) o += '<path d="M' + n1(pts[i].x) + ' ' + n1(pts[i].y - 1) + 'l27 23-9-4-6 12-8-11-8 9-6-12-13 6z" fill="#F4F2ED"/>'; }
      for (i = 0; i < 46; i++) { var tx = r() * W * 0.52, s = 0; while (s < pts.length - 1 && pts[s + 1].x < tx) s++; var u = pts[s], v = pts[s + 1], ty = u.y + (v.y - u.y) * (tx - u.x) / (v.x - u.x) + 20 + r() * H * 0.2, z = 0.6 + r() * 0.8; o += '<path d="M' + n1(tx) + ' ' + n1(ty) + 'l' + n1(9 * z) + ' ' + n1(26 * z) + 'h' + n1(-18 * z) + 'z" fill="' + (r() > 0.5 ? '#143A3F' : '#0F2C38') + '"/>'; }
    }
    return o;
  }
  window.AbeScene = { route: route, scene: scene };

  // ---- one path: map, panel, progress
  var root = document.getElementById('abe-path');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var slug = root.dataset.path, KEY = 'abe-' + slug, map = $('map'), svg = $('map-art'), pins = $('pins');
  var steps = [].map.call(document.querySelectorAll('.step'), function (li) {
    var st = +li.dataset.stage, sib = li.parentNode.children;
    return { el: li, id: li.id, st: st, h: +li.dataset.hours, name: li.dataset.name, first: li === sib[0], last: li === sib[sib.length - 1], stage: li.closest('.stage').dataset.title, code: li.closest('.stage').dataset.code };
  });
  var S = { start: '', done: [], week: 10 };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.done) S = saved; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var M = RU ? ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var mon = function (weeks) { var t = new Date(); t.setDate(t.getDate() + Math.ceil(weeks * 7)); return M[t.getMonth()] + ' ' + t.getFullYear(); };
  var num = function (v) { return String(v).replace(/\B(?=(\d{3})+$)/g, RU ? '\u00a0' : ','); };
  function plural(n, en, ru) { if (!RU) return num(n) + ' ' + en + (n === 1 ? '' : 's'); var a = n % 10, b = n % 100; return num(n) + ' ' + ru[a === 1 && b !== 11 ? 0 : a > 1 && a < 5 && (b < 12 || b > 14) ? 1 : 2]; }
  var from = function () { return S.start === '' ? 0 : Math.max(0, steps.findIndex(function (s) { return s.id === S.start; })); };
  var passed = function (i) { return i < from() || S.done.indexOf(steps[i].id) >= 0; };
  var current = function () { for (var i = 0; i < steps.length; i++) if (!passed(i)) return i; return steps.length; };
  var pick = null, P = [], W = 0, H = 0;

  function build() {
    W = Math.max(map.clientWidth, steps.length > 20 ? 1300 : 1240); H = map.clientHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.width = pins.style.width = W + 'px';
    P = route(steps, W, H, slug); svg.innerHTML = scene(P, W, H, slug) + '<path id="trail" fill="none" stroke="#F4F2ED" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/><path id="trail-done" fill="none" stroke="#FF6B70" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g id="walker"><circle cx="0" cy="-41" r="6.500" fill="#F4F2ED"/><path d="M-6-33h12l3 17h-5l-1 16h-4l-1-14-3 14h-4l3-17z" fill="#F4F2ED"/><rect x="-14" y="-33" width="9" height="15" rx="3" fill="#E0545F"/><path d="M8-27l7 27" stroke="#F1C592" stroke-width="2.500"/></g>';
    pins.textContent = '';
    steps.forEach(function (s, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pin' + (s.last ? ' flag' : ''); b.style.left = P[i].x + 'px'; b.style.top = P[i].y + 'px';
      b.setAttribute('aria-label', s.stage + ': ' + s.name); b.title = s.name;
      if (s.last) { var f = document.createElement('span'); f.innerHTML = '<b></b><i></i>'; f.firstChild.textContent = s.code; b.appendChild(f); }
      b.addEventListener('click', function () { pick = i; draw(); $('panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
      s.pin = b; pins.appendChild(b);
    });
    draw();
    if (map.scrollWidth > map.clientWidth) map.scrollLeft = P[Math.min(current(), steps.length - 1)].x - map.clientWidth / 2;
  }
  function draw() {
    var cur = current(), left = 0, all = steps.length, line = function (a) { return a.length ? 'M' + a.map(function (p) { return n1(p.x) + ' ' + n1(p.y); }).join('L') : ''; };
    svg.querySelector('#trail').setAttribute('d', line(P));
    svg.querySelector('#trail-done').setAttribute('d', cur ? line(P.slice(0, Math.min(cur, all - 1) + 1)) : '');
    var w = P[Math.min(cur, all - 1)]; svg.querySelector('#walker').setAttribute('transform', 'translate(' + n1(w.x - 1) + ' ' + n1(w.y - 11) + ')');
    var show = pick === null ? Math.min(cur, all - 1) : pick, count = 0;
    steps.forEach(function (s, i) {
      var ok = passed(i); if (ok) count++; else left += s.h;
      s.pin.classList.toggle('ok', ok); s.pin.classList.toggle('now', i === cur); s.pin.classList.toggle('on', i === show);
      if (i === show) s.pin.setAttribute('aria-current', 'step'); else s.pin.removeAttribute('aria-current');
      if (s.last) s.pin.querySelector('i').textContent = ok ? (RU ? 'сдан' : 'passed') : mon(left / S.week);
      s.el.classList.toggle('ok', ok); var c = s.el.querySelector('.check'); c.setAttribute('aria-pressed', ok); c.disabled = i < from();
    });
    $('r-done').textContent = RU ? count + ' из ' + all : count + ' of ' + all;
    $('r-left').textContent = plural(left, 'hour', ['час', 'часа', 'часов']);
    $('r-end').textContent = left ? mon(left / S.week) : (RU ? 'План пройден' : 'Path complete');
    $('weekOut').textContent = plural(+S.week, 'hour', ['час', 'часа', 'часов']) + (RU ? ' в неделю' : ' a week');
    // panel: the chosen step, copied from the list
    var s = steps[show], body = s.el.querySelector('.step-body').cloneNode(true), box = $('panel-body');
    $('panel-stage').textContent = s.stage; $('panel-name').textContent = s.name; $('panel-hours').textContent = plural(s.h, 'hour', ['час', 'часа', 'часов']);
    box.textContent = ''; while (body.firstChild) box.appendChild(body.firstChild);
    $('panel').style.setProperty('--tone', TONES[s.st]);
    var t = $('toggle'); t.textContent = passed(show) ? (RU ? 'Отменить' : 'Undo') : (RU ? 'Тест сдан' : 'I passed this test'); t.disabled = show < from(); t.classList.toggle('undo', passed(show));
    $('prev').disabled = show === 0; $('next').disabled = show === all - 1;
    $('prev').onclick = function () { pick = show - 1; draw(); }; $('next').onclick = function () { pick = show + 1; draw(); };
    t.onclick = function () { flip(show); if (passed(show)) pick = null; draw(); };
  }
  function flip(i) { var k = S.done.indexOf(steps[i].id); if (k >= 0) S.done.splice(k, 1); else S.done.push(steps[i].id); save(); }
  steps.forEach(function (s, i) { s.el.querySelector('.check').addEventListener('click', function (e) { e.preventDefault(); flip(i); draw(); }); });
  $('start').value = S.start; if ($('start').selectedIndex < 0) $('start').value = S.start = '';
  $('start').addEventListener('change', function () { S.start = this.value; pick = null; save(); draw(); if (map.scrollWidth > map.clientWidth) map.scrollTo({ left: P[Math.min(current(), steps.length - 1)].x - map.clientWidth / 2, behavior: 'smooth' }); });
  $('week').value = S.week; $('week').addEventListener('input', function () { S.week = +this.value; save(); draw(); });
  $('reset').addEventListener('click', function () { S = { start: '', done: [], week: S.week }; $('start').value = ''; pick = null; save(); draw(); });
  build(); var last = map.clientWidth; new ResizeObserver(function () { if (map.clientWidth !== last) { last = map.clientWidth; build(); } }).observe(map);
})();
