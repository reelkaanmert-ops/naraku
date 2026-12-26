// Savaş efektlerinin oyuna bağlanması. efekt8.js, heroes2.js ve birlesim.js'ten SONRA, game.js'ten ÖNCE yüklenir; efekt6.js'in yerine geçer (o dosya artık yüklenmez).
// HEROX'un drawGround / drawTop / drawProj'unu ve FUSE'un draw'ını 8 bit hâliyle değiştirir. Yalnız çizer: hasar, süre, hareket eski dosyalarda kalır.
// Bu çizimler EFEKT8.ac(c) ile EFEKT8.kapat(c) arasında çağrılır.
(() => {
  const E = EFEKT8, A = PARCA, { ID, buf, on, outline, map } = PX, { X, Y, bas, don, tek, isik, elips, cember, cizgi, cok, pix, kap, simsek, cak, zincir, ari, rn, out, kare, sik, yay, ucgen, TAC, B } = E, TAU = Math.PI * 2, R = Math.round, F = Math.floor, sin = Math.sin, cos = Math.cos, ab = Math.abs, mx = Math.max, mn = Math.min;
  const O = s => outline(map(s)), k_ = v => v * E.K;
  /* ---- resimler ---- */
  const CESET = O(`
...www.......
..wwwww...w..
..wkwkw.w.w.w
b.wwkww.bwbwb
wbbbwbbbbbbbw
.w.b.wbwbwb..`), DIKEN = [O(`
...8...
...8...
..88...
..8e...
..8e...
..8eR..
.88eR..
.8eeR..
.8eeR..
.8eeRr.
88eeRr.
8eeeRr.
8eeeRRr
eeeeRRr
.eeRRr.`), O(`
.8.....
.88....
..8....
..8e...
..8eR..
..8eR..
.88eR..
.8eeR..
.8eeRr.
.8eeRr.
8eeeRr.
eeeeRRr
.eeRRr.`), O(`
.....8.
....88.
....8..
...8e..
...8eR.
..88eR.
..8eeR.
..8eeR.
.88eeRr
.8eeeRr
.8eeeRr
eeeeRRr
.eeRRr.`)], MUM = O(`
.k.
www
wwb
wbb
wbb
wbB
bBB`), KIYAMET = O(`
..wwwww..
.wwwwwww.
wwwwwwwwG
wkkwwkkwG
wk6wwk6wG
wwwkkwwwG
.wwwwwwG.
..wkwkw..
..wGwGG..`), YILANB = () => A.yilanBas();
  const SIM = [`
..y...
y.y..y
.yqqy.
yqqqqy
.yqqy.
y.y..y
..y...`, `
..w...
..w...
..wG..
..wG..
..wG..
.yyyy.
..o...
..o...`, `
.wwww.
wwwwww
wkwwkw
wwkkww
.wwww.
.wkkw.`, `
...qq.
..qq..
.qq...
.qqqq.
...q..
..q...
.q....`, `
..www.
.ww...
www...
www...
www...
.ww...
..www.`].map(map);
  const PETEK = ['..ooooo.....', '.o.....o....', 'o.......oooo', '.o.....o....'];
  const kart = i => tek('fkart' + i, () => outline(on(buf(12, 16), () => { PX.rect(0, 0, 12, 16, 'y'); PX.rect(1, 1, 10, 14, '5'); PX.rect(1, 1, 10, 1, '6'); PX.rect(1, 14, 10, 1, '4'); const s = SIM[i]; PX.put(s, (12 - s.w) >> 1, (16 - s.h) >> 1); })));
  const kartK = i => tek('fkartk' + i, () => outline(on(buf(8, 10), () => { PX.rect(0, 0, 8, 10, 'y'); PX.rect(1, 1, 6, 8, '4'); const s = SIM[i]; PX.put(s, (8 - s.w) >> 1, (10 - s.h) >> 1); })));
  const KART = { gunes: 0, kilic: 1, kafa: 2, yildirim: 3, ay: 4 };
  const kancaB = a => don('kanca', a, 11, .36, () => A.yer(0, 14, 1, 180, () => A.kanca()), 24), kilicB = a => don('fkilic', a, 9, .32, () => A.kilic(), 24), damlaB = a => don('kdamla', a, 5, .2, () => A.damla(), 12), kurekB = a => don('kurekb', a, 11, .38, () => A.kurek(), 24);
  // savrulan parçalar: yükselip düşer, dönmez, iki resim arasında değişir
  const sac = (x, y, k, n, L, r0, r1, up, s) => { for (let i = 0; i < n; i++) { const a = (i + rn(i + s)) / n * TAU, r = r0 + (r1 - r0) * out(k) * (.6 + .4 * rn(i * 3 + s)); if (k > .7 + .3 * rn(i)) continue; const b = L[F(rn(i * 5 + s) * L.length + k * 5) % L.length]; bas(b, x + cos(a) * r, y - 2 + sin(a) * r * .7 - sin(k * Math.PI) * up * (.5 + rn(i * 7)), { ay: b.h >> 1 }); } };
  const hal = (x, y, r, w, c, k, q = 1) => { if (r > 1) cember(x, y, r, r * .7, w, c, k > .55 ? a => ((a * 7 + 9 * sin(a * 3)) % 2 + 2) % 2 > (k - .55) * 3 : 0, q); };
  const buyu = (x, y, r, q, t = 0) => { elips(x, y, r, r * .7, 'r', .5 * q); hal(x, y, r, 1, 'e', 0, q); hal(x, y, r * .88, 1, 'R', 0, q); let o = null; for (let i = 0; i <= 5; i++) { const a = i * 2 * TAU / 5 - TAU / 4 + t, p = [x + cos(a) * r * .88, y + sin(a) * r * .62]; if (o) cizgi(...o, ...p, 1, 'e', q); o = p; } };

  /* ---- altı yeni kahramanın anlık efektleri: f savaş kaydı, k 0..1 ---- */
  const FX = {
    rise(f, k, x, y) { for (let i = -4; i <= 4; i++) { const h = (15 - ab(i) * 2) * out(k); for (let j = 0; j < h; j++) kap(x + i, y - j, ID[ab(i) < 2 ? 'q' : 'y'], (1 - k) * (1 - j / 18)); } hal(x, y, 2 + 7 * out(k), 1, 'q', k); sac(x, y, k, 7, B.TOPR, 2, 9, 8, f.x); },
    warden(f, k, x, y) { for (let i = -11; i <= 11; i++) { const h = (44 - ab(i) * 2) * out(k); for (let j = 0; j < h; j++) kap(x + i, y - j, ID[ab(i) < 5 ? 'q' : 'y'], (1 - k) * .9 * (1 - j / 50)); } hal(x, y, 22 * out(k), 3, 'y', k); hal(x, y, 22 * out(k), 1, 'w', k); hal(x, y, 14 * out(k), 1, 'q', k); sac(x, y, k, 14, [...B.TOPR, ...B.KEMIK], 4, 25, 15, f.x); },
    bones(f, k, x, y) { const r = k_(f.r); isik(x, y, r, r * .7, 'y', .5 * (1 - k)); hal(x, y, r * out(k), 2, 'q', k); sac(x, y, k, 10, [...B.KEMIK, B.TASC[0]], 3, r, 9, f.x); },
    quake(f, k, x, y) { const r = k_(f.r); hal(x, y, r * out(k), 3, 'B', k); hal(x, y, r * out(k), 1, 'b', k); sac(x, y, k, 11, B.TOPR, 6, r, 9, f.x); },
    shovel(f, k, x, y) { E.savur(x, y, k_(f.r) + 1, f.a, f.half, k, ['w', 'q', 'y', 'o'], .5); if (k < .45) { const a = f.a - f.half + 2 * f.half * sik(k * 2.6); bas(kurekB(a), x + cos(a) * k_(f.r) * .62, y + sin(a) * k_(f.r) * .62); } for (let i = 0; i < 5; i++) { const w = f.a - f.half + 2 * f.half * (i + .5) / 5, r = k_(f.r) * (.85 + k * .45); if (k > i * .08 && k < .85) bas(B.TOPR[i & 1], x + cos(w) * r, y + sin(w) * r, { ay: 1 }); } },
    stoned(f, k, x, y) { const n = f.many ? .5 : 1; for (let i = -5; i <= 5; i++) for (let j = 0; j < 16; j++) kap(x + i, y - j + 1, ID[(i + j) & 1 ? 'L' : 'q'], n * (1 - k) * .55 * (1 - ab(i) / 6)); hal(x, y, 4 + 7 * out(k), k < .3 ? 2 : 1, 'L', k); if (!f.many) cak(x, y - 7, 7, ['q', 'L'], k); },
    shatter(f, k, x, y) { const r = k_(f.r); if (k < .16) elips(x, y - 5, r * .5, r * .42, 'w'); isik(x, y, r, r * .7, 'g', .7 * (1 - k)); hal(x, y, r * out(k), f.many ? 1 : 2, 'G', k); sac(x, y - 4, k, f.many ? 6 : 14, B.TASC, 2, r * (f.many ? .7 : 1), 11, f.x); if (k > .25) for (let i = 0; i < 4; i++) { const a = i * 1.7 + f.x; bas(B.TASC[2], x + cos(a) * r * .5, y + sin(a) * r * .35, { q: 1.4 * (1 - k) }); } },
    snake(f, k) { const [a, b] = f.pts.map(q => [X(q.x), Y(q.y)]), q = k < .4 ? out(k / .4) : 1 - (k - .4) / .6 * .9, w = Math.atan2(b[1] - a[1], b[0] - a[0]), hx = a[0] + (b[0] - a[0]) * q, hy = a[1] + (b[1] - a[1]) * q, l = Math.hypot(hx - a[0], hy - a[1]), P = []; for (let i = 0; i <= 12; i++) { const v = i / 12, o = sin(v * TAU * 1.2 + k * 12) * mn(4, l * .12) * sin(v * Math.PI); P.push([a[0] + (hx - a[0]) * v - sin(w) * o, a[1] + (hy - a[1]) * v + cos(w) * o]); } for (const [g, c] of [[4.4, 'k'], [2.6, 'l']]) for (let i = 0; i < 12; i++) cizgi(...P[i], ...P[i + 1], g, c); for (let i = 0; i < 12; i++) cizgi(P[i][0], P[i][1] - .8, P[i + 1][0], P[i + 1][1] - .8, 1, i & 1 ? 'L' : 'l'); bas(don('yilanb', w, 6, .42, YILANB), hx, hy); if (k > .25 && k < .7) cak(...b, 6, ['q', 'L'], (k - .25) / .45); },
    hook(f, k) { const [a, b] = f.pts.map(q => [X(q.x), Y(q.y)]), q = k < .45 ? out(k / .45) : 1 - (k - .45) / .55, x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; zincir(...a, x, y, f.hot); bas(kancaB(Math.atan2(b[1] - a[1], b[0] - a[0])), x, y); if (k > .3) cak(...b, 8, f.hot ? ['q', 'f'] : ['w', 'G'], (k - .3) / .7); },
    execute(f, k) { FX.hook(f, k); const [x, y] = [X(f.pts[1].x), Y(f.pts[1].y)], q = out(sik(k * 2.2)) * 16, s = sik((k - .4) / .6); isik(x, y, 15, 15, 'e', 1 - k); for (const v of [-1, 1]) for (const [w, c] of [[4, 'e'], [2.4, 'f'], [1, 'w']]) for (let i = -8; i < 8; i++) { const u = i / 8; if (ab(u) > 1 - s) continue; cizgi(x + u * q, y - 1 + u * q * v, x + (u + .125) * q, y - 1 + (u + .125) * q * v, mx(1, w * (1 - u * u)), c); } },
    slam(f, k, x, y) { const r = k_(f.r); isik(x, y, r * 1.1, r * .8, 'e', .9 * (1 - k)); for (const [w, c] of [[3, 'k'], [1, k < .4 ? 'y' : k < .7 ? 'f' : 'R']]) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + rn(i + f.x) * .5, o = r * out(sik(k * 2)) * (.7 + .3 * rn(i)), p = [[3, 0], [o * .35, .22], [o * .65, -.12], [o, .06]].map(([d, e]) => [x + cos(a + e) * d, y + sin(a + e) * d * .7]); for (let j = 0; j < 3; j++) cizgi(...p[j], ...p[j + 1], w, c, 1.8 * (1 - k)); } hal(x, y, r * out(k), 2, 'f', k); sac(x, y, k, 9, B.TASC, 3, r, 10, f.x); },
    bees(f, k) { const [a, b] = f.pts.map(q => [X(q.x), Y(q.y)]), w = Math.atan2(b[1] - a[1], b[0] - a[0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 0; i < 5; i++) { const q = sik(k * 1.35 - i * .07), e = q * q * (3 - 2 * q), s = sin(e * Math.PI) * (i - 2) * mn(5, l * .14), x = a[0] + (b[0] - a[0]) * e - sin(w) * s, y = a[1] + (b[1] - a[1]) * e + cos(w) * s; for (let j = 1; j < 4; j++) pix(R(x - cos(w) * j * 2.4), R(y - sin(w) * j * 2.4), ID[j < 2 ? 'q' : 'y']); ari(x, y, k * 2 + i * .3, cos(w) < 0, 1); } if (k > .7) cak(...b, 5, ['q', 'y'], (k - .7) / .3); },
    sun(f, k, x, y) { const r = k_(f.r) * out(sik(k * 1.5)), q = sik(1.7 * (1 - k)); isik(x, y, r, r * .7, 'y', .7 * q); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + k * .5, d = i & 1 ? .8 : 1, p = (o, e) => [x + cos(a + e) * r * o, y + sin(a + e) * r * o * .7]; cok([p(.4, -.13), p(d, 0), p(.4, .13)], i & 1 ? 'f' : 'y', q); } elips(x, y, r * .34, r * .24, 'q', q); elips(x, y, r * .22, r * .15, 'w', q); hal(x, y, r, 1, 'q', k); },
    moon(f, k, x, y) { const r = k_(f.r) * out(k); hal(x, y, r, 3 * (1 - k) + 1, '6', k); hal(x, y, r, 1, 'w', k); hal(x, y, r * .82, 1, '5', k); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + k; if (k < .85) bas(outline0(SIM[4]), x + cos(a) * r, y + sin(a) * r * .7, { ay: 4 }); } },
    strike(f, k) { const [a, b] = f.pts.map(q => [X(q.x), Y(q.y)]); isik(b[0], b[1] + 2, 14, 9, '6', 1 - k); if (k < .8 || kare(k, 2, 24)) { simsek([a, b], ['w', 'q', 'y'], F(k * 4) + b[0], k < .5 ? 4 : 2.4, 4); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; simsek([m, [m[0] + (rn(b[0]) > .5 ? 9 : -9), m[1] + 11]], ['w', 'q', 'y'], F(k * 4) + 3, 1.6, 2); } cak(...b, 9, ['w', 'q'], k); },
    fan(f, k, x, y) { const r = k_(f.r) * out(k); hal(x, y, r, 2, '6', k); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + k * 2; if (k < .8) bas(kartK((i + F(k * 4)) % 5), x + cos(a) * r, y - 5 + sin(a) * r * .7, { ay: 5 }); } },
    arcana(f, k, x, y) { const r = 22 + 110 * out(k), q = sik(2 * (1 - k)); isik(x, y, r, r * .7, '5', .55 * (1 - k)); hal(x, y, r, 2, 'y', k); hal(x, y, r * .86, 1, 'q', k); let o = null; for (let i = 0; i <= 8; i++) { const a = i * 3 * TAU / 8 + k * .5, p = [x + cos(a) * r * .86, y + sin(a) * r * .6]; if (o) cizgi(...o, ...p, 1, 'y', q); o = p; } if (k < .85) for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - TAU / 4 + k * .7; bas(kart(i), x + cos(a) * r * .55, y - 5 + sin(a) * r * .38, { ay: 8 }); } },
    nova(f, k, x, y) { const r = k_(f.r) * out(sik(k * 1.3)), q = 1.6 * (1 - k); isik(x, y, r, r * .7, 'R', .6 * (1 - k)); elips(x, y, r, r * .7, (dx, dy, v) => { const D = Math.sqrt(v), n = E.puruz(Math.atan2(dy / .7, dx), f.x), dis = .86 + .14 * n, ic = .66 + .22 * k + .08 * n; return D > dis || D < ic ? 0 : D > dis - .06 ? '8' : D > ic + (dis - ic) * .5 ? 'e' : 'R'; }, q); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + rn(i + f.x); if (k < .8) bas(damlaB(a), x + cos(a) * r * 1.05, y + sin(a) * r * .74 - 3 * sin(k * Math.PI)); } },
    rite(f, k, x, y) { const r = k_(f.r) * out(k); isik(x, y, k_(f.r), k_(f.r) * .7, 'R', .8 * (1 - k)); buyu(x, y, mx(4, r * .55), sik(1.6 * (1 - k)), k); hal(x, y, r, 3, 'e', k); hal(x, y, r, 1, 'w', k); hal(x, y, r * .8, 2, 'R', k); const L = []; for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + .2, d = r * (.35 + .6 * rn(i)); L.push([x + cos(a) * d, y + sin(a) * d * .7 + 3, i]); } L.sort((a, b) => a[1] - b[1]); for (const [a, b, i] of L) yuksel(DIKEN[i % 3], a, b, sin(sik(k * 1.3) * Math.PI)); },
  };
  const OL = new Map(), outline0 = b => { let o = OL.get(b); if (!o) OL.set(b, o = outline(b)); return o; };
  // yerden yükselen resim: v 0..1 görünen oran, altı kesilir
  const yuksel = (b, x, y, v) => { const h = R(b.h * sik(v)); if (h < 1) return; x = R(x); y = R(y); for (let j = 0; j < h; j++) for (let i = 0; i < b.w; i++) { const q = b.d[j * b.w + i]; if (q) pix(x - (b.w >> 1) + i, y - h + j, q); } };

  // savaş kodunun ring/bolt/boom kayıtları hangi özel çizime gider: [ad, süre]
  const G = '230,220,140', MAP = {
    mezarci: f => f.k === 'swing' ? ['shovel', .24] : f.k === 'ring' && f.col === G ? f.r <= 18 ? ['rise', .5] : f.r === 50 ? ['warden', .7] : f.r === 62 ? ['quake', .35] : ['bones', .42] : null,
    tasgoz: f => f.k === 'bolt' ? ['snake', .3] : f.k === 'boom' && f.col === '190,195,170' ? ['shatter', .5] : f.k === 'ring' && f.col === '196,255,61' ? ['stoned', .4] : null,
    zincir: f => f.k === 'bolt' ? f.d > .22 ? ['execute', .42] : ['hook', .28] : f.k === 'ring' && f.col === '255,130,60' ? ['slam', .5] : null,
    kovan: f => f.k === 'bolt' && f.col ? ['bees', .36] : null,
    falci: f => f.k === 'bolt' ? ['strike', .26] : f.k !== 'ring' ? null : f.col === '255,215,130' ? ['sun', .42] : f.col === '190,205,255' ? ['moon', .4] : f.col === '125,155,255' ? ['fan', .45] : f.col === '200,215,255' ? ['arcana', .9] : null,
    adak: f => f.k === 'ring' && f.col === '255,48,72' ? f.r >= 400 ? ['rite', .9] : ['nova', .4] : null,
  };
  const DIK = { on: [[-9, 2, 1], [1, 4, 0], [9, 2, 2]], arka: [[-5, -3, 1], [5, -3, 2]] };
  const dikit = (z, on_) => { const k = z.t > .38 ? out((.5 - z.t) / .12) : sik(z.t * 5), x = X(z.x), y = Y(z.y); if (!on_) isik(x, y, 17, 10, 'e', .8 * k); for (const [a, b, i] of on_ ? DIK.on : DIK.arka) yuksel(DIKEN[i], x + a, y + b, k); };
  const boy = e => e.isBoss ? 17 : 6, tepe = e => e.isBoss ? 42 : 19;

  const base = window.HEROX;
  window.HEROX = (S_, ch) => {
    const h = base(S_, ch), id = ch.id; if (!h) return h;
    const L = k => S_.lv(id + '_' + k), V = k => S_.sv(id + '_' + k), M = k => S_.mastered(id + '_' + k), st = h.st, sum = h.sum, harita = MAP[id];
    h.drawProj = (c, b) => { if (b.look === 'void') b.r8 = 3.2 * (L('yogun') ? 1 + V('yogun') * .6 : 1); E.mermi(c, b, S_.S.t); };
    if (!harita) { h.drawGround = c => { const s = S_.S; for (const z of s.zones) if (!TEMEL.has(z.k)) E.yer(c, z, s.t); E.kahAlt(c, s, L, M); }; h.drawTop = c => E.kahUst(c, S_.S, L, M, sum, id); return h; }
    let ek = 0; const kiliclar = () => ({ n: M('harita') ? 6 : 4, r: 62 * (L('harita') ? 1 + V('harita') : 1) });
    h.drawGround = c => {
      const s = S_.S, p = s.p, t = s.t, px = X(p.x), py = Y(p.y), cok_ = s.fx.length > 7;
      for (const f of s.fx) if (!f.e6 && f.k !== 'e6') { const m = harita(f); if (m) { f.e6 = m[0]; f.d = mx(f.d, m[1]); f.k = 'e6'; f.hot = L('kizgin') > 0; f.many = cok_; } }
      if (id === 'mezarci') {
        if (L('fener')) { const r = k_(150); elips(px, py, r, r * .7, 'y', v => .2 * (1 - v)); cember(px, py, r, r * .7, 1, 'y', a => ((a * 9 + t) % 1 + 1) % 1 < .5); }
        for (const q of st.corpse) { const v = q.t > 7 ? 8 - q.t : 1; elips(X(q.x), Y(q.y) + 1, 7, 2.6, 'm', .8 * v); bas(CESET, X(q.x), Y(q.y) + 3, { q: v }); if (q.t < 1.2 && kare(t, 2, 6)) hal(X(q.x), Y(q.y), 8, 1, 'q', 0); }
        // askerler canavarlarla aynı derinlik sırasında çizilsin diye geçici olarak listeye girer (drawTop çıkarır); FIGUR8.yardimci asker ve bekci
        for (const m of sum.minions) { s.en.push({ x: m.x, y: m.y, vx: m.f, type: '@' + (m.k === 'bekci' ? 'b' : 's') + (m.hitA > 0 ? 1 : 0), seed: m.x0 ??= Math.random() * 9, hp: 1, max: 1, flash: 0, r: 0 }); ek++; }
      }
      if (id === 'tasgoz') {
        const r = k_(p.range * (L('uzun') ? 1 + V('uzun') : 1)), half = st.wide > 0 ? Math.PI : ch.atk.arc * Math.PI / 360 * (M('keskin') ? 1.5 : 1), tam = half > 3;
        // bakış konisi: açı hesabı yerine kenar doğrularına uzaklık, kalabalıkta hız için
        const W_ = c.gen, H_ = c.yuk, n1x = -sin(st.a - half), n1y = cos(st.a - half), n2x = sin(st.a + half), n2y = -cos(st.a + half), dar = half < Math.PI / 2, L_ = ID.L, l_ = ID.l;
        for (let j = mx(0, F(py - r)); j <= mn(H_ - 1, py + r); j++) for (let i = mx(0, F(px - r)); i <= mn(W_ - 1, px + r); i++) { const dx = i - px, dy = j - py, D2 = dx * dx + dy * dy; if (D2 > r * r || D2 < 25) continue; if (!tam) { const u = dx * n1x + dy * n1y, v = dx * n2x + dy * n2y; if (dar ? u < 0 || v < 0 : u < 0 && v < 0) continue; if (ab(dar ? mn(u, v) : mx(u, v)) < 1.1) { pix(i, j, l_); continue; } } const e = Math.sqrt(D2) / r, w = (e - t * .7) * 3; if (w - F(w) < .1) kap(i, j, L_, .75 * (1 - e * .5)); else kap(i, j, e < .5 ? L_ : l_, .34 * (1 - e * .75)); }
        for (const e of s.en) { const w = e.statue > 0 ? '#' : (e.stone || 0) > e.max * .3 ? '%' : ''; if (w) { e.ty0 = e.type; e.type = w + e.type; } }
      }
      for (const z of s.zones) {
        const a = sik(z.t * 1.5), x = X(z.x), y = Y(z.y);
        if (z.k === 'honey') { const r = k_(z.r) * (.3 + .7 * out(sik((5 - z.t) * 3.4))), ry = r * .7; elips(x, y, r, ry, (dx, dy, v) => { const D = Math.sqrt(v), n = .9 + .1 * E.puruz(Math.atan2(dy, dx), z.x); if (D > n) return 0; if (D > n - .07) return 'Y'; if (D > n - .13) return 'o'; const u = PETEK[((R(dy) % 4) + 4) % 4][((R(dx) % 12) + 12) % 12] === 'o'; return dx < 0 && dy < -ry * .45 && D < .72 && !u ? 'q' : u ? 'o' : 'y'; }, a); for (let i = 0; i < 4; i++) { const q = (t * .6 + rn(i + z.x)) % 1, w = rn(i * 5 + z.x) * TAU, d = r * .7 * rn(i * 3 + 2); if (q < .7) { cember(x + cos(w) * d, y + sin(w) * d * .7, 1 + q * 2, 1 + q * 1.6, 1, 'q'); } } }
        else if (z.k === 'mum') { const r = k_(z.r); buyu(x, y, r, a); const N = []; for (let i = 0; i < 10; i++) { const w = i * TAU / 10 - TAU / 4 + .31; N.push([x + cos(w) * r, y + sin(w) * r * .7, i]); } N.sort((a, b) => a[1] - b[1]); for (const [u, v, i] of N) { isik(u, v - 6, 7, 6, 'f', .5 * a); bas(MUM, u, v + 1, { q: a }); if (rn(i) < a) bas(B.al[kare(t + i * .37, 3, 9)], u, v - 6); } }
        else if (z.k === 'dikit') dikit(z, 0);
        else if (!TEMEL.has(z.k)) E.yer(c, z, t);
      }
    };
    h.drawTop = c => {
      const s = S_.S, p = s.p, t = s.t, px = X(p.x), py = Y(p.y);
      if (ek) { s.en.length -= ek; ek = 0; }
      if (id === 'tasgoz') for (const e of s.en) if (e.ty0) { e.type = e.ty0; e.ty0 = null; }
      if (id === 'mezarci') for (const m of sum.minions) if (m.life < 1.5 && kare(m.life, 2, 8)) hal(X(m.x), Y(m.y), 6, 1, 'q', 0);
      for (const z of s.zones) if (z.k === 'dikit') dikit(z, 1);
      let on_ = null; const say = [0];
      for (const e of S_.targets()) {
        const x = X(e.x), y = Y(e.y), q = boy(e), r = mx(5, k_(e.r + 5));
        if (e.link > 0) { if (on_) zincir(X(on_.x), Y(on_.y) - boy(on_), x, y - q, 1); cember(x, y - q + 2, r + 1, r * .4 + 1, 2, 'k'); cember(x, y - q + 2, r + 1, r * .4 + 1, 1, 'f', a => ((a * 3) % 1 + 1) % 1 < .6); on_ = e; }
        if (e.burn > 0) for (let i = 0; i < 2; i++) bas(B.al[kare(t + e.x + i * .4, 3, 10)], x + (i ? 3 : -3), y - q + 2 - i * 3);
        if (e.bleed > 0) for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i * .5 + e.x) % 1; if (k < .75) { pix(x + (i ? 3 : -3), R(y - q + k * 6), ID.e); pix(x + (i ? 3 : -3), R(y - q + k * 6) - 1, ID.R); } }
        if (e.honey > 0) { cember(x, y, r, 1.8, 2, 'o'); cember(x, y, r, 1.4, 1, 'y'); }
        if (e.bee > 0 && say[0]++ < 24) { const n = 2 + e.bee * 2; for (let i = 0; i < n; i++) { const w = (i % 2 ? -1 : 1) * (3.4 + i % 3), a = t * w + i * TAU / n + e.x; ari(x + cos(a) * (r + 1), y - q + sin(a * 1.3) * (e.isBoss ? 13 : 5), t + i * .1, -sin(a) * w < 0); } }
        if (e.doom > 0) { const k = 1 - e.doom / .8, yy = y - tepe(e) - 3 + k * k * 6; bas(KIYAMET, x + (k > .5 ? kare(t, 2, 20) : 0), yy + 5); cember(x, yy, 7.5, 7.5, 1, '6', yay(-TAU / 4, -TAU / 4 + TAU * (1 - k))); }
      }
      if (id === 'zincir') for (const o of st.hold) { const x = X(o.e.x), y = Y(o.e.y) - 5, hot = L('kizgin') > 0, r = k_(o.r); for (let i = 1; i < 16; i++) { const a = o.a - i * .06; for (let j = -4; j <= 4; j += 1) kap(R(px + cos(a) * (r + j)), R(py - 5 + sin(a) * (r + j) * .85), ID[hot ? (i < 6 ? 'y' : 'f') : i < 6 ? 'w' : 'G'], .55 * (1 - i / 16) * (1 - ab(j) / 6)); } zincir(px, py - 9, x, y, hot); bas(kancaB(o.a), x, y); }
      if (id === 'kovan' && L('muhafiz')) cember(px, py - 1, k_(52), k_(52) * .7, 1, 'Y', a => ((a * 5 + t) % 1 + 1) % 1 < .4);
      if (id === 'falci') {
        for (const o of st.open) if (o.k === 'kilic') { const { n, r } = kiliclar(), q = k_(r); for (let i = 0; i < n; i++) { const a = t * 4.2 + i * TAU / n; for (let j = 2; j < 9; j++) pix(R(px + cos(a - j * .07) * q), R(py - 6 + sin(a - j * .07) * q), ID[j < 5 ? 'w' : '6']); bas(kilicB(a), px + cos(a) * q, py - 6 + sin(a) * q); } }
        // başın üstünde açık kartlar, yanında sıradaki kart, altta kalan süre
        const n = st.open.length, y = py - 40; st.open.forEach((o, i) => { const x = px + R((i - (n - 1) / 2) * 16), k = sik(o.t * 5); if (k < .35) bas(B.KARTB, x, y + 5); else if (k < .65) bas(kartK(KART[o.k]), x, y + 5); else bas(kart(KART[o.k]), x, y + 9); });
        if (n) { const w = 16 * n - 3; for (let i = -1; i <= w; i++) for (let j = 0; j < 3; j++) pix(px - (w >> 1) + i, y + 11 + j, j === 1 && i >= 0 && i < w * sik(st.ct / 4) ? ID['6'] : ID.k); }
        if (st.deck.length) bas(kartK(KART[st.deck[0]]), px + n * 8 + 7, y + 9);
      }
      if (id === 'adak') {
        for (const b of st.blood) { const a = Math.atan2(p.y - 16 - b.y, p.x - b.x), uc = b.t > .3, x = X(b.x), y = Y(b.y); if (uc) { for (let i = 3; i < 9; i++) pix(R(x - cos(a) * i), R(y - sin(a) * i), ID[i < 6 ? 'e' : 'R']); bas(damlaB(a), x, y); } else bas(B.KANL, x, y - R(sin(b.t / .3 * Math.PI) * 5), { ay: 4 }); }
        if (st.sh > 0) { const k = sik(st.sh / (p.maxhp * (V('kadeh') || .08))), y = py - 14; cember(px, y, 12, 16, k > .5 ? 2 : 1, 'e', a => rn(F(a * 6)) < .35 + k); cember(px, y, 12, 16, 1, 'w', yay(3.6, 4.4)); elips(px, y, 12, 16, 'e', v => v > .5 ? .3 * k * v : 0); }
      }
      for (const f of s.fx) if (f.e6) FX[f.e6](f, sik(f.t / f.d), X(f.x), Y(f.y));
    };
    return h;
  };
  const TEMEL = E.TEMEL; // bunları game.js'in kendi döngüsü çizer
  const birlesim = window.FUSE; if (birlesim) window.FUSE = (a, ch) => { const f = birlesim(a, ch); if (f) f.draw = c => E.birles(c, f, a.S.p, ch.id); return f; };
  E.fx6 = FX; E.fx6ciz = (ad, f, k) => FX[ad](f, k, X(f.x), Y(f.y));
})();
