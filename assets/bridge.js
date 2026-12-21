// The scene on the AB:C page: two shores, a bridge and a train.
// planner.html calls Bridge.set({ gap, dawn, share, flag }) after every change:
//   gap   0 when the plan meets the deadline, up to 0.45 of the bridge when it does not
//   dawn  0 to 1, how much time is left before the deadline
//   share where the IELTS date falls on the bridge, 0 to 1
//   flag  where the deadline falls on the bridge, 0 to 1
var Bridge = (function () {
  var cv = document.getElementById('scene');
  if (!cv) return { set: function () {} };
  var g = cv.getContext('2d'), W, H, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var now = { gap: 0.3, dawn: 0, share: 0.5, flag: 0.6 }, goal = { gap: 0, dawn: 0.6, share: 0.5, flag: 0.6 };
  var SKY = ['#0D1E3C', '#152649', '#232C55', '#3A2F58', '#572F52', '#74304A', '#964348', '#BC6650', '#DE9767', '#F1C592'];
  var INK = '#0A1730', CREAM = '#F4F2ED', LAMP = '#F6CF8E', RED = '#7A1F2B';
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var stars = [], dashes = [], houses = [], r = rng(7), i;
  for (i = 0; i < 130; i++) stars.push([r(), r(), 0.6 + r() * 1.3, r() * 6]);
  for (i = 0; i < 190; i++) dashes.push([r(), r(), 10 + r() * 60, r() * 6]);
  (function () { // the university town: x, width, height, roof
    var x = 0; while (x < 1) { var w = 0.05 + r() * 0.08; houses.push([x, w, 0.16 + r() * 0.3, r() * 4 | 0, r()]); x += w * 0.92; }
  })();
  var train = -0.35, last = 0, seen = true, small;

  var foot = document.querySelector('.ab-foot'), near = 0;
  function size() {
    var b = cv.getBoundingClientRect(), k = Math.min(2, window.devicePixelRatio || 1);
    W = b.width; H = b.height; small = W < 700; near = foot ? H - foot.offsetHeight - 12 : H * 0.95;
    if (cv.width === Math.round(W * k) && cv.height === Math.round(H * k)) return;
    cv.width = Math.round(W * k); cv.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0);
  }
  function poly(pts, c) { g.fillStyle = c; g.beginPath(); pts.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); }
  function box(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  function disc(x, y, a, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, a, 0, 7); g.fill(); }
  function ridge(y, amp, seed, c, base) {
    var q = [[0, base]], n = 26, R = rng(seed);
    for (var i = 0; i <= n; i++) q.push([W * i / n, y - amp * (0.35 + 0.65 * R()) * (0.6 + 0.4 * Math.sin(i * 0.55 + seed))]);
    q.push([W, base]); poly(q, c);
  }

  function draw(t) {
    var d = now.dawn, hor = H * (small ? 0.7 : 0.72), deck = hor - H * 0.03, x0 = W * (small ? 0.12 : 0.15), x1 = W * (small ? 0.8 : 0.8), L = x1 - x0;
    // sky: flat bands with slow wavy edges
    box(0, 0, W, H, SKY[0]);
    var span = 0.2 + 0.42 * d;
    for (var b = 1; b < SKY.length; b++) {
      var y = hor * (1 - span * Math.pow(1 - (b - 1) / (SKY.length - 1), 1.15));
      g.fillStyle = SKY[b]; g.beginPath(); g.moveTo(0, hor);
      for (var x = 0; x <= W + 24; x += 24) g.lineTo(x, y + Math.sin(x * 0.006 + b * 1.7 + t * 0.12) * 5 + Math.sin(x * 0.0021 - b + t * 0.05) * 7);
      g.lineTo(W, hor); g.closePath(); g.fill();
    }
    stars.forEach(function (s) { var a = (1 - d * 0.75) * (0.45 + 0.55 * Math.abs(Math.sin(t * 0.7 + s[3]))); g.globalAlpha = a; box(s[0] * W, s[1] * hor * 0.55, s[2], s[2], CREAM); });
    g.globalAlpha = 1;
    // sun and the two ridges
    var R = Math.min(W * 0.16, H * 0.115), sx = W * (small ? 0.6 : 0.63), sy = hor + R * 0.75 - d * R * 2.35;
    g.save(); g.beginPath(); g.rect(0, 0, W, hor); g.clip(); disc(sx, sy, R, '#FBE7C4'); g.restore();
    ridge(hor - H * 0.015, H * 0.1, 3, d > 0.5 ? '#5B2F50' : '#2B2B52', hor + 2);
    ridge(hor + H * 0.006, H * 0.055, 11, '#2C2347', hor + 2);
    // water
    box(0, hor, W, H - hor, '#13224A');
    for (b = 0; b < 5; b++) box(0, hor + (H - hor) * b * 0.035, W, (H - hor) * 0.036, ['#C9785A', '#93464A', '#5F3150', '#3A2E57', '#222B54'][Math.min(4, b + (d < 0.35 ? 2 : 0))]);
    for (b = 0; b < 9; b++) { var ww = R * (1.9 - b * 0.16) * (0.75 + 0.25 * Math.sin(t * 1.3 + b * 1.9)); g.globalAlpha = 0.25 + d * 0.65; box(sx - ww / 2 + Math.sin(t + b) * 4, hor + 6 + b * (H - hor) * 0.075, ww, 4 + b * 0.4, '#FBE0B4'); }
    g.globalAlpha = 1;
    dashes.forEach(function (s) { var yy = hor + 8 + s[1] * (H - hor); g.globalAlpha = 0.1 + 0.22 * Math.abs(Math.sin(t * 0.6 + s[3])); box((s[0] * W + t * 5) % (W + 80) - 40, yy, s[2] * (0.4 + s[1]), 1.5 + s[1] * 1.5, s[3] > 3 ? '#E8A878' : '#7F8DB5'); });
    g.globalAlpha = 1;
    town(x1, hor, t); home(x0, hor, t);
    // bridge
    var n = small ? 26 : 46, gw = now.gap, gs = Math.min(now.flag, 0.9 - gw), step = L / n;
    var X = function (f) { return x0 + L * f; }, open = function (f) { return gw > 0.012 && f > gs && f < gs + gw; };
    for (i = 0; i <= n; i += small ? 4 : 5) { var f = i / n; if (!open(f)) { box(X(f) - 3, deck + 6, 6, hor + (H - hor) * 0.16 - deck, INK); g.globalAlpha = 0.35; box(X(f) - 3, hor + (H - hor) * 0.18, 6, 26, INK); g.globalAlpha = 1; } }
    var tops = [0.17, 0.5, 0.83], th = H * (small ? 0.13 : 0.17), tw = L * (small ? 0.15 : 0.16);
    tops.forEach(function (f, k) {
      if (open(f)) return;
      var cx = X(f), ty = deck - th;
      g.strokeStyle = 'rgba(244,242,237,0.55)'; g.lineWidth = 1;
      for (var c = 1; c <= 6; c++) [-1, 1].forEach(function (s) { var e = f + s * c / 6 * tw / L; if (e < 0 || e > 1 || open(e)) return; g.beginPath(); g.moveTo(cx, ty + 26 + c * 2); g.lineTo(X(e), deck); g.stroke(); });
      poly([[cx - 9, deck + 6], [cx - 3, ty + 20], [cx + 3, ty + 20], [cx + 9, deck + 6]], INK);
      disc(cx, ty, small ? 15 : 21, RED); g.fillStyle = CREAM; g.font = '500 ' + (small ? 19 : 27) + 'px Newsreader, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ABC'[k], cx, ty + 1.5);
    });
    for (i = 0; i < n; i++) {
      f = (i + 0.5) / n; if (open(f)) continue;
      var edge = gw > 0.012 ? Math.min(Math.abs(f - gs), Math.abs(f - gs - gw)) * n : 9, dy = edge < 1.6 ? (1.6 - edge) * 5 : 0;
      box(x0 + step * i, deck + dy, step + 0.6, 8, INK); box(x0 + step * i, deck + dy, step + 0.6, 2, f < now.share ? '#E0545F' : CREAM);
      if (i % 3 === 1) { disc(x0 + step * i, deck + 13 + dy, 2, LAMP); }
    }
    // deadline flag
    var fx = X(Math.min(now.flag, 1)); box(fx - 1, deck - 44, 2, 44, CREAM); poly([[fx + 1, deck - 44], [fx + 25 + Math.sin(t * 3) * 2, deck - 37], [fx + 1, deck - 29]], '#E0545F');
    // train
    var car = small ? 34 : 50, cars = small ? 3 : 4, len = car * cars, stop = gw > 0.012 ? X(gs) - len - 14 : 1e9, px = train * W;
    for (i = 0; i < cars; i++) {
      var cx2 = Math.min(px, stop) + i * car, front = i === cars - 1;
      g.fillStyle = RED; g.beginPath(); g.roundRect(cx2, deck - 17, car - 3, 15, front ? [3, 11, 3, 2] : 3); g.fill();
      for (var w = 0; w < (small ? 3 : 4); w++) box(cx2 + 5 + w * (car - 10) / (small ? 3 : 4), deck - 13, (car - 10) / (small ? 3 : 4) - 4, 5, LAMP);
      disc(cx2 + 9, deck - 1, 2.4, INK); disc(cx2 + car - 13, deck - 1, 2.4, INK);
    }
    // near shore
    g.fillStyle = INK; g.beginPath(); g.moveTo(0, H);
    for (x = 0; x <= W + 30; x += 30) g.lineTo(x, near - 8 - Math.sin(x * 0.004 + 1) * 12 - Math.abs(Math.sin(x * 0.9)) * 5);
    g.lineTo(W, H); g.closePath(); g.fill();
  }
  function lit(x, y, w, h, on) { box(x, y, w, h, on ? LAMP : '#22345E'); }
  function home(x0, hor, t) { // the shore on the left: hill, house, trees
    g.fillStyle = INK; g.beginPath(); g.moveTo(0, hor + H * 0.07); g.lineTo(0, hor - H * 0.105); g.bezierCurveTo(x0 * 0.45, hor - H * 0.12, x0 * 0.75, hor - H * 0.05, x0 + 12, hor - H * 0.03); g.lineTo(x0 + 6, hor + H * 0.02); g.quadraticCurveTo(x0 * 0.7, hor + H * 0.075, 0, hor + H * 0.07); g.fill();
    var s = small ? 0.62 : 1, hx = x0 * 0.32, hy = hor - H * 0.1;
    box(hx, hy - 30 * s, 52 * s, 34 * s, '#101F42'); poly([[hx - 7 * s, hy - 30 * s], [hx + 26 * s, hy - 54 * s], [hx + 59 * s, hy - 30 * s]], RED); box(hx + 38 * s, hy - 56 * s, 7 * s, 18 * s, '#101F42');
    lit(hx + 9 * s, hy - 21 * s, 12 * s, 12 * s, 1); lit(hx + 31 * s, hy - 21 * s, 12 * s, 12 * s, 1);
    [[0.12, 1], [0.78, 0.8], [0.9, 0.55]].forEach(function (p) { var tx = x0 * p[0], ty = hor - H * (0.105 - p[0] * 0.045), k = p[1] * s; poly([[tx - 13 * k, ty + 4], [tx, ty - 52 * k], [tx + 13 * k, ty + 4]], '#132C3A'); });
    for (var i = 0; i < 4; i++) { g.globalAlpha = 0.28 - i * 0.06; disc(hx + 41 * s + Math.sin(t * 0.6 + i) * 5 + i * 5, hy - (64 + i * 14 + (t * 6) % 14) * s, (4 + i * 2.4) * s, '#C8C6D6'); } g.globalAlpha = 1;
  }
  function town(x1, hor, t) { // the shore on the right: a university town
    var w = W - x1 + 30, y = hor - H * 0.028, un = H * (small ? 0.42 : 0.5);
    houses.forEach(function (h, k) {
      var x = x1 - 4 + h[0] * w, ww = h[1] * w, hh = h[2] * un * (0.55 + 0.45 * Math.sin(h[0] * 3)), top = y - hh, c = k % 2 ? '#152448' : '#0F1D3E';
      box(x, top, ww, hh + 12, c);
      if (h[3] === 0) poly([[x, top], [x + ww / 2, top - ww * 0.9], [x + ww, top]], RED);
      else if (h[3] === 1) { g.fillStyle = '#2C6268'; g.beginPath(); g.arc(x + ww / 2, top, ww * 0.46, Math.PI, 0); g.fill(); box(x + ww / 2 - 1, top - ww * 0.72, 2, ww * 0.3, LAMP); }
      else if (h[3] === 2) { box(x + ww * 0.3, top - ww * 0.5, ww * 0.4, ww * 0.5, c); poly([[x + ww * 0.24, top - ww * 0.5], [x + ww / 2, top - ww * 1.5], [x + ww * 0.76, top - ww * 0.5]], '#8A3A44'); }
      var cw = small ? 3 : 4.5, gx = small ? 7 : 10, gy = small ? 9 : 13;
      for (var a = x + 5; a < x + ww - cw - 2; a += gx) for (var b = top + 8; b < y - 6; b += gy) { var v = Math.sin(a * 12.9 + b * 78.2 + k) * 43758.5; v -= Math.floor(v); if (v > 0.42) lit(a, b, cw, cw * 1.45, v > 0.55 || Math.sin(t * 0.3 + v * 60) > 0); }
    });
    g.fillStyle = INK; g.beginPath(); g.moveTo(W, hor + H * 0.07); g.lineTo(W, y); g.lineTo(x1 - 8, y); g.quadraticCurveTo(x1 + 4, hor + H * 0.06, W, hor + H * 0.07); g.fill();
  }

  function frame(ms) {
    var t = ms / 1000, dt = Math.min(0.4, t - last);
    if (seen && dt > 0.028) {
      last = t;
      for (var k in goal) now[k] += (goal[k] - now[k]) * Math.min(1, dt * 3.2);
      train += Math.min(dt, 0.1) * 0.055; if (train > 1.25) train = -0.35;
      if (now.gap > 0.012) { var lim = (small ? 0.12 : 0.15) + (small ? 0.68 : 0.65) * Math.min(now.flag, 0.9 - now.gap); if (train > lim) train = lim; }
      draw(t);
    }
    requestAnimationFrame(frame);
  }
  function settle() { for (var k in goal) now[k] = goal[k]; train = 0.34; draw(4); }
  size();
  new ResizeObserver(function () { size(); if (still) settle(); else draw(last); }).observe(cv);
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(cv);
  if (!still) requestAnimationFrame(frame);
  if (document.fonts) document.fonts.load('500 27px Newsreader').then(function () { if (still) settle(); });
  return { set: function (v) { for (var k in v) goal[k] = v[k]; size(); if (still) settle(); } };
})();
