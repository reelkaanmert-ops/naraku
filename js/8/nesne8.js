// Yerdeki şeyler: EXP taşları, et, haritadaki sandık ve güçler, dalga arası olay nesneleri. px.js, art.js, parca.js'ten sonra yüklenir.
// Hepsi bir kez üretilen PX tamponu. Çizim kapıları oyundakilerle aynı: NESNE8.tas(c,g,t), et(c,m,t), harita(c,o,x,y,t), isaret(c,o,x,y,a,t), olay(c,id,x,y,t,a).
window.NESNE8 = (() => {
  const A = PARCA, { yer, P, D, E, H, K } = A, S = A.R, { buf, on, outline, map, rect, px, bay, put } = PX, R = Math.round, F = Math.floor, sin = Math.sin, PI = Math.PI;
  const b_ = (w, h, f) => on(buf(w, h), f), O = s => outline(map(s)), kare = (t, n, hz) => ((F(t * hz) % n) + n) % n;
  // b görselini dünya noktasına basar; (ax, ay) görselin o noktaya oturan pikseli, yoksa alt orta
  const bas = (c, b, x, y, dx = 0, dy = 0, ax = b.w >> 1, ay = b.h, flip = 0) => { const m = c.getTransform(), X = R(m.a * x + m.e) + dx, Y = R(m.d * y + m.f) + dy; if (X - b.w > c.canvas.width || X + b.w < 0 || Y - b.h > c.canvas.height || Y + b.h < 0) return; if (flip) { c.save(); c.setTransform(-1, 0, 0, 1, X, Y); c.drawImage(PX.cv(b), -ax, -ay); c.restore(); } else { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(PX.cv(b), X - ax, Y - ay); c.setTransform(m); } };
  const golge = r => b_(r * 2, 5, () => E(r, 2.5, r, 2.5, 'k')), G4 = golge(4), G7 = golge(7), G10 = golge(11);

  /* ---- EXP taşları: yeşil 1, sarı 2, mavi 3+, mor 15+ (boss). Her biri iki kare ---- */
  const TAS = [
    [O(`
..w..
.wLl.
wLLlC
.LlC.
..C..`), O(`
..L..
.LLl.
LLwlC
.LlC.
..C..`)],
    [O(`
..ww..
.wqyy.
wqyyyo
wqyyyo
.yyoo.
..oo..`), O(`
..qq..
.qyyy.
qyywyo
qyyyyo
.yyoo.
..oo..`)],
    [O(`
...w...
..w66..
.w6665.
w666655
.665554
..5554.
...54..
...4...`), O(`
...6...
..666..
.66w65.
6666655
.665554
..5554.
...54..
...4...`)],
    [O(`
....w....
...w8v...
..w88vv..
.w888vvP.
w8888vvPP
.888vvvPP
..88vvPP.
...8vPP..
....vP...
....P....`), O(`
....8....
...88v...
..888vv..
.88w8vvP.
888w8vvPP
.888vvvPP
..88vvPP.
...8vPP..
....vP...
....P....`)]];
  const isil = b_(15, 15, () => { for (let i = 0; i < 15; i++) if (i !== 7 && (i < 3 || i > 11)) { px(7, i, 'w'); px(i, 7, 'w'); } });
  const tier = v => v >= 15 ? 3 : v >= 3 ? 2 : v >= 2 ? 1 : 0;
  // yerdeki taş, gölgesi içinde: efekt tamponuna basmak için (EFEKT8.taslar)
  const TASG = TAS.map(L => L.map((b, f) => { const o = b_(b.w + 2, b.h + 3, () => { E((b.w + 2) / 2, b.h + 1, 4, 1.6, 'k'); put(b, 1, 1 - f + (f ? 0 : 0)); }); o.ax = o.w >> 1; o.ay = b.h; return o; }));
  const tas = (c, g, t) => { const i = tier(g.v), f = kare(t + g.x, 2, 2.4), b = TAS[i][f]; if (!g.pull) bas(c, G4, g.x, g.y, 0, 2, 4, 3); bas(c, b, g.x, g.y, 0, 1 - (g.pull ? 0 : f)); if (i === 3 && kare(t, 6, 6) < 2) bas(c, isil, g.x, g.y, 0, -4 - f, 7, 7); };
  const ET = O(`
.....wReR.
....wReeeR
bw..ReeeRR
.wbbReeRRr
bw.bbRRRr.
.....rrr..`);
  const et = (c, m, t) => { bas(c, G4, m.x, m.y, 0, 2, 4, 3); bas(c, ET, m.x, m.y, 0, 1 - kare(t + m.x, 2, 2)); };

  /* ---- haritadaki nesneler (yaklaşık 14 px, sandık 20) ---- */
  const sandikCiz = (boss) => () => { const a = boss ? ['e', 'R', 'r'] : ['o', 'M', 'm']; D(1, 8, 20, 9, (x, y) => x < 3 ? a[0] : y > 14 || x > 18 ? a[2] : a[1]); P([[0, 8], [0, 4], [3, 1], [19, 1], [22, 4], [22, 8]], (x, y) => y < 3 ? 'y' : y < 5 ? a[0] : a[1]); D(0, 7, 22, 2, 'k'); for (const x of [3, 16]) { D(x, 1, 3, 16, (u) => u < x + 1 ? 'q' : 'y'); D(x + 2, 1, 1, 16, 'Y'); } D(8, 5, 6, 7, (x, y) => y < 6.4 || x < 9 ? 'q' : 'y'); D(10, 7, 2, 3, 'k'); };
  const NES = {
    sandik: outline(b_(22, 17, sandikCiz(0))),
    boss: outline(b_(28, 28, () => { yer(3, 11, 1, 0, sandikCiz(1)); P([[6, 11], [5, 2], [9, 6], [14, 0], [19, 6], [23, 2], [22, 11]], (x, y) => y > 8 ? 'y' : x < 11 ? 'q' : x > 18 ? 'o' : 'y'); D(12, 8, 4, 2, 'e'); })),
    miknatis: outline(b_(15, 16, () => { H(7.5, 8, 7.5, .42, (d, t, a, b) => d > .7 && a < 0 ? 'f' : a > .4 ? 'R' : 'e', 0, 180); for (const x of [0, 10]) { D(x, 3, 5, 6, u => u < x + 1 ? 'f' : u > x + 4 ? 'R' : 'e'); D(x, 0, 5, 3, u => u < x + 1 ? 'w' : u > x + 4 ? 'g' : 'G'); } })),
    iksir: outline(b_(14, 17, () => { D(4, 0, 6, 3, (x, y) => y < 1 ? 'y' : 'o'); D(5, 3, 4, 4, x => x < 6 ? 'w' : 'G'); E(7, 11, 7, 6, (x, y, a) => a < -.5 ? 'w' : 'G'); E(7, 11.4, 5.4, 4.6, (x, y, a, b) => y < 9 ? 0 : a + b > .7 ? 'R' : a < -.4 ? 'f' : 'e'); D(3, 9, 8, 1, 'f'); px(4, 11, 'w'); })),
    bomba: [0, 1].map(f => outline(b_(17, 18, () => { E(7, 11, 7, 7, ['g', 'S', 's', 'd']); D(3, 7, 2, 2, 'w'); D(8, 2, 5, 3, 'g'); S([[11, 2], [13, 0.6]], 1.2, 'b', 1); if (f) { D(13, 0, 4, 1, 'q'); D(14, -1, 1, 4, 'q'); D(14, 1, 3, 1, 'f'); } else D(13, 0, 2, 2, 'f'); }))),
  };
  const RENK = { sandik: ['y', 'q'], boss: ['e', 'f'], miknatis: ['6', 'w'], iksir: ['e', '8'], bomba: ['f', 'q'] };
  // yukarı uzanan ışık: seyrek noktadan sütun, iki kare
  const SUT = {}; for (const k in RENK) SUT[k] = [0, 1].map(f => b_(21, 46, () => { for (let y = 0; y < 46; y++) for (let x = 0; x < 21; x++) { const w = 4 + (46 - y) * .13, a = Math.abs(x - 10) / w; if (a < 1) { const q = (y / 46) * .62 * (1.15 - a) - .08; if (bay(x, y + f * 2) + .5 < q) px(x, y, RENK[k][a < .4 ? 1 : 0]); } } }));
  const HALKA = {}; for (const k in RENK) HALKA[k] = [0, 1].map(f => b_(33, 15, () => { for (let a = 0; a < 48; a++) if ((a + f * 3) % 6 < 3) { const t = a / 48 * 2 * PI; px(16.5 + Math.cos(t) * 15, 7.5 + sin(t) * 6.4, RENK[k][0]); } }));
  function harita(c, o, x, y, t) { const id = o.boss ? 'boss' : o.id, sand = o.id === 'sandik', f = kare(t, 2, 3); bas(c, HALKA[id][f], x, y, 0, 0, 16, 7); bas(c, SUT[id][f], x, y, 0, -2); bas(c, sand ? G10 : G7, x, y, 0, 1, sand ? 11 : 7, 3); const b = id === 'bomba' ? NES.bomba[kare(t, 2, 6)] : NES[id]; bas(c, b, x, y, id === 'bomba' ? 1 : 0, sand ? 2 : -4 - [0, 1, 2, 1][kare(t + x, 4, 5)]); }
  // ekran kenarı işareti: 17 px yuvarlak, içinde 9 px simge, dışında yön ucu. (x, y) çizim birimi, a açı
  const SIM = { sandik: map(`
.ooooooo.
oyoooooyM
oyooqooyM
kkkkqkkkk
MyMqkqMym
MyMMqMMym
MyMMMMMym
mmmmmmmmm`), miknatis: map(`
wG...wG
wG...wG
fe...eR
fe...eR
fee.eeR
.feeeR.
..eRR..`), iksir: map(`
..ooo..
..wGG..
..wGG..
.wGGGG.
weeeeRG
weeeeRG
wfeeRRG
.wGGGG.`), bomba: map(`
.....qy
....bf.
..SSb..
.gwSSs.
gwSSSsd
gSSSSsd
.SSSsd.
..ssd..`) };
  const ISA = {}; const isaretB = (id, boss) => ISA[id + boss] ||= b_(17, 17, () => { const r = RENK[boss ? 'boss' : id][0]; E(8.5, 8.5, 8.5, 8.5, 'k'); E(8.5, 8.5, 7.5, 7.5, r); E(8.5, 8.5, 6.5, 6.5, 'n'); const s = SIM[id]; put(s, (17 - s.w) >> 1, (17 - s.h) >> 1); });
  // yön ucu 16 yönde hazır
  const UC = {}; const ucB = (i, r) => UC[i + r] ||= b_(33, 33, () => { const a = i / 16 * 2 * PI, X = 16.5, Y = 16.5, c = Math.cos(a), s = sin(a), q = (u, v) => [X + c * u - s * v, Y + s * u + c * v]; P([q(16, 0), q(8, -6.4), q(8, 6.4)], 'k'); P([q(14, 0), q(9, -4.2), q(9, 4.2)], r); });
  function isaret(c, o, x, y, a) { const r = RENK[o.boss ? 'boss' : o.id][0]; bas(c, ucB(((R(a / (2 * PI) * 16) % 16) + 16) % 16, r), x, y, 0, 0, 16, 16); bas(c, isaretB(o.id, o.boss ? 1 : 0), x, y, 0, 0, 8, 8); }

  /* ---- dalga arası olay nesneleri: pencere resmi, yaklaşık 56×54, ayak noktası alt orta ---- */
  const hale = (c1, c2, cx, cy, r, f) => { for (let y = 0; y < PX.T.h; y++) for (let x = 0; x < PX.T.w; x++) { const d = Math.hypot(x + .5 - cx, y + .5 - cy) / (r + f); if (d < 1 && bay(x, y) + .5 > d * 1.15 - .1) px(x, y, d < .5 ? c2 : c1); } };
  const OLAY8 = {
    sandik: a => [0, 1].map(f => b_(64, 56, () => { // lanetli: mor ışıklı, zincirli
      hale('p', 'P', 32, 34, 27, f * 2 + a * 3);
      K(() => { D(9, 32, 46, 22, (x, y) => x < 12 ? '2' : x > 50 || y > 50 ? 'm' : (Math.floor(y - 32) % 7 === 6 ? 'm' : '1')); for (const x of [14, 43]) D(x, 32, 7, 22, u => u < x + 2 ? 'g' : u > x + 5 ? 's' : 'S'); });
      if (a) { K(() => { P([[10, 32], [15, 24], [49, 24], [54, 32]], 'v'); }); P([[14, 31], [18, 26], [46, 26], [50, 31]], 'w'); K(() => { P([[9, 23], [9, 14], [14, 8], [50, 8], [55, 14], [55, 23]], (x, y) => y < 11 ? '3' : y < 15 ? '2' : '1'); for (const x of [14, 43]) D(x, 8, 7, 15, u => u < x + 2 ? 'g' : 'S'); }); for (const [x, y] of [[20, 4], [31, 1], [44, 5], [26, 17 - 12], [38, 2]]) { rect(x, y, 2, 2, 'v'); px(x, y, 'w'); } }
      else { K(() => { P([[8, 32], [8, 22], [14, 14], [50, 14], [56, 22], [56, 32]], (x, y) => y < 17 ? '3' : y < 23 ? '2' : '1'); for (const x of [14, 43]) D(x, 14, 7, 18, u => u < x + 2 ? 'G' : u > x + 5 ? 's' : 'g'); }); D(8, 32, 48, 1.4, 'k');
        K(() => A.zincir(8, 20, 56, 50, 'GgS', .62)); K(() => A.zincir(56, 20, 8, 50, 'GgS', .62)); }
      K(() => { E(32, a ? 37 : 34, 7, 7, ['q', 'y', 'o']); }); P([[27, a ? 37 : 34], [32, (a ? 37 : 34) - 3 - f], [37, a ? 37 : 34], [32, (a ? 37 : 34) + 3 + f]], 'v'); D(31.4, (a ? 37 : 34) - 2, 1.4, 5, 'k');
    })),
    tuccar: () => [0, 1].map(f => b_(64, 58, () => { // kukuletalı, fenerli, sırtı yüklü
      hale('m', 'M', 50, 26, 15, f * 2);
      K(() => { P([[5, 55], [2, 30], [9, 17], [20, 18], [26, 30], [25, 55]], (x, y) => x < 7 ? 'o' : x > 20 ? 'm' : 'M'); D(3, 32, 22, 3, 'o'); D(8, 11, 12, 7, (x, y) => y < 13 ? 'y' : 'o'); D(5, 41, 7, 8, 'y'); D(14, 40, 8, 10, (x, y) => y < 42 ? 'b' : 'B'); });
      K(() => yer(0, f, 1, 0, () => { P([[16, 57], [17, 34], [23, 22], [36, 22], [43, 34], [45, 57]], (x) => x < 21 ? 'u' : x > 36 ? 'n' : x > 30 ? 'c' : 't'); }));
      K(() => yer(0, f, 1, 0, () => { P([[17, 25], [17, 13], [23, 4], [32, 2], [40, 8], [43, 17], [42, 26], [30, 30]], (x, y) => x < 21 || y < 6 ? 'u' : x > 38 ? 'n' : 't'); E(33, 18, 8, 9, 'k'); P([[27, 16], [32, 18], [31, 20], [27, 19]], 'q'); P([[40, 16], [35, 18], [36, 20], [40, 19]], 'q'); }));
      K(() => { S([[40, 36], [48, 30], [52, 17]], 3, 'o', 1); S([[46, 16], [55, 16]], 2, 'S', 1); }); K(() => { D(47, 19, 9, 2, 'S'); D(47, 21, 9, 10, 'y'); D(47, 30, 9, 3, 'S'); D(47, 21, 1.4, 10, 'S'); D(54.6, 21, 1.4, 10, 'S'); }); D(50, 24 - f, 3, 6 + f, 'q'); K(() => D(37, 33, 6, 5, 'b'));
      K(() => { D(24, 45, 13, 3, 'o'); E(30, 48, 3, 3, ['q', 'y']); });
    })),
    sunak: () => [0, 1].map(f => b_(64, 58, () => { // kan sunağı: boynuzlu taş, üstünde kan damlası
      hale('r', 'R', 32, 24, 24, f * 2);
      K(() => { for (const s of [0, 1]) yer(s ? 64 : 0, 0, 1, 0, () => { S([[12, 32], [4, 22], [8, 6]], t => 8 - t * 6.4, (t, y) => s ? (y > .2 ? 'B' : 'b') : y > .2 ? 'b' : 'w'); }, s ? -1 : 1); });
      K(() => { P([[5, 57], [9, 50], [55, 50], [59, 57]], (x, y) => y < 52 ? 'G' : x < 32 ? 'g' : 'S'); P([[17, 50], [20, 35], [44, 35], [47, 50]], (x) => x < 23 ? 'g' : x > 38 ? 'd' : 's'); P([[8, 35], [11, 27], [53, 27], [56, 35]], (x, y) => y < 29 ? 'G' : x > 44 ? 's' : 'S'); });
      K(() => E(32, 28, 18, 3.4, (x, y, a, b) => b < 0 ? 'R' : 'e')); for (const [x, l] of [[20, 10 + f * 3], [38, 7], [43, 13 - f * 2]]) D(x, 30, 3, l, u => u < x + 1 ? 'e' : 'R'); P([[32, 39], [37, 44], [32, 49], [27, 44]], 'e'); P([[32, 41], [35, 44], [32, 47], [29, 44]], 'k');
      K(() => yer(32, 13 - f, .52 + 0, 0, () => A.damla())); px(24, 10 + f, 'f'); px(41, 14 - f, 'f'); px(38, 4 + f, 'e');
    })),
  };
  /* ---- pet yemleri (20 px), pet sandığı (60×54) ve taşlaşan canavarın kaidesi ---- */
  const YEM = {
    kemik: outline(b_(20, 16, () => { S([[4.5, 11.5], [15.5, 4.5]], 3.4, (t, y) => y < -.2 ? 'w' : 'b', 1); for (const [x, y] of [[3, 9.6], [5.6, 13], [14.4, 3], [17, 6.4]]) E(x, y, 2.7, 2.5, ['w', 'w', 'b']); px(9, 8, 'B'); px(12, 7, 'B'); })),
    et: outline(b_(21, 17, () => { S([[12, 11], [18.6, 14]], 2.6, (t, y) => y < 0 ? 'w' : 'b', 1); E(18.4, 12.4, 1.7, 1.7, 'w'); E(17.8, 15, 1.7, 1.6, 'b'); P([[1, 8], [2, 3], [7, 0], [12, 2], [15, 7], [14, 12], [9, 14], [3, 13]], (x, y) => { const q = x * .5 + y; return q < 6 ? 'f' : q < 13 ? 'e' : 'R'; }); S([[3, 9], [6, 6], [10, 7]], 1.2, '8'); S([[6, 11.4], [9, 9.6], [12, 10.4]], 1.2, '8'); rect(4, 4, 2, 1, 'q'); })),
    yurek: outline(b_(18, 20, () => { S([[7, 7], [5, 1]], 3, 'R', 1); S([[11, 6], [12, 0]], 3, (t, y) => y < 0 ? 'e' : 'R', 1); S([[13, 7], [17, 3]], 2.4, 'R', 1); P([[1, 9], [3, 6], [7, 5], [9, 7], [12, 5], [16, 7], [17, 11], [14, 16], [8, 20], [3, 15]], (x, y) => { const q = x * .6 + y * .8; return q < 8.6 ? 'f' : q < 16 ? 'e' : 'R'; }); S([[4, 8], [7, 11], [5, 14], [9, 17]], 1.2, 'y', 1); S([[7, 11], [11, 12], [13, 9]], 1.2, 'q', 1); px(4, 9, 'w'); })),
  };
  // o: 0 kapalı, 1 aralık, 2 açık; f: iki kare; r: içerideki ışığın renkleri [göz, ışık, koyu]
  const ISI = { tazi: ['q', 'f', 'R'], normal: ['w', 'g', 's'], nadir: ['w', '6', '4'], epik: ['w', 'v', 'p'], efsane: ['q', 'y', 'M'] }, PS_ = {}, isi = r => ISI[r] || (window.EFEKT8 ? (a => [a[0], a[1] === 'w' ? a[2] : a[1], a[3]])(EFEKT8.aile(r)) : ISI.tazi);
  const petSandik = (o = 0, f = 0, r = 'tazi') => PS_[o + '|' + f + r] ||= b_(64, 66, () => {
    const c = isi(r), ust = [18, 13, 9][o];
    if (o) hale(c[2], c[1], 32, 38, 27 + o * 3, f * 2);
    K(() => { D(7, 22, 50, 42, (x, y) => { const s = F((y - 22) / 7); return (y - 22) % 7 < 1 ? 'm' : x < 10 ? '3' : (F(x * 3 + s * 11) % 23 === 0) ? '1' : x > 52 ? '1' : '2'; }); });
    D(15, 30, 34, 25, 'k'); for (let y = 30; y < 55; y++) for (let x = 15; x < 49; x++) { const q = Math.hypot((x - 32) / 17, (y - 43) / 13); if (bay(x, y) + .5 < (o ? 1.5 : .85) - q) px(x, y, o && bay(x, y) + .5 < 1.05 - q * 1.5 ? c[1] : c[2]); } if (o > 1) for (let i = 0; i < 7; i++) S([[32, 46], [32 + Math.cos(i * .52 - 3.14) * 14, 46 + sin(i * .52 - 3.14) * 14]], t => 1.6 * (1 - t), c[0], 1);
    if (o < 2) { const g = o ? 0 : f; for (const x of [27, 33]) { rect(x, 39 + g, 4, 4 - g, c[1]); rect(x + 1, 40 + g, 2, 2, c[0]); } } else { for (const [x, y] of [[32, 40], [24, 33], [41, 35], [29, 27], [37, 22]]) { px(x, y - f, 'w'); px(x - 1, y - f, c[1]); px(x + 1, y - f, c[1]); px(x, y - 1 - f, c[1]); px(x, y + 1 - f, c[1]); } }
    if (o < 2) for (let i = 0; i < 4; i++) { const x = [16, 22, 39, 45][i] + (o ? (i < 2 ? -1 : 1) : 0); K(() => D(x, 29, 2.4, 27, u => u < x + 1 ? 'G' : 'S')); } else for (const [a, b, e, g] of [[16, 56, 12, 46], [48, 56, 53, 47]]) K(() => S([[a, b], [e, g]], 2.4, 'g', 1));
    const dem = (x, y, w, h) => K(() => D(x, y, w, h, (u, v) => u < x + 1 || v < y + 1 ? 'G' : u > x + w - 1.6 || v > y + h - 1.6 ? 's' : 'S'));
    dem(12, 26, 40, 4); dem(12, 55, 40, 4); dem(5, 21, 8, 44); dem(51, 21, 8, 44); for (const x of [8, 54]) for (const y of [24, 42, 60]) { rect(x, y, 2, 2, 'k'); px(x, y, 'w'); }
    yer(32, ust, 1, o === 2 ? -9 : o ? -3 : 0, () => { K(() => { P([[-29, -3], [29, -3], [27, 4], [-27, 4]], (x, y) => y < -2 ? 'G' : y > 2.4 ? 's' : x < -22 ? 'g' : 'S'); }); for (const x of [-20, 0, 20]) K(() => P([[x - 3, -3], [x, -9], [x + 3, -3]], u => u < x ? 'G' : 'S')); });
  });
  // menüdeki sandık tuvaline basar: p ekran pikseli / oyun pikseli (MENU8.p), t saniye, o 0..1 açılma, sars titreme
  const petSandikCiz = (e, p, t, o = 0, r = 'tazi', sars = 0) => { const w = R(e.clientWidth / p), h = R(e.clientHeight / p); if (!w || !h) return; if (e.width !== w || e.height !== h) { e.width = w; e.height = h; } const g = e.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); const b = w < 60 ? KUC[kare(t, 2, .6)] : petSandik(o > .7 ? 2 : o > .15 ? 1 : 0, kare(t, 2, o > .15 ? 5 : .6), r); g.drawImage(PX.cv(b), ((w - b.w) >> 1) + (sars ? [0, 1, 0, -1][kare(t, 4, 24)] : 0), h - b.h - mx0((h - b.h) >> 1)); };
  const KUC = [0, 1].map(f => b_(33, 34, () => { // paneldeki dar kutu için ayrı çizilmiş küçük sandık
    K(() => D(3, 9, 27, 24, (x, y) => (y - 9) % 6 < 1 ? 'm' : x < 6 ? '3' : x > 27 ? '1' : '2')); D(8, 13, 17, 15, 'k'); for (let y = 13; y < 28; y++) for (let x = 8; x < 25; x++) if (bay(x, y) + .5 < .8 - Math.hypot((x - 16) / 8, (y - 20) / 7)) px(x, y, 'R');
    for (const x of [13, 17]) { rect(x, 18 + f, 3, 3 - f, 'f'); px(x + 1, 19, 'q'); } for (const x of [9, 22]) K(() => D(x, 13, 2, 15, u => u < x + 1 ? 'G' : 'S'));
    for (const y of [10, 28]) K(() => D(6, y, 21, 3, (u, v) => v < y + 1 ? 'G' : 'S')); for (const x of [2, 26]) { K(() => D(x, 9, 5, 24, u => u < x + 1 ? 'G' : u > x + 4 ? 's' : 'S')); for (const y of [12, 20, 28]) px(x + 2, y, 'w'); }
    K(() => P([[1, 5], [32, 5], [31, 9], [2, 9]], (x, y) => y < 6 ? 'G' : y > 8 ? 's' : 'S')); for (const x of [6, 16, 26]) K(() => P([[x - 1.6, 5], [x + .5, 1], [x + 2.6, 5]], u => u < x + .5 ? 'G' : 'S')); }));
  const mx0 = v => Math.max(0, v), yemCiz = (e, p, id) => { const w = R(e.clientWidth / p), h = R(e.clientHeight / p), b = YEM[id]; if (!w || !b) return; e.width = w; e.height = h; e.getContext('2d').drawImage(PX.cv(b), (w - b.w) >> 1, (h - b.h) >> 1); };
  const ZEHIR = O(`
.L.
LqL
lLl`);
  const KAIDE = outline(b_(20, 6, () => { D(2, 0, 16, 3, (x, y) => y < 1 ? 'G' : 'g'); D(0, 3, 20, 3, (x, y) => y < 4 ? 'g' : x > 15 ? 's' : 'S'); px(4, 1, 'l'); px(5, 1, 'L'); px(3, 2, 'l'); px(14, 4, 'l'); px(15, 3, 'L'); px(8, 4, 's'); px(9, 5, 's'); }));
  const kaide = (c, x, y) => bas(c, KAIDE, x, y, 0, 3);
  const OB = {}; const olayB = (id, a) => OB[id + (a > .5 ? 1 : 0)] ||= OLAY8[id](a > .5 ? 1 : 0);
  // pencerede: c dönüşümü oyun pikseli değilse de tam sayıya oturur
  const olay = (c, id, x, y, t, a = 0) => bas(c, olayB(id, a)[kare(t, 2, 3)], x, y, 0, 3);
  return { bas, tas, tier, et, harita, isaret, olay, ZEHIR, yem: YEM, petSandik, petSandikCiz, yemCiz, kaide, B: { TASG, G4, KAIDE, TAS, ET, NES, SUT, SIM, olay: olayB, isaret: isaretB, uc: ucB } };
})();
