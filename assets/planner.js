// The application planner on /abc/ and /ru/abc/. The form is in _includes/planner.html.
// Deadlines are in ROUTES, tasks in ROWS.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var RU = document.documentElement.lang === 'ru', TG = document.getElementById('ask').dataset.telegram;
  var DAY = 864e5, WEEK = 7 * DAY, today = new Date();
  today.setHours(0, 0, 0, 0);
  var d = function (y, m, day) { return new Date(y, m - 1, day); };
  var add = function (t, n) { return new Date(t.getFullYear(), t.getMonth(), t.getDate() + Math.round(n)); };
  var max = function (a, b) { return a > b ? a : b; }, min = function (a, b) { return a < b ? a : b; };
  var M = RU ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var S = RU ? ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'] : M.map(function (m) { return m.slice(0, 3); });
  var full = function (t) { return RU ? t.getDate() + ' ' + M[t.getMonth()] + ' ' + t.getFullYear() : M[t.getMonth()] + ' ' + t.getDate() + ', ' + t.getFullYear(); };
  var mon = function (t) { return S[t.getMonth()] + ' ' + t.getFullYear(); };
  var range = function (a, b) { return mon(a) === mon(b) ? mon(a) : (a.getFullYear() === b.getFullYear() ? S[a.getMonth()] : mon(a)) + ' - ' + mon(b); };
  function count(n, en, ru) {
    if (!RU) return n + ' ' + en + (n === 1 ? '' : 's');
    var a = n % 10, b = n % 100;
    return n + ' ' + ru[a === 1 && b !== 11 ? 0 : a > 1 && a < 5 && (b < 12 || b > 14) ? 1 : 2];
  }
  var gap = function (a, b) {
    var n = Math.round((b - a) / WEEK);
    return n > 1 ? count(n, 'week', ['неделя', 'недели', 'недель']) : count(Math.max(1, Math.round((b - a) / DAY)), 'day', ['день', 'дня', 'дней']);
  };
  var hoursText = function (n) { return count(n, 'hour', ['час', 'часа', 'часов']) + (RU ? ' в неделю' : ' a week'); };

  // Deadlines by route: early date, main date, their names in a sentence, their labels on the chart.
  var ROUTES = {
    'ba-us': [[11, 1], [1, 1], RU ? ['Ранний дедлайн', 'Основной дедлайн'] : ['Early deadline', 'Regular deadline'], RU ? ['Ранний, 1 ноября', 'Основной, с 1 января'] : ['Early, Nov 1', 'Regular, from Jan 1']],
    'ba-uk': [[10, 15], [1, 13], RU ? ['Октябрьский дедлайн', 'Январский дедлайн'] : ['October deadline', 'January deadline'], RU ? ['Oxbridge, медицина, 15 окт', 'UCAS, середина января'] : ['Oxbridge, medicine, Oct 15', 'UCAS, mid-January']],
    'ma-us': [[12, 1], [12, 15], RU ? ['Первые дедлайны', 'Декабрьские дедлайны'] : ['First deadlines', 'December deadlines'], RU ? ['Первые, 1 декабря', 'PhD, 15 декабря'] : ['First, Dec 1', 'PhD, Dec 15']],
    'ma-uk': [[10, 6], [12, 8], ['Chevening', RU ? 'Гранты Cambridge' : 'Cambridge funding'], RU ? ['Chevening, начало окт', 'Cambridge, с 8 декабря'] : ['Chevening, early Oct', 'Cambridge, from Dec 8']]
  };
  // Row: id, stage, name for a bachelor's degree, name for a master's or PhD.
  var ROWS = RU ? [
    ['aim', 'a', 'Специальность, страны, бюджет', 'Направление, программы, финансирование'], ['list', 'a', 'Список университетов', 'Список программ'],
    ['eng', 'b', '', ''], ['res', 'b', 'Исследовательский проект', 'Исследовательский опыт'], ['test', 'b', 'SAT или ACT, если нужен', 'GRE, если нужен'],
    ['ess', 'c', 'Эссе', 'Statement of purpose'], ['rec', 'c', 'Рекомендательные письма', 'Рекомендательные письма'], ['app', 'c', 'Common App и CSS Profile', 'Заявки на программы и гранты'],
    ['off', 'c', 'Ответы и финансирование', 'Ответы и финансирование'], ['visa', 'c', 'Виза и переезд', 'Виза и переезд']
  ] : [
    ['aim', 'a', 'Field, countries, budget', 'Field, programs, funding'], ['list', 'a', 'University list', 'Program list'],
    ['eng', 'b', '', ''], ['res', 'b', 'Research project', 'Research record'], ['test', 'b', 'SAT or ACT, if required', 'GRE, if required'],
    ['ess', 'c', 'Essays', 'Statement of purpose'], ['rec', 'c', 'Recommendation letters', 'Recommendation letters'], ['app', 'c', 'Common App and CSS Profile', 'Program and scholarship forms'],
    ['off', 'c', 'Offers and funding', 'Offers and funding'], ['visa', 'c', 'Visa and the move', 'Visa and the move']
  ];
  var base = RU ? '/ru' : '';
  function link(id, ba, us) {
    var T = {
      aim: ['Admissions consultation', '/shop/admissions/'],
      eng: [RU ? 'Занятия по IELTS' : 'IELTS lessons', '/shop/ielts/'],
      res: ba ? [RU ? 'Статья: исследования в школе' : 'Guide: research in high school', '/blog/2026/research-in-high-school/'] : [RU ? 'Статья: исследования в университете' : 'Guide: research as an undergraduate', '/blog/2026/research-as-an-undergraduate/'],
      ess: ba && us ? ['Essay Toolkit', '/shop/essay-toolkit/'] : ['Essay review', '/shop/admissions/'],
      rec: ba && us ? ['Recommendation Letter Toolkit', '/shop/recommendation-letter-toolkit/'] : null,
      app: ba && us ? ['Common App and CSS Profile Guide', '/shop/common-app-css-profile-guide-' + (RU ? 'kazakhstan/' : 'international/')] : ['Application set review', '/shop/admissions/'],
      visa: [RU ? 'Менторство по поступлению' : 'Admissions mentorship', '/shop/admissions/']
    };
    return T[id];
  }
  var el = {};
  ROWS.forEach(function (r) {
    var row = document.createElement('div');
    row.className = 'row'; row.dataset.id = r[0];
    row.innerHTML = '<div class="lab"><h3></h3><p></p><a></a></div><div class="track"><i></i></div>';
    document.querySelector('[data-stage="' + r[1] + '"]').appendChild(row);
    el[r[0]] = { row: row, h: row.querySelector('h3'), w: row.querySelector('p'), a: row.querySelector('a'), bar: row.querySelector('i') };
  });

  var first = today.getFullYear();
  while (d(first, 1, 13) <= today) first++;
  for (var y = first; y < first + 4; y++) $('year').add(new Option(y, y));
  $('year').value = (d(first, 1, 1) - today) / WEEK > 40 ? first : first + 1;

  var plan;
  function compute() {
    var ba = $('degree').value === 'ba', us = $('where').value === 'us', R = ROUTES[$('degree').value + '-' + $('where').value];
    var Y = +$('year').value, P = Y - 1, hpw = +$('hours').value;
    var need = Math.max(0, (+$('band').value >= 7 ? 800 : 600) - +$('now').value);
    var ready = add(today, need / hpw * 7 + 35);
    var early = d(P, R[0][0], R[0][1]), close = d(R[1][0] === 1 ? Y : P, R[1][0], R[1][1]);
    var fit = function (a, b) { return b > today ? [max(a, today), b] : [today, max(close, add(today, 7))]; };
    var t = {
      aim: [today, min(add(today, 42), max(close, add(today, 7)))],
      list: fit(d(P, 3, 1), d(P, 8, 1)),
      eng: [today, ready],
      res: [add(today, 28), min(add(today, 393), d(P, 8, 1))],
      ess: ba ? fit(d(P, 6, 1), us ? d(P, 10, 25) : d(P, 10, 10)) : fit(d(P, 7, 1), us ? d(P, 11, 25) : d(P, 11, 30)),
      rec: fit(d(P, 9, 1), add(early, -7)),
      app: fit(ba && us ? d(P, 8, 1) : d(P, 9, 1), close),
      off: ba ? (us ? [d(P, 12, 15), d(Y, 5, 1)] : [d(Y, 1, 14), d(Y, 6, 5)]) : (us ? [d(Y, 1, 15), d(Y, 4, 15)] : [d(Y, 2, 1), d(Y, 7, 8)]),
      visa: us ? [d(Y, 5, 1), d(Y, 8, 20)] : [d(Y, ba ? 6 : 7, ba ? 5 : 8), d(Y, 9, 20)]
    };
    if (us) t.test = fit(d(P, 5, 1), d(P, 10, 5));
    if (t.res[1] - t.res[0] < 120 * DAY) delete t.res;
    if (t.off[0] < today) t.off[0] = today;
    return { ba: ba, us: us, R: R, Y: Y, hpw: hpw, need: need, ready: ready, early: early, close: close, t: t, band: $('band').selectedOptions[0].text, from: d(today.getFullYear(), today.getMonth() + 1, 1), to: d(Y, 10, 1) };
  }

  // The readout under the form: IELTS date, deadlines, time to spare.
  var short = function (t) { return RU ? t.getDate() + ' ' + S[t.getMonth()] + ' ' + t.getFullYear() : S[t.getMonth()] + ' ' + t.getDate() + ', ' + t.getFullYear(); };
  function verdict(p) {
    var fix = null, late = p.ready > p.close, past = p.close <= today;
    var cells = [['IELTS ' + p.band, short(p.ready)]];
    if (p.early > today) cells.push([p.R[2][0], short(p.early)]);
    cells.push([p.R[2][1], short(p.close)]);
    if (!past) cells.push([late ? (RU ? 'Не хватает' : 'Late by') : (RU ? 'Запас' : 'Time to spare'), +p.ready === +p.close ? (RU ? '0 дней' : '0 days') : late ? gap(p.close, p.ready) : gap(p.ready, p.close)]);
    if (late || past) {
      var room = (p.close - today) / WEEK - 5, h = room > 0 ? Math.ceil(p.need / room) : 99;
      fix = !past && p.need && h <= 25 ? [RU ? 'Заниматься ' + hoursText(h) : 'Study ' + hoursText(h), 'hours', h] : [RU ? 'Перенести на осень ' + (p.Y + 1) : 'Move to fall ' + (p.Y + 1), 'year', p.Y + 1];
      if (fix[1] === 'year' && !$('year').querySelector('option[value="' + fix[2] + '"]')) fix = null;
    }
    var box = $('read'); box.textContent = '';
    cells.forEach(function (c, i) {
      var d1 = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd');
      a.textContent = c[0]; b.textContent = c[1]; if (late && i === cells.length - 1) d1.className = 'late';
      d1.append(a, b); box.appendChild(d1);
    });
    $('fix').hidden = !fix;
    if (fix) { $('fix').textContent = fix[0]; $('fix').onclick = function () { $(fix[1]).value = fix[2]; draw(); $(fix[1]).focus(); }; }
    return cells.map(function (c) { return c[0] + ': ' + c[1]; }).join('\n');
  }

  function place(box, list) {
    box.textContent = '';
    list.forEach(function (i) {
      var s = document.createElement('span'), e = document.createElement(i[3] || 'em');
      e.textContent = i[1]; if (i[2]) s.className = i[2];
      s.style.setProperty('--x', i[0] / 100); s.appendChild(e); box.appendChild(s);
    });
  }
  // A deadline label moves to the left of its line when the chart has no room on the right.
  function fitLabels() {
    var box = $('chart').getBoundingClientRect(), q = function (c) { return $('lines').querySelector('.' + c); }, c = q('close'), e = q('early');
    // A label that does not fit loses its date. The date is also above the chart.
    var cut = function (s, out) {
      var m = s.firstChild, t = s.dataset.t || (s.dataset.t = m.textContent);
      m.textContent = t; if (out(m.getBoundingClientRect())) m.textContent = t.split(',')[0];
      return out(m.getBoundingClientRect());
    };
    if (c) { c.classList.remove('flip'); if (cut(c, function (r) { return r.right > box.right; })) c.classList.add('flip'); }
    if (e) {
      e.classList.remove('bare');
      cut(e, function (r) { return r.left < box.left; });
      if ((c && c.classList.contains('flip')) || e.firstChild.getBoundingClientRect().left < box.left) e.classList.add('bare');
    }
  }
  window.addEventListener('resize', fitLabels);
  function draw() {
    var p = plan = compute(), end = max(p.to, add(p.ready, 21)), span = end - p.from;
    var x = function (t) { return Math.max(0, Math.min(100, (t - p.from) / span * 100)); };
    $('hoursOut').textContent = hoursText(p.hpw);
    p.text = verdict(p);
    ROWS.forEach(function (r) {
      var e = el[r[0]], t = p.t[r[0]], k = link(r[0], p.ba, p.us);
      e.row.hidden = !t; if (!t) return;
      e.bar.style.setProperty('--l', x(t[0]) + '%');
      e.bar.style.setProperty('--w', Math.max(0.8, x(t[1]) - x(t[0])) + '%');
      e.h.textContent = r[p.ba ? 2 : 3];
      e.w.textContent = range(t[0], t[1]);
      e.a.hidden = !k; if (k) { e.a.textContent = k[0]; e.a.href = base + k[1]; }
    });
    el.eng.h.textContent = (RU ? 'Английский до IELTS ' : 'English to IELTS ') + p.band;
    el.eng.w.innerHTML = (p.need ? '<span>' + count(p.need, 'study hour', ['час', 'часа', 'часов']) + ', </span>' : '') + (RU ? 'до ' : 'to ') + mon(p.ready);
    el.eng.row.classList.toggle('late', p.ready > p.close);
    if (p.ba && !p.us) {
      el.app.h.textContent = RU ? 'Заявка UCAS' : 'UCAS application';
      el.ess.h.textContent = 'Personal statement';
      el.rec.h.textContent = RU ? 'Рекомендация от школы' : 'School reference';
    }
    var lines = [[x(today), RU ? 'Сегодня' : 'Today', 'now']];
    if (p.early > today) lines.push([x(p.early), p.R[3][0], 'early']);
    if (p.close > today) lines.push([x(p.close), p.R[3][1], 'close']);
    place($('lines'), lines);
    $('chart').style.setProperty('--c', p.close > today ? x(p.close) / 100 : -9);
    $('chart').style.setProperty('--e', p.early > today ? x(p.early) / 100 : -9);
    $('chart').style.setProperty('--b', (p.early > today ? x(p.early) : x(today)) / 100);
    fitLabels();
    var ticks = [], step = span / DAY > 900 ? 6 : 3;
    for (var t = new Date(p.from); t < end; t = d(t.getFullYear(), t.getMonth() + 2, 1)) if (t.getMonth() % step === 0) ticks.push([x(t), t.getMonth() ? S[t.getMonth()] : '' + t.getFullYear(), '', t.getMonth() ? 'em' : 'b']);
    place($('axis'), ticks);
    $('send').href = TG + '?text=' + encodeURIComponent(summary(false));
  }

  function summary(long) {
    var p = plan, v = function (id) { return $(id).selectedOptions[0].text; };
    var s = (RU ? ['План поступления', 'Степень: ' + v('degree'), 'Страна: ' + v('where'), 'Начало: осень ' + p.Y, 'Английский сейчас: ' + v('now'), 'Занятия: ' + hoursText(p.hpw)]
      : ['Application plan', 'Degree: ' + v('degree'), 'Country: ' + v('where'), 'Start: fall ' + p.Y, 'English now: ' + v('now'), 'Study time: ' + hoursText(p.hpw)]).concat(p.text);
    if (long) s = s.concat('', ROWS.filter(function (r) { return p.t[r[0]]; }).map(function (r) { return el[r[0]].h.textContent + ': ' + full(p.t[r[0]][0]) + ' - ' + full(p.t[r[0]][1]); }));
    return s.join('\n');
  }
  function flash(b, text) { var old = b.dataset.t || (b.dataset.t = b.textContent); b.textContent = text; clearTimeout(b.timer); b.timer = setTimeout(function () { b.textContent = old; }, 2200); }
  $('copy').addEventListener('click', function () {
    var b = this;
    navigator.clipboard.writeText(summary(true)).then(function () { flash(b, RU ? 'Скопировано' : 'Copied'); }, function () { flash(b, RU ? 'Не удалось скопировать' : 'Copying was blocked'); });
  });
  $('ics').addEventListener('click', function () {
    var p = plan, z = function (t) { return '' + t.getFullYear() + ('0' + (t.getMonth() + 1)).slice(-2) + ('0' + t.getDate()).slice(-2); };
    var stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), ev = [[p.ready, 'IELTS ' + p.band]];
    if (p.early > today) ev.push([p.early, p.R[3][0]]);
    if (p.close > today) ev.push([p.close, p.R[3][1]]);
    ROWS.forEach(function (r) { var t = p.t[r[0]]; if (t && t[0] > today) ev.push([t[0], (RU ? 'Начать: ' : 'Start: ') + el[r[0]].h.textContent]); });
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AB C//Planner//EN'];
    ev.forEach(function (e, i) { out.push('BEGIN:VEVENT', 'UID:abc-' + z(e[0]) + '-' + i + '@aminabaktiyarova.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + z(e[0]), 'DTEND;VALUE=DATE:' + z(add(e[0], 1)), 'SUMMARY:' + e[1].replace(/([,;])/g, '\\$1'), 'END:VEVENT'); });
    out.push('END:VCALENDAR');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([out.join('\r\n') + '\r\n'], { type: 'text/calendar' }));
    a.download = 'application-plan-' + p.Y + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    flash(this, RU ? 'Файл сохранен' : 'Calendar file saved');
  });
  $('ask').addEventListener('input', draw);
  $('ask').addEventListener('submit', function (e) { e.preventDefault(); });
  draw();
})();
