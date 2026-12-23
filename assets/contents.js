// Long texts: a list of the sections beside the text on wide screens, and
// tables that scroll sideways on phones.
(function () {
  var text = document.querySelector('.prose');
  if (!text) return;
  text.querySelectorAll('table').forEach(function (t) {
    var box = document.createElement('div');
    box.className = 'scroll'; box.tabIndex = 0;
    t.replaceWith(box); box.appendChild(t);
  });
  var heads = [].slice.call(text.querySelectorAll('h2'));
  if (heads.length < 3) return;
  var ru = document.documentElement.lang === 'ru', nav = document.createElement('nav');
  nav.className = 'toc'; nav.setAttribute('aria-label', ru ? 'Содержание' : 'Contents');
  var links = heads.map(function (h, i) {
    if (!h.id) h.id = 'section-' + (i + 1);
    var a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent; nav.appendChild(a);
    return a;
  });
  text.parentNode.insertBefore(nav, text);
  function mark() {
    var now = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < window.innerHeight * 0.3) now = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === now); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();
