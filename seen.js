/* 見た回の印（2026年12月4日（金）本人の指示）。印はこの端末のブラウザだけに残る（名前も登録も要らない） */
(function () {
  var KEY = 'chikukan_seen';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var seen = load();
  function keyOf(href) { var m = (href || '').match(/\/((?:ep\d+|special-[\w-]+))\.html/); return m ? m[1] : null; }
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
