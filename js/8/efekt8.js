// Savaş efektleri, 8 bit. Efektler ekran boyunda küçük bir renk numarası tamponuna çizilir, sonra tek seferde basılır: yumuşatma, yarı saydamlık, degrade yoktur.
// Yarı saydam görünmesi gereken her şey zemine sabitlenmiş seyrek noktadır. Kullanım: g = EFEKT8.ac(c); ... EFEKT8.kapat(c). Bağlantı noktaları UYGULAMA-NOTU.md'de.
window.EFEKT8 = (() => {
  const A = PARCA, { ID, RGB, buf, on, outline, map, put } = PX, TAU = Math.PI * 2, R = Math.round, F = Math.floor, ab = Math.abs, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, mn = Math.min, mx = Math.max;
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
  const rn = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - F(v); }, out = k => 1 - (1 - k) ** 3, kare = (t, n, hz) => ((F(t * hz) % n) + n) % n, sik = (v, a = 0, b = 1) => mx(a, mn(b, v));

  /* ================= tampon ================= */
  let d, W = 0, H = 0, OX = 0, OY = 0, K = .365, cv, cx, im, u, x0=0, x1=0, y0 = 0, y1 = 0;
  const id = c => typeof c === 'string' ? ID[c] : c;
  const X = x => R(x * K + OX), Y = y => R(y * K + OY);
  const pix = (x, y, i) => { if (x >= 0 && y >= 0 && x < W && y < H) { d[y * W + x] = i; if(x<x0)x0=x;if(x>x1)x1=x; if (y < y0) y0 = y; if (y > y1) y1 = y; } };
  const sey = (x, y) => B4[((y - OY) & 3) * 4 + ((x - OX) & 3)]; // zemine sabit seyreltme deseni
  const kap = (x, y, i, q) => { if (q >= .95 || sey(x, y) < q) pix(x, y, i); };
  function ac(c) {
    const w = c.canvas.width, h = c.canvas.height, m = c.getTransform();
    if (w !== W || h !== H) { W = w; H = h; d = new Uint8Array(w * h); cv = document.createElement('canvas'); cv.width = w; cv.height = h; cx = cv.getContext('2d'); im = cx.createImageData(w, h); u = new Uint32Array(im.data.buffer); }
    K = m.a; OX = R(m.e); OY = R(m.f); x0=W;x1=-1;y0 = H; y1 = -1; G.sifir(m); return G;
  }
  function kapat(c) {
    if(y1<y0)return;
    // Yalnız değişen dikdörtgeni dönüştür ve aktar; boş kare sütunlarını kopyalama.
    const w=x1-x0+1,h=y1-y0+1;
    for(let y=y0;y<=y1;y++){const a=y*W+x0,z=a+w;for(let i=a;i<z;i++)u[i]=RGB[d[i]];d.fill(0,a,z);}
    cx.putImageData(im,0,0,x0,y0,w,h);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(cv,x0,y0,w,h,x0,y0,w,h);c.restore();x0=W;x1=-1;y0=H;y1=-1;
  }

  /* ================= şekiller (ekran pikseli) ================= */
  // dolu elips: f(dx, dy, uzaklık²) -> renk ya da 0; q kaplama oranı (sayı ya da uzaklık² -> oran)
  const elips = (cx, cy, rx, ry, c, q = 1) => { if (rx < .5 || ry < .5) return; const f = typeof c === 'function' ? c : 0, i = f ? 0 : id(c), qf = typeof q === 'function'; for (let y = mx(0, F(cy - ry)); y <= mn(H - 1, cy + ry); y++) { const b = (y - cy) / ry, w = 1 - b * b; if (w <= 0) continue; const s = rx * Math.sqrt(w); for (let x = mx(0, Math.ceil(cx - s)); x <= mn(W - 1, cx + s); x++) { const a = (x - cx) / rx, r = a * a + b * b, k = f ? f(x - cx, y - cy, r) : i; if (k) kap(x, y, id(k), qf ? q(r) : q); } } };
  // çember: w piksel kalın; f(açı) false ise boş kalır
  const cember = (cx, cy, rx, ry, w, c, f, q = 1) => { const i = id(c), o = mx(.5, w / 2), a = rx + o, b = ry + o, e = mx(0, rx - o), g = mx(0, ry - o); for (let y = mx(0, Math.ceil(cy - b)); y <= mn(H - 1, cy + b); y++) { const v = (y - cy) / b, s = a * Math.sqrt(mx(0, 1 - v * v)), z = ab(y - cy) < g ? e * Math.sqrt(1 - ((y - cy) / g) ** 2) : 0; for (const [p, r] of z > 0 ? [[-s, -z], [z, s]] : [[-s, s]]) for (let x = mx(0, Math.ceil(cx + p)); x <= mn(W - 1, cx + r); x++) if (!f || f(Math.atan2((y - cy) / ry, (x - cx) / rx))) kap(x, y, i, q); } };
  const yay = (a0, a1) => a => { let q = (a - a0) % TAU; if (q < 0) q += TAU; return q <= a1 - a0; };
  const cizgi = (xa, ya, xb, yb, w, c, q = 1) => { const i = id(c); if (w < 1.7) { let x = R(xa), y = R(ya); const p = R(xb), r = R(yb), dx = ab(p - x), dy = -ab(r - y), sx = x < p ? 1 : -1, sy = y < r ? 1 : -1; let e = dx + dy; for (let n = 0; n < 900; n++) { kap(x, y, i, q); if (x === p && y === r) break; const g = 2 * e; if (g >= dy) { e += dy; x += sx; } if (g <= dx) { e += dx; y += sy; } } return; }
    const h = w / 2, dx = xb - xa, dy = yb - ya, l = dx * dx + dy * dy || 1e-6; for (let y = mx(0, F(mn(ya, yb) - h)); y <= mn(H - 1, mx(ya, yb) + h); y++) for (let x = mx(0, F(mn(xa, xb) - h)); x <= mn(W - 1, mx(xa, xb) + h); x++) { const t = sik(((x - xa) * dx + (y - ya) * dy) / l), e = x - xa - dx * t, g = y - ya - dy * t; if (e * e + g * g <= h * h) kap(x, y, i, q); } };
  const cok = (p, c, q = 1, tek) => dolgu([p], id(c), q, tek);
  function dolgu(L, i, q, tek, renk) { let a = 1e9, z = -1e9; for (const p of L) for (const [, y] of p) { if (y < a) a = y; if (y > z) z = y; } a = mx(0, F(a), kes ? kes[1] : 0); z = mn(H - 1, z, kes ? kes[3] : 1e9); const l0 = kes ? kes[0] : 0, l1 = kes ? kes[2] : W - 1;
    for (let y = a; y <= z; y++) { const xs = [], v = y + .5; for (const p of L) for (let n = 0; n < p.length; n++) { const s = p[n], e = p[(n + 1) % p.length]; if ((s[1] <= v) !== (e[1] <= v)) xs.push([s[0] + (v - s[1]) / (e[1] - s[1]) * (e[0] - s[0]), e[1] > s[1] ? 1 : -1]); } xs.sort((m, n) => m[0] - n[0]); let w = 0; for (let n = 0; n < xs.length - 1; n++) { w += xs[n][1]; if (tek ? n & 1 : !w) continue; for (let x = mx(l0, Math.ceil(xs[n][0] - .5)); x <= mn(l1, xs[n + 1][0] - .5); x++) { if (renk) { const r = renk(x, y); kap(x, y, r[0], r[1] * q); } else kap(x, y, i, q); } } } }
  // hazır resim: (x, y) ekran pikseli; q < 1 ise seyrelir
  const bas = (b, x, y, o = {}) => { const ax = o.ax ?? b.ax ?? b.w >> 1, ay = o.ay ?? b.ay ?? b.h, q = o.q ?? 1, c = o.c ? ID[o.c] : 0; x = R(x); y = R(y); const X0 = x - (o.f ? b.w - 1 - ax : ax), Y0 = y - ay; for (let j = mx(0, -Y0); j < b.h && Y0 + j < H; j++) for (let i = 0; i < b.w; i++) { const v = b.d[j * b.w + (o.f ? b.w - 1 - i : i)]; if (v) kap(X0 + i, Y0 + j, c || v, q); } };
  // seyrek ışık lekesi
  const isik = (x, y, rx, ry, c, q) => { if (q > .02) elips(x, y, rx, ry, c, r => q * (1 - r)); };

  /* ================= hazır parçalar ================= */
  const O = s => outline(map(s)), DN = new Map();
  // döndürülmüş resim: açı 16 (ya da n) yöne yuvarlanır, her yön bir kez baştan çizilir. açı 0 = sağ; parçalar yukarı bakar
  const don = (ad, a, r, s, f, n = 16, kon = 1) => { const i = ((R(a / TAU * n) % n) + n) % n, key = ad + '|' + i; let b = DN.get(key); if (!b) { b = on(buf(2 * r + 1, 2 * r + 1), () => A.yer(r + .5, r + .5, 1, i * 360 / n + 90, () => A.boy(s, f))); b.ax = b.ay = r; if (kon) { b = outline(b); b.ax = b.ay = r + 1; } DN.set(key, b); } return b; };
  const tek = (ad, f) => { let b = DN.get(ad); if (!b) DN.set(ad, b = f()); return b; };
  const AL = [`
...e...
..ee...
..efe..
.effe..
.effee.
effyfe.
efyyffe
efyqyfe
.fyqyf.
..yyf..`, `
....e..
...ee..
.e.ef..
.effe..
eeffye.
efyyfe.
efyyffe
efyqyfe
.fqqyf.
..yyf..`, `
..e....
..ee.e.
..fee..
.effe..
.efyfee
.fyyyfe
efyqyfe
efqqyfe
.fyqyf.
..fyy..`].map(map), al = [`
..e..
.ee..
.efe.
efyfe
eyqye
.fyf.`, `
...e.
.eee.
.fef.
efyfe
eyqye
.fyf.`, `
.e...
.ee..
.efe.
efyfe
eyqye
.fyf.`].map(map);
  const renkle = (b, m) => { const o = buf(b.w, b.h), t = {}; for (const k in m) t[ID[k]] = ID[m[k]]; for (let i = 0; i < b.d.length; i++) o.d[i] = t[b.d[i]] || b.d[i]; return o; };
  const YILD = [map(`
..q..
..w..
qwwwq
..w..
..q..`), map(`
.q.
qwq
.q.`), map('w')], KURU = map(`
.www.
wwwww
wkwkw
wwkww
.wbw.`), ARTI = O(`
..a..
..a..
aawaa
..a..
..9..`), KEMIK = [O(`
w....w
wwwwww
w....b`), O(`
.ww
.ww
.wb
.w.
ww.
wb.`)], TASC = [map(`
.GG
Ggg
gSs`), map(`
GG.
gSS
.s.`), map(`
Gg
Ss`)], TOPR = [map(`
.3.
322
.1.`), map(`
32
21`)];
  const TUZAK = [O(`
..G.....G..
.GgG...GgG.
.gS.S.S.Sg.
GSwgSgSgwSs
gS.wSwSw.Ss
.SgSSoSSgs.
...sSSSs...`), O(`
G.........G
GG.......Gg
.GgG.w.GgS.
.wSwSwSwSw.
gSSgSoSgSSs
.sSSSSSSSs.`)], MAYIN = [0, 1].map(f => O(`
...${f ? 'f' : 'S'}...
..${f ? 'fqf' : 'SRS'}..
.gG${f ? 'f' : 'S'}SS.
gGSSSSs
.sSSss.`));
  const CUBUK = tek('cubuk', () => outline(on(buf(9, 18), () => { A.D(4, 4, 1.6, 12, x => x < 5 ? 'f' : 'o'); for (const y of [7, 10, 13]) A.D(2.6, y, 4, 1, 'y'); A.E(4.6, 3, 2.6, 2.6, ['w', 'q', 'y']); A.D(1, 15, 7, 2, (x, y) => y < 16 ? 'g' : 's'); })));
  const HOPAR = [0, 1].map(f => outline(on(buf(13, 17), () => { A.D(0, 0, 13, 17, (x, y) => x < 1 || y < 1 ? 'S' : x > 11 ? 'n' : 'd'); A.E(6.5, 11, 4.6 + f * .4, 4.6 + f * .4, (x, y, a, b) => hyp(a, b) < .34 ? 'q' : hyp(a, b) < .66 ? '7' : '8'); A.E(6.5, 3.6, 2.2, 2.2, (x, y, a, b) => hyp(a, b) < .5 ? 'q' : '8'); })));
  const PANEL = O(`
...ffff...
..fyyyyo..
.fy....oo.
fy......oR
fy......oR
.oo....oR.
..ooooRR..`), PANELF = O(`
..qyyf..
.qyyyff.
qyyffffo
yyffffoo
.yffffo.
..ffoo..`);
  const TAC = { kan: ['w', '8', 'e', 'R'], ates: ['q', 'y', 'f', 'e'], altin: ['w', 'q', 'y', 'o'], buz: ['w', 'T', '6', '5'], mor: ['w', '8', 'v', 'P'], yesil: ['q', 'L', 'l', 'C'], nane: ['w', 'a', '9', 't'], pembe: ['w', '8', '7', 'p'], kemik: ['w', 'w', 'b', 'B'], su: ['w', 'T', 'u', 't'], tas: ['w', 'G', 'g', 'S'], yildirim: ['w', 'T', '6', '5'] };
  // 'r,g,b' ya da '#rrggbb' -> dört tonlu renk ailesi (açıktan koyuya)
  const AIL = {}, OR = { kan: [225, 45, 60], ates: [255, 150, 60], altin: [255, 215, 130], buz: [130, 190, 255], mor: [165, 120, 245], yesil: [170, 240, 70], nane: [60, 224, 160], pembe: [240, 120, 190], kemik: [235, 225, 180], su: [120, 220, 240], tas: [190, 195, 180] };
  const rgb = s => { if (s[0] === '#') { const n = parseInt(s.slice(1), 16); return s.length < 5 ? [(n >> 8) * 17, (n >> 4 & 15) * 17, (n & 15) * 17, 1] : [n >> 16 & 255, n >> 8 & 255, n & 255, 1]; } const m = s.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : [0, 0, 0, 0]; };
  const aile = s => { if (!s) return TAC.altin; if (Array.isArray(s)) return s; if (TAC[s]) return TAC[s]; if (AIL[s]) return AIL[s]; const q = rgb(s); let b = 'altin', e = 1e9; for (const k in OR) { const o = OR[k], n = 2 * (o[0] - q[0]) ** 2 + 4 * (o[1] - q[1]) ** 2 + 3 * (o[2] - q[2]) ** 2; if (n < e) { e = n; b = k; } } return AIL[s] = TAC[b]; };

  /* ================= 2B çizim taklidi: eski çizgisel efektler aynı komutlarla piksele çizilsin ================= */
  let kes = null; const RK = {};
  const renk = s => { if (RK[s]) return RK[s]; const [r, g, b, a] = s === 'transparent' ? [0, 0, 0, 0] : rgb(s === 'white' ? '#ffffff' : s); let i = 1, e = 1e9; for (const k in PX.PAL) { const n = parseInt(PX.PAL[k].slice(1), 16), q = 2 * ((n >> 16) - r) ** 2 + 4 * ((n >> 8 & 255) - g) ** 2 + 3 * ((n & 255) - b) ** 2; if (q < e) { e = q; i = ID[k]; } } return RK[s] = [i, a]; };
  const G = (() => {
    let m = [1, 0, 0, 1, 0, 0], ys = [], L = [], p = null; const st = { globalAlpha: 1, fillStyle: '#fff', strokeStyle: '#fff', lineWidth: 1, dash: [] };
    const tx = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]], cbn = n => { m = [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; };
    const g = {
      sifir(t) { m = [t.a, t.b, t.c, t.d, OX, OY]; ys = []; L = []; p = null; kes = null; Object.assign(st, { globalAlpha: 1, lineWidth: 1, dash: [] }); }, canvas: null,
      save() { ys.push([m.slice(), { ...st }, kes]); }, restore() { const o = ys.pop(); if (o) { m = o[0]; Object.assign(st, o[1]); kes = o[2]; } },
      translate(x, y) { cbn([1, 0, 0, 1, x, y]); }, rotate(a) { cbn([cos(a), sin(a), -sin(a), cos(a), 0, 0]); }, scale(x, y) { cbn([x, 0, 0, y, 0, 0]); }, setTransform(a, b, c, e, f, h) { m = [a, b, c, e, f, h]; }, getTransform() { return { a: m[0], b: m[1], c: m[2], d: m[3], e: m[4], f: m[5] }; },
      beginPath() { L = []; p = null; }, moveTo(x, y) { L.push(p = [tx(x, y)]); }, lineTo(x, y) { if (!p) return g.moveTo(x, y); p.push(tx(x, y)); }, closePath() { if (p && p.length) { p.kapali = 1; const s = p[0]; L.push(p = [s]); } },
      ellipse(x, y, rx, ry, r, a0, a1, ters) { let s = a1 - a0; if (ters) { if (s > 0) s = s % TAU - TAU; if (s < -TAU) s = -TAU; } else { if (s < 0) s = s % TAU + TAU; if (s > TAU) s = TAU; } const n = mx(6, mn(60, Math.ceil(ab(s) * mx(3, Math.sqrt(mx(rx, ry) * K) * 2)))), c = cos(r), e = sin(r); for (let i = 0; i <= n; i++) { const a = a0 + s * i / n, X = rx * cos(a), Y = ry * sin(a); g.lineTo(x + c * X - e * Y, y + e * X + c * Y); } },
      arc(x, y, r, a0, a1, t) { g.ellipse(x, y, r, r, 0, a0, a1, t); }, rect(x, y, w, h) { g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); }, roundRect(x, y, w, h) { g.rect(x, y, w, h); },
      _son() { return p ? p[p.length - 1] : null; },
      bezierCurveTo(a, b, c, e, x, y) { const s = p[p.length - 1], q = [s, tx(a, b), tx(c, e), tx(x, y)]; for (let i = 1; i <= 10; i++) { const t = i / 10, v = 1 - t, f = j => v * v * v * q[0][j] + 3 * v * v * t * q[1][j] + 3 * v * t * t * q[2][j] + t * t * t * q[3][j]; p.push([f(0), f(1)]); } },
      quadraticCurveTo(a, b, x, y) { const s = p[p.length - 1], q = [s, tx(a, b), tx(x, y)]; for (let i = 1; i <= 8; i++) { const t = i / 8, v = 1 - t, f = j => v * v * q[0][j] + 2 * v * t * q[1][j] + t * t * q[2][j]; p.push([f(0), f(1)]); } },
      createRadialGradient(x0, y0, r0, x, y, r) { return { r0, r, x, y, s: [], addColorStop(o, c) { this.s.push([o, renk(c)]); } }; }, createLinearGradient(x0, y0, x1, y1) { return { dz: [x0, y0, x1, y1], s: [], addColorStop(o, c) { this.s.push([o, renk(c)]); } }; },
      _boya(z) { if (typeof z === 'string') return 0; const n = m, D = n[0] * n[3] - n[1] * n[2]; return (X, Y) => { const a = X - n[4], b = Y - n[5], x = (n[3] * a - n[2] * b) / D, y = (-n[1] * a + n[0] * b) / D; let t; if (z.dz) { const [p0, q0, p1, q1] = z.dz, l = (p1 - p0) ** 2 + (q1 - q0) ** 2; t = ((x - p0) * (p1 - p0) + (y - q0) * (q1 - q0)) / l; } else t = (hyp(x - z.x, y - z.y) - z.r0) / (z.r - z.r0); t = sik(t); let i = 0; while (i < z.s.length - 2 && t > z.s[i + 1][0]) i++; const s = z.s[i], e = z.s[i + 1], v = sik((t - s[0]) / (e[0] - s[0] || 1)), al = s[1][1] + (e[1][1] - s[1][1]) * v; return [v < .5 && s[1][1] > 0 || !e[1][1] ? s[1][0] : e[1][0], al]; }; },
      fill(k) { const L2 = L.filter(q => q.length > 2); if (!L2.length) return; const f = g._boya(st.fillStyle); if (f) dolgu(L2, 0, st.globalAlpha, k === 'evenodd', f); else { const [i, a] = renk(st.fillStyle), q = a * st.globalAlpha; if (q > .03) dolgu(L2, i, q > .82 ? 1 : q, k === 'evenodd'); } },
      stroke() { const [i, a] = renk(st.strokeStyle), q0 = a * st.globalAlpha, q = q0 > .6 ? 1 : q0 * 1.3, w = mx(1, st.lineWidth * Math.sqrt(ab(m[0] * m[3] - m[1] * m[2]))); if (q < .04) return; const D = st.dash.length ? st.dash.map(v => v * K) : 0; let u = 0; for (const s of L) { const n = s.length; for (let j = 0; j < (s.kapali ? n : n - 1); j++) { const [x, y] = s[j], [X, Y] = s[(j + 1) % n]; if (D) { const l = hyp(X - x, Y - y); for (let b = 0; b < l; b++) { const o = (u + b) % (D[0] + D[1]); if (o < D[0]) cizgi(x + (X - x) * b / l, y + (Y - y) * b / l, x + (X - x) * b / l, y + (Y - y) * b / l, w, i, q); } u += l; } else cizgi(x, y, X, Y, w, i, q); } } },
      fillRect(x, y, w, h) { const o = L, q = p; L = []; g.rect(x, y, w, h); if (hyp(w * m[0], w * m[1]) < 1 || hyp(h * m[2], h * m[3]) < 1) { const [a, b] = tx(x + w / 2, y + h / 2), [i, e] = renk(st.fillStyle), s = hyp(w * m[0], w * m[1]) > hyp(h * m[2], h * m[3]); cizgi(...(s ? tx(x, y + h / 2) : tx(x + w / 2, y)), ...(s ? tx(x + w, y + h / 2) : tx(x + w / 2, y + h)), 1, i, sik(e * st.globalAlpha * 1.2)); } else g.fill(); L = o; p = q; },
      strokeRect(x, y, w, h) { const o = L, q = p; L = []; g.rect(x, y, w, h); g.stroke(); L = o; p = q; }, clearRect() { },
      clip() { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const s of L) for (const [x, y] of s) { a = mn(a, x); b = mn(b, y); c = mx(c, x); e = mx(e, y); } kes = [mx(0, Math.ceil(a)), mx(0, Math.ceil(b)), mn(W - 1, F(c)), mn(H - 1, F(e))]; },
      setLineDash(v) { st.dash = v; }, drawImage(b, ...a) { if (!b || !b.d) return; const [x, y] = tx(a[0], a[1]); bas(b, x, y, { ax: 0, ay: 0, q: st.globalAlpha }); }, fillText() { },
      get kes() { return kes; }, get gen() { return W; }, get yuk() { return H; },
    };
    for (const k of ['globalAlpha', 'fillStyle', 'strokeStyle', 'lineWidth']) Object.defineProperty(g, k, { get: () => st[k], set: v => { st[k] = v; } });
    g.lineCap = g.lineJoin = g.font = g.textAlign = ''; g.globalCompositeOperation = 'source-over'; g.shadowBlur = 0; return g;
  })();

  /* ================= ortak efekt parçaları ================= */
  const puruz = (a, s) => .5 + .22 * sin(a * 3 + s) + .16 * sin(a * 5 + s * 2.3) + .12 * sin(a * 9 - s * 1.7);
  const top = (a, s) => .55 * Math.sqrt(ab(sin(a * 3.5 + s))) + .45 * Math.sqrt(ab(sin(a * 2 - s * 1.3))); // duman topakları
  // kıvılcım: merkezden savrulan tek pikseller, 8'inden biri çizgi
  const sacil = (x, y, r, ry, k, n, c, s, up = 0) => { for (let i = 0; i < n; i++) { const a = (i + rn(i + s)) / n * TAU, v = .55 + .45 * rn(i * 3 + s), o = out(k) * v, px = x + cos(a) * r * o, py = y + sin(a) * ry * o - up * sin(k * Math.PI) * v; if (k > .55 + .4 * rn(i * 7 + s)) continue; const q = c[k < .3 ? 0 : k < .6 ? 1 : 2]; pix(R(px), R(py), id(q)); if (i % 2 === 0) pix(R(px - cos(a)), R(py - sin(a) * .7), id(c[mn(3, k < .3 ? 1 : 2)])); } };
  // patlama: beyaz çakma, topaklı ateş topu, içi boşalan duman halkası
  function patla(x, y, r, ry, k, c, s) {
    if (k < .12) { elips(x, y, r * .62, ry * .62, 'w'); cember(x, y, r * .74, ry * .74, 2, c[1]); return; }
    const g = r * (.62 + .38 * out(sik(k * 1.6))), h = ry * g / r, bos = k < .3 ? 0 : ((k - .3) / .7) ** .7 * 1.04, sol = k > .6 ? 1 - (k - .6) / .4 : 1;
    elips(x, y, g, h, (dx, dy, q) => { const a = Math.atan2(dy / h, dx / g), n = top(a, s + (k > .5 ? .5 : 0)), D = Math.sqrt(q), dis = .74 + .26 * n, ic = bos * (.74 + .3 * n); if (D > dis || D < ic) return 0; const t = (D - ic) / (dis - ic + .001) + (dy < 0 ? -.08 : .1) + k * .35; return t < .22 ? (k < .35 ? 'w' : c[0]) : t < .5 ? c[1] : t < .8 ? c[2] : c[3]; }, sol);
    sacil(x, y, r * 1.12, ry * 1.12, k, 14, c, s, r * .3);
  }
  function halka(x, y, r, ry, k, c, w = 3) { const g = r * mn(1, .12 + .9 * out(k)), h = ry * g / r, q = k < .55 ? 1 : 1 - (k - .55) / .5; if (k < .5) isik(x, y, g, h, c[2], .3 * (1 - k * 2)); const kir = k > .5 ? a => ((a * 7 + 9 * sin(a * 3)) % 2 + 2) % 2 > (k - .5) * 2.6 : 0; cember(x, y, g, h, mx(1, w * (1 - k)) + 1, c[2], kir, q); cember(x, y, g, h, mx(1, w * (1 - k) * .6), c[k < .4 ? 0 : 1], kir, q); }
  // hilal savuruş: kuyruktan başa kalınlaşır, dış kenar beyaz
  function savur(x, y, r, a, half, k, c, ic = .42) {
    const bas_ = sik(k * 2.6), kuy = sik((k - .3) / .7) * .95, a0 = a - half, L = 2 * half; if (kuy >= bas_) return; const tam = half > 2.9;
    for (let j = mx(0, F(y - r)); j <= mn(H - 1, y + r); j++) for (let i = mx(0, F(x - r)); i <= mn(W - 1, x + r); i++) { const dx = i - x, dy = j - y, D = hyp(dx, dy); if (D > r || D < 2) continue; let q = (Math.atan2(dy, dx) - a0) % TAU; if (q < 0) q += TAU; q /= L; if (q > bas_ || q < kuy) continue; const t = (q - kuy) / (bas_ - kuy), w = r * ic * (tam ? .4 + .6 * t : t * (1 - .5 * mx(0, (t - .85) / .15))) * (1 - k * .5), e = r - D; if (e > w || w < .8) continue; const v = e / w; if (t < .3 && sey(i, j) > t / .3 + .2) continue; pix(i, j, id(e < 1.5 ? c[0] : v < .5 ? c[1] : v < .8 ? c[2] : c[3])); if (v > .72 && sey(i, j) < .4) d[j * W + i] = 0; }
  }
  // şimşek: kırık çizgi, dışı renkli içi beyaz; her karede kırığı değişir
  function simsek(P, c, s, w = 3, sal = 2.4) { const N = []; for (let i = 0; i < P.length - 1; i++) { const [xa, ya] = P[i], [xb, yb] = P[i + 1], l = hyp(xb - xa, yb - ya), n = mx(1, R(l / 7)), nx = -(yb - ya) / (l || 1), ny = (xb - xa) / (l || 1); for (let j = 0; j < n; j++) { const o = j ? (j % 2 ? 1 : -1) * (.5 + rn(j + i * 9 + s) * .9) * sal : 0; N.push([xa + (xb - xa) * j / n + nx * o, ya + (yb - ya) * j / n + ny * o]); } } N.push(P[P.length - 1]);
    for (const [g, q] of [[w, c[2]], [w - 1.4, c[1]], [1, 'w']]) if (g > .5) for (let i = 0; i < N.length - 1; i++) cizgi(...N[i], ...N[i + 1], g, q); return N; }
  // yıldız çakması: k 0..1
  const cak = (x, y, r, c, k = 0) => { const n = mx(0, R(r * (1 - k))); for (let i = 1; i <= n; i++) { const q = id(i < n * .5 ? c[0] : c[1]); pix(x + i, y, q); pix(x - i, y, q); pix(x, y + i, q); pix(x, y - i, q); if (i < n * .45) { pix(x + i, y + i, id(c[1])); pix(x - i, y + i, id(c[1])); pix(x + i, y - i, id(c[1])); pix(x - i, y - i, id(c[1])); } } pix(x, y, ID.w); };
  // zeminde alan: seyrek dolgu, belirgin kenar
  const alan = (x, y, r, ry, c1, c2, q, sol = 1, t = 0) => { elips(x, y, r, ry, c1, v => q * sol * (.55 + .45 * v)); cember(x, y, r, ry, 1, c2, t ? a => ((a + t) * r / 5 % 2 + 2) % 2 < 1.3 : 0, sol); };
  // alev kümesi: yerler sabit, kareler sırayla
  const alevler = (x, y, r, ry, t, s, n, B = AL, q = 1) => { const L = []; for (let i = 0; i < n; i++) { const a = i * 2.4 + s, o = Math.sqrt((i + .5) / n) * .84; L.push([x + cos(a) * r * o, y + sin(a) * ry * o, i]); } L.sort((a, b) => a[1] - b[1]); for (const [a, b, i] of L) if (rn(i + s) < q) bas(B[kare(t + i * .37, 3, 9)], a, b + 2); };
  const ucgen = (x, y, a, r, half, f) => { for (let j = mx(0, F(y - r)); j <= mn(H - 1, y + r); j++) for (let i = mx(0, F(x - r)); i <= mn(W - 1, x + r); i++) { const dx = i - x, dy = j - y, D = hyp(dx, dy); if (D > r) continue; let q = (Math.atan2(dy, dx) - a) % TAU; if (q > Math.PI) q -= TAU; if (q < -Math.PI) q += TAU; if (ab(q) <= half) f(i, j, D / r, q / half, D); } };
  const okB = (x, y, a, L = 5, c = ['w', 'b', 'o', 'e']) => { const dx = cos(a), dy = sin(a), p = (q, w = 0) => [x + dx * q - dy * w, y + dy * q + dx * w]; for (const o of [-1, 1]) cizgi(...p(-L, o), ...p(L, o), 1, 'k'); cizgi(...p(-L), ...p(L - 1), 1, c[2]); cizgi(...p(L - 3, -1.2), ...p(L + 1), 1, c[1]); cizgi(...p(L - 3, 1.2), ...p(L + 1), 1, c[1]); cizgi(...p(L - 2), ...p(L + 1), 1, c[0]); cizgi(...p(-L - 1, -1), ...p(-L + 1), 1, c[3]); cizgi(...p(-L - 1, 1), ...p(-L + 1), 1, c[3]); };

  /* ================= yer etkileri ================= */
  const YER = {
    fire(z, x, y, r, ry, t) { const q = mn(1, z.t * 1.6); elips(x, y, r, ry, 'r', v => q * (.95 - .5 * v)); elips(x, y, r * .7, ry * .7, 'R', v => .7 * q * (1 - v)); alevler(x, y, r * .9, ry * .9, t, z.x, mx(4, R(r * .55)), r > 12 ? AL : al, q); },
    poison(z, x, y, r, ry, t) { const q = mn(1, z.t * 1.6); elips(x, y, r, ry, (dx, dy, v) => Math.sqrt(v) > .86 + .14 * puruz(Math.atan2(dy, dx), z.x) ? 0 : v > .72 ? 'C' : 'l', v => q * (v > .72 ? 1 : .62)); for (let i = 0; i < 7; i++) { const k = (t * .9 + rn(i + z.x)) % 1, a = i * 2.4 + z.y, o = .75 * Math.sqrt((i + .5) / 7), px = R(x + cos(a) * r * o), py = R(y + sin(a) * ry * o); if (rn(i) > q) continue; if (k < .6) { pix(px, py - F(k * 4), ID.L); pix(px + 1, py - F(k * 4), ID.l); } else if (k < .8) { for (const [e, f] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pix(px + e, py - 3 + f, ID.L); pix(px, py - 4, ID.q); } } },
    rain(z, x, y, r, ry, t) { cember(x, y, r, ry, 1, 'y', a => ((a + t * .6) * r / 5 % 2 + 2) % 2 < 1.2); elips(x, y, r, ry, 'm', .3); for (let i = 0; i < 9; i++) { const n = F(t * 5 + i * .37), k = (t * 5 + i * .37) % 1, a = rn(n * 3 + i) * TAU, o = Math.sqrt(rn(n + i * 7)) * .86, px = x + cos(a) * r * o, py = y + sin(a) * ry * o; if (k < .45) okB(px + (1 - k / .45) * 7, py - 4 - (1 - k / .45) * 40, 1.75, 5); else { cizgi(px, py - 6, px - 1, py, 1, 'o'); pix(R(px) - 1, R(py) - 7, ID.e); pix(R(px) + 1, R(py) - 7, ID.e); if (k < .65) { pix(R(px) - 3, R(py) - 1, ID.b); pix(R(px) + 3, R(py) - 1, ID.b); pix(R(px) - 2, R(py) + 1, ID.B); pix(R(px) + 2, R(py) + 1, ID.B); } } } },
    trap(z, x, y) { bas(TUZAK[z.armed > 0 ? 1 : 0], x, y + 3); },
    meteor(z, x, y, r, ry, t) { const k = 1 - z.t / z.d; elips(x, y, r, ry, 'r', .3 + .4 * k); cember(x, y, r, ry, 1, kare(t, 2, 6) ? 'f' : 'e'); const g = 1 - k; cember(x, y, 2 + r * g, (2 + r * g) * .7, 1, 'y'); const s = sik(z.r / 90, .5, 1.5), X = x + g * 58, Yy = y - g * 116, bz = z.buz || z.r === 145, c = bz ? ['w', 'T', '6', '5'] : ['q', 'y', 'f', 'e'];
      for (let i = 13; i > 0; i--) { const o = i / 13, w = (7.5 * s) * (1 - o * .75), j = sin(t * 30 + i * 2) * o * 2; elips(X + o * 15 * s + j, Yy - o * 30 * s, w, w, c[o > .7 ? 3 : o > .35 ? 2 : 1], o > .6 ? .75 : 1); }
      const b = tek('gok' + bz + R(s * 4) + kare(t, 4, 10), () => outline(on(buf(2 * R(8 * s) + 3, 2 * R(8 * s) + 3), () => A.yer(R(8 * s) + 1.5, R(8 * s) + 1.5, 1, kare(t, 4, 10) * 90, () => A.boy(.46 * s, () => { A.kaya(bz ? 'wT6u' : 'fRrm'); A.E(-4, -3, 4, 3, bz ? 'w' : 'y'); A.E(5, 5, 3, 3, bz ? 'T' : 'f'); }))))); bas(b, X, Yy, { ay: b.h >> 1 }); },
    tele(z, x, y, r, ry, t) { const k = sik(1 - z.t / z.d), son = z.t < .2 && kare(t, 2, 16), kc = son ? 'f' : 'e', dol = (i, j, ic) => { if (son) { kap(i, j, ID.e, .7); return; } if ((((i - OX) + (j - OY) + F(t * 14)) & 7) < 2) pix(i, j, ID.R); else kap(i, j, ID[ic ? 'R' : 'r'], ic ? .7 : .45); };
      if (z.shape === 'circle') { elips(x, y, r, ry, (dx, dy, v) => { dol(R(x + dx), R(y + dy), v < k * k); return 0; }); cember(x, y, r, ry, 2, kc); cember(x, y, r * k, ry * k, 1, 'f'); }
      else if (z.shape === 'line') { const L = z.len * K, w = z.w * K / 2, c = cos(z.a), s = sin(z.a), q = (a, b) => [x + c * a - s * b, y + s * a + c * b], p = [q(0, -w), q(L, -w), q(L, w), q(0, w)]; dolgu([p], 0, 1, 0, (i, j) => { dol(i, j, (i - x) * c + (j - y) * s < L * k); return [0, 0]; }); p.forEach((a, i) => cizgi(...a, ...p[(i + 1) % 4], 1, kc)); for (let i = 0; i < 4; i++) { const u = ((i / 4 + t * .8) % 1) * L; if (u > 5) for (const o of [-1, 1]) cizgi(...q(u - 4, o * w * .5), ...q(u, 0), 1, 'f'); } }
      else { ucgen(x, y, z.a, z.r * K, z.half, (i, j, e, q, D) => { if (e * z.r * K > z.r * K - 1.5 || ab(ab(q) - 1) * D * z.half < 1.2) pix(i, j, ID[kc]); else dol(i, j, e < k); }); } },
    hz(z, x, y, r, ry, t) { const q = mn(1, z.t * 1.6); if (z.look === 'fire') return YER.fire(z, x, y, r, ry, t); if (z.look === 'elec') { elips(x, y, r, ry, '4', .5 * q); cember(x, y, r, ry, 1, '6', a => rn(F(a * 4) + kare(t, 9, 12)) > .35); for (let i = 0; i < 3; i++) { const a = rn(i + F(t * 9)) * TAU, b = a + 1.5 + rn(i * 5 + F(t * 9)) * 2; simsek([[x + cos(a) * r * .9, y + sin(a) * ry * .9], [x + cos(b) * r * .9, y + sin(b) * ry * .9]], TAC.yildirim, F(t * 14) + i, 2, 2.4); } return; }
      elips(x, y, r, ry, 'P', v => .5 * q * (1 - v * .5)); cember(x, y, r, ry, 1, 'y', a => ((a - t) * r / 4 % 2 + 2) % 2 < 1.2); for (let i = 0; i < 8; i++) { const k = (t * 1.1 + rn(i + z.x)) % 1, a = i * 2.4, o = .8 * Math.sqrt((i + .5) / 8), n = k < .2 || k > .8 ? 2 : k < .35 || k > .65 ? 1 : 0; if (rn(i) < q) bas(YILD[n], x + cos(a) * r * o, y + sin(a) * ry * o - k * 4, { ay: YILD[n].h >> 1 }); } },
    pull(z, x, y, r, ry, t) { const su = z.look === 'water', q = mn(1, z.t * 2), c = su ? ['w', 'T', 'u', 't', '4'] : ['w', '8', 'v', 'P', 'p']; elips(x, y, r, ry, (dx, dy, v) => { const D = Math.sqrt(v), a = Math.atan2(dy / ry, dx / r), s = ((a / TAU * 3 + D * 1.9 + t * 1.6) % 1 + 1) % 1; if (D < .2) return su ? '4' : 'k'; if (D < .27) return c[0]; return s < .13 ? (D < .6 ? c[0] : c[1]) : s < .34 ? c[2] : s < .62 ? c[3] : c[4]; }, v => q * (v > .6 ? 1.5 - v * 1.25 : 1)); for (let i = 0; i < 8; i++) { const k = (t * .9 + i / 8) % 1, a = i * 2.4 - k * 4, o = 1.05 - k * .85; pix(R(x + cos(a) * r * o), R(y + sin(a) * ry * o), id(c[k > .6 ? 0 : 1])); } },
    quar(z, x, y, r, ry, t) { const q = mn(1, z.t * 1.6); alan(x, y, r, ry, '9', 'a', .4, q); cember(x, y, r - 3, ry - 2.2, 1, 'a', a => ((a + t * .7) * r / 7 % 2 + 2) % 2 < .7, q); for (let i = 0; i < 5; i++) { const k = (t * .7 + i / 5) % 1, a = i * 2.4 + z.x, o = .62; if (k < .85 && rn(i) < q) bas(ARTI, x + cos(a) * r * o, y + sin(a) * ry * o - k * 8 + 3); } },
    spring(z, x, y, r, ry, t) { const q = mn(1, z.t * 1.6); elips(x, y, r, ry, 't', v => q * (.85 - .3 * v)); elips(x, y, r * .72, ry * .72, 'u', .5 * q); cember(x, y, r, ry, 1, 'T', 0, q); for (let i = 0; i < 2; i++) { const k = (t * .8 + i / 2) % 1; cember(x, y, r * k, ry * k, 1, k < .5 ? 'w' : 'T', 0, q * (1.2 - k)); } for (let i = 0; i < 4; i++) { const k = (t * 1.2 + i / 4) % 1, a = i * 1.7 + z.x; pix(R(x + cos(a) * r * .5), R(y + sin(a) * ry * .5 - k * 8), ID[k < .6 ? 'w' : 'T']); } },
    mine(z, x, y, r, ry, t) { const f = z.armed > 0 ? 0 : kare(t, 2, 5); if (f) isik(x, y, 9, 6, 'e', .8); bas(MAYIN[f], x, y + 3); },
    wall(z, x, y, r, ry, t) { const q = mn(1, z.t * 2), n = mx(1, R(z.w / 26)), c = cos(z.a), s = sin(z.a); const L = []; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 26 * K; L.push([x + c * o, y + s * o, i]); } L.sort((a, b) => a[1] - b[1]); for (const [a, b, i] of L) { elips(a, b, 5, 2, 'k', .6); bas(PANEL, a, b - 1 - kare(t + i * .3, 2, 2), { q }); bas(PANEL, a, b - 8 - kare(t + i * .3, 2, 2), { q }); if (kare(t * 2 + i * .7, 5, 3) === 0) cizgi(a - 2, b - 4, a + 1, b - 7, 1, 'q', q); } },
    rift(z, x, y, r, ry, t) { const L = z.len * K, c = cos(z.a), s = sin(z.a), n = mx(3, R(L / 8)), P = []; for (let i = 0; i <= n; i++) { const o = i && i < n ? (rn(i + z.x) - .5) * 7 : 0; P.push([x + c * L * i / n - s * o, y + s * L * i / n + c * o]); } const q = mn(1, z.t * 2); for (const [w, k] of [[6, 'm'], [4, 'k'], [2, kare(t, 2, 6) ? 'f' : 'e'], [1, 'y']]) for (let i = 0; i < n; i++) cizgi(...P[i], ...P[i + 1], w * (1 - ab(i / n - .4) * .7), k, q); for (let i = 1; i < n; i += 2) { cizgi(...P[i], P[i][0] - s * 6 * (i % 4 < 2 ? 1 : -1) + c * 3, P[i][1] + c * 6 * (i % 4 < 2 ? 1 : -1) + s * 3, 2, 'k', q); const k = (t + rn(i)) % 1; pix(R(P[i][0]), R(P[i][1] - k * 9), ID[k < .5 ? 'y' : 'f']); } },
  };
  function yer(g, z, t) { const f = YER[z.k]; if (f) f(z, X(z.x), Y(z.y), z.r * K || 0, z.r * K * .7 || 0, t); }

  /* ================= anlık efektler ================= */
  const FX = {
    swing(f, k, x, y) { savur(x, y, f.r * K + 1, f.a, f.half, k, f.water ? TAC.su : f.c8 ? aile(f.c8) : ['w', 'w', 'G', 'g']); if (k < .75) for (let i = 0; i < 4; i++) { const a = f.a - f.half + 2 * f.half * mn(1, k * 2.6) - i * .1, r = f.r * K * (1 + .12 * i + k * .15); if (rn(i + F(k * 9)) > .4) pix(R(x + cos(a) * r), R(y + sin(a) * r), ID.w); } },
    boom(f, k, x, y) { patla(x, y, f.r * K, f.r * K * .7, k, aile(f.col), f.x); },
    ring(f, k, x, y) { halka(x, y, f.r * K, f.r * K * .7, k, aile(f.col), sik(f.r * K / 9, 2, 5)); if (f.r > 50) sacil(x, y, f.r * K, f.r * K * .7, k, 10, aile(f.col), f.r, 5); },
    bolt(f, k) { const P = f.pts.map(q => [X(q.x), Y(q.y)]); if (f.pts.length === 2 && ab(f.pts[0].x - f.pts[1].x) < 20 && f.pts[1].y - f.pts[0].y > 100 && !f.col) { const [a, b] = P, q = sik(k * 2.2); if (q < 1) okB(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[1] - a[1], b[0] - a[0]), 6); else { cizgi(b[0] + 1, b[1] - 7, ...b, 1, 'o'); cak(...b, 4, ['w', 'b'], k - .4); } return; } if (k > .75 && kare(k, 2, 20)) return; const c = f.col ? aile(f.col) : TAC.yildirim; simsek(P, c, F(k * 5) * 7 + P[0][0], k < .5 ? 3.4 : 2, 2.6); for (let i = 1; i < P.length; i++) cak(...P[i], 5, [c[0], c[1]], k); },
    cone(f, k, x, y) { const r = f.r * K, c = f.col ? TAC.pembe : TAC.ates, b = sik(k * 2.2), kuy = sik((k - .35) / .65); if (f.col) { for (let i = 0; i < 4; i++) { const q = b - i * .22; if (q > .1 && q > kuy) cember(x, y, r * q, r * q, i ? 1.4 : 2.6, c[i ? 1 : 0], a => { let e = (a - f.a) % TAU; if (e > Math.PI) e -= TAU; if (e < -Math.PI) e += TAU; return ab(e) < f.half * (1 - i * .06); }); } ucgen(x, y, f.a, r * b, f.half, (i, j, e) => { if (e > kuy) kap(i, j, ID['7'], .3); }); return; }
      ucgen(x, y, f.a, r * b, f.half, (i, j, e, q, D) => { const n = .5 + .5 * sin(q * 5 + D * .5 - k * 26) * sin(q * 11 - k * 9), dis = 1 - .3 * n * e - ab(q) * .12; if (e > dis || e < kuy * dis) return; const v = (e / dis - kuy) / (1 - kuy) + ab(q) * .28 + n * .16; pix(i, j, id(v < .3 ? c[0] : v < .6 ? c[1] : v < .9 ? c[2] : c[3])); if (e > .8 && sey(i, j) < e - .6) d[j * W + i] = 0; }); },
    beam(f, k, x, y) { const a = X(f.x2), b = Y(f.y2), c = aile(f.col || 'nane'); if (k < .55) cizgi(x, y, a, b, 3, c[1]); cizgi(x, y, a, b, 1, k < .7 ? 'w' : c[1], k < .7 ? 1 : .6); cak(a, b, 5, [c[0], c[1]], k); cak(x, y, 3, [c[0], c[1]], k); },
    dash(f, k, x, y) { const c = cos(f.a), s = sin(f.a), L = 100 * K, b = sik(k * 3), kuy = sik((k - .25) / .75); for (const [o, w, q, l] of [[0, 2.6, 'w', 1], [-3, 1, 'G', .8], [3, 1, 'G', .72], [-5, 1, 'g', .5], [5, 1, 'g', .56]]) { const p = L * mx(kuy, (1 - l) * .6), r = L * b * (.5 + l / 2); if (r > p) cizgi(x + c * p - s * o, y + s * p + c * o, x + c * r - s * o, y + s * r + c * o, w * (1 - k * .5), q); } },
    ozel(f, k, x, y) { const c = aile(f.col), r = f.r * K, q = 1 - k; switch (f.t2) {
      case 'halka': halka(x, y, r, r * .7, k, c, 4); break; case 'patla': patla(x, y, r, r * .7, k, c, f.x); break;
      case 'su': halka(x, y, r, r * .7, k, TAC.su, 3); for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + 1, o = r * out(k) * .75, h = 13 * sin(sik(k * 1.4) * Math.PI), px = R(x + cos(a) * o), py = y + sin(a) * o * .7; cizgi(px, py, px, py - h, 1, 'T'); pix(px, R(py - h), ID.w); } break;
      case 'cokme': cember(x, y, r * q, r * q * .7, 3, c[2]); cember(x, y, r * q, r * q * .7, 1, c[0]); for (let i = 0; i < 12; i++) { const a = i * TAU / 12, p = r * mn(1, q + .25); cizgi(x + cos(a) * p, y + sin(a) * p * .7, x + cos(a) * r * q, y + sin(a) * r * q * .7, 1, c[1]); } break;
      case 'yildiz': { const e = sik(k * 2.6); if (e < 1) { const a = x + 26 * (1 - e), b = y - 70 * (1 - e); for (let i = 10; i > 0; i--) elips(a + i * 1.3, b - i * 3.4, 3.4 - i * .3, 3.4 - i * .3, c[i > 6 ? 3 : i > 3 ? 2 : 1], i > 6 ? .6 : 1); cak(R(a), R(b), 6, ['w', c[1]]); } else { patla(x, y, r, r * .7, (k - .385) / .615, c, f.x); } break; }
      case 'pence': { const m = sik(k * 2.4), s = sik((k - .5) * 2); for (let i = -1; i < 2; i++) for (const [w, z] of [[4, c[2]], [2, 'w']]) { let o = null; for (let j = 0; j <= 10; j++) { const v = j / 10; if (v > m || v < s) { o = null; continue; } const a = x + i * 9 + 9 - 18 * v - 4 * sin(v * 3), b = y - 21 + 29 * v; if (o) cizgi(...o, a, b, mx(1, w * sin(v * Math.PI * .9 + .2)), z); o = [a, b]; } } break; }
      case 'ruzgar': { const C = cos(f.a), S = sin(f.a), h = r * sik(k * 1.7); for (const [o, w, z, l] of [[0, 3, 'w', 60], [-3, 1, c[1], 44], [3, 1, c[1], 44], [-6, 1, c[2], 30], [6, 1, c[2], 30]]) { const p = mx(0, h - l * q); cizgi(x + C * p - S * o, y + S * p + C * o, x + C * (h - ab(o)) - S * o * .6, y + S * (h - ab(o)) + C * o * .6, w, z); } okB(x + C * h, y + S * h, f.a, 6); break; }
      case 'kart': { const e = kare(k, 4, 9), b = [KARTA, KARTB, KARTY, KARTB][mn(3, e)]; if (q > .25 || kare(k, 2, 30)) bas(k > .45 ? KARTY : b, x, y - 10 * sik(k * 3) + 6); break; }
      case 'ikon': case 'dusen': { const src = window.GORSEL8 && GORSEL8.ozelK[(f.c && f.c.id) || f.c]; const p = f.f || f; if (f.t2 === 'dusen') { const v = sik(q * 3); for (let j = 0; j < 62; j++) for (let i = -7; i <= 7; i++) kap(x + i, y - j, id(ab(i) < 3 ? c[0] : c[1]), v * (.75 - j / 90) * (1 - ab(i) / 9)); cember(x, y, 10, 5, 1, c[1], 0, v); } const a = X(p.x), b = f.t2 === 'ikon' ? Y(p.y) - 28 - R(5 * k) : y - 11 - R(9 * sik(k * 4)); if (src && (q > .2 || kare(k, 2, 24))) { bas(CER, a, b + 9); bas(src, a, b + 8); } break; }
      case 'ari': { const a = X(f.x2), b = Y(f.y2); for (let i = 0; i < 3; i++) { const m = sik(k * 1.3 - i * .1); if (m > 0) ari(x + (a - x) * m + sin(k * 20 + i * 2) * 3, y + (b - y) * m + cos(k * 17 + i) * 3, k * 2 + i, a < x); } break; }
      default: if (f.x2 != null) { const a = X(f.x2), b = Y(f.y2); if (f.t2 === 'simsek') simsek([[x, y], [a, b]], c, F(k * 6) * 5, k < .5 ? 3.4 : 2, 3); else { if (k < .6) cizgi(x, y, a, b, 3, c[2]); cizgi(x, y, a, b, 1, 'w', q * 1.4); } cak(a, b, 6, [c[0], c[1]], k); } } },
  };
  function fx(g, f) { const k = sik(f.t / f.d), h = FX[f.k]; if (h) h(f, k, X(f.x), Y(f.y)); }

  /* ================= küçük resimler ================= */
  const ARI = [map(`
.w.w..
..ww..
.ykyk.
yykykk
.ykyk.`), map(`
......
www...
.ykyk.
yykykk
.ykyk.`)], AR = [map(`
.ww.
ykyk
.yk.`), map(`
w...
ykyk
.yk.`)];
  const ari = (x, y, t, f, k = 0) => bas((k ? ARI : AR)[kare(t, 2, 16)], x, y, { ay: 2, f });
  const KARTA = O(`
yyyyyyy
y55555y
y55q55y
y5qqq5y
yqqwqqy
y5qqq5y
y55q55y
y55555y
yyyyyyy`), KARTB = O(`
yy
yo
yo
yo
yo
yo
yo
yo
yy`), KARTY = O(`
yyyyyyy
ywwwwwy
ywwewwy
yweeewy
yeeeeey
yweeewy
ywwewwy
ywwwwwy
yyyyyyy`), CER = on(buf(20, 20), () => { A.E(10, 10, 10, 10, 'k'); A.E(10, 10, 9, 9, 'n'); });
  const KRE = O(`
.8vv.
8wvvP
vvvPP
vvPPp
.PPp.`), YIL = O(`
...q...
...q...
qqqwqqy
.qwwqy.
..qqy..
.qy.yy.
.y...y.`), BOMB = [0, 1].map(f => O(`
....${f ? 'qf' : 'fe'}
...b..
.gSSd.
gwSSSd
gSSSdd
SSSSdd
.dddd.`)), KANL = O(`
..e..
..e..
.fee.
fweeR
feeeR
.eRR.`), DAML = O(`
..T..
..T..
.TTu.
TwTuu
TTuut
.uut.`), IGNE = map(`
.w
wq
.y`), PULC = map(`
.y.
yqo
.o.`);
  const TOZ = [`
.bb.
bbbB
.BB.`, `
..bb..
.bb.bB
bb..BB
.BBBB.`, `
.b..b.
b....B
.B..B.`].map(map);

  /* ================= mermiler ================= */
  function mermi(g, b, t) {
    const x = X(b.x), y = Y(b.y), a = Math.atan2(b.vy || 0, b.vx || 0), c = cos(a), s = sin(a), iz = (L, k, q) => { for (let i = 3; i < L; i++) if (sey(R(x - c * i) + OX, R(y - s * i) + OY) < q * (1 - i / L) + .15) pix(R(x - c * i), R(y - s * i), id(k)); };
    if (b.k === 'arrow') { cizgi(x - c * 8, y - s * 8, x - c * 17, y - s * 17, 1, 'b', .5); okB(x, y, a, 6); }
    else if (b.k === 'orb') { for (let i = 1; i < 5; i++) pix(R(x - c * i * 3 + sin(t * 20 + i) * 1.4), R(y - s * i * 3 + cos(t * 17 + i) * 1.4), ID[i < 3 ? '8' : 'v']); bas(KRE, x, y, { ay: 3 }); if (kare(t, 2, 10)) pix(x - 1, y - 1, ID.w); }
    else if (b.k === 'bomb') bas(BOMB[kare(t, 2, 12)], x, y, { ay: 5 });
    else if (b.k === 'hshot') {
      if (b.look === 'star') { for (let i = 1; i < 6; i++) pix(R(x - c * i * 2.4 + (i & 1)), R(y - s * i * 2.4), ID[i < 3 ? 'q' : 'y']); bas(YIL, x, y, { ay: 4 }); }
      else if (b.look === 'void') { const r = b.r8 || 4.4; elips(x, y, r + 1.6, r + 1.6, 'v'); elips(x, y, r, r, 'k'); cember(x, y, r + 1.6, r + 1.6, 1, '8', yay(t * 9, t * 9 + 2)); pix(x + R(cos(-t * 6) * (r + 4)), y + R(sin(-t * 6) * 2), ID.w); pix(x - R(cos(-t * 6) * (r + 4)), y - R(sin(-t * 6) * 2), ID['8']); }
      else { cizgi(x - c * 3, y - s * 3, x + c * 2, y + s * 2, 3, 'k'); cizgi(x - c * 2, y - s * 2, x + c * 2, y + s * 2, 1, 'y'); pix(R(x + c * 2), R(y + s * 2), ID.w); iz(7, 'f', .5); } }
    else if (b.k === 'spark') { bas(IGNE, x, y, { ay: 2 }); iz(6, 'y', .7); }
    else if (b.k === 'hwave' || b.k === 'tide') { const w = b.w * K, v = b.k === 'tide' ? 1.25 : 1; for (let i = -R(w); i <= w; i++) { const e = i / w, g = 5.5 * v * Math.sqrt(mx(0, 1 - e * e)) + sin(i * .9 + t * 14) * .8; for (let j = -3; j < g; j += .7) { const q = g - j, k = q < 1.3 ? 'w' : q < 2.8 ? 'T' : q < 5 ? 'u' : 't'; if (q > 5 && rn(i * 3 + j) > .5) continue; pix(R(x + c * j - s * i), R(y + s * j + c * i), ID[k]); } } }
    else if (b.k === 'panel') bas(don('panel', (b.t || 0) * 14, 6, 1, () => A.P([0, 1, 2, 3, 4, 5].map(i => [cos(i * TAU / 6) * 4.6, sin(i * TAU / 6) * 4.6]), (u, v) => hyp(u, v) < 1.8 ? 'R' : u + v < -1 ? 'q' : u + v < 3 ? 'y' : 'f'), 12), x, y);
    else if (b.k === 'knife') { iz(9, 'v', .6); bas(don('bicak', a, 6, .3, () => A.hancer()), x, y); }
  }
  function mermiD(g, b, t) { const x = X(b.x), y = Y(b.y); if (b.bone) { bas(KEMIK[kare(t, 2, 10)], x, y, { ay: 3 }); pix(x - R(sin(t * 20) * 4), y + 3, ID.f); } else okB(x, y, Math.atan2(b.vy, b.vx), 5, ['w', 'G', 'B', 'R']); }

  /* ================= yerdeki EXP taşları ve et ================= */
  const taslar = (g, L, t) => { const N = NESNE8.B, tier = NESNE8.tier; for (const q of L) { const x = X(q.x), y = Y(q.y); if (x < -12 || y < -4 || x > W + 12 || y > H + 14) continue; const i = tier(q.v), f = kare(t + q.x, 2, 2.4), b = q.pull ? N.TAS[i][f] : N.TASG[i][f]; bas(b, x, y, q.pull ? undefined : b); if (i === 3 && kare(t, 6, 6) < 2) cak(x, y - 5, 7, ['w', '8'], 0); } };
  const etler = (g, L, t) => { for (const q of L) { const x = X(q.x), y = Y(q.y); if (x < -12 || y < -4 || x > W + 12 || y > H + 14) continue; bas(NESNE8.B.G4, x, y + 2, { ax: 4, ay: 3 }); bas(NESNE8.B.ET, x, y + 1 - kare(t + q.x, 2, 2)); } };

  /* ================= vuruş parçacıkları (HIS) ================= */
  const tozlar = (g, his) => { for (const q of his.parts) if (q.col === 'toz') { const k = q.t / q.d, i = mn(2, F(k * 3)); if (q.r > 10) { bas(TOZ[i], X(q.x) - 4, Y(q.y) + 1); bas(TOZ[i], X(q.x) + 4, Y(q.y), { f: 1 }); } else bas(TOZ[i], X(q.x), Y(q.y) + 1); } };
  const kivilcimlar = (g, his) => { for (const q of his.parts) if (q.col !== 'toz') { const k = 1 - q.t / q.d, x = X(q.x), y = Y(q.y), i = renk(q.col)[0], v = hyp(q.vx, q.vy) || 1; pix(x, y, i); if (q.g) { if (k > .35) { pix(x + 1, y, i); pix(x, y + 1, PX.DK[i]); pix(x + 1, y + 1, PX.DK[i]); } } else { pix(R(x - q.vx / v * 1.2), R(y - q.vy / v * 1.2), i); if (k > .4 && q.r > 2.5) pix(R(x - q.vx / v * 2.4), R(y - q.vy / v * 2.4), ID.f); } } };

  // Kasırga: kahramanın çevresinde dönen kılıç izi
  const kasirga = (g, p, t) => { const x = X(p.x), y = Y(p.y - 14); savur(x, y, 72 * K, t * 20, 2.6, .385, ['w', 'w', 'G', 'g'], .3); for (let i = 0; i < 6; i++) { const a = t * 20 - i * .5; pix(R(x + cos(a) * 78 * K), R(y + sin(a) * 78 * K), ID.w); } };
  // ekran kenarı karartması ve parmak kolu: savaş tuvaline doğrudan, bir kez üretilir
  let KEN = null; const kenar = c => { const w = c.canvas.width, h = c.canvas.height; if (!KEN || KEN.w !== w || KEN.h !== h) { const b = buf(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (hyp((x - w / 2) * .9, y - h / 2) / h - .36) / .42; if (q > 0 && B4[(y & 3) * 4 + (x & 3)] < mn(.62, q)) b.d[y * w + x] = ID.k; } KEN = b; } c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(PX.cv(KEN), 0, 0); c.restore(); };
  const kol = (c, x, y, dx, dy) => { const k = c.getTransform().a, r = R(46 * k), n = R(19 * k), T_ = tek('kolt' + r, () => on(buf(2 * r + 3, 2 * r + 3), () => { for (let j = 0; j < 2 * r + 3; j++) for (let i = 0; i < 2 * r + 3; i++) { const e = hyp(i - r - 1, j - r - 1); if (e > r - .5 && e < r + .6) PX.px(i, j, 'G'); else if (e < r - 2 && ((i + j) & 3) === 0 && !(i & 1)) PX.px(i, j, 'g'); } })), M_ = tek('kolm' + n, () => on(buf(2 * n + 3, 2 * n + 3), () => { for (let j = 0; j < 2 * n + 3; j++) for (let i = 0; i < 2 * n + 3; i++) { const a = i - n - 1, b = j - n - 1, e = hyp(a, b); if (e > n + .5) continue; PX.px(i, j, e > n - .6 ? 'k' : e > n - 2 ? (a + b < 0 ? 'w' : 'B') : e < n * .45 ? (a + b < 0 ? 'B' : 'b') : 'b'); } })); B(c, T_, x, y, 0, 0, r + 1, r + 1); B(c, M_, x + dx * 46, y + dy * 46, 0, 0, n + 1, n + 1); };

  /* ================= kahramanın üstü ve ayağı: savaş tuvaline doğrudan ================= */
  const B = (c, b, x, y, dx = 0, dy = 0, ax, ay, f) => NESNE8.bas(c, b, x, y, dx, dy, ax ?? b.ax ?? b.w >> 1, ay ?? b.ay ?? b.h, f);
  // ayak halkası: kahramanın rengi
  const ayak = (c, x, y, col, t) => { const k = aile(col)[1], f = kare(t, 2, 3), b = tek('ayak' + k + f, () => on(buf(19, 9), () => { for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; if ((i + f * 2) % 10 < 7) PX.px(9.5 + cos(a) * (8.4 + f * .4), 4.5 + sin(a) * (3.6 + f * .4), k); } })); B(c, b, x, y, 0, 0, 9, 4); };
  // koruma kubbesi: 'kalkan' mavi, 'mana' mor, 'kan' kırmızı; q 0..1 doluluk
  const kalkan = (c, x, y, t, tur = 'kalkan', q = 1) => { const k = { kalkan: ['w', 'T', '6'], mana: ['w', '8', 'v'], kan: ['w', 'f', 'e'], tas: ['w', 'G', 'g'] }[tur], f = kare(t, 4, 5), s = q > .66 ? 2 : q > .33 ? 1 : 0, b = tek('kub' + tur + f + s, () => on(buf(27, 35), () => { for (let j = 0; j < 35; j++) for (let i = 0; i < 27; i++) { const a = (i - 13) / 13.2, e = (j - 17) / 17.2, D = a * a + e * e, w = Math.atan2(e, a); if (D > 1) continue; if (D > .84) { if (s === 2 || rn(F(w * 5)) > (s ? .25 : .5)) PX.px(i, j, D > .92 ? k[1] : k[2]); } else if (D > .62 && PX.bay(i, j) + .5 < (D - .6) * 1.5) PX.px(i, j, k[2]); if (D > .68 && D < .82 && w < -2 && w > -2.7) PX.px(i, j, k[0]); } for (let i = 0; i < 3; i++) { const a = f * TAU / 12 + i * TAU / 3; PX.px(13 + cos(a) * 12.4, 17 + sin(a) * 16.2, k[0]); } })); B(c, b, x, y, 0, 2, 13, 34); };
  // dönen silah halkası. t: CH.orbit ile aynı (açı = t * hız); n silah, r yarıçap (birim), sc: r'nin çarpanı
  const DON = { savasci: [4, () => A.kilic(), .34, 10], okcu: [3, () => A.ok(18), .36, 9], buyucu: [-2, () => A.yildiz(['w', '8', 'v'], 4, .45, 20), .28, 7, 't'], akim: [2.6, () => { A.E(0, 0, 16, 16, ['w', 'T', '6', '5']); A.boy(.6, () => A.simsek('wqy')); }, .3, 7, 's'], bastion: [1.8, () => A.P([0, 1, 2, 3, 4, 5].map(i => [cos(i * TAU / 6) * 17, sin(i * TAU / 6) * 17]), (x, y) => hyp(x, y) < 6 ? 'R' : x + y < -6 ? 'q' : x + y < 9 ? 'y' : 'f'), .33, 7], golge: [6, () => A.hancer('wvPp', 'vP2'), .4, 9], merhem: [1.6, () => { A.E(0, 0, 15, 15, ['w', 'a', '9']); A.D(-3, -10, 6, 20, 'w'); A.D(-10, -3, 20, 6, 'w'); }, .3, 7, 's'], kuyruklu: [3.2, () => A.yildiz(), .32, 8, 't'], yanki: [-2, () => A.hoparlor(), .3, 8, 's'], gelgit: [2.4, () => A.damla(['w', 'T', 'u']), .32, 8], cark: [2, () => A.disli(), .36, 8, 't'], boz: [5, () => A.pence('wbBm', 3), .34, 9], kutle: [1.4, null, .3, 7, 's'], mezarci: [3.4, () => A.kurek(), .38, 11], tasgoz: [1.9, () => { A.kaya(); A.simsek(['L', 'L', 'l'], .5); }, .34, 8, 't'], zincir: [3, () => A.yer(3, -10, 1, 180, () => A.kanca()), .34, 11], kovan: [2.6, 'ari', 1, 4], falci: [1.8, () => { A.D(-12, -17, 24, 34, 'y'); A.D(-9, -14, 18, 28, (x, y) => x + y < -10 ? '6' : '5'); A.P([[0, -9], [6, 0], [0, 9], [-6, 0]], 'q'); }, .34, 8, 's'], adak: [2.4, () => A.damla(), .32, 8],
    muhur: [2, () => { A.D(-10, -18, 20, 36, 'w'); A.D(-1.6, -12, 3.2, 24, 'muhur1'); A.D(-6, -8, 12, 3, 'muhur1'); A.D(-6, 2, 12, 3, 'muhur1'); }, .34, 8, 's'], nefes: [3, () => A.alev(['w', 'nefes3', 'nefes2', 'nefes1']), .34, 9, 's'],
    suret: [2.2, () => { A.P([[-13, -14], [0, -18], [13, -14], [12, 4], [0, 18], [-12, 4]], x => x < -3 ? 'w' : x < 6 ? 'suret2' : 'suret1'); A.D(-8, -5, 6, 3, 'k'); A.D(2, -5, 6, 3, 'k'); }, .32, 8, 's'], firdondu: [4.4, () => A.yildiz(['w', 'G', 'g'], 4, .4, 21), .34, 9, 't'],
    tomar: [2, () => { A.D(-16, -8, 32, 16, (x, y) => y < -3 ? 'w' : 'b'); A.D(-19, -10, 5, 20, 'tomar1'); A.D(14, -10, 5, 20, 'tomar1'); A.D(-3, -8, 6, 16, 'tomar2'); }, .32, 8, 's'], pervane: [1.7, () => { A.E(-8, -5, 9, 10, ['pervane3', 'pervane2', 'pervane1']); A.E(8, -5, 9, 10, ['pervane3', 'pervane2', 'pervane1']); A.E(-6, 9, 6, 7, 'pervane2'); A.E(6, 9, 6, 7, 'pervane2'); A.D(-1.6, -12, 3.2, 26, 'k'); }, .32, 8, 's'],
    sekizkol: [3.6, () => A.yumruk(['sekizkol3', 'sekizkol2', 'sekizkol1']), .34, 8, 's'], kiragi: [2.6, () => A.buz(['w', 'kiragi3', 'kiragi2', 'kiragi1']), .36, 9] };
  const GEZ = [['q', 'y', 'o', 'M'], ['w', '6', '5', '4'], ['f', 'e', 'R', 'r'], ['w', 'a', '9', 't']];
  function donen(c, id_, x, y, t, sc = 1, n = 3, r = 50) {
    const D = DON[id_]; if (!D) return; const m = c.getTransform(), k = m.a, rr = r * sc, cX = m.e, cY = m.f, iz = { savasci: 'G', mezarci: 'b', golge: 'v', boz: 'q', zincir: 'g', okcu: 'b', gelgit: 'T', adak: 'e', kuyruklu: 'y', akim: '6' }[id_];
    if (iz) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = PX.PAL[iz]; const yon = Math.sign(D[0]); for (let i = 0; i < n; i++) for (let j = 2; j < 9; j++) { if (j > 5 && j & 1) continue; const a = t * D[0] + i / n * TAU - yon * j * .09; c.fillRect(R((x + cos(a) * rr) * k + cX), R((y + sin(a) * rr * .92) * k + cY), 1, 1); } c.restore(); }
    for (let i = 0; i < n; i++) { const a = t * D[0] + i / n * TAU, px = x + cos(a) * rr, py = y + sin(a) * rr * .92; let b; if (D[1] === 'ari') { B(c, PX_ari(kare(t + i * .3, 2, 16)), px, py, 0, 0, 3, 3, sin(a) * D[0] > 0 ? 1 : 0); continue; } if (id_ === 'kutle') b = tek('gez' + i % 4, () => { const o = outline(on(buf(15, 15), () => { A.E(7.5, 7.5, 5 - i % 4 * .5, 5 - i % 4 * .5, GEZ[i % 4]); if (i % 4 === 1) A.R([[1, 10], [7, 9], [14, 4]], 1.2, 'w'); })); o.ax = o.ay = 8; return o; }); else { const ac_ = D[4] === 's' ? -TAU / 4 : D[4] === 't' ? t * 3 + i : a; b = don('d' + id_, ac_, D[3], D[2], D[1], 24); } B(c, b, px, py); }
  }
  const PX_ari = i => tek('ariB' + i, () => outline(ARI[i]));

  /* ================= kahraman yetenekleri (13 kahraman): HEROX.drawGround, drawTop yerine ================= */
  const F8 = () => window.FIGUR8, fig = (b, x, y, f, q, g = 1) => { if (g) elips(x, y, mx(4, b.w * .26), mx(1.6, b.w * .09), 'k', .75); bas(b, x, y, { f, q }); };
  const kareF = (L, t, hiz) => L[kare(t, L.length, hiz)];
  function yard(ad, m, t, x = X(m.x), y = Y(m.y)) { const Q = F8() && F8().yardimci[ad]; if (!Q) return; const vur = m.hitA > 0 || m.hit > 0; fig(vur ? kareF(Q.saldir, t, 10) : kareF(Q.yuru || Q.bekle, t + m.x * .01, 8), x, y, (m.f || 1) < 0); }
  function kahAlt(g, S, L, M) { const p = S.p, t = S.t; if (L('statik')) { const r = (M('statik') ? 140 : 70) * K, x = X(p.x), y = Y(p.y); elips(x, y, r, r * .7, '4', v => v > .55 ? .3 * v : 0); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + F(t * 7) * .5, b = a + .9; if (rn(i + F(t * 10)) > .35) simsek([[x + cos(a) * r, y + sin(a) * r * .7], [x + cos((a + b) / 2) * r, y + sin((a + b) / 2) * r * .7], [x + cos(b) * r, y + sin(b) * r * .7]], TAC.yildirim, i + F(t * 15), 1.8, 1.8); } cember(x, y, r, r * .7, 1, '6', a => rn(F(a * 6) + F(t * 10)) > .4); } }
  function kahUst(g, S, L, M, sum, id_) {
    const p = S.p, t = S.t, liste = [...sum.minions.map(m => [m.y, () => yard(m.k === 'wolf' ? 'kurt' : m.k === 'big' ? 'devRobot' : 'robot', m, t)]), ...sum.towers.map(w => [w.y, () => { const x = X(w.x), y = Y(w.y); if (w.k === 'turret') { const Q = F8() && F8().yardimci.taret; if (Q) fig(w.rate - w.t < .15 ? kareF(Q.saldir, t, 10) : Q.bekle[0], x, y, cos(w.f || 0) < 0); } else if (w.k === 'rod') { isik(x, y - 14, 10, 10, '6', .5 + .3 * kare(t, 2, 12)); elips(x, y, 5, 2, 'k', .8); bas(CUBUK, x, y + 1); for (let i = 0; i < 2; i++) { const a = rn(i + F(t * 12)) * TAU; simsek([[x, y - 14], [x + cos(a) * 9, y - 14 + sin(a) * 7]], TAC.yildirim, F(t * 12) + i, 1, 1.6); } } else { const f = kare(t, 2, 6); elips(x, y, 7, 2.4, 'k', .8); bas(HOPAR[f], x, y + 1); for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i / 2) % 1; cember(x, y - 5, 6 + k * 9, 6 + k * 8, 1, '8', a => ab(ab(a) - Math.PI / 2) > .9, 1 - k * .7); } } }])];
    liste.sort((a, b) => a[0] - b[0]); for (const l of liste) l[1]();
    if (L('drone') && F8()) for (let i = 0; i < (M('drone') ? 2 : 1); i++) { const a = t * 2 + i * Math.PI; bas(kareF(F8().yardimci.drone.yuru || F8().yardimci.drone.bekle, t, 10), X(p.x + cos(a) * 34), Y(p.y + sin(a) * 12 - 24), { f: cos(a) > 0 }); }
  }

  /* ================= birleşik yetenek ve pet ================= */
  function birles(g, Fz, p, id_) {
    if (!Fz.on) return; const z = Fz.pool, t = Fz.t;
    if (z) { const x = X(z.x), y = Y(z.y), r = z.r * K, ry = r * .7; if (z.pull) { if (id_ === 'bastion') { alan(x, y, r, ry, 'M', 'f', .4, 1, t); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * .6; bas(PANEL, x + cos(a) * r, y + sin(a) * ry + 2); } for (let i = 0; i < 3; i++) { const k = 1 - (t * .8 + i / 3) % 1; cember(x, y, r * k, ry * k, 1, 'y', a => (F(a * 6 + 40) & 1)); } } else YER.pull({ look: id_ === 'gelgit' ? 'water' : '', t: 2, x: z.x }, x, y, r, ry, t); }
      else if (id_ === 'adak') { elips(x, y, r, ry, (dx, dy, v) => { const D = Math.sqrt(v), a = Math.atan2(dy, dx); if (D > .9 + .1 * puruz(a, t * 2)) return 0; const w = sin(D * 16 - t * 5 + sin(a * 3) * 1.5); return D > .82 ? 'r' : w > .75 ? 'e' : 'R'; }, .86); cember(x, y, r * .97, ry * .97, 1, 'e', a => sin(a * 9 + t * 3) > -.4); for (let i = 0; i < 7; i++) { const k = (t * .8 + rn(i)) % 1, a = i * 2.4; pix(R(x + cos(a) * r * .7), R(y + sin(a) * ry * .7 - k * 6), ID.f); } }
      else YER.quar({ t: 2, x: 3 }, x, y, r, ry, t); }
    if (Fz.rods) { const N = Fz.rods.map(a => [X(a.x), Y(a.y)]); if (id_ === 'akim') { N.forEach((a, i) => { const b = N[(i + 1) % 3]; simsek([[a[0], a[1] - 13], [b[0], b[1] - 13]], TAC.yildirim, F(t * 14) + i * 9, 2.6, 3); }); for (const [x, y] of N) { elips(x, y, 5, 2, 'k', .8); isik(x, y - 13, 9, 9, '6', .7); bas(CUBUK, x, y + 1); } } else for (const [i, [x, y]] of N.entries()) { zincir(X(p.x), Y(p.y) - 7, x, y - 5); const a = Math.atan2(y - Y(p.y), x - X(p.x)); for (let j = 1; j < 5; j++) kap(R(x - cos(a + 1.57) * j * 2.6), R(y - 5 - sin(a + 1.57) * j * 2.6), ID[j < 3 ? 'w' : 'G'], 1); bas(don('kanca', a, 11, .36, () => A.yer(0, 14, 1, 180, () => A.kanca())), x, y - 5); } }
    for (const m of Fz.pets) yard(m.k === 'wolf' ? 'kurt' : m.k === 'fort' ? 'devRobot' : 'bekci', m, t); if (Fz.cloud) { const x = X(Fz.cloud.x), y = Y(Fz.cloud.y); elips(x, y + 2, 25, 10, 'k', .4); for (let i = 0; i < 34; i++) { const a = t * (2 + i % 4) * (i & 1 ? 1 : -1) + i * 2.4, r = 4 + (i * 37 % 21); ari(x + cos(a) * r, y - 6 + sin(a * 1.1) * r * .75, t + i * .2, sin(a) > 0 === !!(i & 1), i % 5 === 0); } }
  }
  // zincir: iki piksellik halkalar, bir açık bir koyu
  const zincir = (xa, ya, xb, yb, sicak) => { const l = hyp(xb - xa, yb - ya), c = (xb - xa) / (l || 1), s = (yb - ya) / (l || 1), r = sicak ? ['q', 'f', 'e'] : ['w', 'G', 'g']; cizgi(xa, ya, xb, yb, 3, 'k'); for (let i = 0; i < l; i++) { const j = i % 4, x = R(xa + c * i), y = R(ya + s * i); pix(x, y, id(j < 1 ? r[0] : j < 2 ? r[1] : j < 3 ? r[2] : r[1])); if (j === 1) { pix(R(xa + c * i - s), R(ya + s * i + c), id(r[1])); } } };
  function ag(x, y, r, q) { const ry = r * .7; elips(x, y, r, ry, 'g', .14 * q); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2; cizgi(x, y, x + cos(a) * r, y + sin(a) * ry, 1, 'G', q); } for (const k of [.35, .65, .95]) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2, b = a + TAU / 8, m = (a + b) / 2, o = k * .88; cizgi(x + cos(a) * r * k, y + sin(a) * ry * k, x + cos(m) * r * o, y + sin(m) * ry * o, 1, k > .9 ? 'w' : 'G', q); cizgi(x + cos(m) * r * o, y + sin(m) * ry * o, x + cos(b) * r * k, y + sin(b) * ry * k, 1, k > .9 ? 'w' : 'G', q); } pix(x, y, ID.w); }
  const petCiz = {
    ag, yanik(e, t) { const x = X(e.x), y = Y(e.y); for (let i = 0; i < 2; i++) bas(al[kare(t + i * .4 + e.x, 3, 9)], x + (i ? 3 : -3), y - 3 - i * 3); },
    top(b, t) { const x = X(b.x), y = Y(b.y), a = Math.atan2(b.vy, b.vx), c = b.red ? ['w', 'f', 'e'] : ['w', 'T', 'u']; for (let i = 8; i > 0; i--) if (i < 5 || i & 1) elips(x - cos(a) * i * 1.4, y - sin(a) * i * 1.4, mx(.6, 2.4 - i * .3), mx(.6, 2.4 - i * .3), c[i > 4 ? 2 : 1]); elips(x, y, 3.4, 3.4, 'k'); elips(x, y, 2.5, 2.5, c[1]); pix(x, y, ID.w); pix(x - 1, y - 1, ID.w); },
    isirik(f, k) { const x = X(f.x), y = Y(f.y), m = sik(k * 2.2); for (const s of [-1, 1]) { const o = s * (7 - 6 * m); for (let i = -2; i <= 2; i++) { const h = 3 - ab(i) * .6; cok([[x + i * 3 - 1.5, y + o], [x + i * 3 + 1.5, y + o], [x + i * 3, y + o - s * h]], 'w'); } cizgi(x - 7, y + o, x + 7, y + o, 1, 'e'); } if (k > .4) sacil(x, y, 9, 8, (k - .4) / .6, 8, ['w', 'f', 'e', 'R'], f.x); },
    pof(f, k) { const c = f.k === 'pop' ? ['w', 'T', '6', '5'] : ['P', 'p', 'p', 'k'], x = X(f.x), y = Y(f.y); if (f.k === 'pop') cak(x, y, 6, c, k); for (let i = 0; i < 6; i++) { const a = i * 1.05; elips(x + cos(a) * k * 8, y + sin(a) * k * 7, 2.4 * (1 - k), 2.4 * (1 - k), c[i & 1 ? 1 : 2]); } },
  };

  return { TEMEL: new Set(['fire', 'poison', 'rain', 'trap', 'meteor', 'tele']), kasirga, kenar, kol, ac, kapat, G, yer, fx, FX, YER, mermi, mermiD, tozlar, kivilcimlar, taslar, etler, ayak, kalkan, donen, kahAlt, kahUst, birles, petCiz, aile, renk, don, tek, bas, isik, elips, cember, yay, cizgi, cok, ucgen, zincir, simsek, cak, savur, patla, halka, sacil, ari, okB, X, Y, get K() { return K; }, pix, kap, sey, B: { AL, al, ARI, AR, KARTA, KARTB, KARTY, KANL, DAML, KEMIK, TASC, TOPR, KURU, YILD, CUBUK, HOPAR, PANEL }, rn, out, kare, sik, TAC, alan, alevler, puruz, ag, renkle, bitti: 1 };
})();
