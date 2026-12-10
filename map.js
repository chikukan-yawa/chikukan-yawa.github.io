fetch('/places.json').then(function (r) { return r.json(); }).then(function (P) {
  var m = L.map('map', { scrollWheelZoom: false }).setView([32.0, 111.0], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 9, attribution: '&copy; OpenStreetMap contributors' }).addTo(m);
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  P.forEach(function (p) {
    L.circleMarker([p.lat, p.lon], { radius: 7 + Math.min(p.eps.length, 5) * 1.5, color: '#9c2f1f', weight: 2, fillColor: '#b8893b', fillOpacity: .85 })
      .addTo(m)
      .bindTooltip(esc(p.n), { direction: 'top', offset: [0, -6] })
      .bindPopup('<b><a href="' + p.u + '">' + esc(p.n) + '</a></b><br><span style="color:#777">今の' + esc(p.now) + '</span><br>' +
        p.eps.map(function (e) { return '<a href="' + e[0] + '">' + esc(e[1]) + '</a>'; }).join('<br>'));
  });
});
