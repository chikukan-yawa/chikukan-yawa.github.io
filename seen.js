/* 見た回の印（2026年12月4日（金）本人の指示）。印はこの端末のブラウザだけに残る（名前も登録も要らない） */
(function () {
  var KEY = 'chikukan_seen';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var seen = load();
  function keyOf(href) { var m = (href || '').match(/\/((?:ep\d+|shunju[\w-]*|special-[\w-]+))\.html/); return m ? m[1] : null; }
  // 一覧のカードに「見た」の印
  function mark() {
    document.querySelectorAll('a.card').forEach(function (a) {
      var k = keyOf(a.getAttribute('href'));
      var th = a.querySelector('.th');
      if (!k || !th) return;
      var b = th.querySelector('.seenmark');
      if (seen[k] && !b) { b = document.createElement('span'); b.className = 'seenmark'; b.textContent = '✓ 見た'; th.appendChild(b); }
      if (!seen[k] && b) b.remove();
    });
    var total = document.querySelectorAll('[data-allkeys]');
    total.forEach(function (el) {
      var keys = el.getAttribute('data-allkeys').split(',');
      var n = keys.filter(function (k) { return seen[k]; }).length;
      el.querySelector('.n').textContent = n;
      el.querySelector('.bar i').style.width = (keys.length ? Math.round(n * 100 / keys.length) : 0) + '%';
      el.style.display = n ? '' : 'none';
    });
  }
  // 各回のページの「見た」ボタン
  var btn = document.querySelector('[data-seen]');
  if (btn) {
    var k = btn.getAttribute('data-seen');
    function paint() { btn.textContent = seen[k] ? '✓ 見た（押すと取り消し）' : 'この回を見たら押す'; btn.className = 'seenbtn' + (seen[k] ? ' on' : ''); }
    btn.addEventListener('click', function () { if (seen[k]) delete seen[k]; else seen[k] = Date.now(); save(seen); paint(); });
    paint();
  }
  mark();
})();
/* 公開の時刻を過ぎた「近日公開」を、見ている人の時計で公開済みに切り替える（2026年12月14日（月）本人「すでに出ているのに近日公開で残っているのはとても気になる」。Mac を常に動かしていないので、作り直しを待たずにページの側で切り替える） */
(function () {
  var now = Date.now();
  var ng = document.getElementById('newgrid');
  document.querySelectorAll('a.card.soon[data-at]').forEach(function (a) {
    var t = Date.parse(a.getAttribute('data-at'));
    if (!(t <= now)) return;
    var b = a.querySelector('.badge'); if (b) b.remove();
    a.classList.remove('soon');
    var grid = a.parentNode;
    var to = (/^\/shunju/.test(a.getAttribute('href')) && document.getElementById('newgrid-s')) || ng; if (to) to.insertBefore(a, to.firstChild);
    if (grid && !grid.querySelector('a.card')) { var sec = grid.closest('section') || grid; var h = grid.previousElementSibling; sec === grid && h ? (h.style.display = 'none', grid.style.display = 'none') : (sec.style.display = 'none'); }
  });
  document.querySelectorAll('.soonnote[data-at]').forEach(function (el) { if (Date.parse(el.getAttribute('data-at')) <= now) el.remove(); });
})();
