// Sekiz yeni karakterin savaş figürü. kaynak/uret.py üretir.
(() => {
  const { map, outline, buf, on, px, rect, line, poly, ell, put } = PX, F = FIGUR8, R = Math.round;
  const TW = 84, TH = 58, OX = 30, OY = 52;
  // boşlukları kırp, ayak noktasını taşı
  const kirp = (b, ax, ay) => { let x0 = b.w, y0 = b.h, x1 = 0, y1 = 0; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (b.d[y * b.w + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const o = buf(x1 - x0 + 1, y1 - y0 + 1); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) o.d[y * o.w + x] = b.d[(y + y0) * b.w + x + x0]; o.ax = ax - x0; o.ay = ay - y0; return o; };
  F.kirp = kirp;
  // yerel çizim: (0,0) ayak noktası, yukarı eksi
  let DX = 0, DY = 0, BOY = 0; // BOY: bacaklı karakterlerde bacak uzaması
  const X = x => OX + DX + x, Y = y => OY + DY + y;
  const r = (x, y, w, h, c) => rect(X(x), Y(y), w, h, c), l = (a, b, c, d, k, t) => line(X(a), Y(b), X(c), Y(d), k, t), p = (q, c) => poly(q.map(([a, b]) => [X(a), Y(b)]), typeof c === 'function' ? (x, y) => c(x - OX - DX, y - OY - DY) : c), e = (x, y, a, b, c) => ell(X(x), Y(y), a, b, c), n = (x, y, c) => px(X(x), Y(y), c);
  const kat = f => put(outline(on(buf(TW, TH), f)), -1, -1);
  // açılı parça: u ileri, v yana
  const yon = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a), f = (u, v, k) => n(R(x + c * u - s * v), R(y + s * u + c * v), k); f.b = (u0, u1, v0, v1, k) => { for (let u = u0; u <= u1; u += .5) for (let v = v0; v <= v1; v += .5) f(u, v, typeof k === 'function' ? k(u, v) : k); }; return f; };
  const U = Math.PI / 180;

  /* pozlar: b gövde inişi, a eğilme (px), bacak evresi, el, silah açısı, s savurma izi */
  const POZ = {
    vur: { bekle: [{ el: [7, -12], ac: -62 }, { b: 1, el: [7, -12], ac: -62 }], el: [6, -12], ac: -58, saldir: [{ a: -1, el: [-3, -23], ac: -140, g: 1 }, { a: 2, b: 1, el: [10, -17], ac: -8, g: 2, iz: 1 }, { a: 2, b: 1, el: [8, -9], ac: 42, g: 2, iz: .5 }], vurul: { a: -2, b: 1, el: [5, -9], ac: 20 } },
    asa: { bekle: [{ el: [8, -13], ac: -90 }, { b: 1, el: [8, -13], ac: -90 }], el: [8, -13], ac: -84, saldir: [{ a: -1, el: [5, -17], ac: -100, g: 1 }, { a: 1, el: [10, -18], ac: -70, g: 2, iz: 1 }, { a: 1, el: [9, -15], ac: -80, g: 1, iz: .5 }], vurul: { a: -2, b: 1, el: [6, -11], ac: -115 } },
    durt: { bekle: [{ el: [7, -13], ac: -80 }, { b: 1, el: [7, -13], ac: -80 }], el: [7, -13], ac: -72, saldir: [{ a: -2, el: [0, -14], ac: -4, g: 1 }, { a: 3, b: 1, el: [9, -14], ac: 0, g: 2, iz: 1 }, { a: 1, el: [5, -14], ac: -6, g: 2, iz: .5 }], vurul: { a: -2, b: 1, el: [5, -11], ac: -50 } },
    el: { bekle: [{ el: [7, -11], ac: 0 }, { b: 1, el: [7, -11], ac: 0 }], el: [7, -12], ac: 0, saldir: [{ a: -1, el: [2, -19], ac: -40, g: 1 }, { a: 2, b: 1, el: [11, -16], ac: 0, g: 2, iz: 1 }, { a: 1, el: [9, -13], ac: 10, g: 2, iz: .5 }], vurul: { a: -2, b: 1, el: [5, -9], ac: 30 } }
  };

  /* bacaklar: evre 0-3 yürüyüş, null duruş, 'g' geniş duruş */
  const bacak = (ev, k, bot, b) => { DY += BOY; const P = ev === null ? [[-3, 0, -3], [3, 0, 3]] : ev === 'g' ? [[-4, 0, -6], [3, 0, 6]] : [[[-3, -1, -6], [3, 0, 6]], [[-2, 0, -2], [2, -3, 0]], [[-3, 0, 6], [3, -1, -6]], [[-2, -3, 0], [2, 0, 1]]][ev]; P.forEach(([hx, up, fx], i) => kat(() => { const kx = R((hx + fx) / 2 + (fx > 0 ? 1 : 0)), c = i ? k[1] : k[0]; l(hx - DX * .5, -10 - BOY, kx, -6 - (BOY >> 1) + (up >> 1), c, 3); l(kx, -6 - (BOY >> 1) + (up >> 1), fx, -2 + up, c, 3); r(fx - 2, -4 + up, 4, 3, bot[1]); r(fx - 2, -2 + up, 6, 2, bot[0]); r(fx - 2, -4 + up, 1, 3, bot[2] || bot[1]); })); DY -= BOY; };
  // zırhlı/ceketli gövde [koyu, orta, açık]
  const govde = (k, kemer = ['M', 'y']) => kat(() => { p([[-6, -20], [5, -20], [6, -16], [5, -8], [-5, -8], [-6, -14]], (x, y) => x < -3 ? k[2] : x < 2 ? k[1] : k[0]); r(-5, -10, 10, 2, kemer[0]); r(0, -10, 2, 2, kemer[1]); });
  // cüppe: etek evreyle salınır, altından ayak ucu görünür
  const cuppe = (k, ev, bot = 'm', g = 0) => { const s = ev === null || ev === 'g' ? 0 : [2, 0, -2, 0][ev], f = ev === null || ev === 'g' ? [-4, 3] : [[-5, 6], [-1, 2], [-6, 5], [-2, 1]][ev]; kat(() => { for (const x of f) r(x - 1, -2, 5, 2, bot); }); kat(() => { p([[-6 - g, -20], [5 + g, -20], [6 + g, -13], [8 + g, -5], [9 + g, -2], [6, -1], [3 + s, -2], [0, -1], [-4 + s, -2], [-8 - g, -1], [-10 - g - (s > 0 ? 1 : 0), -3], [-8 - g, -9], [-6 - g, -14]], (x, y) => x < -4 - (y + 20) / 7 ? k[2] : x < 2 + (y + 20) / 6 ? k[1] : k[0]); l(-3, -12, -5 + (s >> 1), -3, k[0]); l(2, -11, 3 + (s >> 1), -3, k[0]); }); };
  // sırttan dökülen pelerin
  const pelerin = (k, ev, u = 0) => { const s = ev === null ? 0 : ev === 'g' ? 3 : [3, 2, 3, 1][ev]; kat(() => { p([[-4, -21], [3, -21], [0, -10], [-3 - s, -3 - u], [-7 - s * 2, -4 - u], [-10 - s * 2, -6 - u], [-9 - s, -13], [-7, -18]], (x, y) => x < -7 - (y + 20) / 6 ? k[2] : x < -3 ? k[1] : k[0]); }); };
  const omuz = (k, y = -18) => { kat(() => { e(-5, y, 3.6, 3.2, (x, Y, a, b) => a + b < -.3 ? k[2] : k[1]); }); };
  const omuzOn = (k, y = -18) => kat(() => e(5, y, 3.6, 3.2, (x, Y, a, b) => a + b < 0 ? k[2] : k[1]));
  const kol = (q, k, eld) => kat(() => { const [hx, hy] = q.el, sx = 3, sy = -17, mx = R((sx + hx) / 2 - 1), my = R((sy + hy) / 2 + 2); l(sx, sy, mx, my, k[1], 3); l(mx, my, hx, hy, k[1], 3); l(sx - 1, sy - 1, mx - 1, my - 1, k[2]); r(hx - 1, hy - 1, 3, 3, eld); });
  const kolArka = (x, y, k, eld) => kat(() => { l(-4, -17, R((x - 4) / 2) - 1, R((y - 17) / 2) + 1, k[0], 3); l(R((x - 4) / 2) - 1, R((y - 17) / 2) + 1, x, y, k[0], 3); r(x - 1, y - 1, 3, 3, eld); });
  const bas = (s, dx = 0, dy = 0) => { const m = typeof s === 'string' ? (BAS[s] || (BAS[s] = map(s))) : s; kat(() => put(m, X(-7 + dx), Y(-19 - m.h + 1 + dy))); }; const BAS = {};
  // savurma izi
  const iz = (cx, cy, R0, a0, a1, c, c2) => { for (let a = a0; a <= a1; a += .02) { const t = (a - a0) / (a1 - a0); for (let q = 0; q < 1 + t * 3; q++) n(R(cx + Math.cos(a) * (R0 - q)), R(cy + Math.sin(a) * (R0 - q)), q < 1 ? c : c2); } };
  const H = {};
  const evr = (q, ev) => typeof ev === 'number' ? ev : q.b || 0;

  H.muhur = { poz: 'vur', ciz(q, ev) {
    cuppe(['m', 'δ', 'α'], ev, 'm'); r(-7, -10, 13, 2, 'M'); r(0, -10, 2, 2, 'y'); for (const x of [-6, -2, 4]) { r(x, -8, 2, 5, 'w'); n(x, -6, 'β'); } l(-5, -19, 0, -12, 'b'); l(4, -19, 0, -12, 'B'); kolArka(-8, -11, ['m', 'δ'], 'b');
    bas(`
.....αα.......
...αααδδδ.....
..αααδδδδδ....
..ααδkkkkkm...
.αααkyyyyykm..
.ααδkwwβwwkm..
.ααδkwβββwkm..
.ααδkkkwkkkm..
.ααδkwβwβwkm..
.ααδkwwβwwkm..
..αδkwβββwkm..
..αδδwwβwbm...
...αδwbwwbm...`, 0, 1);
    // dev damga
    kat(() => { const w = yon(...q.el, q.ac * U); w.b(-5, 9, -.6, .6, 'o'); w.b(9, 11, -4, 4, 'y'); w.b(11, 18, -4.5, 4.5, (u, v) => v < -2 ? 'o' : v < 2 ? 'M' : 'm'); w.b(18, 19.5, -5, 5, u => u > 19 ? 'γ' : 'β'); }); kol(q, ['m', 'δ', 'α'], 'b');
    if (q.iz === 1) for (let a = 0; a < 6.28; a += .12) n(R(20 + Math.cos(a) * 9), R(-6 + Math.sin(a) * 5), a % .5 < .25 ? 'γ' : 'β'); } };

  H.nefes = { boy: 3, poz: 'el', ciz(q, ev) {
    const s = evr(q, ev) & 1; bacak(ev, ['n', 'd'], ['m', '1', 'M']);
    kat(() => { const u = ev === 'g' ? 3 : typeof ev === 'number' ? 2 : 0; p([[-6, -20], [6, -20], [6, -12], [8, -4], [3, -5], [1, -12], [-1, -5], [-9 - u, -3 + s], [-8, -11]], (x, y) => x < -4 - (y + 20) / 6 ? 'α' : x < 2 ? 'δ' : 'm'); }); r(0, -19, 3, 7, '3'); n(1, -17, 'β'); n(2, -15, 'β'); n(1, -14, 'β'); r(-6, -11, 11, 2, 'M'); r(-1, -11, 2, 2, 'y'); kolArka(-8, -10, ['m', 'δ'], '2');
    bas(s ? `
..β...n.......
.βαnnnnnn.....
βαδnnnssnn....
.βαnnnn3322...
βαδnnn333222..
.βαδnnkβ3kβ2..
..βαnn33β322..
.βαδnGGgggSS..
..βαnGwkwkwS..
...βnGβγγβkS..
....ngwkwkS...
.....ggSSS....` : `
β.....n.......
.βαnnnnnn.....
.βαδnnssnn....
βαδnnnn3322...
.βαδnn333222..
βαδnnnkβ3kβ2..
.βαδnn33β322..
..βαnGGgggSS..
.βαδnGwkwkwS..
..β.nGβγγβkS..
....ngwkwkS...
.....ggSSS....`);
    const by = -22; if (q.iz) { const L2 = q.iz === 1 ? 32 : 16; for (let i = 0; i < L2; i++) { const z = i / L2, w = (1 + i * .3) * (z > .72 ? Math.sqrt(Math.max(.05, 1 - ((z - .72) / .28) ** 2)) : 1); for (let v = -w; v <= w; v += 1) { const t = Math.abs(v) / w, sb = (i * 7 + R(v) * 5 + 90) % 5; if (sb === 0 && i > L2 * .6) continue; n(8 + i, R(by + v + i * .15), t < .35 && i < L2 * .7 ? 'γ' : t < .7 ? 'β' : 'α'); } } } else { n(8, by, 'β'); n(9, by - 2 - s, 'α'); }
    kol(q.iz ? { ...q, el: [5, -11] } : q, ['m', 'δ', 'α'], '2'); } };

  H.suret = { boy: 2, poz: 'vur', ciz(q, ev) {
    const s = evr(q, ev); bacak(ev, ['n', 'd'], ['n', 'd', 's']);
    kat(() => { const u = ev === null ? 0 : ev === 'g' ? 3 : [2, 1, 2, 0][ev]; p([[-6, -21], [5, -21], [7, -14], [9, -5], [4, -4], [0, -6], [-4 - u, -3], [-10 - u, -4], [-8, -12]], x => x < -5 ? 'G' : x < 0 ? 'g' : x < 4 ? 'S' : 's'); }); l(-5, -19, 0, -15, 'β'); l(0, -15, 5, -19, 'α'); n(0, -15, 'γ'); for (const [x, y] of [[-11, -5 - s], [-13, -8 - s], [-10, -9], [-14, -12 - s]]) n(x, y, y & 1 ? 'β' : 'α');
    bas(`
.....GG.......
...GGgggS.....
..GggggSSs....
..GggkkkkSs...
.GggkkwwwkSs..
.GgkkqwβwwkS..
.GgkkqwwwwkS..
.GgkkqkwwkkS..
.GgkkwkβwkβS..
.GggkwwwwwkS..
..ggkkwkkwks..
..ggSkkwwks...
...GgSkkks....`, 0, 1);
    kat(() => { const w = yon(...q.el, q.ac * U); w.b(-2, 0, -.4, .4, 'M'); w.b(1, 1.4, -2, 2, 'g'); w.b(1.5, 13, -.6, .6, (u, v) => v < 0 ? 'γ' : 'β'); w(13.5, 0, 'γ'); }); kol(q, ['s', 'S', 'g'], 'b'); if (q.iz === 1) iz(3, -15, 21, -1.6, .1, 'γ', 'α'); } };

  const yildiz = (cx, cy, a, k = 1) => kat(() => { for (let i = 0; i < 4; i++) { const f = yon(cx, cy, a + i * Math.PI / 2); for (let u = 0; u <= 12 * k; u += .5) { const t = u / (12 * k), w = 3.6 * k * (1 - t), o = t * t * 4 * k; for (let v = -w; v <= w; v += .5) f(u, v + o, v < -w * .3 ? 'w' : v < w * .4 ? 'G' : 'g'); } } e(cx + .5, cy + .5, 2.4, 2.4, 'β'); n(cx, cy, 'k'); });
  H.firdondu = { boy: 3, poz: 'el', ciz(q, ev) {
    const s = evr(q, ev) & 1; if (!q.iz) yildiz(-6, -19, .5 + s * .12);
    bacak(ev, ['n', 'd'], ['δ', 'α', 'β']); govde(['n', 'δ', 'α'], ['M', 'q']); l(-5, -18, 4, -11, 'M'); n(-1, -15, 'q'); kolArka(-8, -11, ['n', 'δ'], 'd');
    kat(() => { const u = ev === null ? 0 : 3; p([[-4, -21], [-4, -17], [-10 - u, -17 - s], [-17 - u, -14 + s * 2], [-16 - u, -18 + s], [-10 - u, -20 - s]], (x, y) => y < -18 ? 'γ' : y < -16 ? 'β' : 'α'); });
    bas(`
....ββαα......
...βααααδ.....
..βαδδαααδ....
..βααααδδδ....
.δβkkkkkkkk...
δαβkkkβkkkβ...
.αβkkkkγkkγ...
..βααααδδδ....
..βαδδαααδ....
.γγγβββββαα...
.γββββββαα....`); omuzOn(['S', 'g', 'G']); kol(q, ['n', 'δ', 'α'], 'd'); if (q.iz) { yildiz(q.el[0] + (q.iz === 1 ? 20 : 26), q.el[1], q.iz === 1 ? .2 : .9, .85); for (const d of [-4, 0, 4]) l(q.el[0] + 3, q.el[1] + d, q.el[0] + 9, q.el[1] + d, 'β'); } } };

  H.tomar = { poz: 'el', ciz(q, ev) {
    const s = evr(q, ev) & 1; cuppe(['n', '4', 'δ'], ev, 'n'); kat(() => { r(-2, -19, 5, 16, 'w'); r(2, -19, 1, 16, 'b'); }); l(-1, -12, 1, -14, '4'); l(-1, -11, 1, -13, 'α'); n(1, -10, '4'); n(0, -7, '4'); kolArka(-8, -10, ['n', '4'], 'b');
    kat(() => { r(-12, -22, 23, 5, 'b'); r(-12, -22, 23, 2, 'w'); r(-12, -18, 23, 1, 'B'); for (const x of [-10, 7]) { r(x, -22, 2, 5, 'α'); } r(-14, -21, 2, 3, 'o'); r(11, -21, 2, 3, 'M'); });
    bas(`
......β.......
....βαα.......
..ββαααααδ....
.βααβαααδδδ...
βαααααααδδδδ..
βyyααααααyyδ..
αykwkwkwkykδ..
αkkkkkkkkkkδ..
δαkkkβkkβkδ4..
.δkkkγkkγkδ4..
.αδkkkkkkδ4...
..αδkkkk44....`, 0, 1);
    for (const [x, d] of [[-8, -1], [6, 1]]) { l(x, -21, x + d * 2, -16 + s, 'k', 2); l(x, -22, x + d * 2, -17 + s, 'β'); l(x + d * 2, -17 + s, x + d, -13, 'α'); }
    const [hx, hy] = q.el; kol(q, ['n', '4', 'δ'], 'b'); if (q.iz) { kat(() => { const L2 = q.iz === 1 ? 18 : 11; for (let i = 0; i < L2; i++) r(hx + 2 + i, R(hy - 2 + Math.sin(i * .45) * 2), 1, 5, i % 5 === 2 ? 'α' : 'w'); }); } } };

  H.pervane = { boy: 2, poz: 'el', ciz(q, ev) {
    const t = ev === null ? q.b || 0 : ev === 'g' ? (q.iz ? 0 : 2) : [0, 1, 2, 1][ev], ac = [0, 3, 6][t]; // kanat çırpar
    const kanat = d => kat(() => { const w = 15 - ac; p([[d * 1, -19], [d * w * .6, -27 + ac], [d * w, -29 + ac], [d * (w + 1), -18], [d * w * .8, -11], [d * w * .75, -4 + (ac >> 1)], [d * w * .35, -5], [d * 1, -11]], (x, y) => { const X = Math.abs(x + .5), c = Math.hypot(X - w * .66, (y + 20) * .95); return c < 1.2 ? 'γ' : c < 2.3 ? 'k' : c < 3.6 ? 'y' : X > w - 2 ? 'β' : y > -12 ? 'δ' : (X + y + 40) % 5 < 1 ? 'δ' : 'α'; }); }); kanat(-1); kanat(1);
    bacak(ev, ['n', 'd'], ['n', 'd', 's']); kat(() => p([[-5, -20], [5, -20], [5, -14], [6, -7], [-6, -7], [-5, -14]], x => x < -2 ? 's' : x < 2 ? 'd' : 'n')); for (const y of [-15, -12, -9]) l(-4, y, 4, y, 'δ'); kat(() => { e(-4, -19, 3.4, 2.6, 'q'); e(4, -19, 3.4, 2.6, 'b'); e(0, -18, 4, 2.8, 'w'); });
    bas(`
.bbb......bbb.
b.bwb....bwb.b
....wb..bw....
.....wssw.....
...SsssddDn...
..SsskβkddDn..
..SββkkββδDn..
..SβγβkβγβδDn.
..SββδkββδδDn.
...sβδkkβδDn..
...ssSkkSdDn..
.....sSSdn....`.replace(/D/g, 'd'), 0, 0); kol(q, ['n', 'd', 's'], 's');
    if (q.iz) { const [hx, hy] = q.el; for (let i = 0; i < (q.iz === 1 ? 26 : 14); i++) { const u = (i * 7) % 20, v = ((i * 11) % 13) - 6; n(hx + 3 + u, R(hy + v * (u / 18 + .3)), i % 3 ? 'β' : 'γ'); } } } };

  H.sekizkol = { boy: 3, poz: 'el', ciz(q, ev) {
    const s = evr(q, ev) & 1, rk = (a, b, c, d, y, k) => kat(() => { l(a, b, c, d, k ? 'β' : 'α', 3); l(c, d, y[0], y[1], k ? 'β' : 'α', 3); e(y[0] + .5, y[1] + .5, 2.6, 2.6, (x, Y, u, v) => u + v < 0 ? 'γ' : 'β'); });
    const v = q.iz === 1; rk(-2, -18, -8, -26, [-7, -36 + s], 0); rk(2, -18, 9, -27, v ? [20, -29] : [8, -36 - s], 0); rk(-3, -17, -12, -21, [-15, -29 - s], 1); rk(3, -17, 12, -20, v ? [24, -21] : [16, -28 + s], 1); rk(-3, -15, -12, -13, [-17, -19 + s], 0);
    bacak(ev, ['M', 'α'], ['b', 'w', 'q']); kat(() => p([[-7, -20], [6, -20], [7, -15], [5, -8], [-5, -8], [-7, -14]], x => x < -4 ? 'o' : x < 1 ? '3' : x < 4 ? '2' : '1')); l(-5, -19, 4, -11, 'w', 2); r(-6, -10, 11, 3, 'δ'); r(-6, -10, 11, 1, 'α'); r(-1, -10, 3, 3, 'y'); n(-3, -13, '1'); n(3, -14, '1'); kolArka(-8, -10, ['1', '2'], 'w');
    bas(`
.....ssn......
.....ssn......
....ββββ......
...ssnnnnn....
..ssdnnndnn...
..o33333221...
..o3kk33kk1...
..o3βγ3βγk1...
..3GGgGgSSs...
..3GgkGkSks...
...GgkgkSs....
....GggSs.....`); if (v) { kat(() => { const [hx, hy] = q.el; l(3, -17, hx + 8, hy, '3', 3); e(hx + 10, hy + .5, 3, 3, (x, Y, a, b) => a + b < 0 ? 'q' : 'w'); }); for (let a = -1; a <= 1; a += .08) n(R(q.el[0] + 12 + Math.cos(a) * 8), R(-20 + Math.sin(a) * 14), 'γ'); } else kol(q, ['2', '3', 'o'], 'w'); } };

  H.kiragi = { boy: 1, poz: 'vur', ciz(q, ev) {
    const s = evr(q, ev) & 1; bacak(ev, ['n', 'δ'], ['α', 'δ', 'β']); // ayağının altında buz bıçağı
    const u = ev === null ? 0 : ev === 'g' ? 2 : [2, 0, -1, 0][ev]; for (const [y, w, h] of [[-10, 9, 6], [-15, 8, 6], [-20, 6, 6]]) kat(() => { for (let x = -w - (u > 0 ? u >> 1 : 0); x <= w - 1; x++) { const H2 = h + ((x * 5 + 50) % 3) - (Math.abs(x) > w - 2 ? 2 : 0); for (let j = 0; j < H2; j++) n(x, y + j + (Math.abs(x) >> 2), j === H2 - 1 && x & 1 ? 'β' : (x + 40) % 3 === 0 ? 'M' : x < -3 ? 'b' : x < 2 ? 'B' : '3'); } });
    kat(() => { p([[-5, -23], [6, -23], [7, -19], [4, -17], [-4, -17], [-6, -19]], x => x < -2 ? 'γ' : x < 3 ? 'β' : 'α'); p([[-5, -21], [-5, -18], [-11 - u, -17 + s], [-15 - u, -19 + s], [-10, -20]], 'α'); });
    kat(() => { r(-5, -28, 10, 6, 'k'); }); n(0, -26, 'β'); n(1, -25, 'γ'); n(3, -25, 'γ'); n(4, -26, 'β');
    kat(() => { for (const [x, h] of [[-9, 3], [-6, 2], [-2, 3], [6, 3], [9, 2]]) r(x, -28, 1, h, 'β'); }); kat(() => p([[0, -38], [2, -37], [7, -32], [13, -28], [12, -27], [-12, -27], [-13, -28], [-7, -32], [-2, -37]], (x, y) => y < -34 ? (x < 0 ? 'w' : 'γ') : (x * 2 + y + 60) % 5 === 0 ? 'M' : x < -5 ? 'b' : x < 2 ? 'B' : x < 7 ? '3' : '2')); r(-12, -28, 4, 1, 'γ');
    kat(() => { const w = yon(...q.el, q.ac * U); w.b(-3, 0, -.4, .4, 'M'); w.b(1, 1.4, -2, 2, 'α'); w.b(1.5, 15, -1, 1, (a, v) => v < -.3 ? 'γ' : v < .5 ? 'β' : 'α'); w(15.5, 0, 'γ'); }); kol(q, ['3', 'B', 'b'], 'δ');
    if (q.iz === 1) { iz(3, -15, 23, -1.6, 0, 'γ', 'β'); for (const [x, y] of [[24, -26], [28, -18], [20, -33]]) n(x, y, 'γ'); } } };

  const uret = f => kirp(on(buf(TW, TH), f), OX, OY);
  const YER = [0, -1, 0, -1];
  // Kareler ilk istendiğinde üretilir: açılışta sekiz karakterin bütün kareleri beklenmez.
  const yap = id => { const h = H[id], o = {}, g = F.guc[id], ham = {}; let c = null;
    if (h.ozel) for (const k in h.kareler) o[k] = h.kareler[k].map(q => uret(() => h.ozel(q)));
    else {
      const P = POZ[h.poz], kare = (q, ev, by = 0) => uret(() => { BOY = h.boy || 0; DX = q.a || 0; DY = (q.b || 0) + by - BOY; h.ciz(q, ev); DX = DY = BOY = 0; });
      o.bekle = P.bekle.map(q => kare(q, null)); o.yuru = [0, 1, 2, 3].map(i => kare({ el: [P.el[0] + [1, 0, -1, 0][i], P.el[1]], ac: P.ac + [3, 0, -3, 0][i], b: 0 }, i, YER[i])); o.saldir = P.saldir.map(q => kare(q, 'g')); o.vurul = [kare(P.vurul, 'g')];
    }
    // güç rengi: sırttan vuran ışık + kumaş; altın hâlde de kalır
    for (const h in o) { ham[h] = o[h].map(b => PX.boya(b, g.isik)); o[h] = ham[h].map(b => PX.guc(b, id, { kumas: g.kumas, kenar: 'sol' })); }
    return { o, altin: () => { if (!c) { c = {}; for (const h in ham) c[h] = ham[h].map(b => PX.guc(F.gucAltin(b, id), id, { kenar: 'sol' })); } return c; } }; };
  const hazir = {}, al = id => hazir[id] || (hazir[id] = yap(id));
  for (const id in H) {
    Object.defineProperty(F.kahraman, id, { enumerable: true, get: () => al(id).o });
    Object.defineProperty(F.altin, id, { enumerable: true, get: () => al(id).altin() });
  }
})();
