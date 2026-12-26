// Yeni tarz: parlak, doygun, kalın konturlu, iri kafalı tombul karakterler (Görsel ve sanat).
// CH.portrait(c, id, t)   : 200x250 birimlik kart portresi
// CH.hero(c, id, x, y, t, moving, f, sc)  : tepeden oyun figürü (orijin gövde ortası, ~1 birim = 1 px @sc 1)
// CH.enemy(c, type, x, y, t, f, sc, flash) : 'iskelet' | 'goblin' | 'yarasa'
// CH.orbit(c, id, x, y, t, sc, n, R) : karakterin etrafında dönen silah/efekt halkası (n: CH.ORBIT_N[id])
// CH.enemy türleri: 'iskelet' | 'goblin' | 'yarasa' | 'zirhli' | 'okcuIsk'
// CH.boss(c, id, x, y, t, sc, a, f) : 'sovalye' | 'goblinSef' | 'ejder'; a = saldırı anı 0..1
window.CH = (() => {
  const TAU = Math.PI * 2;
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1); };
  const OL = '#1b1430';
  let C = null, LW = 3;

  // ---- hücre gölgeli parça: taban renk, sağ-alt gölge hilali, sol-üst ışık hilali, parlak nokta, kalın kontur
  function cel(path, col, o = {}) {
    const s = (o.s ?? 1) * LW * 1.1, h = (o.h ?? 1) * LW * .7;
    C.save(); C.beginPath(); path(C); C.clip();
    C.fillStyle = shade(col, -.3); C.fillRect(-2000, -2000, 4000, 4000);
    C.save(); C.translate(-s * .55, -s); C.beginPath(); path(C); C.fillStyle = col; C.fill(); C.restore();
    C.beginPath(); C.rect(-2000, -2000, 4000, 4000); C.save(); C.translate(h * .5, h); path(C); C.restore();
    C.fillStyle = shade(col, .38); C.globalAlpha = .9; C.fill('evenodd'); C.globalAlpha = 1;
    if (o.g) { const [x, y, rx, ry, a] = o.g; C.fillStyle = 'rgba(255,255,255,.75)'; C.beginPath(); C.ellipse(x, y, rx, ry, a ?? -.5, 0, TAU); C.fill(); }
    C.restore();
    if (!o.noLine) { C.beginPath(); path(C); C.lineWidth = LW * (o.lw ?? 1); C.strokeStyle = OL; C.lineJoin = 'round'; C.lineCap = 'round'; C.stroke(); }
  }
  const flat = (path, col, lw = 0) => { C.beginPath(); path(C); C.fillStyle = col; C.fill(); if (lw) { C.lineWidth = LW * lw; C.strokeStyle = OL; C.lineJoin = 'round'; C.stroke(); } };
  const E = (x, y, rx, ry, a = 0) => k => k.ellipse(x, y, rx, ry, a, 0, TAU);
  const RR = (x, y, w, h, r) => k => { k.moveTo(x + r, y); k.arcTo(x + w, y, x + w, y + h, r); k.arcTo(x + w, y + h, x, y + h, r); k.arcTo(x, y + h, x, y, r); k.arcTo(x, y, x + w, y, r); k.closePath(); };
  const poly = pts => k => { k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); k.closePath(); };
  const stroke = (path, col, w) => { C.beginPath(); path(C); C.strokeStyle = col; C.lineWidth = w; C.lineCap = 'round'; C.lineJoin = 'round'; C.stroke(); };
  function glow(x, y, r, rgb, a) { const g = C.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); C.fillStyle = g; C.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const star = (cx, cy, r1, r2, n = 5, rot = -Math.PI / 2) => k => { for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, r = i % 2 ? r2 : r1; k[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } k.closePath(); };
  function bolt(x0, y0, x1, y1, seg, jit, col, w) { C.beginPath(); C.moveTo(x0, y0); for (let i = 1; i < seg; i++) { const k = i / seg; C.lineTo(x0 + (x1 - x0) * k + (Math.random() - .5) * jit, y0 + (y1 - y0) * k + (Math.random() - .5) * jit); } C.lineTo(x1, y1); C.strokeStyle = col; C.lineWidth = w; C.lineJoin = 'round'; C.stroke(); }

  // ---- yüz parçaları (portre ölçeği)
  function eye(x, y, s, iris, look = .25) {
    cel(E(x, y, 9 * s, 11 * s), '#ffffff', { s: .35, h: 0, lw: .8 });
    flat(E(x + look * 5 * s, y + 1.5 * s, 5.6 * s, 7 * s), iris);
    flat(E(x + look * 5 * s, y + 2.5 * s, 3 * s, 4 * s), '#120c20');
    flat(E(x + look * 5 * s - 2 * s, y - 1 * s, 2 * s, 2.4 * s), '#ffffff');
    flat(E(x + look * 5 * s + 2.2 * s, y + 4 * s, .9 * s, 1 * s), 'rgba(255,255,255,.8)');
  }
  const brow = (x0, y0, x1, y1, col, w = 6) => stroke(k => { k.moveTo(x0, y0); k.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 3, x1, y1); }, col, w);

  // ===================================================== PORTRELER (200x250)
  const P = {};
  P.savasci = t => {
    // kılıç arkada, omzun üstünden
    C.save(); C.translate(150, 150); C.rotate(.35);
    cel(poly([-9, -8, -7, -128, 0, -142, 7, -128, 9, -8]), '#cfe3f2', { g: [-3, -90, 1.8, 30, 0] });
    stroke(k => { k.moveTo(0, -12); k.lineTo(0, -125); }, 'rgba(120,150,180,.6)', 2);
    cel(RR(-26, -14, 52, 12, 6), '#f2b630', { g: [-14, -10, 6, 2] });
    cel(RR(-6, -2, 12, 28, 4), '#7a3a1e');
    cel(E(0, 30, 9, 9), '#f2b630', { g: [-3, 27, 2, 2] });
    C.restore();
    // pelerin
    cel(k => { k.moveTo(32, 170); k.quadraticCurveTo(10, 210, 14, 252); k.lineTo(186, 252); k.quadraticCurveTo(190, 210, 168, 170); k.closePath(); }, '#d8283a');
    // gövde zırh
    cel(k => { k.moveTo(48, 252); k.quadraticCurveTo(46, 190, 100, 178); k.quadraticCurveTo(154, 190, 152, 252); k.closePath(); }, '#a9bdd0', { g: [80, 196, 12, 5] });
    cel(k => { k.moveTo(80, 252); k.lineTo(84, 196); k.quadraticCurveTo(100, 190, 116, 196); k.lineTo(120, 252); k.closePath(); }, '#d8283a');
    cel(star(100, 222, 13, 6), '#ffc93a', { g: [96, 216, 3, 2] });
    // omuzluklar
    for (const s of [-1, 1]) cel(E(100 + s * 52, 196, 30, 22, s * .2), '#bcd0e2', { g: [100 + s * 52 - 12, 186, 9, 4] });
    for (const s of [-1, 1]) for (const r of [0, 1, 2]) flat(E(100 + s * (40 + r * 11), 210 - r * 3, 2.4, 2.4), '#5a6c80');
    // yumruk + kılıç kabzası önde
    cel(E(152, 236, 17, 15), '#a9bdd0', { g: [146, 229, 5, 3] });
    // boyun + baş
    cel(RR(84, 150, 32, 34, 10), '#e9a47a');
    cel(E(100, 112, 54, 52), '#f4b98e', { g: [78, 86, 12, 7] });
    cel(E(48, 118, 10, 14), '#f4b98e');
    eye(80, 112, 1, '#3d7fe0', .3); eye(122, 112, 1, '#3d7fe0', .3);
    brow(66, 94, 92, 99, '#5a3018'); brow(110, 99, 136, 94, '#5a3018');
    // sakal + bıyık
    cel(k => { k.moveTo(52, 118); k.quadraticCurveTo(54, 176, 100, 186); k.quadraticCurveTo(146, 176, 148, 118); k.quadraticCurveTo(138, 140, 124, 142); k.quadraticCurveTo(100, 130, 76, 142); k.quadraticCurveTo(62, 140, 52, 118); k.closePath(); }, '#9a4a22', { g: [80, 160, 8, 3] });
    cel(k => { k.moveTo(78, 140); k.quadraticCurveTo(100, 128, 122, 140); k.quadraticCurveTo(110, 146, 100, 140); k.quadraticCurveTo(90, 146, 78, 140); k.closePath(); }, '#7a3618');
    cel(E(100, 152, 10, 5), '#8a2a2a', { s: .4 });
    cel(E(100, 125, 8, 7), '#e9a47a', { s: .6 });
    // miğfer
    cel(k => { k.moveTo(44, 104); k.quadraticCurveTo(42, 44, 100, 40); k.quadraticCurveTo(158, 44, 156, 104); k.lineTo(142, 102); k.quadraticCurveTo(136, 80, 100, 78); k.quadraticCurveTo(64, 80, 58, 102); k.closePath(); }, '#b9cde0', { g: [72, 58, 16, 7] });
    cel(k => { k.moveTo(46, 98); k.quadraticCurveTo(100, 70, 154, 98); k.lineTo(156, 108); k.quadraticCurveTo(100, 80, 44, 108); k.closePath(); }, '#ffc93a', { s: .5 });
    cel(RR(94, 74, 12, 46, 5), '#b9cde0', { g: [97, 82, 1.5, 8, 0] });
    cel(k => { k.moveTo(90, 42); k.quadraticCurveTo(100, 20, 110, 42); k.closePath(); }, '#ffc93a');
    for (const x of [60, 80, 120, 140]) flat(E(x, 96 - Math.abs(100 - x) * .1, 2.6, 2.6), '#7a5a10');
  };
  P.buyucu = t => {
    // asa
    const gl = .7 + .3 * Math.sin(t * 3);
    glow(38, 60, 50, '120,230,255', .55 * gl);
    cel(RR(30, 70, 14, 190, 7), '#8a4a22', { g: [34, 110, 2, 20, 0] });
    cel(k => { k.moveTo(22, 78); k.quadraticCurveTo(37, 60, 52, 78); k.quadraticCurveTo(37, 88, 22, 78); }, '#f2b630');
    cel(poly([38, 22, 54, 52, 38, 80, 22, 52]), '#6af0ff', { g: [32, 44, 4, 8] });
    // cübbe
    cel(k => { k.moveTo(40, 252); k.quadraticCurveTo(40, 186, 100, 176); k.quadraticCurveTo(160, 186, 160, 252); k.closePath(); }, '#7a3fd0', { g: [70, 196, 14, 5] });
    for (const [x, y] of [[62, 232], [140, 220], [120, 244]]) cel(star(x, y, 6, 2.6, 4), '#ffd84a', { s: .3, lw: .6 });
    cel(k => { k.moveTo(60, 192); k.quadraticCurveTo(100, 214, 140, 192); k.lineTo(136, 180); k.quadraticCurveTo(100, 198, 64, 180); k.closePath(); }, '#f2b630');
    // el asayı tutar
    cel(E(40, 196, 15, 14), '#f4c09a', { g: [34, 190, 4, 3] });
    cel(E(100, 108, 52, 52), '#f4c09a', { g: [76, 92, 10, 6] });
    cel(E(150, 116, 10, 14), '#f4c09a');
    eye(82, 112, .9, '#7a4ae0', .3); eye(120, 112, .9, '#7a4ae0', .3);
    // kocaman beyaz kaşlar
    cel(k => { k.moveTo(60, 100); k.quadraticCurveTo(76, 84, 98, 96); k.quadraticCurveTo(80, 96, 64, 106); k.closePath(); }, '#f4f4fa');
    cel(k => { k.moveTo(106, 96); k.quadraticCurveTo(128, 84, 144, 100); k.quadraticCurveTo(128, 98, 108, 104); k.closePath(); }, '#f4f4fa');
    // uzun sakal
    cel(k => { k.moveTo(54, 118); k.quadraticCurveTo(52, 170, 78, 210); k.quadraticCurveTo(92, 236, 100, 250); k.quadraticCurveTo(110, 232, 122, 210); k.quadraticCurveTo(148, 170, 146, 118); k.quadraticCurveTo(136, 142, 120, 144); k.quadraticCurveTo(100, 134, 80, 144); k.quadraticCurveTo(64, 142, 54, 118); k.closePath(); }, '#f4f4fa', { g: [80, 170, 6, 14, .3] });
    for (const x of [84, 100, 116]) stroke(k => { k.moveTo(x, 160); k.quadraticCurveTo(x + 3, 190, x - 2, 214); }, 'rgba(150,150,190,.6)', 2);
    cel(k => { k.moveTo(72, 142); k.quadraticCurveTo(100, 126, 128, 142); k.quadraticCurveTo(114, 152, 100, 142); k.quadraticCurveTo(86, 152, 72, 142); k.closePath(); }, '#e4e4f0');
    cel(E(100, 126, 9, 8), '#e9a47a', { s: .6 });
    // şapka
    cel(E(100, 74, 78, 20), '#5a2aa8', { g: [60, 66, 14, 3] });
    cel(k => { k.moveTo(46, 72); k.quadraticCurveTo(70, 30, 96, 8); k.quadraticCurveTo(118, -8, 150, 2); k.quadraticCurveTo(128, 10, 124, 26); k.quadraticCurveTo(140, 50, 154, 72); k.quadraticCurveTo(100, 86, 46, 72); k.closePath(); }, '#7a3fd0', { g: [80, 44, 6, 14, .5] });
    cel(k => { k.moveTo(50, 66); k.quadraticCurveTo(100, 80, 150, 66); k.lineTo(153, 76); k.quadraticCurveTo(100, 92, 48, 76); k.closePath(); }, '#f2b630', { s: .5 });
    cel(k => { k.arc(100, 52, 11, .6, TAU - .6); k.arc(106, 52, 8, TAU - .9, .9, true); k.closePath(); }, '#ffe16a', { s: .4, lw: .7 });
  };
  P.akim = t => {
    // sırt bobini omuzların üstünde
    for (const s of [-1, 1]) { C.save(); C.translate(100 + s * 64, 168); C.rotate(s * .35); cel(RR(-10, -30, 20, 46, 9), '#d4793a', { g: [-5, -22, 2, 8, 0] }); for (let i = 0; i < 4; i++) stroke(k => { k.moveTo(-10, -20 + i * 10); k.lineTo(10, -24 + i * 10); }, '#8a3a12', 2); cel(RR(-5, -40, 10, 12, 3), '#5a6070'); C.restore(); }
    const a = .6 + .4 * Math.sin(t * 13);
    glow(28, 128, 20, '150,220,255', .8 * a); glow(172, 128, 20, '150,220,255', .8 * a);
    // gövde
    cel(k => { k.moveTo(44, 252); k.quadraticCurveTo(44, 188, 100, 180); k.quadraticCurveTo(156, 188, 156, 252); k.closePath(); }, '#2856c8', { g: [70, 198, 14, 5] });
    cel(poly([108, 186, 84, 222, 100, 222, 86, 252, 124, 210, 106, 210, 120, 186]), '#ffd23a', { g: [108, 196, 3, 6, .4] });
    cel(k => { k.moveTo(74, 188); k.quadraticCurveTo(100, 206, 126, 188); k.lineTo(120, 178); k.quadraticCurveTo(100, 192, 80, 178); k.closePath(); }, '#16307a');
    // kalkan yumruk: sarı eldiven yukarıda
    C.save(); C.translate(160, 214); C.rotate(-.25);
    cel(RR(-22, -26, 44, 42, 16), '#ffd23a', { g: [-10, -16, 7, 4] });
    for (const i of [0, 1, 2]) stroke(k => { k.moveTo(-14 + i * 12, -26); k.lineTo(-14 + i * 12, -14); }, '#a87a10', 2.5);
    cel(RR(-24, 10, 48, 12, 5), '#16307a');
    C.restore();
    C.save(); C.globalAlpha = a; for (let i = 0; i < 3; i++) bolt(160, 190, 160 + Math.cos(i * 2.1 + t * 3) * 40, 190 + Math.sin(i * 2.1 + t * 3) * 34, 5, 12, '#e8f8ff', 2.4); C.restore();
    glow(160, 196, 40, '140,210,255', .4 * a);
    cel(RR(84, 150, 32, 34, 10), '#e9a47a');
    cel(E(100, 112, 52, 52), '#f4b98e', { g: [78, 90, 12, 7] });
    cel(E(48, 118, 10, 14), '#f4b98e');
    eye(82, 114, .95, '#2aa8ff', .35); eye(122, 114, .95, '#2aa8ff', .35);
    brow(66, 98, 94, 100, '#3a5a9a'); brow(110, 98, 138, 94, '#3a5a9a');
    cel(E(102, 128, 8, 7), '#e9a47a', { s: .6 });
    // sırıtış
    cel(k => { k.moveTo(82, 142); k.quadraticCurveTo(104, 162, 126, 138); k.quadraticCurveTo(104, 148, 82, 142); k.closePath(); }, '#ffffff', { s: .3, lw: .8 });
    // diken diken saç
    cel(k => { const sp = [[46, 108], [30, 84], [52, 80], [40, 52], [66, 60], [64, 26], [90, 50], [100, 14], [114, 48], [140, 22], [138, 58], [168, 48], [152, 80], [172, 92], [152, 104]]; k.moveTo(sp[0][0], sp[0][1]); for (const p of sp) k.lineTo(p[0], p[1]); k.quadraticCurveTo(130, 76, 100, 82); k.quadraticCurveTo(68, 80, 56, 106); k.closePath(); }, '#d6efff', { g: [80, 54, 10, 4] });
    stroke(k => { k.moveTo(70, 66); k.lineTo(84, 76); k.moveTo(112, 54); k.lineTo(116, 70); k.moveTo(138, 66); k.lineTo(130, 76); }, '#7ab8ef', 2.5);
  };
  P.boz = t => {
    // post (sırttan omuzlara)
    cel(k => { k.moveTo(20, 252); k.quadraticCurveTo(16, 176, 60, 156); k.lineTo(140, 156); k.quadraticCurveTo(184, 176, 180, 252); k.closePath(); }, '#8a5428', { g: [40, 200, 6, 18, .2] });
    for (let i = 0; i < 6; i++) stroke(k => { k.moveTo(28 + i * 2, 190 + i * 10); k.lineTo(38 + i * 2, 196 + i * 10); }, 'rgba(60,30,10,.5)', 2.5);
    // gömlek + yelek
    cel(k => { k.moveTo(50, 252); k.quadraticCurveTo(50, 192, 100, 184); k.quadraticCurveTo(150, 192, 150, 252); k.closePath(); }, '#c48a52');
    for (const s of [-1, 1]) cel(k => { k.moveTo(100 + s * 50, 252); k.quadraticCurveTo(100 + s * 50, 196, 100 + s * 18, 188); k.lineTo(100 + s * 10, 252); k.closePath(); }, '#3c9a46', { g: [100 + s * 34, 206, 4, 8, 0] });
    cel(RR(56, 232, 88, 14, 5), '#6a3a1a'); cel(RR(90, 230, 20, 18, 4), '#d8dee6', { s: .4 });
    // pençeli eldiven
    C.save(); C.translate(40, 226);
    cel(E(0, 0, 18, 16), '#6a3a1a', { g: [-6, -6, 5, 3] });
    for (const i of [-1, 0, 1]) cel(k => { k.moveTo(i * 9 - 3, -12); k.quadraticCurveTo(i * 10, -30, i * 12 + 4, -32); k.quadraticCurveTo(i * 10 + 4, -20, i * 9 + 4, -12); k.closePath(); }, '#fff3dc', { s: .4, lw: .7 });
    C.restore();
    cel(RR(84, 150, 32, 34, 10), '#d08e62');
    cel(E(100, 114, 52, 50), '#e0a476', { g: [78, 96, 10, 6] });
    eye(82, 114, .92, '#c8902a', .3); eye(120, 114, .92, '#c8902a', .3);
    brow(64, 98, 94, 104, '#4a2a12', 7); brow(108, 104, 138, 98, '#4a2a12', 7);
    // gür sakal
    cel(k => { k.moveTo(48, 112); k.quadraticCurveTo(44, 170, 70, 192); k.quadraticCurveTo(100, 212, 130, 192); k.quadraticCurveTo(156, 170, 152, 112); k.quadraticCurveTo(140, 136, 124, 138); k.quadraticCurveTo(100, 128, 76, 138); k.quadraticCurveTo(60, 136, 48, 112); k.closePath(); }, '#7a4420', { g: [72, 160, 6, 10, .3] });
    for (const x of [70, 86, 102, 118, 134]) stroke(k => { k.moveTo(x, 160); k.quadraticCurveTo(x + 2, 176, x - 2, 192); }, 'rgba(40,20,5,.5)', 2.2);
    cel(k => { k.moveTo(72, 138); k.quadraticCurveTo(100, 124, 128, 138); k.quadraticCurveTo(114, 150, 100, 140); k.quadraticCurveTo(86, 150, 72, 138); k.closePath(); }, '#5e3014');
    cel(E(100, 126, 9, 8), '#c8805a', { s: .6 });
    // ayı başlı başlık
    cel(k => { k.moveTo(40, 116); k.quadraticCurveTo(30, 50, 100, 40); k.quadraticCurveTo(170, 50, 160, 116); k.quadraticCurveTo(150, 92, 100, 88); k.quadraticCurveTo(50, 92, 40, 116); k.closePath(); }, '#8a5428', { g: [70, 56, 14, 6] });
    for (const s of [-1, 1]) { cel(E(100 + s * 50, 46, 16, 16), '#8a5428'); cel(E(100 + s * 50, 48, 8, 8), '#c48a5a', { s: .4 }); }
    cel(E(100, 70, 26, 18), '#a8703c', { g: [90, 62, 6, 3] });
    cel(E(100, 62, 10, 7), '#241410', { g: [96, 59, 3, 1.5] });
    for (const s of [-1, 1]) { flat(E(100 + s * 28, 54, 5, 5), '#241410'); flat(E(100 + s * 28 - 1.5, 52.5, 1.8, 1.8), '#ffd86a'); }
    for (const s of [-1, 1]) cel(poly([100 + s * 14, 84, 100 + s * 10, 96, 100 + s * 6, 84]), '#fff3dc', { s: .3, lw: .7 });
  };

  // ===================================================== OYUN FİGÜRLERİ (tepeden, ~40 px)
  const H = {};
  const body = (col, w = 13, h = 10) => cel(E(0, 4, w, h), col, { g: [-w * .4, 0, w * .25, h * .2] });
  const head = (skin, r = 10) => cel(E(0, -7, r, r * .95), skin, { g: [-r * .4, -r * .7, r * .25, r * .15] });
  const tinyEyes = (iris = '#20183a', y = -4.5) => { for (const x of [-3.6, 3.6]) { flat(E(x, y, 2.3, 2.8), '#fff'); flat(E(x + .5, y + .6, 1.4, 1.8), iris); flat(E(x - .3, y - .5, .6, .6), '#fff'); } };
  H.savasci = (t, sw) => {
    cel(k => { k.moveTo(-12, 0); k.quadraticCurveTo(-16 - sw * 2, 16, -10, 20); k.lineTo(10, 20); k.quadraticCurveTo(16 + sw * 2, 16, 12, 0); k.closePath(); }, '#d8283a');
    for (const s of [-1, 1]) cel(E(s * 12, 2 + s * sw * 1.5, 5, 4.5), '#a9bdd0');
    body('#a9bdd0'); cel(star(0, 6, 4, 2), '#ffc93a', { s: .3, lw: .6 });
    for (const s of [-1, 1]) cel(E(s * 9, -1, 6, 4.5, s * .3), '#bcd0e2');
    head('#f4b98e'); tinyEyes('#3d7fe0');
    cel(k => { k.moveTo(-8, -3); k.quadraticCurveTo(0, 8, 8, -3); k.quadraticCurveTo(0, 0, -8, -3); k.closePath(); }, '#9a4a22', { s: .5, lw: .7 });
    cel(k => { k.moveTo(-10.5, -6); k.quadraticCurveTo(-11, -19, 0, -19); k.quadraticCurveTo(11, -19, 10.5, -6); k.quadraticCurveTo(0, -12, -10.5, -6); k.closePath(); }, '#b9cde0', { g: [-5, -15, 3, 1.5] });
    cel(RR(-1.5, -12, 3, 9, 1.5), '#ffc93a', { s: .4, lw: .6 });
  };
  H.buyucu = (t, sw) => {
    body('#7a3fd0', 13, 11);
    cel(k => { k.moveTo(-6, 0); k.quadraticCurveTo(0, 18, 6, 0); k.closePath(); }, '#f4f4fa', { lw: .8 });
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 5, 4.5), '#6a32b8');
    head('#f4c09a', 9.5); tinyEyes('#7a4ae0', -3.5);
    cel(E(0, -9, 15, 6), '#5a2aa8', { g: [-6, -11, 3, 1] });
    cel(k => { k.moveTo(-9, -10); k.quadraticCurveTo(-3, -24, 3, -30); k.quadraticCurveTo(10, -32, 14, -28); k.quadraticCurveTo(8, -26, 7, -22); k.quadraticCurveTo(8, -16, 9, -10); k.closePath(); }, '#7a3fd0', { g: [-3, -18, 1.4, 3] });
    cel(k => { k.moveTo(-9, -12); k.quadraticCurveTo(0, -9, 9, -12); k.lineTo(9, -9); k.quadraticCurveTo(0, -6, -9, -9); k.closePath(); }, '#f2b630', { s: .3, lw: .6 });
    C.save(); C.translate(15, 0); cel(RR(-1.5, -18, 3, 26, 1.5), '#8a4a22', { lw: .7 }); glow(0, -21, 9, '120,230,255', .6 + .2 * Math.sin(t * 4)); cel(poly([0, -27, 3.5, -21, 0, -15, -3.5, -21]), '#6af0ff', { lw: .7 }); C.restore();
  };
  H.akim = (t, sw) => {
    for (const s of [-1, 1]) cel(RR(s * 8 - 3, -4, 6, 12, 3), '#d4793a', { lw: .8 });
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 5, 4.6), '#ffd23a', { g: [s * 12 - 2, 1, 1.4, 1] });
    body('#2856c8', 12, 9.5);
    cel(poly([2, -1, -3, 6, 0, 6, -2, 12, 4, 4, 1, 4, 3, -1]), '#ffd23a', { s: .3, lw: .6 });
    head('#f4b98e', 9.5); tinyEyes('#2aa8ff', -3.5);
    cel(k => { const sp = [[-10, -7], [-14, -13], [-8, -14], [-10, -21], [-3, -17], [0, -25], [4, -17], [10, -21], [9, -14], [15, -13], [10, -7]]; k.moveTo(sp[0][0], sp[0][1]); for (const p of sp) k.lineTo(p[0], p[1]); k.quadraticCurveTo(0, -11, -10, -7); k.closePath(); }, '#d6efff', { g: [-4, -16, 2, 1] });
    const a = .5 + .5 * Math.sin(t * 15);
    glow(14, 3, 10, '150,220,255', .5 * a);
  };
  H.boz = (t, sw) => {
    cel(k => { k.moveTo(-15, -2); k.quadraticCurveTo(-18 - sw * 2, 14, -12, 20); k.lineTo(12, 20); k.quadraticCurveTo(18 + sw * 2, 14, 15, -2); k.closePath(); }, '#8a5428');
    for (const s of [-1, 1]) cel(E(s * 13, 3 + s * sw * 1.5, 5.5, 5), s > 0 ? '#6a3a1a' : '#e0a476');
    for (const i of [-1, 0, 1]) cel(poly([13 + i * 2.5, 7, 14 + i * 3, 11, 15 + i * 2.5, 7]), '#fff3dc', { s: .2, lw: .4 });
    body('#3c9a46', 13.5, 10.5);
    cel(RR(-3, -1, 6, 14, 2), '#c48a52', { s: .3, lw: .6 });
    head('#e0a476', 10); tinyEyes('#c8902a', -3.5);
    cel(k => { k.moveTo(-9, -3); k.quadraticCurveTo(0, 10, 9, -3); k.quadraticCurveTo(0, 0, -9, -3); k.closePath(); }, '#7a4420', { s: .5, lw: .7 });
    cel(k => { k.moveTo(-11, -6); k.quadraticCurveTo(-12, -21, 0, -21); k.quadraticCurveTo(12, -21, 11, -6); k.quadraticCurveTo(0, -11, -11, -6); k.closePath(); }, '#8a5428', { g: [-5, -17, 3, 1.4] });
    for (const s of [-1, 1]) cel(E(s * 8, -19, 3.6, 3.6), '#8a5428', { lw: .7 });
    cel(E(0, -10, 5, 3.4), '#a8703c', { lw: .7 }); flat(E(0, -11.5, 2, 1.3), '#241410');
  };

  // ===================================================== CANAVARLAR (tepeden)
  const M = {};
  M.iskelet = (t, sw) => {
    for (const s of [-1, 1]) stroke(k => { k.moveTo(s * 5, 6); k.lineTo(s * 7, 13 + s * sw * 2); }, '#e8e4dc', 3.2);
    cel(E(0, 6, 7, 5.5), '#e8e4dc', { s: .6, lw: .8 });
    stroke(k => { k.moveTo(-4, 5); k.lineTo(4, 5); k.moveTo(-4, 8); k.lineTo(4, 8); }, '#7a7068', 1);
    // kollar + paslı kılıç
    stroke(k => { k.moveTo(-6, 3); k.lineTo(-11, 7 - sw * 2); }, '#e8e4dc', 2.4);
    C.save(); C.translate(10, 5 + sw * 2); C.rotate(.5); cel(poly([-1.6, 0, -1.2, -13, 0, -15, 1.4, -13, 1.6, 0]), '#b9a48a', { s: .4, lw: .6 }); cel(RR(-4, -1, 8, 2.4, 1), '#7a4a2a', { s: .3, lw: .5 }); C.restore();
    // kafatası
    cel(k => { k.moveTo(-9, -6); k.quadraticCurveTo(-9, -17, 0, -17); k.quadraticCurveTo(9, -17, 9, -6); k.quadraticCurveTo(8, 0, 5, 1); k.lineTo(-5, 1); k.quadraticCurveTo(-8, 0, -9, -6); k.closePath(); }, '#f2eee6', { g: [-4, -13, 2.6, 1.6] });
    for (const x of [-3.8, 3.8]) { flat(E(x, -7, 2.8, 3.2), '#2a1a2a'); flat(E(x, -6.5, 1.1, 1.1), '#ff4a3a'); }
    flat(poly([0, -4, -1.2, -2, 1.2, -2]), '#2a1a2a');
    stroke(k => { k.moveTo(-3, 0); k.lineTo(-3, 2); k.moveTo(0, 0); k.lineTo(0, 2); k.moveTo(3, 0); k.lineTo(3, 2); }, '#7a7068', 1);
    stroke(k => { k.moveTo(5, -15); k.lineTo(3, -11); k.lineTo(5, -9); }, '#a89c90', .8);
  };
  M.goblin = (t, sw) => {
    for (const s of [-1, 1]) cel(E(s * 4, 11 + s * sw * 1.5, 3, 2.4), '#5a3a22', { s: .4, lw: .6 });
    cel(E(0, 5, 9, 7), '#7a5a3a', { s: .7, lw: .9 });
    // kazma
    C.save(); C.translate(-9, 4 - sw * 2); C.rotate(-.6); cel(RR(-1, -14, 2.4, 16, 1), '#8a5a2a', { s: .3, lw: .6 }); cel(k => { k.moveTo(-8, -12); k.quadraticCurveTo(1, -18, 9, -12); k.quadraticCurveTo(1, -15, -8, -12); k.closePath(); }, '#9aa6b4', { s: .3, lw: .6 }); C.restore();
    for (const s of [-1, 1]) cel(k => { k.moveTo(s * 7, -6); k.lineTo(s * 16, -10); k.lineTo(s * 8, -1); k.closePath(); }, '#5fbf3a', { s: .4, lw: .8 });
    cel(E(0, -5, 8.5, 8), '#6ad04a', { g: [-3, -9, 2, 1.2] });
    for (const x of [-3, 3]) { flat(E(x, -3, 2, 2.2), '#ffe84a'); flat(E(x + .3, -2.8, .9, 1.4), '#1a1020'); }
    flat(poly([-2.5, 2, -1.6, 4, -.7, 2]), '#fff'); flat(poly([2.5, 2, 1.6, 4, .7, 2]), '#fff');
    // madenci miğferi + lamba
    cel(k => { k.moveTo(-8.5, -6); k.quadraticCurveTo(-9, -15, 0, -15); k.quadraticCurveTo(9, -15, 8.5, -6); k.quadraticCurveTo(0, -9, -8.5, -6); k.closePath(); }, '#f2b630', { g: [-3, -12, 2, 1] });
    cel(E(0, -12, 2.6, 2.2), '#fff8c0', { s: .2, lw: .6 }); glow(0, -12, 8, '255,240,150', .55 + .15 * Math.sin(t * 7));
  };
  M.yarasa = (t) => {
    const w = Math.sin(t * 16) * .5;
    for (const s of [-1, 1]) { C.save(); C.scale(s, 1); C.rotate(w * .5); cel(k => { k.moveTo(3, -2); k.quadraticCurveTo(10, -10, 19, -6); k.quadraticCurveTo(16, -3, 17, 1); k.quadraticCurveTo(13, -1, 12, 3); k.quadraticCurveTo(8, 0, 3, 3); k.closePath(); }, '#8a3ad0', { s: .5, lw: .8 }); C.restore(); }
    cel(E(0, 0, 6, 6.5), '#5a2a8a', { g: [-2, -3, 1.5, 1] });
    for (const s of [-1, 1]) cel(poly([s * 2, -5, s * 5, -10, s * 5, -4]), '#5a2a8a', { s: .3, lw: .6 });
    for (const x of [-2.2, 2.2]) { flat(E(x, -1, 1.5, 1.6), '#ff4a6a'); }
    flat(poly([-1.6, 2.5, -1, 4.5, -.4, 2.5]), '#fff'); flat(poly([1.6, 2.5, 1, 4.5, .4, 2.5]), '#fff');
  };

  // ===================================================== DÖNEN SİLAH / EFEKT HALKALARI
  function orbit(c, id, x, y, t, sc = 1, n = 6, R = 50) {
    C = c; LW = 2.2; c.save(); c.translate(x, y); c.scale(sc, sc * .92);
    if (id === 'akim') {
      const g = c.createRadialGradient(0, 0, R * .3, 0, 0, R * 1.3); g.addColorStop(0, 'rgba(120,200,255,.35)'); g.addColorStop(1, 'rgba(120,200,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.3, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(190,235,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
      const pts = []; for (let i = 0; i < n; i++) { const a = t * 2.6 + i / n * TAU; pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
      c.save(); c.globalAlpha = .9; for (let i = 0; i < n; i++) { const [a, b] = pts[i], [p, q] = pts[(i + 1) % n]; bolt(a, b, p, q, 5, 10, '#e8f8ff', 2); } c.restore();
      for (const [px, py] of pts) { glow(px, py, 16, '140,215,255', .8); cel(E(px, py, 7, 7), '#5ad0ff', { g: [px - 2.5, py - 2.5, 2, 1.4], lw: .9 }); cel(poly([px + 1, py - 4.5, px - 2.5, py + .8, px, py + .8, px - 1, py + 4.5, px + 2.8, py - 1, px + .4, py - 1]), '#fffbe0', { s: .2, lw: .5 }); }
    } else if (id === 'savasci') {
      c.globalAlpha = .4; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, R, t * 4, t * 4 + 4); c.stroke(); c.globalAlpha = 1;
      for (let i = 0; i < n; i++) { const a = t * 4 + i / n * TAU; c.save(); c.rotate(a); c.translate(R, 0); c.rotate(Math.PI); cel(poly([-3, 0, -2.5, -24, 0, -28, 2.5, -24, 3, 0]), '#cfe3f2', { g: [-1, -16, .6, 6, 0] }); cel(RR(-8, -1, 16, 4, 2), '#ffc93a'); cel(RR(-2, 3, 4, 8, 2), '#d8283a'); c.restore(); }
    } else if (id === 'buyucu') {
      for (let i = 0; i < n; i++) { const a = -t * 2 + i / n * TAU, px = Math.cos(a) * R, py = Math.sin(a) * R; glow(px, py, 18, '190,120,255', .7); cel(star(px, py, 9, 4, 4, t * 3 + i), '#c890ff', { g: [px - 2, py - 2, 1.5, 1], lw: .9 }); }
    } else if (id === 'boz') {
      for (let i = 0; i < 3; i++) { const a = t * 5 + i / 3 * TAU; c.save(); c.rotate(a); c.globalAlpha = .55; c.fillStyle = '#ffe6b0'; c.beginPath(); c.arc(0, 0, R, -.5, .2); c.arc(0, 0, R - 14, .2, -.5, true); c.fill(); c.globalAlpha = 1; for (const k of [-1, 0, 1]) { c.save(); c.rotate(k * .12); cel(k2 => { k2.moveTo(R - 12, -2); k2.quadraticCurveTo(R + 2, 0, R + 6, 10); k2.quadraticCurveTo(R - 2, 6, R - 12, 3); k2.closePath(); }, '#fff3dc', { s: .4, lw: .7 }); c.restore(); } c.restore(); }
    } else if (O[id]) O[id](c, t, n, R);
    c.restore(); C = null;
  }

  // ===================================================== EK: kalan 9 kahraman, canavarlar, boss'lar
  const bust = (col, g = 1) => cel(k => { k.moveTo(44, 252); k.quadraticCurveTo(44, 188, 100, 180); k.quadraticCurveTo(156, 188, 156, 252); k.closePath(); }, col, g ? { g: [70, 198, 14, 5] } : {});
  const neck = sk => cel(RR(84, 150, 32, 34, 10), shade(sk, -.08));
  function faceP(sk, iris, bc, o = {}) {
    cel(E(100, 112, 52, 52), sk, { g: [78, 90, 12, 7] });
    if (!o.noEar) cel(E(48, 118, 10, 14), sk);
    const es = o.es || .95; eye(82, 114, es, iris, .35); eye(122, 114, es, iris, .35);
    if (o.angry) { brow(66, 96, 94, 104, bc); brow(108, 104, 136, 96, bc); } else { brow(66, 98, 94, 100, bc); brow(110, 98, 138, 94, bc); }
    if (!o.noNose) cel(E(102, 128, 8, 7), shade(sk, -.1), { s: .6 });
    if (o.mouth === 'grin') cel(k => { k.moveTo(82, 142); k.quadraticCurveTo(104, 162, 126, 138); k.quadraticCurveTo(104, 148, 82, 142); k.closePath(); }, '#ffffff', { s: .3, lw: .8 });
    else if (o.mouth === 'flat') stroke(k => { k.moveTo(90, 146); k.lineTo(114, 144); }, '#6a2a2a', 3.4);
    else if (o.mouth) stroke(k => { k.moveTo(88, 143); k.quadraticCurveTo(102, 153, 118, 141); }, '#6a2a2a', 3.4);
    if (o.freck) for (const [x, y] of [[70, 130], [76, 134], [66, 136], [130, 130], [136, 134], [126, 136]]) flat(E(x, y, 1.8, 1.8), 'rgba(160,80,40,.55)');
  }
  const hexP = (cx, cy, r) => poly([0, 1, 2, 3, 4, 5].flatMap(i => { const a = i / 6 * TAU + Math.PI / 6; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }));
  const gear = (cx, cy, r, rot, col) => { cel(k => { for (let i = 0; i < 20; i++) { const a = rot + i / 20 * TAU, rr = i % 2 ? r * .78 : r; k[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } k.closePath(); }, col, { s: .5 }); flat(E(cx, cy, r * .32, r * .32), OL); };
  const knifeP = (len, col = '#d5dbe8') => { cel(k => { k.moveTo(-4, 0); k.quadraticCurveTo(-8, -len * .6, 6, -len); k.quadraticCurveTo(2, -len * .5, 4, 0); k.closePath(); }, col, { g: [-1, -len * .55, 1.4, len * .2, .3] }); cel(RR(-9, -2, 18, 6, 3), '#7a4ab0'); cel(RR(-3, 4, 6, 14, 3), '#2a2530'); };

  P.okcu = t => {
    C.save(); C.translate(150, 170); C.rotate(.4); cel(RR(-13, -44, 26, 70, 9), '#8a4a22', { g: [-6, -30, 2, 12, 0] }); for (const [x, c2] of [[-7, '#f4f0e6'], [0, '#e0283a'], [7, '#f4f0e6']]) cel(poly([x, -44, x - 5, -62, x, -56, x + 5, -62]), c2, { s: .4, lw: .7 }); C.restore();
    bust('#3f9a3a'); stroke(k => { k.moveTo(60, 196); k.lineTo(140, 252); }, OL, 12); stroke(k => { k.moveTo(60, 196); k.lineTo(140, 252); }, '#8a4a22', 8);
    neck('#f4c8a0');
    faceP('#f4c8a0', '#3aa84a', '#8a3a1a', { mouth: 1, freck: 1 });
    cel(k => { k.moveTo(56, 108); k.quadraticCurveTo(66, 70, 100, 68); k.quadraticCurveTo(136, 70, 146, 104); k.quadraticCurveTo(120, 84, 104, 92); k.quadraticCurveTo(80, 82, 56, 108); k.closePath(); }, '#c4582a', { g: [80, 76, 8, 3] });
    cel(k => { k.moveTo(36, 150); k.quadraticCurveTo(24, 60, 100, 40); k.quadraticCurveTo(178, 60, 166, 150); k.quadraticCurveTo(156, 160, 150, 140); k.quadraticCurveTo(156, 70, 100, 66); k.quadraticCurveTo(46, 70, 52, 140); k.quadraticCurveTo(46, 160, 36, 150); k.closePath(); }, '#3f9a3a', { g: [62, 66, 14, 6, -.7] });
    cel(k => { k.moveTo(86, 46); k.quadraticCurveTo(110, 20, 132, 28); k.quadraticCurveTo(120, 36, 116, 48); k.closePath(); }, '#3f9a3a');
    stroke(k => { k.moveTo(36, 40); k.quadraticCurveTo(-4, 150, 36, 252); }, OL, 12); stroke(k => { k.moveTo(36, 40); k.quadraticCurveTo(-4, 150, 36, 252); }, '#a8622a', 7);
    stroke(k => { k.moveTo(36, 40); k.lineTo(36, 252); }, '#fff6e0', 2);
    cel(E(30, 170, 14, 13), '#f4c8a0', { g: [25, 165, 4, 3] });
  };
  P.bastion = t => {
    for (const [x, y, r] of [[26, 150, 24], [174, 150, 24], [40, 106, 18], [160, 106, 18]]) { cel(hexP(x, y, r), '#9aa6b8', { g: [x - 6, y - 8, 4, 3] }); cel(hexP(x, y, r * .55), '#ff8a2a', { s: .4 }); }
    bust('#f07a1e'); cel(RR(66, 200, 68, 30, 8), '#ff9a3a', { s: .5 }); stroke(k => { k.moveTo(100, 184); k.lineTo(100, 252); }, '#8a3a0a', 3);
    cel(RR(70, 206, 22, 18, 4), '#c85a10', { s: .4, lw: .7 });
    neck('#b87a55');
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) cel(E(100 + s * 54, 128 + i * 16, 9, 9), '#2a1d16', { s: .4, lw: .8 });
    faceP('#c98e66', '#5a2a10', '#2a1d16', { mouth: 'flat', angry: 1 });
    cel(k => { k.moveTo(46, 112); k.quadraticCurveTo(40, 52, 100, 52); k.quadraticCurveTo(160, 52, 154, 112); k.quadraticCurveTo(140, 80, 100, 80); k.quadraticCurveTo(60, 80, 46, 112); k.closePath(); }, '#2a1d16', { g: [72, 62, 12, 4] });
    stroke(k => { k.moveTo(48, 90); k.quadraticCurveTo(100, 66, 152, 90); }, OL, 9);
    for (const x of [80, 120]) { cel(E(x, 76, 17, 14), '#3a4048', { s: .5 }); cel(E(x, 76, 11, 9), '#3fd8c8', { g: [x - 4, 73, 3, 2] }); }
    C.save(); C.translate(160, 222); cel(hexP(0, 0, 30), '#9aa6b8', { g: [-10, -12, 6, 3] }); cel(hexP(0, 0, 19), '#ff8a2a', { s: .4 }); cel(hexP(0, 0, 7), '#fff1d0', { s: .2, lw: .6 }); C.restore();
    glow(160, 222, 40, '255,170,90', .2 + .1 * Math.sin(t * 3));
  };
  P.golge = t => {
    const w = Math.sin(t * 3) * 6;
    cel(k => { k.moveTo(130, 180); k.quadraticCurveTo(170, 170 + w, 196, 190 + w); k.lineTo(190, 210 + w); k.quadraticCurveTo(164, 196, 130, 200); k.closePath(); }, '#8a4ae0');
    bust('#4a4660'); cel(k => { k.moveTo(100, 184); k.lineTo(134, 252); k.lineTo(150, 252); k.quadraticCurveTo(148, 200, 116, 186); k.closePath(); }, '#5e5878');
    for (const y of [214, 232]) cel(RR(58, y, 84, 8, 3), '#2a2638', { s: .4, lw: .7 });
    cel(k => { k.moveTo(62, 186); k.quadraticCurveTo(100, 210, 140, 186); k.lineTo(136, 170); k.quadraticCurveTo(100, 192, 66, 170); k.closePath(); }, '#8a4ae0');
    neck('#e0b090');
    faceP('#e8b896', '#b080ff', '#2a2638', { angry: 1, noNose: 1, es: .9 });
    cel(k => { k.moveTo(52, 120); k.lineTo(150, 118); k.quadraticCurveTo(148, 158, 100, 166); k.quadraticCurveTo(54, 158, 52, 120); k.closePath(); }, '#c8d0dc', { g: [120, 130, 10, 3] });
    stroke(k => { k.moveTo(72, 140); k.lineTo(128, 140); }, '#8a92a0', 2.4);
    cel(k => { k.moveTo(30, 160); k.quadraticCurveTo(20, 50, 100, 34); k.quadraticCurveTo(180, 50, 170, 160); k.quadraticCurveTo(160, 160, 152, 130); k.quadraticCurveTo(154, 72, 100, 66); k.quadraticCurveTo(46, 72, 48, 130); k.quadraticCurveTo(40, 160, 30, 160); k.closePath(); }, '#3e3a52', { g: [62, 62, 14, 6, -.7] });
    C.save(); C.globalAlpha = .45; flat(E(100, 82, 46, 14), '#000'); C.restore();
    C.save(); C.translate(52, 236); C.rotate(-.5); knifeP(70); C.restore();
    C.save(); C.translate(150, 236); C.rotate(.5); C.scale(-1, 1); knifeP(70); C.restore();
  };
  P.merhem = t => {
    const dr = (x, y, ph) => { const b = Math.sin(t * 4 + ph) * 4; glow(x, y + b, 30, '60,240,176', .35); cel(E(x, y + b, 20, 13), '#f4f7f4', { g: [x - 7, y + b - 5, 5, 2] }); flat(E(x + 6, y + b + 2, 4, 4), '#3cf0b0'); for (const s of [-1, 1]) { stroke(k => { k.moveTo(x + s * 14, y + b - 6); k.lineTo(x + s * 22, y + b - 14); }, OL, 3); C.save(); C.globalAlpha = .6; flat(E(x + s * 22, y + b - 15, 12, 3), '#cfe0e8'); C.restore(); } };
    dr(32, 46, 0); dr(170, 34, 2);
    bust('#f2f6f2'); for (const s of [-1, 1]) cel(k => { k.moveTo(100 + s * 6, 184); k.lineTo(100 + s * 20, 252); k.lineTo(100 + s * 32, 252); k.lineTo(100 + s * 14, 186); k.closePath(); }, '#1fb08a', { s: .4 });
    cel(RR(118, 204, 22, 22, 5), '#1fb08a', { s: .4 }); stroke(k => { k.moveTo(129, 208); k.lineTo(129, 222); k.moveTo(122, 215); k.lineTo(136, 215); }, '#fff', 3.4);
    neck('#8a5a3c');
    faceP('#9a6444', '#2a1a10', '#1a1210', { mouth: 1 });
    cel(k => { k.moveTo(48, 112); k.quadraticCurveTo(40, 50, 100, 50); k.quadraticCurveTo(160, 50, 152, 112); k.quadraticCurveTo(146, 82, 120, 80); k.quadraticCurveTo(96, 92, 70, 80); k.quadraticCurveTo(54, 86, 48, 112); k.closePath(); }, '#1c1612', { g: [70, 60, 10, 4] });
    for (const x of [66, 84, 102, 120, 138]) flat(E(x, 58 + Math.abs(x - 102) * .12, 9, 8), '#1c1612');
    for (const x of [82, 122]) { C.save(); C.globalAlpha = .25; flat(E(x, 114, 15, 15), '#cfefff'); C.restore(); stroke(E(x, 114, 15, 15), '#e0b84a', 3.4); }
    stroke(k => { k.moveTo(97, 112); k.lineTo(107, 112); }, '#e0b84a', 3);
    C.save(); C.translate(40, 214); C.rotate(-.4); cel(RR(-8, -34, 16, 40, 6), '#dfe6ec', { g: [-3, -24, 2, 8, 0] }); cel(RR(-6, -42, 12, 10, 3), '#1fb08a'); glow(0, -44, 22, '120,255,200', .5 + .25 * Math.sin(t * 6)); C.restore();
    cel(E(44, 222, 13, 12), '#9a6444');
  };
  P.kuyruklu = t => {
    const w = Math.sin(t * 4) * 6;
    cel(k => { k.moveTo(120, 176); k.quadraticCurveTo(160, 160 + w, 200, 176 + w); k.lineTo(200, 200 + w); k.quadraticCurveTo(160, 186 + w, 122, 196); k.closePath(); }, '#ffffff', { g: [160, 176 + w, 10, 3] });
    bust('#f4f2ea'); stroke(k => { k.moveTo(62, 192); k.lineTo(130, 252); }, OL, 11); stroke(k => { k.moveTo(62, 192); k.lineTo(130, 252); }, '#8a5428', 7);
    cel(star(80, 226, 16, 7), '#ffc93a', { g: [76, 220, 3, 2] });
    cel(k => { k.moveTo(60, 186); k.quadraticCurveTo(100, 212, 140, 186); k.lineTo(136, 170); k.quadraticCurveTo(100, 194, 64, 170); k.closePath(); }, '#ffffff');
    neck('#f4b98e');
    faceP('#f4b98e', '#3d7fe0', '#6a3a1a', { mouth: 'grin' });
    cel(k => { k.moveTo(40, 150); k.quadraticCurveTo(30, 52, 100, 46); k.quadraticCurveTo(170, 52, 160, 120); k.quadraticCurveTo(146, 84, 100, 82); k.quadraticCurveTo(60, 84, 58, 120); k.quadraticCurveTo(60, 150, 40, 150); k.closePath(); }, '#9a5a2a', { g: [70, 60, 14, 5] });
    cel(E(48, 130, 12, 20), '#7a4420', { s: .5 });
    stroke(k => { k.moveTo(46, 84); k.quadraticCurveTo(100, 62, 154, 84); }, OL, 9);
    for (const x of [78, 122]) { cel(E(x, 70, 20, 17), '#c8903a', { s: .5 }); cel(E(x, 70, 13, 11), '#7ad0ff', { g: [x - 4, 66, 4, 3] }); }
    const s = .7 + .3 * Math.sin(t * 5); glow(170, 60, 30, '255,220,120', .5 * s); cel(star(170, 60, 14, 6, 4, t), '#fff4b0', { s: .3, lw: .7 });
  };
  P.yanki = t => {
    for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; C.save(); C.globalAlpha = (1 - ph) * .6; stroke(k => k.arc(100, 120, 70 + ph * 50, -.9, .9), '#ff8ad0', 5); stroke(k => k.arc(100, 120, 70 + ph * 50, Math.PI - .9, Math.PI + .9), '#ff8ad0', 5); C.restore(); }
    bust('#e0388a'); for (const s of [-1, 1]) cel(k => { k.moveTo(100 + s * 56, 252); k.quadraticCurveTo(100 + s * 56, 200, 100 + s * 30, 190); k.lineTo(100 + s * 24, 252); k.closePath(); }, '#2a2430', { s: .4 });
    for (let i = 0; i < 5; i++) { const h = 10 + 16 * Math.abs(Math.sin(t * 6 + i)); cel(RR(80 + i * 9, 240 - h, 6, h, 2), '#ffd1ec', { s: .2, lw: .6 }); }
    neck('#f6d6bc');
    faceP('#f8dcc4', '#7a4ae0', '#3a1a40', { mouth: 1 });
    cel(k => { k.moveTo(46, 140); k.quadraticCurveTo(26, 70, 80, 54); k.quadraticCurveTo(130, 40, 152, 80); k.quadraticCurveTo(164, 110, 152, 130); k.quadraticCurveTo(144, 100, 128, 92); k.quadraticCurveTo(110, 104, 96, 88); k.quadraticCurveTo(80, 100, 62, 96); k.quadraticCurveTo(56, 120, 46, 140); k.closePath(); }, '#3a1a50', { g: [76, 64, 10, 4] });
    stroke(k => { k.moveTo(70, 66); k.quadraticCurveTo(92, 60, 104, 82); }, '#ff5ab4', 6);
    stroke(k => { k.moveTo(44, 108); k.quadraticCurveTo(48, 36, 100, 34); k.quadraticCurveTo(152, 36, 156, 108); }, OL, 14); stroke(k => { k.moveTo(44, 108); k.quadraticCurveTo(48, 36, 100, 34); k.quadraticCurveTo(152, 36, 156, 108); }, '#2a2430', 9);
    for (const x of [42, 158]) { cel(E(x, 120, 20, 26), '#2a2430', { s: .5 }); cel(E(x, 120, 12, 17), '#ff4aa8', { g: [x - 4, 112, 3, 4] }); }
  };
  P.gelgit = t => {
    bust('#1a96a8'); cel(k => { k.moveTo(56, 210); k.quadraticCurveTo(78, 198, 100, 210); k.quadraticCurveTo(122, 222, 144, 210); k.lineTo(146, 228); k.quadraticCurveTo(122, 240, 100, 228); k.quadraticCurveTo(78, 216, 56, 228); k.closePath(); }, '#7ae6f4', { s: .4 });
    neck('#b87a55');
    for (let i = 0; i < 6; i++) cel(E(150 - i * 2, 150 + i * 17, 12 - i * .6, 10), '#3a2418', { s: .4, lw: .8 });
    faceP('#c48a60', '#0d8aa0', '#2a1a10', { mouth: 1 });
    cel(k => { k.moveTo(48, 116); k.quadraticCurveTo(40, 54, 100, 52); k.quadraticCurveTo(160, 54, 154, 120); k.quadraticCurveTo(140, 84, 112, 84); k.quadraticCurveTo(80, 82, 48, 116); k.closePath(); }, '#3a2418', { g: [72, 62, 12, 4] });
    cel(RR(58, 58, 84, 30, 13), '#0d5a6a', { s: .5 }); cel(RR(66, 63, 68, 20, 9), '#b8f6ff', { g: [80, 68, 10, 3] });
    C.save(); C.translate(44, 210);
    for (let i = 0; i < 18; i++) { const a = t * 3 + i / 18 * TAU, z = Math.sin(a); C.globalAlpha = .55 + .45 * (z + 1) / 2; cel(E(Math.cos(a) * 30, Math.sin(a) * 10 - 20, 4 + z * 1.5, 5 + z * 1.5), z > 0 ? '#bff6ff' : '#3fc6e0', { s: .3, lw: .5 }); }
    C.globalAlpha = 1; cel(E(0, 0, 14, 13), '#c48a60', { g: [-4, -4, 3, 2] }); C.restore();
  };
  P.cark = t => {
    C.save(); C.translate(160, 76); stroke(k => { k.moveTo(-10, 60); k.lineTo(0, 0); }, OL, 6); stroke(k => { k.moveTo(-10, 60); k.lineTo(0, 0); }, '#8a96a8', 3); flat(E(0, 0, 7, 7), '#ff4a3a', 1); glow(0, 0, 16, '255,90,60', .4 + .3 * Math.sin(t * 6)); C.restore();
    cel(RR(26, 130, 148, 90, 20), '#8a6030', { s: .5 });
    gear(40, 150, 20, t * 1.5, '#e0b84a');
    bust('#c8842a'); for (const s of [-1, 1]) stroke(k => { k.moveTo(100 + s * 34, 188); k.lineTo(100 + s * 26, 252); }, '#6a3a1a', 8);
    cel(RR(78, 214, 44, 30, 6), '#a8681a', { s: .4 });
    neck('#f4c8a0');
    faceP('#f8cca4', '#4a9a3a', '#a8401a', { mouth: 'grin', freck: 1, es: 1.15 });
    cel(k => { const sp = [[46, 112], [32, 90], [50, 84], [40, 60], [66, 66], [66, 36], [90, 56], [102, 26], [114, 54], [140, 34], [138, 64], [164, 60], [152, 86], [168, 100], [154, 112]]; k.moveTo(sp[0][0], sp[0][1]); for (const p of sp) k.lineTo(p[0], p[1]); k.quadraticCurveTo(130, 82, 100, 86); k.quadraticCurveTo(70, 84, 58, 110); k.closePath(); }, '#e0702a', { g: [80, 56, 10, 4] });
    for (const x of [82, 122]) stroke(E(x, 114, 21, 21), '#d8a838', 6);
    stroke(k => { k.moveTo(103, 112); k.lineTo(101, 112); }, '#d8a838', 5);
    const by = 236 + Math.abs(Math.sin(t * 4)) * -4;
    C.save(); C.translate(40, by); cel(E(0, 0, 22, 19), '#e0b84a', { g: [-8, -8, 5, 3] }); cel(RR(-15, -7, 30, 12, 6), '#26303a'); for (const x of [-6, 6]) flat(E(x, -1, 3, 3), '#7af0ff'); stroke(k => { k.moveTo(0, -18); k.lineTo(4, -30); }, OL, 3); flat(E(4, -31, 4, 4), '#ff6a3a', 1); C.restore();
  };
  P.kutle = t => {
    glow(150, 200, 60, '130,110,255', .35 + .1 * Math.sin(t * 3));
    bust('#2a2c3a'); cel(k => { k.moveTo(56, 196); k.quadraticCurveTo(100, 220, 144, 196); k.lineTo(140, 180); k.quadraticCurveTo(100, 202, 60, 180); k.closePath(); }, '#c8d0dc', { g: [80, 190, 8, 2] });
    for (const a of [-.5, .5]) stroke(E(100, 228, 16, 6, a), '#9ab0ff', 3); flat(E(100, 228, 5, 5), '#9ab0ff', 1);
    neck('#f0c4a0');
    faceP('#f4c8a6', '#6a7ad0', '#8a90a0', { mouth: 'flat' });
    cel(k => { k.moveTo(48, 110); k.quadraticCurveTo(42, 48, 104, 48); k.quadraticCurveTo(162, 52, 154, 108); k.lineTo(140, 92); k.lineTo(128, 100); k.quadraticCurveTo(112, 80, 80, 84); k.quadraticCurveTo(58, 88, 48, 110); k.closePath(); }, '#dce0ea', { g: [78, 58, 14, 5] });
    C.save(); C.translate(152, 204);
    stroke(E(0, 0, 40, 12, t), '#b8c8ff', 3);
    const g = C.createRadialGradient(-6, -6, 2, 0, 0, 22); g.addColorStop(0, '#5a5a80'); g.addColorStop(.6, '#0a0a14'); g.addColorStop(1, '#000'); C.fillStyle = g; C.beginPath(); C.arc(0, 0, 20, 0, TAU); C.fill(); C.lineWidth = LW; C.strokeStyle = '#9ab0ff'; C.stroke();
    for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; flat(E(Math.cos(a) * 40, Math.sin(a) * 12, 3, 3), '#e0e8ff'); }
    C.restore(); cel(E(150, 236, 14, 12), '#f4c8a6');
  };

  // ---- tepeden figürler
  H.okcu = (t, sw) => {
    cel(RR(-12, -8, 7, 16, 3), '#8a4a22', { lw: .8 }); for (const x of [-11, -8]) flat(poly([x, -9, x - 1.5, -13, x + 1.5, -13]), '#f4f0e6', .4);
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#3f9a3a');
    body('#3f9a3a', 12, 9.5); stroke(k => { k.moveTo(-8, -1); k.lineTo(8, 10); }, '#8a4a22', 2);
    head('#f4c8a0', 9.5); tinyEyes('#3aa84a', -3.5);
    cel(k => { k.moveTo(-11, -4); k.quadraticCurveTo(-13, -21, 0, -22); k.quadraticCurveTo(13, -21, 11, -4); k.quadraticCurveTo(9, -10, 0, -11); k.quadraticCurveTo(-9, -10, -11, -4); k.closePath(); }, '#3f9a3a', { g: [-5, -18, 3, 1.4] });
    stroke(k => { k.moveTo(15, -12); k.quadraticCurveTo(22, 2, 15, 16); }, OL, 3.6); stroke(k => { k.moveTo(15, -12); k.quadraticCurveTo(22, 2, 15, 16); }, '#a8622a', 2);
  };
  H.bastion = (t, sw) => {
    for (const [x, y] of [[-12, -10], [12, -10], [0, -15]]) { cel(hexP(x, y, 6), '#9aa6b8', { s: .4, lw: .8 }); cel(hexP(x, y, 3), '#ff8a2a', { s: .2, lw: .5 }); }
    for (const s of [-1, 1]) cel(E(s * 13, 3 + s * sw * 1.5, 5.4, 5), '#f07a1e');
    body('#f07a1e', 14, 11);
    head('#c98e66', 9.5); tinyEyes('#5a2a10', -3.5);
    cel(k => { k.moveTo(-10, -5); k.quadraticCurveTo(-11, -19, 0, -19); k.quadraticCurveTo(11, -19, 10, -5); k.quadraticCurveTo(0, -11, -10, -5); k.closePath(); }, '#2a1d16');
    for (const x of [-3.5, 3.5]) cel(E(x, -11, 3.2, 2.6), '#3fd8c8', { s: .3, lw: .6 });
    C.save(); C.translate(14, 6); cel(hexP(0, 0, 8), '#9aa6b8', { lw: .9 }); cel(hexP(0, 0, 4.5), '#ff8a2a', { s: .3, lw: .6 }); C.restore();
  };
  H.golge = (t, sw) => {
    const w = Math.sin(t * 6) * 2;
    cel(k => { k.moveTo(-4, -2); k.quadraticCurveTo(-14, 0 + w, -22, 4 + w); k.lineTo(-20, 8 + w); k.quadraticCurveTo(-12, 4, -4, 3); k.closePath(); }, '#8a4ae0', { lw: .8 });
    for (const s of [-1, 1]) cel(E(s * 11, 3 + s * sw * 1.5, 4.4, 4), '#4a4660');
    body('#4a4660', 11.5, 9.5);
    head('#e8b896', 9);
    cel(k => { k.moveTo(-8, -3); k.lineTo(8, -3); k.quadraticCurveTo(7, 3, 0, 4); k.quadraticCurveTo(-7, 3, -8, -3); k.closePath(); }, '#c8d0dc', { s: .3, lw: .7 });
    for (const x of [-3.4, 3.4]) { flat(E(x, -6, 2, 1.6), '#fff'); flat(E(x + .4, -5.8, 1.1, 1.1), '#8a4ae0'); }
    cel(k => { k.moveTo(-11, -3); k.quadraticCurveTo(-13, -22, 0, -23); k.quadraticCurveTo(13, -22, 11, -3); k.quadraticCurveTo(9, -12, 0, -12); k.quadraticCurveTo(-9, -12, -11, -3); k.closePath(); }, '#3e3a52', { g: [-5, -18, 3, 1.4] });
    for (const s of [-1, 1]) { C.save(); C.translate(s * 13, 6); C.rotate(s * .6); C.scale(s * .3, .3); knifeP(40); C.restore(); }
  };
  H.merhem = (t, sw) => {
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#f2f6f2');
    body('#f2f6f2', 12.5, 10); cel(RR(-2, -1, 4, 13, 2), '#1fb08a', { s: .3, lw: .6 });
    head('#9a6444', 9.5); tinyEyes('#2a1a10', -3.5);
    for (const x of [-3.6, 3.6]) stroke(E(x, -4.5, 3, 3), '#e0b84a', 1);
    cel(k => { k.moveTo(-10, -6); k.quadraticCurveTo(-11, -20, 0, -19); k.quadraticCurveTo(11, -20, 10, -6); k.quadraticCurveTo(0, -12, -10, -6); k.closePath(); }, '#1c1612');
    const b = Math.sin(t * 5) * 1.5; for (const s of [-1, 1]) { glow(s * 13, -20 + b, 7, '60,240,176', .5); cel(E(s * 13, -20 + b, 4.5, 3), '#f4f7f4', { s: .3, lw: .7 }); flat(E(s * 13 + 1, -19.6 + b, 1.2, 1.2), '#3cf0b0'); }
  };
  H.kuyruklu = (t, sw) => {
    const w = Math.sin(t * 7) * 2.5 + sw * 2;
    cel(k => { k.moveTo(-3, -3); k.quadraticCurveTo(-14, -6 + w, -26, -1 + w); k.lineTo(-24, 3 + w); k.quadraticCurveTo(-14, 2, -3, 2); k.closePath(); }, '#ffffff', { lw: .8 });
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#f4f2ea');
    body('#f4f2ea', 12, 9.5); cel(star(-4, 6, 3.6, 1.6), '#ffc93a', { s: .3, lw: .5 });
    head('#f4b98e', 9.5); tinyEyes('#3d7fe0', -3);
    cel(k => { k.moveTo(-10.5, -2); k.quadraticCurveTo(-12, -20, 0, -20); k.quadraticCurveTo(12, -20, 10.5, -4); k.quadraticCurveTo(0, -11, -10.5, -2); k.closePath(); }, '#9a5a2a', { g: [-5, -16, 3, 1.4] });
    for (const x of [-4, 4]) cel(E(x, -11, 3.4, 2.8), '#7ad0ff', { s: .3, lw: .7 });
  };
  H.yanki = (t, sw) => {
    cel(RR(-11, -6, 22, 10, 3), '#2a2430', { lw: .8 }); for (const x of [-5, 5]) flat(E(x, -1, 2.2, 2.2), '#ff4aa8');
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#2a2430');
    body('#e0388a', 12, 9.5);
    head('#f8dcc4', 9.5); tinyEyes('#7a4ae0', -3.5);
    cel(k => { k.moveTo(-10, -5); k.quadraticCurveTo(-12, -20, 0, -20); k.quadraticCurveTo(12, -20, 10, -5); k.quadraticCurveTo(4, -11, -2, -9); k.quadraticCurveTo(-6, -12, -10, -5); k.closePath(); }, '#3a1a50');
    stroke(k => { k.moveTo(-10, -7); k.quadraticCurveTo(0, -24, 10, -7); }, OL, 3.4); stroke(k => { k.moveTo(-10, -7); k.quadraticCurveTo(0, -24, 10, -7); }, '#2a2430', 2);
    for (const s of [-1, 1]) cel(E(s * 10, -6, 3.4, 4.4), '#ff4aa8', { s: .4, lw: .8 });
  };
  H.gelgit = (t, sw) => {
    for (const x of [-9, -4]) cel(RR(x - 2, 2, 4, 11, 2), '#cfd6dc', { s: .3, lw: .6 });
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#1a96a8');
    body('#1a96a8', 12, 9.5); stroke(k => { k.moveTo(-9, 6); k.quadraticCurveTo(-4, 3, 0, 6); k.quadraticCurveTo(4, 9, 9, 6); }, '#7ae6f4', 1.4);
    head('#c48a60', 9.5); tinyEyes('#0d8aa0', -3.5);
    cel(k => { k.moveTo(-10, -5); k.quadraticCurveTo(-11, -20, 0, -20); k.quadraticCurveTo(11, -20, 10, -5); k.quadraticCurveTo(0, -12, -10, -5); k.closePath(); }, '#3a2418');
    for (let i = 0; i < 4; i++) cel(E(9 + i * 1.5, -2 + i * 3.6, 2.6, 2.2), '#3a2418', { s: .3, lw: .5 });
    cel(RR(-7, -15, 14, 5, 2.4), '#b8f6ff', { s: .3, lw: .7 });
  };
  H.cark = (t, sw) => {
    cel(RR(-11, -8, 22, 12, 4), '#8a6030', { lw: .8 }); stroke(k => { k.moveTo(-8, -8); k.lineTo(-11, -18); }, OL, 1.4); flat(E(-11, -18.5, 1.6, 1.6), '#ff4a3a');
    for (const s of [-1, 1]) cel(E(s * 11, 3 + s * sw * 1.5, 4.2, 4), '#f4c8a0');
    body('#c8842a', 11, 9);
    head('#f8cca4', 9.5);
    for (const x of [-3.8, 3.8]) { stroke(E(x, -4.5, 3.4, 3.4), '#d8a838', 1.4); flat(E(x, -4.5, 2.3, 2.6), '#fff'); flat(E(x + .4, -4, 1.4, 1.6), '#4a9a3a'); }
    cel(k => { const sp = [[-10, -6], [-13, -12], [-8, -14], [-9, -20], [-3, -16], [0, -22], [4, -16], [9, -20], [9, -13], [13, -11], [10, -6]]; k.moveTo(sp[0][0], sp[0][1]); for (const p of sp) k.lineTo(p[0], p[1]); k.quadraticCurveTo(0, -11, -10, -6); k.closePath(); }, '#e0702a');
  };
  H.kutle = (t, sw) => {
    for (const s of [-1, 1]) cel(E(s * 12, 3 + s * sw * 1.5, 4.6, 4.2), '#2a2c3a');
    body('#2a2c3a', 12, 9.5); cel(k => { k.moveTo(-9, -1); k.quadraticCurveTo(0, 4, 9, -1); k.lineTo(8, -3); k.quadraticCurveTo(0, 1, -8, -3); k.closePath(); }, '#c8d0dc', { s: .3, lw: .6 });
    head('#f4c8a6', 9.5); tinyEyes('#6a7ad0', -3.5);
    cel(k => { k.moveTo(-10, -5); k.quadraticCurveTo(-11, -20, 1, -20); k.quadraticCurveTo(12, -19, 10, -6); k.lineTo(7, -9); k.quadraticCurveTo(0, -13, -10, -5); k.closePath(); }, '#dce0ea', { g: [-4, -16, 3, 1.2] });
    C.save(); C.translate(15, 4); glow(0, 0, 8, '130,110,255', .6); flat(E(0, 0, 3.4, 3.4), '#0a0a14', .8); stroke(E(0, 0, 6, 2, t * 2), '#b8c8ff', .8); C.restore();
  };

  // ---- dönen halkalar
  const O = {};
  O.okcu = (c, t, n, R) => { for (let i = 0; i < n; i++) { const a = t * 3 + i / n * TAU; c.save(); c.rotate(a); c.translate(R, 0); c.globalAlpha = .35; c.strokeStyle = '#d8ffb0'; c.lineWidth = 3; c.beginPath(); c.arc(-R, 0, R, -.35, 0); c.stroke(); c.globalAlpha = 1; cel(RR(-2, -16, 4, 26, 2), '#a8622a', { s: .3, lw: .7 }); cel(poly([0, -24, 5, -14, -5, -14]), '#cfe3f2', { s: .3, lw: .7 }); for (const s of [-1, 1]) cel(poly([0, 6, s * 5, 12, 0, 10]), '#e0283a', { s: .3, lw: .5 }); c.restore(); } };
  O.bastion = (c, t, n, R) => { for (let i = 0; i < n; i++) { const a = t * 1.8 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; glow(x, y, 18, '255,170,90', .35); cel(hexP(x, y, 12), '#9aa6b8', { g: [x - 4, y - 5, 3, 2] }); cel(hexP(x, y, 7), '#ff8a2a', { s: .3, lw: .7 }); } };
  O.golge = (c, t, n, R) => { c.save(); c.globalAlpha = .35; c.strokeStyle = '#b080ff'; c.lineWidth = 14; c.beginPath(); c.arc(0, 0, R, t * 6, t * 6 + 2.4); c.stroke(); c.restore(); for (let i = 0; i < n; i++) { const a = t * 6 + i / n * TAU; c.save(); c.rotate(a); c.translate(R, 0); c.rotate(Math.PI * .5); c.scale(.42, .42); knifeP(56, '#e4d8ff'); c.restore(); } };
  O.merhem = (c, t, n, R) => { for (let i = 0; i < n; i++) { const a = t * 1.6 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; glow(x, y, 16, '60,240,176', .5); cel(k => { k.moveTo(x - 3, y - 9); k.lineTo(x + 3, y - 9); k.lineTo(x + 3, y - 3); k.lineTo(x + 9, y - 3); k.lineTo(x + 9, y + 3); k.lineTo(x + 3, y + 3); k.lineTo(x + 3, y + 9); k.lineTo(x - 3, y + 9); k.lineTo(x - 3, y + 3); k.lineTo(x - 9, y + 3); k.lineTo(x - 9, y - 3); k.lineTo(x - 3, y - 3); k.closePath(); }, '#5af0b8', { lw: .8 }); } };
  O.kuyruklu = (c, t, n, R) => { for (let i = 0; i < n; i++) { const a = t * 3.2 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; c.save(); c.globalAlpha = .5; c.strokeStyle = '#ffd86a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R, a - .7, a); c.stroke(); c.restore(); glow(x, y, 18, '255,220,120', .7); cel(star(x, y, 10, 4.4, 5, a), '#fff1a0', { g: [x - 2, y - 2, 1.6, 1], lw: .8 }); } };
  O.yanki = (c, t, n, R) => { for (let i = 0; i < 3; i++) { const ph = (t * .9 + i / 3) % 1; c.save(); c.globalAlpha = (1 - ph) * .7; c.strokeStyle = '#ff8ad0'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, R * (.4 + ph * .9), 0, TAU); c.stroke(); c.restore(); } for (let i = 0; i < n; i++) { const a = -t * 2 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; cel(E(x, y, 9, 9), '#2a2430', { lw: .8 }); cel(E(x, y, 5, 5), '#ff4aa8', { s: .3, lw: .5 }); } };
  O.gelgit = (c, t, n, R) => { c.save(); c.globalAlpha = .3; c.strokeStyle = '#7ae6f4'; c.lineWidth = 10; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = R + Math.sin(a * 6 + t * 5) * 5; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); c.restore(); for (let i = 0; i < n; i++) { const a = t * 2.4 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; c.save(); c.translate(x, y); c.rotate(a + Math.PI); cel(k => { k.moveTo(0, -10); k.quadraticCurveTo(8, 2, 0, 7); k.quadraticCurveTo(-8, 2, 0, -10); k.closePath(); }, '#5ad8f0', { g: [-2, 0, 1.4, 2], lw: .8 }); c.restore(); } };
  O.cark = (c, t, n, R) => { for (let i = 0; i < n; i++) { const a = t * 2 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; gear(x, y, 10, t * 6 * (i % 2 ? 1 : -1), i % 2 ? '#e0b84a' : '#b8c0cc'); } };
  O.kutle = (c, t, n, R) => { const g = c.createRadialGradient(0, 0, R * .2, 0, 0, R * 1.2); g.addColorStop(0, 'rgba(120,100,255,.25)'); g.addColorStop(1, 'rgba(120,100,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.2, 0, TAU); c.fill(); for (let i = 0; i < n; i++) { const a = t * 1.4 + i / n * TAU, x = Math.cos(a) * R, y = Math.sin(a) * R; glow(x, y, 16, '140,120,255', .6); stroke(E(x, y, 13, 4, a), '#b8c8ff', 1.6); const gg = c.createRadialGradient(x - 2, y - 2, .5, x, y, 7); gg.addColorStop(0, '#5a5a80'); gg.addColorStop(.6, '#0a0a14'); c.fillStyle = gg; c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#9ab0ff'; c.stroke(); } };

  // ---- ek canavarlar
  M.zirhli = (t, sw) => {
    for (const s of [-1, 1]) stroke(k => { k.moveTo(s * 5, 6); k.lineTo(s * 7, 13 + s * sw * 2); }, '#e8e4dc', 3.6);
    cel(E(0, 6, 9, 7), '#7a8290', { s: .6 });
    C.save(); C.translate(11, 4 + sw * 2); cel(RR(-1.4, -12, 2.8, 14, 1), '#6a4a2a', { s: .3, lw: .6 }); cel(E(0, -13, 4.4, 4.4), '#5a6270', { s: .4, lw: .7 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; flat(poly([Math.cos(a) * 4, -13 + Math.sin(a) * 4, Math.cos(a + .3) * 7, -13 + Math.sin(a + .3) * 7, Math.cos(a + .6) * 4, -13 + Math.sin(a + .6) * 4]), '#5a6270', .5); } C.restore();
    cel(k => { k.moveTo(-9, -6); k.quadraticCurveTo(-9, -17, 0, -17); k.quadraticCurveTo(9, -17, 9, -6); k.quadraticCurveTo(8, 0, 5, 1); k.lineTo(-5, 1); k.quadraticCurveTo(-8, 0, -9, -6); k.closePath(); }, '#f2eee6');
    for (const x of [-3.8, 3.8]) { flat(E(x, -6, 2.8, 3), '#2a1a2a'); flat(E(x, -5.5, 1.1, 1.1), '#ff4a3a'); }
    cel(k => { k.moveTo(-10, -8); k.quadraticCurveTo(-10, -20, 0, -20); k.quadraticCurveTo(10, -20, 10, -8); k.lineTo(6, -9); k.quadraticCurveTo(0, -12, -6, -9); k.closePath(); }, '#8a94a4', { g: [-4, -16, 2.6, 1.2] });
    cel(RR(-1.2, -21, 2.4, 6, 1), '#c8a040', { s: .3, lw: .5 });
    C.save(); C.translate(-11, 5 - sw * 2); cel(E(0, 0, 7.5, 8.5), '#7a4a2a', { g: [-2, -3, 1.6, 1.4] }); stroke(E(0, 0, 7.5, 8.5), '#9aa2b0', 1.6); flat(E(0, 0, 2.4, 2.4), '#c8a040', .5); C.restore();
  };
  M.okcuIsk = (t, sw) => {
    for (const s of [-1, 1]) stroke(k => { k.moveTo(s * 5, 6); k.lineTo(s * 7, 13 + s * sw * 2); }, '#e8e4dc', 3);
    cel(E(0, 6, 7, 5.5), '#7a2a2a', { s: .6, lw: .8 });
    stroke(k => { k.moveTo(-11, -8); k.quadraticCurveTo(-17, 4, -11, 16); }, OL, 3.2); stroke(k => { k.moveTo(-11, -8); k.quadraticCurveTo(-17, 4, -11, 16); }, '#8a5a2a', 1.8); stroke(k => { k.moveTo(-11, -8); k.lineTo(-11, 16); }, '#e8e4dc', .6);
    cel(k => { k.moveTo(-9, -6); k.quadraticCurveTo(-9, -17, 0, -17); k.quadraticCurveTo(9, -17, 9, -6); k.quadraticCurveTo(8, 0, 5, 1); k.lineTo(-5, 1); k.quadraticCurveTo(-8, 0, -9, -6); k.closePath(); }, '#f2eee6');
    for (const x of [-3.8, 3.8]) { flat(E(x, -7, 2.6, 3), '#2a1a2a'); flat(E(x, -6.5, 1, 1), '#ffb03a'); }
    cel(k => { k.moveTo(-11, -2); k.quadraticCurveTo(-12, -21, 0, -22); k.quadraticCurveTo(12, -21, 11, -2); k.quadraticCurveTo(9, -12, 0, -13); k.quadraticCurveTo(-9, -12, -11, -2); k.closePath(); }, '#8a2a2a', { g: [-5, -18, 2.4, 1.2] });
  };

  // ---- boss'lar (tepeden, ~orijin gövde ortası)
  const B = {};
  B.sovalye = (t, a) => {
    const sw = Math.sin(t * 6);
    cel(k => { k.moveTo(-30, -6); k.quadraticCurveTo(-40 - sw * 3, 30, -26, 46); k.lineTo(26, 46); k.quadraticCurveTo(40 + sw * 3, 30, 30, -6); k.closePath(); }, '#7a1a3a');
    for (const s of [-1, 1]) cel(E(s * 30, 6, 12, 11), '#3a3a4a', { g: [s * 30 - 4, 2, 3, 2] });
    cel(E(0, 10, 30, 22), '#2e2e3e', { g: [-10, 2, 8, 3] });
    stroke(k => { k.moveTo(-14, 4); k.lineTo(14, 20); k.moveTo(14, 4); k.lineTo(-14, 20); }, '#7a1a3a', 3);
    for (const s of [-1, 1]) cel(E(s * 24, -4, 14, 10, s * .3), '#3a3a4a', { g: [s * 24 - 5, -8, 3, 1.5] });
    C.save(); C.translate(34, 4); C.rotate(-1 + a * 2.4 + sw * .1); cel(poly([-5, 0, -4, -62, 0, -72, 4, -62, 5, 0]), '#8a8aa0', { g: [-1.5, -40, 1, 14, 0] }); stroke(k => { k.moveTo(0, -6); k.lineTo(0, -60); }, '#ff3a3a', 1.6); cel(RR(-14, -2, 28, 6, 3), '#2e2e3e'); cel(RR(-3, 4, 6, 14, 3), '#5a1a2a'); C.restore();
    cel(E(0, -16, 20, 19), '#3a3a4a', { g: [-8, -26, 5, 3] });
    for (const s of [-1, 1]) cel(k => { k.moveTo(s * 14, -26); k.quadraticCurveTo(s * 32, -36, s * 30, -54); k.quadraticCurveTo(s * 24, -38, s * 8, -32); k.closePath(); }, '#e8e0d0', { s: .5 });
    cel(RR(-13, -18, 26, 6, 3), '#120c20', { s: 0, h: 0 });
    glow(0, -15, 18, '255,40,40', .6 + .2 * Math.sin(t * 5)); flat(RR(-11, -17, 22, 3, 1.5), '#ff4a3a');
  };
  B.goblinSef = (t, a) => {
    const sw = Math.sin(t * 5);
    for (const s of [-1, 1]) cel(E(s * 16, 34 + s * sw * 3, 10, 7), '#5a3a22', { s: .5 });
    cel(E(0, 14, 34, 28), '#5fb03a', { g: [-12, 2, 9, 4] });
    cel(E(0, 22, 20, 14), '#8ad060', { s: .4 });
    cel(RR(-32, 12, 64, 8, 4), '#6a3a1a', { s: .4 }); cel(RR(-6, 10, 12, 12, 3), '#c8a040', { s: .3 });
    for (const s of [-1, 1]) cel(E(s * 30, -4, 16, 12), '#8a5428', { g: [s * 30 - 5, -8, 4, 2] });
    C.save(); C.translate(-36, 8); C.rotate(-.5 - a * 1.8 - sw * .1); cel(k => { k.moveTo(-4, 6); k.lineTo(-7, -44); k.quadraticCurveTo(0, -54, 7, -44); k.lineTo(4, 6); k.closePath(); }, '#8a5a2a', { g: [-3, -34, 1.4, 8, 0] }); for (const [x, y] of [[-7, -36], [7, -30], [-6, -22], [6, -42]]) cel(poly([x, y, x + Math.sign(x) * 7, y - 2, x, y - 5]), '#e8e0d0', { s: .3, lw: .6 }); C.restore();
    for (const s of [-1, 1]) cel(k => { k.moveTo(s * 16, -22); k.lineTo(s * 44, -34); k.lineTo(s * 20, -8); k.closePath(); }, '#5fb03a', { s: .5 });
    cel(E(0, -18, 22, 20), '#6ac844', { g: [-8, -28, 5, 3] });
    for (const x of [-8, 8]) { flat(E(x, -16, 5, 5), '#ffe84a'); flat(E(x + .6, -15.5, 2.2, 3), '#1a1020'); }
    stroke(k => { k.moveTo(-14, -24); k.lineTo(-3, -20); k.moveTo(14, -24); k.lineTo(3, -20); }, OL, 3);
    for (const s of [-1, 1]) cel(poly([s * 8, -6, s * 5, 2, s * 2, -6]), '#fff6e0', { s: .2, lw: .6 });
    for (let i = 0; i < 5; i++) { const x = -16 + i * 8; cel(poly([x - 3, -32, x, -46 - (i % 2) * 6, x + 3, -32]), '#e8e0d0', { s: .3, lw: .7 }); }
    cel(RR(-19, -36, 38, 6, 3), '#c8a040', { s: .3 });
  };
  B.ejder = (t, a) => {
    const fl = Math.sin(t * 3);
    for (const s of [-1, 1]) { C.save(); C.scale(s, 1); C.rotate(fl * .12); cel(k => { k.moveTo(14, -4); k.quadraticCurveTo(50, -40, 92, -28); k.quadraticCurveTo(80, -12, 86, 6); k.quadraticCurveTo(70, -2, 64, 16); k.quadraticCurveTo(50, 4, 40, 22); k.quadraticCurveTo(28, 8, 14, 12); k.closePath(); }, '#4a3a6a', { s: .6 }); stroke(k => { k.moveTo(14, 0); k.quadraticCurveTo(50, -36, 92, -28); k.moveTo(40, -16); k.lineTo(64, 16); k.moveTo(56, -26); k.lineTo(86, 6); }, '#e8e0d0', 3); C.restore(); }
    for (let i = 5; i >= 1; i--) { const x = Math.sin(t * 2 + i * .7) * 4 * i * .4; cel(E(x, 14 + i * 12, 10 - i, 8 - i * .6), '#e8e0d0', { s: .4 }); cel(poly([x - 3, 10 + i * 12, x, 2 + i * 12, x + 3, 10 + i * 12]), '#c8c0b0', { s: .3, lw: .6 }); }
    cel(E(0, 4, 22, 18), '#e8e0d0', { g: [-8, -4, 5, 3] });
    for (let i = 0; i < 4; i++) stroke(k => { k.moveTo(-16, -2 + i * 5); k.quadraticCurveTo(0, 2 + i * 5, 16, -2 + i * 5); }, '#8a8070', 2);
    cel(k => { k.moveTo(-16, -14); k.quadraticCurveTo(-20, -46, 0, -56); k.quadraticCurveTo(20, -46, 16, -14); k.quadraticCurveTo(0, -6, -16, -14); k.closePath(); }, '#f2eee6', { g: [-6, -42, 4, 6] });
    for (const s of [-1, 1]) cel(k => { k.moveTo(s * 10, -44); k.quadraticCurveTo(s * 30, -56, s * 34, -76); k.quadraticCurveTo(s * 22, -60, s * 6, -52); k.closePath(); }, '#c8c0b0', { s: .5 });
    for (const x of [-7, 7]) { flat(E(x, -34, 5, 6), '#1a0a20'); glow(x, -33, 10, '170,90,255', .7 + .3 * Math.sin(t * 4)); flat(E(x, -33, 2, 2), '#e0b0ff'); }
    for (const s of [-1, 1]) flat(E(s * 4, -18, 1.8, 2.4), '#1a0a20');
    for (let i = 0; i < 4; i++) cel(poly([-9 + i * 6, -14, -7 + i * 6, -8, -5 + i * 6, -14]), '#fff', { s: .2, lw: .5 });
    if (a > 0) { glow(0, -10, 50 * a, '170,90,255', .5 * a); }
  };
  function boss(c, id, x, y, t, sc = 1, a = 0, f = 1) {
    C = c; LW = 2.4; c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(10,0,30,.35)'; c.beginPath(); c.ellipse(0, 40 * sc, 46 * sc, 14 * sc, 0, 0, TAU); c.fill();
    c.scale(sc * f, sc); c.translate(0, Math.sin(t * 3) * 1.5); B[id](t, a); c.restore(); C = null;
  }

  const COLORS = { savasci: '#d8283a', okcu: '#3f9a3a', buyucu: '#7a3fd0', akim: '#2856c8', bastion: '#f07a1e', golge: '#5a4a8a', merhem: '#1fb08a', kuyruklu: '#e0a818', yanki: '#e0388a', gelgit: '#1a96a8', cark: '#c8842a', boz: '#3c9a46', kutle: '#3e4f9f' };
  const IDS = ['savasci', 'okcu', 'buyucu', 'akim', 'bastion', 'golge', 'merhem', 'kuyruklu', 'yanki', 'gelgit', 'cark', 'boz', 'kutle'];
  const ORBIT_N = { savasci: 4, okcu: 6, buyucu: 5, akim: 6, bastion: 4, golge: 5, merhem: 5, kuyruklu: 5, yanki: 4, gelgit: 8, cark: 5, boz: 3, kutle: 4 };
  function portrait(c, id, t = 0) { C = c; LW = 3.4; P[id](t); C = null; }
  function hero(c, id, x, y, t, moving, f = 1, sc = 1) {
    C = c; LW = 1.6; const sw = moving ? Math.sin(t * 12) : 0, bob = moving ? Math.abs(sw) * 1.2 : Math.sin(t * 2.5) * .4;
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(10,0,30,.35)'; c.beginPath(); c.ellipse(0, 14 * sc, 15 * sc, 6 * sc, 0, 0, TAU); c.fill();
    c.scale(sc * f, sc); c.translate(0, -bob); c.rotate(sw * .05);
    H[id](t, sw); c.restore(); C = null;
  }
  // Altın görünüm (Sv20 ödülü): çizimi ayrı katmanda yapar, rengini altına çevirir, parlama ve kıvılcım ekler.
  // Koyu kontur ve gölgeler korunur ('color' karışımı parlaklığı değiştirmez).
  const GL = [null, null];
  function lay(i, w, h) {
    let o = GL[i]; if (!o) { o = GL[i] = document.createElement('canvas'); }
    if (o.width !== w || o.height !== h) { o.width = w; o.height = h; }
    const g = o.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); return [o, g];
  }
  function goldify(c, cx, cy, w, h, t, draw) {
    const k = 2, W = Math.ceil(w * k), Hh = Math.ceil(h * k);
    const [a, ga] = lay(0, W, Hh); ga.scale(k, k); draw(ga, w / 2, h / 2);
    const [b, gb] = lay(1, W, Hh);
    gb.drawImage(a, 0, 0);
    gb.globalCompositeOperation = 'saturation'; gb.fillStyle = '#808080'; gb.fillRect(0, 0, W, Hh);
    gb.globalCompositeOperation = 'multiply'; gb.fillStyle = '#ffc23a'; gb.fillRect(0, 0, W, Hh);
    gb.globalCompositeOperation = 'color-dodge'; gb.fillStyle = '#5a3c00'; gb.fillRect(0, 0, W, Hh);
    gb.globalCompositeOperation = 'destination-in'; gb.drawImage(a, 0, 0);
    // Kayan parlama bandı
    const ph = ((t * .45) % 1.6) - .3, gx = ph * W;
    const lg = gb.createLinearGradient(gx - W * .12, 0, gx + W * .12, Hh * .5);
    lg.addColorStop(0, 'rgba(255,250,220,0)'); lg.addColorStop(.5, 'rgba(255,250,220,.4)'); lg.addColorStop(1, 'rgba(255,250,220,0)');
    gb.globalCompositeOperation = 'source-atop'; gb.fillStyle = lg; gb.fillRect(0, 0, W, Hh);
    c.drawImage(b, cx - w / 2, cy - h / 2, w, h);
    // Kıvılcımlar
    const pc = C, pl = LW; C = c;
    for (let i = 0; i < 4; i++) {
      const q = (t * .9 + i * .25) % 1, s = Math.sin(q * Math.PI);
      const sx = cx + Math.sin(i * 2.4 + 1) * w * .26, sy = cy - h * .3 + i * h * .14;
      c.save(); c.globalAlpha = s; c.fillStyle = '#fff6c8'; c.translate(sx, sy); c.rotate(q);
      c.beginPath(); const r = w * .045 * s + 1;
      for (let j = 0; j < 8; j++) { const rr = j % 2 ? r * .28 : r, an = j * Math.PI / 4; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      c.closePath(); c.fill(); c.restore();
    }
    C = pc; LW = pl;
  }
  function heroGold(c, id, x, y, t, moving, f = 1, sc = 1) {
    const sw = moving ? Math.sin(t * 12) : 0, bob = moving ? Math.abs(sw) * 1.2 : Math.sin(t * 2.5) * .4;
    c.save(); c.fillStyle = 'rgba(10,0,30,.35)'; c.beginPath(); c.ellipse(x, y + 14 * sc, 15 * sc, 6 * sc, 0, 0, TAU); c.fill(); c.restore();
    const w = 90 * sc, h = 100 * sc;
    goldify(c, x, y - 8 * sc, w, h, t, (g, cx, cy) => {
      C = g; LW = 1.6; g.translate(cx, cy + 8 * sc); g.scale(sc * f, sc); g.translate(0, -bob); g.rotate(sw * .05); H[id](t, sw); C = null;
    });
  }
  function portraitGold(c, id, t = 0) {
    goldify(c, 100, 125, 200, 250, t, (g) => { C = g; LW = 3.4; P[id](t); C = null; });
  }
  function enemy(c, type, x, y, t, f = 1, sc = 1, flash = 0) {
    C = c; LW = 1.4; const sw = Math.sin(t * 11 + x * .1);
    c.save(); c.translate(x, y);
    if (type !== 'yarasa') { c.fillStyle = 'rgba(10,0,30,.3)'; c.beginPath(); c.ellipse(0, 13 * sc, 10 * sc, 4 * sc, 0, 0, TAU); c.fill(); }
    else { c.fillStyle = 'rgba(10,0,30,.25)'; c.beginPath(); c.ellipse(0, 18 * sc, 8 * sc, 3 * sc, 0, 0, TAU); c.fill(); c.translate(0, Math.sin(t * 4 + x) * 2 * sc); }
    c.scale(sc * f, sc); M[type](t + x * .01, sw);
    C = c; LW = 1.4;
    if (flash > 0) glow(0, -4, 16, '255,255,255', flash);
    c.restore(); C = null;
  }
  return { portrait, hero, enemy, orbit, boss, heroGold, portraitGold, COLORS, IDS, ORBIT_N, shade };
})();
