// Haritada gezen gizemli tüccar, 8 bit çizim (Dünya ve içerik). nesne8.js'ten sonra, game.js'ten önce yüklenir.
// TUCCAR8.ciz(c, e, t): yerdeki figür, (e.x, e.y) ayak noktası. TUCCAR8.isaret(c, e, x, y, a): ekran kenarı işareti.
window.TUCCAR8 = (() => {
  const { P, D, E, H, K, yer } = PARCA, S = PARCA.R, { buf, on, outline, map, rect, px, bay, put } = PX, B = NESNE8.B, R = Math.round, F = Math.floor, PI = Math.PI;
  const b_ = (w, h, f) => on(buf(w, h), f), kare = (t, n, hz) => ((F(t * hz) % n) + n) % n;
  // kukuletalı figür, sırtında yük, elinde sarı fener: 34×36, iki kare (nefes ve alev)
  const FIG = [0, 1].map(f => outline(b_(34, 36, () => {
    K(() => { P([[2, 34], [0, 20], [4, 12], [11, 12], [15, 20], [14, 34]], x => x < 3 ? 'o' : x > 11 ? 'm' : 'M'); D(3, 8, 9, 4, (x, y) => y < 9.4 ? 'y' : 'o'); D(1, 21, 13, 2, 'o'); D(3, 26, 4, 5, 'y'); });
    K(() => P([[9, 36], [10, 21 + f], [14, 14 + f], [21, 14 + f], [25, 21 + f], [26, 36]], x => x < 12 ? 'u' : x > 21 ? 'n' : 't'));
    K(() => { P([[10, 17 + f], [10, 9 + f], [14, 3 + f], [19, 1 + f], [24, 5 + f], [26, 11 + f], [25, 17 + f], [18, 19 + f]], (x, y) => x < 12 || y < 4 + f ? 'u' : x > 23 ? 'n' : 't'); E(19.5, 11.5 + f, 5, 5.5, 'k'); });
    rect(17, 11 + f, 2, 2, 'q'); rect(22, 11 + f, 2, 2, 'q');
    S([[23, 23 + f], [28, 19], [29, 13]], 2, 'o', 1); D(27, 12, 6, 1, 'S'); K(() => { D(27, 14, 6, 7, 'y'); D(27, 13, 6, 1.4, 'S'); D(27, 20, 6, 1.4, 'S'); }); D(29, 16 - f, 2, 4 + f, 'q');
    D(14, 28, 8, 1.4, 'o'); rect(17, 29, 2, 2, 'y');
  })));
  // fenerin yere vuran ışığı: seyrek nokta, iki kare
  const ISIK = [0, 1].map(f => b_(61, 27, () => { for (let y = 0; y < 27; y++) for (let x = 0; x < 61; x++) { const q = Math.hypot((x - 30) / (28 + f * 2), (y - 13) / (12 + f)); if (q < 1 && bay(x, y) + .5 < (1 - q) * .75) px(x, y, q < .4 ? 'y' : 'M'); } }));
  // kenar işareti: harita eşyalarınınkinden büyük (21 px) ve çift çerçeveli, içinde fener
  const FENER = map(`
...yy...
..y..y..
.SSSSSS.
.yyqqyy.
.yqwwqy.
.yqwwqy.
.yyqqyy.
.SSSSSS.
..SSSS..`);
  const ISA = {}; const isaretB = r => ISA[r] ||= b_(21, 21, () => { E(10.5, 10.5, 10.5, 10.5, 'k'); E(10.5, 10.5, 9.5, 9.5, r); E(10.5, 10.5, 8, 8, 'k'); E(10.5, 10.5, 7.2, 7.2, 'n'); put(FENER, 7, 6); });
  const UC = {}; const ucB = (i, r) => UC[i + r] ||= b_(37, 37, () => { const a = i / 16 * 2 * PI, X = 18.5, ca = Math.cos(a), sa = Math.sin(a), q = (u, v) => [X + ca * u - sa * v, X + sa * u + ca * v]; P([q(18, 0), q(10, -6.4), q(10, 6.4)], 'k'); P([q(16, 0), q(11, -4.2), q(11, 4.2)], r); });
  const yazi = (c, s, x, y, dy, col) => { const m = c.getTransform(); P8.duz(c, () => GOSTERGE8.yaz(c, s, R(m.a * x + m.e), R(m.d * y + m.f) + dy, col, { al: 'c' })); };
  const AZ = 10; // son saniyeler: süre kırmızıya döner
  function ciz(c, e, t) {
    const f = kare(t, 2, 2), V = OLAY.VERI.olay.tuccar.harita;
    NESNE8.bas(c, ISIK[f], e.x, e.y, 0, 0, 30, 13); FG8.halka(c, e.x, e.y, V.yakin, 'y', 1); FG8.golge(c, e.x, e.y, 13);
    if (e.t < 3 && kare(t, 2, 6)) return; // gitmeden önce yanıp söner
    NESNE8.bas(c, FIG[f], e.x, e.y, 0, 2, 19); yazi(c, 'Tüccar', e.x, e.y, -46, 'y'); FG8.cubuk(c, e.x, e.y, 20, e.t / V.kalma, e.t < AZ ? 'e' : 'y', 6);
  }
  function isaret(c, e, x, y, a) { x -= Math.cos(a) * 9; y -= Math.sin(a) * 9; /* yön ucu ekranda kalsın */ const r = e.t < AZ ? 'e' : 'y'; NESNE8.bas(c, ucB(((R(a / (2 * PI) * 16) % 16) + 16) % 16, r), x, y, 0, 0, 18, 18); NESNE8.bas(c, isaretB(r), x, y, 0, 0, 10, 10); yazi(c, Math.ceil(e.t) + ' sn', x, y, 13, r === 'e' ? 'e' : 'w'); }
  return { ciz, isaret, FIG };
})();
