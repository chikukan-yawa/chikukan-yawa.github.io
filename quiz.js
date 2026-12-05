/* 「本当か、作り話か」クイズ（2026年12月4日（金）本人の指示）。問題は /quiz.json（小説と正史の違いの一覧から作る） */
(function () {
  var box = document.getElementById('quiz');
  if (!box) return;
  var LABEL = { 'なかった': '正史の本文に無い', 'あった': '正史にある', '分かれる': '書き方が分かれる' };
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  fetch('/quiz.json').then(function (r) { return r.json(); }).then(function (all) {
    var qs, i, score;
    function start() {
      var want = (location.hash.match(/q=([0-9a-f]+)/) || [])[1]; var first = want ? all.filter(function (x) { return x.id === want; }) : []; qs = first.concat(all.filter(function (x) { return first.indexOf(x) < 0; }).sort(function () { return Math.random() - .5; })).slice(0, Math.min(10, all.length)); if (want) history.replaceState(null, '', location.pathname);
      i = 0; score = 0; show();
    }
    function show() {
      if (i >= qs.length) return end();
      var q = qs[i];
      box.innerHTML = '<div class="qno">第' + (i + 1) + '問 ／ ' + qs.length + '問</div>' +
        '<div class="qq">' + esc(q.q) + '</div><p class="lead">この話は、正史（陳寿の『三国志』の本文）に書かれている？</p>' +
        '<div class="qa">' + ['なかった', 'あった', '分かれる'].map(function (k) { return '<button data-k="' + k + '">' + LABEL[k] + '</button>'; }).join('') + '</div>';
      box.querySelectorAll('.qa button').forEach(function (b) { b.onclick = function () { answer(b.getAttribute('data-k')); }; });
    }
    function answer(k) {
      var q = qs[i], ok = k === q.k;
      if (ok) score++;
      box.innerHTML = '<div class="qno">第' + (i + 1) + '問 ／ ' + qs.length + '問</div><div class="qq">' + esc(q.q) + '</div>' +
        '<div class="qr ' + (ok ? 'ok' : 'ng') + '">' + (ok ? '正解！' : '残念！') + '　答えは「' + LABEL[q.k] + '」</div>' +
        '<p>' + esc(q.a) + '</p><p class="src">→ <a href="' + q.url + '">' + esc(q.ep) + '</a> でくわしく</p>' +
        '<p><button class="next">' + (i + 1 < qs.length ? '次の問題へ' : '結果を見る') + '</button></p>';
      box.querySelector('.next').onclick = function () { i++; show(); };
    }
    function end() {
      var msg = score === qs.length ? '全問正解！ 正史の達人です。' : score >= qs.length * .7 ? 'かなりの三国志通です。' : score >= qs.length * .4 ? 'なかなかです。気になった回を見てみてください。' : '小説の三国志が身についている証拠かもしれません。';
      var text = '三国志「本当か、作り話か」クイズで ' + qs.length + '問中' + score + '問正解でした。' + msg;
      box.innerHTML = '<div class="qq">' + qs.length + '問中 ' + score + '問正解</div><p>' + esc(msg) + '</p>' +
        '<p><button class="again">もう一度（問題が変わります）</button> <a class="ghost" target="_blank" rel="noopener" href="https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent('https://chikukan-yawa.github.io/quiz.html') + '">結果を X で知らせる</a></p>' +
        '';
      box.querySelector('.again').onclick = start;
    }
    start();
  });
})();
