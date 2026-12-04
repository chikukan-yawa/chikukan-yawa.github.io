/* トップの「今日の一簡」（日本時間の日付で、毎日入れ替わる） */
(function () {
  var box = document.getElementById('ikkan');
  if (!box) return;
  fetch('/ikkan.json').then(function (r) { return r.json(); }).then(function (all) {
    if (!all.length) return;
    var day = Math.floor((Date.now() + 9 * 3600e3) / 86400e3);
    var x = all[day % all.length];
    var d = document.createElement('div');
    d.textContent = x.t; var t = d.innerHTML; d.textContent = x.src; var s = d.innerHTML; d.textContent = x.ep; var e = d.innerHTML;
    box.innerHTML = '<div class="ikh">今日の一簡</div><div class="ik">' + t + '</div><div class="src">' + s + '</div>' +
      '<div class="src">どんな場面の言葉か → <a href="' + x.url + '">' + e + '</a>　<a href="/ikkan.html">一簡をすべて見る</a></div>';
    box.style.display = '';
  });
})();
