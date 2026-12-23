// AB:E learning paths. The scale, the panel and the dates are built from the
// step list on the page, so _data/abe/<path>.yml stays the only source. Progress
// is kept in this browser under the key "abe-<path>".
(function () {
  var root = document.getElementById('abe-path');
  if (!root) return;
  var RU = document.documentElement.lang === 'ru';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'abe-' + root.dataset.path;
  var bars = document.querySelectorAll('#scale .scale-bars > button'), dates = document.querySelectorAll('#scale small');
  var steps = [].map.call(document.querySelectorAll('.step'), function (li, i) {
    var sib = li.parentNode.children;
    return { el: li, id: li.id, h: +li.dataset.hours, name: li.dataset.name, last: li === sib[sib.length - 1], stage: li.closest('.stagebox').dataset.title, bar: bars[i] };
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
  var pick = null;

  function draw() {
    var cur = current(), left = 0, all = steps.length, count = 0, stage = 0;
    var show = pick === null ? Math.min(cur, all - 1) : pick;
    steps.forEach(function (s, i) {
      var ok = passed(i); if (ok) count++; else left += s.h;
      s.bar.className = (ok ? 'ok ' : '') + (i === cur ? 'now ' : '') + (i === show ? 'on' : '');
      if (s.last) dates[stage++].textContent = ok ? (RU ? 'сдан' : 'passed') : mon(left / S.week);
      var c = s.el.querySelector('.check'); c.setAttribute('aria-pressed', ok); c.disabled = i < from();
    });
    $('r-done').textContent = RU ? count + ' из ' + all : count + ' of ' + all;
    $('r-left').textContent = plural(left, 'hour', ['час', 'часа', 'часов']);
    $('r-end').textContent = left ? mon(left / S.week) : (RU ? 'План пройден' : 'Path complete');
    $('weekOut').textContent = plural(+S.week, 'hour', ['час', 'часа', 'часов']) + (RU ? ' в неделю' : ' a week');
    // panel: the chosen step, copied from the list
    var s = steps[show], body = s.el.querySelector('.step-body').cloneNode(true), box = $('panel-body');
    $('panel-stage').textContent = (s.stage === s.name ? '' : s.stage + ', ') + plural(s.h, 'hour', ['час', 'часа', 'часов']); $('panel-name').textContent = s.name;
    box.textContent = ''; while (body.firstChild) box.appendChild(body.firstChild);
    var t = $('toggle'); t.textContent = passed(show) ? (RU ? 'Отменить' : 'Undo') : (RU ? 'Тест сдан' : 'I passed this test'); t.disabled = show < from();
    $('prev').disabled = show === 0; $('next').disabled = show === all - 1;
    $('prev').onclick = function () { pick = show - 1; draw(); }; $('next').onclick = function () { pick = show + 1; draw(); };
    t.onclick = function () { flip(show); if (passed(show)) pick = null; draw(); };
  }
  function flip(i) { var k = S.done.indexOf(steps[i].id); if (k >= 0) S.done.splice(k, 1); else S.done.push(steps[i].id); save(); }
  steps.forEach(function (s, i) { s.el.querySelector('.check').addEventListener('click', function (e) { e.preventDefault(); flip(i); draw(); }); });
  steps.forEach(function (s, i) { s.bar.addEventListener('click', function () { pick = i; draw(); }); });
  $('start').value = S.start; if ($('start').selectedIndex < 0) $('start').value = S.start = '';
  $('start').addEventListener('change', function () { S.start = this.value; pick = null; save(); draw(); });
  $('week').value = S.week; $('week').addEventListener('input', function () { S.week = +this.value; save(); draw(); });
  $('reset').addEventListener('click', function () { S = { start: '', done: [], week: S.week }; $('start').value = ''; pick = null; save(); draw(); });
  draw();
})();
