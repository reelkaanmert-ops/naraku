// Altı yeni kahraman: Mezarcı, Taşgöz, Zincir, Kovan, Falcı, Adak (Görsel ve sanat, 22 Aralık).
// chibi.js ve real.js'ten SONRA yüklenir; onları değiştirmeden CH ve DKR'ye altı kimlik ekler:
// mezarci, tasgoz, zincir, kovan, falci, adak. Çağrılar eskisiyle aynı: CH.hero, CH.orbit, CH.heroGold, CH.portrait, CH.portraitGold, DKR.portrait, DKR.cached.

// ---------------------------------------------------------------------------
// 1) MENÜ PORTRELERİ: karanlık yarı gerçekçi tarz, 200x250 (çizim yardımcıları real.js ile aynı)
// ---------------------------------------------------------------------------
(() => {
  const TAU = Math.PI * 2;
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1); };
  const rgb = h => { const n = parseInt(h.slice(1), 16); return `${n >> 16},${n >> 8 & 255},${n & 255}`; };
  const LINE = 'rgba(6,5,9,.88)';
  let C = null, R = null;
  const seed = s => { let v = s; R = () => (v = (v * 16807) % 2147483647) / 2147483647; };
  const P = f => { const p = new Path2D(); f(p); return p; };
  const ell = (x, y, rx, ry, a = 0) => P(p => p.ellipse(x, y, rx, ry, a, 0, TAU));
  const poly = (...pts) => P(p => { p.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]); p.closePath(); });

  // boyalı parça: radyal hacim + yumuşak gölge sınırı + renkli kenar ışığı + metal parlaması + doku + ince kontur
  function paint(p, base, b, o = {}) {
    const [x, y, w, h] = b;
    C.save(); C.clip(p);
    const lx = x + w * (o.lx ?? .3), ly = y + h * (o.ly ?? .2);
    const g = C.createRadialGradient(lx, ly, 0, lx, ly, Math.hypot(w, h) * (o.r ?? .9));
    g.addColorStop(0, shade(base, o.hi ?? .3)); g.addColorStop(.38, base); g.addColorStop(1, shade(base, -(o.lo ?? .72)));
    C.fillStyle = g; C.fillRect(x - 10, y - 10, w + 20, h + 20);
    if (o.tex) o.tex(x, y, w, h);
    const d = o.d ?? Math.max(4, Math.min(w, h) * .12);
    // yumuşak öz gölge (sağ-alt)
    C.save(); C.filter = `blur(${d * .6}px)`; C.beginPath(); C.rect(x - 60, y - 60, w + 120, h + 120); C.translate(-d, -d * .9); C.fillStyle = `rgba(0,0,0,${o.sh ?? .38})`; const pp = new Path2D(); pp.rect(x - 60 + d, y - 60 + d * .9, w + 120, h + 120); pp.addPath(p); C.fill(pp, 'evenodd'); C.restore();
    // renkli kenar ışığı (sağ kenar)
    if (o.rim) { C.save(); C.filter = `blur(${o.rb ?? 2.2}px)`; const q = new Path2D(); q.rect(x - 60, y - 60, w + 120, h + 120); const m = new DOMMatrix().translate(-(o.rw ?? 3.5), -(o.rw ?? 3.5) * .35); q.addPath(p, m); C.fillStyle = `rgba(${rgb(o.rim)},${o.ra ?? .7})`; C.fill(q, 'evenodd'); C.restore(); }
    // metal / ıslak parlama (sol-üst ince kenar)
    if (o.spec) { C.save(); C.filter = 'blur(1.2px)'; const q = new Path2D(); q.rect(x - 60, y - 60, w + 120, h + 120); q.addPath(p, new DOMMatrix().translate(1.6, 2.2)); C.fillStyle = `rgba(255,248,235,${o.spec})`; C.fill(q, 'evenodd'); C.restore(); }
    C.restore();
    if (o.line !== 0) { C.lineWidth = o.line ?? 1.3; C.strokeStyle = LINE; C.lineJoin = 'round'; C.stroke(p); }
  }
  function blurFill(p, col, bl) { C.save(); C.filter = `blur(${bl}px)`; C.fillStyle = col; C.fill(p); C.restore(); }
  function ao(x, y, rx, ry, a = .6) { blurFill(ell(x, y, rx, ry), `rgba(0,0,0,${a})`, Math.max(rx, ry) * .35); }
  function glow(x, y, r, col, a) { const g = C.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb(col)},${a})`); g.addColorStop(.4, `rgba(${rgb(col)},${a * .35})`); g.addColorStop(1, `rgba(${rgb(col)},0)`); C.fillStyle = g; C.fillRect(x - r, y - r, 2 * r, 2 * r); }
  function line(pts, col, w, bl = 0) { C.save(); if (bl) C.filter = `blur(${bl}px)`; C.beginPath(); C.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) C.lineTo(pts[i], pts[i + 1]); C.strokeStyle = col; C.lineWidth = w; C.lineCap = 'round'; C.lineJoin = 'round'; C.stroke(); C.restore(); }
  function curve(x0, y0, cx, cy, x1, y1, col, w, bl = 0) { C.save(); if (bl) C.filter = `blur(${bl}px)`; C.beginPath(); C.moveTo(x0, y0); C.quadraticCurveTo(cx, cy, x1, y1); C.strokeStyle = col; C.lineWidth = w; C.lineCap = 'round'; C.stroke(); C.restore(); }
  // parlayan göz: küçük, keskin, çiçeklenen ışık
  function eye(x, y, col, s = 1, tilt = 0) {
    glow(x, y, 16 * s, col, .55);
    C.save(); C.translate(x, y); C.rotate(tilt);
    C.beginPath(); C.ellipse(0, 0, 4.6 * s, 1.7 * s, 0, 0, TAU); C.fillStyle = col; C.fill();
    C.beginPath(); C.ellipse(0, 0, 2.2 * s, .8 * s, 0, 0, TAU); C.fillStyle = '#fffdf2'; C.fill();
    C.restore();
  }
  // dokular
  const scratches = (n, a = .22) => (x, y, w, h) => { for (let i = 0; i < n; i++) { const sx = x + R() * w, sy = y + R() * h, l = 4 + R() * 12, an = R() * 3; line([sx, sy, sx + Math.cos(an) * l, sy + Math.sin(an) * l], `rgba(0,0,0,${a})`, .7); line([sx + .8, sy + .8, sx + Math.cos(an) * l + .8, sy + Math.sin(an) * l + .8], `rgba(255,255,255,${a * .5})`, .5); } };
  const grain = (n, col, a) => (x, y, w, h) => { C.fillStyle = `rgba(${col},${a})`; for (let i = 0; i < n; i++) C.fillRect(x + R() * w, y + R() * h, 1, 1); };
  const fur = (n, dark, light, len = 9, dir = 1.5) => (x, y, w, h) => { for (let i = 0; i < n; i++) { const sx = x + R() * w, sy = y + R() * h, an = dir + (R() - .5) * .9, l = len * (.5 + R()); line([sx, sy, sx + Math.cos(an) * l, sy + Math.sin(an) * l], R() < .65 ? dark : light, .9 + R()); } };
  const mail = (x0, y0, w, h) => (x, y) => { for (let yy = y0; yy < y0 + h; yy += 3.2) for (let xx = x0 + ((yy / 3.2) % 2) * 1.6; xx < x0 + w; xx += 3.2) { C.beginPath(); C.arc(xx, yy, 1.3, 0, TAU); C.strokeStyle = 'rgba(0,0,0,.45)'; C.lineWidth = .7; C.stroke(); C.fillStyle = 'rgba(255,255,255,.08)'; C.fillRect(xx - .8, yy - 1, 1, 1); } };
  const all = (...fs) => (...a) => fs.forEach(f => f(...a));
  const folds = (list, a = .45) => () => { for (const [x0, y0, cx, cy, x1, y1] of list) { curve(x0, y0, cx, cy, x1, y1, `rgba(0,0,0,${a})`, 4, 2.2); curve(x0 + 2, y0 - 1, cx + 2, cy - 1, x1 + 2, y1 - 1, `rgba(255,255,255,${a * .25})`, 1.5, 1.2); } };
  const rivets = (pts, col = '#6a6f7a') => { for (const [x, y] of pts) { C.beginPath(); C.arc(x, y, 1.9, 0, TAU); C.fillStyle = shade(col, -.4); C.fill(); C.beginPath(); C.arc(x - .5, y - .6, 1, 0, TAU); C.fillStyle = shade(col, .5); C.fill(); } };

  // ortak gövde: doğal omuz ve göğüs
  const torso = (wid = 1) => P(p => { const k = wid; p.moveTo(100 - 96 * k, 252); p.bezierCurveTo(100 - 98 * k, 200, 100 - 84 * k, 162, 100 - 58 * k, 152); p.bezierCurveTo(100 - 40 * k, 146, 100 - 24, 140, 100 - 18, 128); p.lineTo(100 + 18, 128); p.bezierCurveTo(100 + 24, 140, 100 + 40 * k, 146, 100 + 58 * k, 152); p.bezierCurveTo(100 + 84 * k, 162, 100 + 98 * k, 200, 100 + 96 * k, 252); p.closePath(); });
  const BB = [0, 120, 200, 132];
  // kukuleta biçimi (baş + omuza dökülen kumaş)
  const hood = (top = 30, wid = 46, peak = 0) => P(p => { p.moveTo(100 - wid - 22, 166); p.bezierCurveTo(100 - wid - 14, 120, 100 - wid - 4, 70, 100 - wid * .55, top + 18); p.quadraticCurveTo(100 + peak * .3, top - peak, 100 + wid * .55 + peak * .2, top + 18); p.bezierCurveTo(100 + wid + 4, 70, 100 + wid + 14, 120, 100 + wid + 22, 166); p.quadraticCurveTo(100, 180, 100 - wid - 22, 166); p.closePath(); });
  const hoodHole = (y = 74, wid = 30, bot = 140) => P(p => { p.moveTo(100 - wid, bot); p.bezierCurveTo(100 - wid - 4, y + 30, 100 - wid * .8, y, 100, y - 4); p.bezierCurveTo(100 + wid * .8, y, 100 + wid + 4, y + 30, 100 + wid, bot); p.quadraticCurveTo(100, bot + 10, 100 - wid, bot); p.closePath(); });
  function voidFill(p, col, a = .35) { C.save(); C.clip(p); C.fillStyle = '#050407'; C.fillRect(0, 0, 200, 250); const g = C.createRadialGradient(100, 110, 2, 100, 110, 40); g.addColorStop(0, `rgba(${rgb(col)},${a * .25})`); g.addColorStop(1, 'rgba(0,0,0,0)'); C.fillStyle = g; C.fillRect(0, 0, 200, 250); C.restore(); C.lineWidth = 1.2; C.strokeStyle = LINE; C.stroke(p); }
  const backLight = (col, a = .35) => { glow(100, 96, 110, col, a * .5); };

  const D = {};
  const cloth = (x0, x1) => folds([[x0, 170, x0 - 6, 210, x0 + 2, 250], [x1, 170, x1 + 6, 210, x1 - 2, 250]]);
  const chain = (pts, col = '#6a6660', s = 1) => { for (let i = 0; i < pts.length; i++) { const [x, y, a] = pts[i]; C.save(); C.translate(x, y); C.rotate(a); C.lineWidth = 3.6 * s; C.strokeStyle = '#0a080a'; C.beginPath(); C.ellipse(0, 0, 6.5 * s, i % 2 ? 1.6 * s : 4 * s, 0, 0, TAU); C.stroke(); C.lineWidth = 2.1 * s; C.strokeStyle = col; C.stroke(); C.lineWidth = .7 * s; C.strokeStyle = 'rgba(255,240,220,.55)'; C.beginPath(); C.ellipse(-.4, -.8, 6.2 * s, i % 2 ? 1.2 * s : 3.6 * s, 0, 3.4, 5.4); C.stroke(); C.restore(); } };
  const along = (x0, y0, cx, cy, x1, y1, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx))]; });
  const skull = (x, y, s, col = '#b8ae96', e = null) => { C.save(); C.translate(x, y); C.scale(s, s);
    paint(P(p => { p.moveTo(-14, 4); p.bezierCurveTo(-18, -22, 18, -22, 14, 4); p.lineTo(9, 9); p.lineTo(8, 18); p.lineTo(-8, 18); p.lineTo(-9, 9); p.closePath(); }), col, [-16, -18, 32, 36], { spec: .3, tex: scratches(5, .3), line: 1.2 });
    for (const q of [-1, 1]) { C.fillStyle = '#08060a'; C.fill(ell(q * 6, 1, 4.2, 4.8)); if (e) eye(q * 6, 1, e, .55); }
    C.fill(poly(0, 6, -2, 10, 2, 10)); for (let i = -2; i <= 2; i++) line([i * 3, 13, i * 3, 18], 'rgba(10,6,8,.8)', .9); C.restore(); };

  // MEZARCI: çuval maske, yırtık kukuleta, kürek, fener
  D.mezarci = () => {
    const G = '#e6dc8c'; seed(201); backLight(G, .35);
    C.save(); C.translate(152, 120); C.rotate(.2);
    paint(P(p => p.rect(-4, -70, 8, 210)), '#4a3524', [-4, -70, 8, 210], { tex: fur(50, 'rgba(0,0,0,.45)', 'rgba(255,220,170,.15)', 8, 1.57) });
    paint(P(p => { p.moveTo(-20, -66); p.lineTo(20, -66); p.bezierCurveTo(23, -100, 12, -114, 0, -120); p.bezierCurveTo(-12, -114, -23, -100, -20, -66); p.closePath(); }), '#5c5a58', [-22, -120, 44, 54], { spec: .55, tex: all(scratches(14, .35), grain(180, '70,40,20', .5)), rim: G, ra: .5 });
    line([0, -70, 0, -100], 'rgba(0,0,0,.45)', 3, .8); C.restore();
    paint(torso(.98), '#3a332a', BB, { tex: all(cloth(46, 154), grain(500, '0,0,0', .28)), rim: G, ra: .3 });
    for (const [x, y, w, h, c] of [[62, 200, 26, 22, '#4a3c2a'], [116, 188, 22, 26, '#2e2c26']]) { paint(P(p => p.rect(x, y, w, h)), c, [x, y, w, h], { d: 2, tex: grain(60, '0,0,0', .35) }); for (let i = 0; i < 5; i++) line([x + 2 + i * w / 5, y - 2, x + 2 + i * w / 5, y + 3], 'rgba(210,190,140,.6)', .9); }
    paint(P(p => { p.moveTo(22, 184); p.bezierCurveTo(28, 150, 60, 138, 100, 138); p.bezierCurveTo(140, 138, 172, 150, 178, 184); p.lineTo(166, 178); p.lineTo(158, 192); p.lineTo(146, 176); p.lineTo(132, 190); p.lineTo(118, 174); p.lineTo(100, 186); p.lineTo(84, 174); p.lineTo(68, 190); p.lineTo(54, 176); p.lineTo(42, 192); p.lineTo(34, 178); p.closePath(); }), '#2a251e', [22, 138, 156, 54], { tex: grain(300, '0,0,0', .3), rim: G, ra: .3 });
    paint(P(p => { p.moveTo(36, 164); p.bezierCurveTo(44, 110, 48, 62, 78, 40); p.bezierCurveTo(96, 28, 120, 26, 140, 42); p.bezierCurveTo(134, 50, 138, 58, 142, 70); p.bezierCurveTo(152, 104, 158, 134, 164, 164); p.quadraticCurveTo(100, 182, 36, 164); p.closePath(); }), '#332c22', [36, 28, 128, 146], { tex: all(folds([[62, 66, 52, 116, 56, 160], [138, 72, 150, 120, 144, 160], [126, 36, 108, 44, 96, 62]]), grain(500, '0,0,0', .28)), rim: G, ra: .35 });
    const h = hoodHole(68, 33, 146); voidFill(h, G, .4); C.save(); C.clip(h);
    paint(P(p => { p.moveTo(74, 84); p.bezierCurveTo(80, 68, 120, 68, 126, 84); p.bezierCurveTo(130, 110, 126, 134, 118, 150); p.lineTo(82, 150); p.bezierCurveTo(74, 134, 70, 110, 74, 84); p.closePath(); }), '#8f7c56', [70, 68, 60, 82], { lo: .75, tex: (x, y, w, hh) => { for (let i = 0; i < 22; i++) { line([x, y + i * 3.9, x + w, y + i * 3.9 + 1], 'rgba(40,26,10,.32)', .8); line([x + i * 3, y, x + i * 3, y + hh], 'rgba(40,26,10,.26)', .7); } } });
    C.fillStyle = '#080604'; C.fill(ell(87, 100, 8, 6.5, .15)); C.fill(ell(114, 100, 6.5, 7.5, -.1)); C.restore();
    eye(87, 100, G, .9, .1); eye(114, 100, G, .8, -.1);
    curve(82, 126, 101, 133, 119, 124, 'rgba(14,8,4,.95)', 2); for (let i = 0; i < 7; i++) line([85 + i * 5, 122 + Math.sin(i * .5) * 2, 86 + i * 5, 133 + Math.sin(i * .5) * 2], 'rgba(20,12,6,.9)', 1.2);
    line([101, 72, 100, 92], 'rgba(20,12,6,.8)', 1.2); for (let i = 0; i < 4; i++) line([97, 75 + i * 5, 105, 76 + i * 5], 'rgba(20,12,6,.8)', 1);
    // fener
    glow(34, 206, 60, G, .7); line([34, 160, 34, 182], '#1a1410', 2.4);
    paint(P(p => { p.moveTo(22, 192); p.lineTo(28, 182); p.lineTo(40, 182); p.lineTo(46, 192); p.closePath(); }), '#4a4036', [22, 182, 24, 10], { spec: .5, d: 1 });
    C.fillStyle = 'rgba(250,236,160,.85)'; C.fill(poly(24, 192, 44, 192, 46, 224, 22, 224)); glow(34, 210, 18, '#ffffff', .9);
    for (const x of [23, 34, 45]) line([x, 191, x, 225], '#17120e', 2); paint(P(p => p.rect(19, 223, 30, 6)), '#4a4036', [19, 223, 30, 6], { spec: .5, d: 1 });
    for (const [q, w] of [['#120c08', 6], ['#8a7048', 3.6]]) curve(16, 236, 100, 254, 184, 236, q, w);
    for (let i = 0; i < 26; i++) { const k = i / 25, x = 16 + 168 * k, y = 236 + 36 * k * (1 - k); line([x - 1.6, y + 1.6, x + 1.6, y - 1.6], 'rgba(30,18,8,.75)', 1); }
    line([150, 206, 150, 214], '#120c08', 3.4); line([126, 190, 150, 208, 172, 196], '#120c08', 3.6); line([126, 190, 150, 208, 172, 196], '#8a7048', 1.8);
    skull(150, 224, .8);
  };
  // TAŞGÖZ: yılan saçlar, çatlak taş maske, demir göz bandı
  D.tasgoz = () => {
    const G = '#c4ff3d'; seed(207); backLight(G, .4);
    const snake = (x0, y0, cx, cy, cx2, cy2, x1, y1, a, w) => { const b = () => { C.beginPath(); C.moveTo(x0, y0); C.bezierCurveTo(cx, cy, cx2, cy2, x1, y1); }; C.lineCap = 'round'; b(); C.lineWidth = w + 2.6; C.strokeStyle = '#07080a'; C.stroke(); b(); C.lineWidth = w; C.strokeStyle = '#2c3a26'; C.stroke(); C.save(); C.translate(-1.5, -1.8); b(); C.lineWidth = w * .42; C.strokeStyle = 'rgba(130,160,90,.55)'; C.stroke(); C.restore(); C.save(); C.setLineDash([1.4, 3]); b(); C.lineWidth = w * .8; C.lineCap = 'butt'; C.strokeStyle = 'rgba(8,14,6,.45)'; C.stroke(); C.restore();
      C.save(); C.translate(x1, y1); C.rotate(a); paint(P(p => { p.moveTo(-6, -w * .5); p.bezierCurveTo(2, -w * .95, 12, -w * .6, 17, 0); p.bezierCurveTo(12, w * .6, 2, w * .95, -6, w * .5); p.closePath(); }), '#3a4c30', [-6, -8, 24, 16], { d: 2, spec: .3 }); line([17, 0, 23, 0, 26, -2.5], '#a8323a', 1); line([23, 0, 26, 2.5], '#a8323a', 1); C.restore(); eye(x1 + Math.cos(a - .5) * 7, y1 + Math.sin(a - .5) * 7, G, .42); };
    snake(80, 70, 60, 44, 80, 26, 60, 20, 3.3, 11); snake(118, 66, 134, 42, 116, 28, 138, 19, -.2, 11); snake(98, 60, 88, 44, 108, 38, 97, 26, -1.7, 10);
    paint(torso(.92), '#35382f', BB, { tex: all(cloth(48, 152), grain(400, '0,0,0', .28)), rim: G, ra: .35 });
    paint(P(p => { p.moveTo(58, 252); p.bezierCurveTo(50, 210, 54, 176, 70, 160); p.quadraticCurveTo(100, 178, 130, 160); p.bezierCurveTo(146, 176, 150, 210, 142, 252); p.closePath(); }), '#77766e', [50, 160, 100, 92], { spec: .3, tex: all(scratches(18, .4), grain(420, '0,0,0', .32)), rim: G, ra: .45 });
    for (const pts of [[76, 178, 84, 194, 78, 206, 88, 222], [126, 184, 118, 198, 126, 210], [100, 176, 98, 190]]) { line(pts, 'rgba(5,6,4,.85)', 1.7); line(pts.map((v, i) => v + (i % 2 ? .8 : 1.4)), 'rgba(230,235,210,.22)', .7); }
    paint(P(p => { p.moveTo(52, 226); p.quadraticCurveTo(100, 240, 148, 226); p.lineTo(147, 240); p.quadraticCurveTo(100, 254, 53, 240); p.closePath(); }), '#7a6030', [52, 226, 96, 24], { spec: .7, tex: scratches(8, .3) });
    paint(ell(100, 239, 10, 10), '#8a6e38', [90, 229, 20, 20], { spec: .8, d: 2 }); eye(100, 239, G, .8);
    for (const s of [-1, 1]) paint(P(p => { p.moveTo(100 + s * 34, 152); p.lineTo(100 + s * 58, 138); p.lineTo(100 + s * 84, 152); p.lineTo(100 + s * 94, 182); p.lineTo(100 + s * 72, 196); p.lineTo(100 + s * 44, 178); p.closePath(); }), '#6c6b66', [s > 0 ? 134 : 6, 138, 60, 58], { spec: .25, tex: all(scratches(16, .4), grain(250, '0,0,0', .35)), rim: s > 0 ? G : null, ra: .5 });
    line([150, 142, 158, 160, 152, 172, 162, 186], 'rgba(0,0,0,.75)', 1.6); line([46, 146, 38, 164, 48, 178], 'rgba(0,0,0,.75)', 1.6);
    snake(70, 86, 34, 70, 46, 42, 30, 48, 3.5, 13); snake(130, 86, 168, 74, 152, 44, 170, 49, -.3, 13); snake(68, 106, 30, 104, 38, 82, 26, 95, 2.7, 13); snake(132, 106, 172, 106, 162, 84, 174, 96, .4, 13); snake(70, 128, 44, 140, 50, 164, 26, 156, 3.6, 12); snake(130, 128, 158, 138, 146, 168, 172, 158, -.4, 12);
    ao(100, 148, 34, 12, .7);
    const m = P(p => { p.moveTo(66, 78); p.bezierCurveTo(70, 50, 130, 50, 134, 78); p.bezierCurveTo(138, 112, 124, 138, 100, 156); p.bezierCurveTo(76, 138, 62, 112, 66, 78); p.closePath(); });
    paint(m, '#8b8a82', [64, 54, 72, 102], { spec: .35, lo: .75, tex: all(scratches(12, .35), grain(500, '0,0,0', .3)), rim: G, ra: .55 });
    for (const pts of [[112, 58, 106, 72, 114, 84], [78, 112, 88, 122, 84, 138], [122, 112, 116, 124, 120, 132]]) { line(pts, 'rgba(5,6,4,.9)', 1.8); line(pts.map((v, i) => v + (i % 2 ? .8 : 1.4)), 'rgba(230,235,210,.25)', .7); }
    paint(poly(97, 104, 103, 104, 107, 122, 93, 122), '#96958c', [93, 104, 14, 18], { line: .9, d: 3 }); curve(86, 134, 100, 129, 114, 134, 'rgba(6,6,4,.9)', 2);
    paint(P(p => { p.moveTo(60, 86); p.quadraticCurveTo(100, 78, 140, 86); p.lineTo(139, 106); p.quadraticCurveTo(100, 99, 61, 106); p.closePath(); }), '#3a3a3c', [60, 80, 80, 26], { spec: .7, tex: scratches(8, .3) }); rivets([[66, 96], [134, 96]]);
    for (const s of [-1, 1]) { const e = P(p => { p.moveTo(100 + s * 8, 94); p.lineTo(100 + s * 27, 90); p.lineTo(100 + s * 27, 97); p.lineTo(100 + s * 8, 98); p.closePath(); }); C.fillStyle = '#050603'; C.fill(e); glow(100 + s * 17, 94, 26, G, .6); eye(100 + s * 17, 94.5, G, 1.35, -s * .15); }
  };
  // ZİNCİR: cellat başlığı, demir tasma, dev kanca
  D.zincir = () => {
    const G = '#ff6a2a'; seed(202); backLight(G, .5);
    chain(along(166, 190, 170, 160, 168, 126, 7), '#77706a', 1.2);
    paint(P(p => { p.moveTo(161, 128); p.lineTo(161, 60); p.bezierCurveTo(158, 6, 206, 8, 200, 62); p.quadraticCurveTo(198, 84, 184, 98); p.quadraticCurveTo(187, 88, 186, 80); p.lineTo(176, 84); p.quadraticCurveTo(187, 72, 187, 58); p.bezierCurveTo(188, 32, 174, 32, 174, 60); p.lineTo(174, 128); p.closePath(); }), '#6a6460', [158, 18, 44, 110], { spec: .75, tex: scratches(16, .3), rim: G, ra: .9 });
    paint(torso(1.04), '#3b2c26', [-6, 128, 212, 124], { tex: all(scratches(16, .35), grain(400, '0,0,0', .3), cloth(52, 148)), rim: G, ra: .5 });
    for (const s of [-1, 1]) { const cx = 100 + s * 72; paint(P(p => { p.moveTo(cx - 30, 186); p.bezierCurveTo(cx - 34, 144, cx + 34, 144, cx + 30, 186); p.quadraticCurveTo(cx, 174, cx - 30, 186); p.closePath(); }), '#454044', [cx - 32, 146, 64, 40], { spec: .5, tex: scratches(9, .35), rim: s > 0 ? G : null, ra: .8 });
      for (const k of [-16, 0, 16]) paint(P(p => { p.moveTo(cx + k - 5, 160 + Math.abs(k) * .25); p.lineTo(cx + k + s * 5, 134 + Math.abs(k) * .5); p.lineTo(cx + k + 5, 160 + Math.abs(k) * .25); p.closePath(); }), '#5c5658', [cx + k - 6, 134, 12, 28], { spec: .7, d: 2, line: 1 }); }
    paint(P(p => { p.moveTo(70, 170); p.lineTo(130, 170); p.lineTo(138, 252); p.lineTo(62, 252); p.closePath(); }), '#2a1e1c', [62, 170, 76, 82], { spec: .22, tex: all(scratches(12, .35), grain(160, '0,0,0', .3)), rim: G, ra: .35 });
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) line([100 + s * (30 + i), 182 + i * 12, 100 + s * (35 + i), 185 + i * 12], 'rgba(190,150,110,.6)', 1.2);
    chain(along(34, 184, 100, 250, 172, 196, 15), '#77706a', 1.25); chain(along(30, 236, 90, 214, 178, 240, 14), '#6a635e', 1.15);
    ao(100, 140, 46, 12, .8);
    paint(P(p => { p.moveTo(58, 160); p.bezierCurveTo(56, 110, 62, 74, 78, 52); p.bezierCurveTo(86, 38, 94, 26, 98, 12); p.bezierCurveTo(106, 28, 116, 40, 124, 52); p.bezierCurveTo(138, 74, 144, 110, 142, 160); p.quadraticCurveTo(100, 178, 58, 160); p.closePath(); }), '#2a2224', [56, 12, 88, 158], { spec: .3, tex: all(folds([[76, 66, 68, 110, 72, 158], [126, 66, 134, 110, 128, 158], [98, 20, 94, 40, 84, 56]], .55), scratches(10, .3)), rim: G, ra: .7 });
    line([100, 30, 100, 86], 'rgba(0,0,0,.6)', 1.6); for (let i = 0; i < 7; i++) line([96, 40 + i * 7, 104, 43 + i * 7], 'rgba(170,140,110,.55)', 1);
    for (const s of [-1, 1]) { C.fillStyle = '#060405'; C.fill(P(p => { p.moveTo(100 + s * 6, 104); p.lineTo(100 + s * 28, 94); p.quadraticCurveTo(100 + s * 26, 108, 100 + s * 8, 109); p.closePath(); })); eye(100 + s * 17, 102, G, 1.05, -s * .3); }
    paint(P(p => { p.moveTo(76, 120); p.quadraticCurveTo(100, 114, 124, 120); p.lineTo(120, 144); p.quadraticCurveTo(100, 152, 80, 144); p.closePath(); }), '#4e484a', [76, 116, 48, 34], { spec: .6, tex: scratches(8, .3) });
    for (let i = -2; i <= 2; i++) line([100 + i * 8, 124, 100 + i * 7.4, 142], '#080506', 2.6);
    paint(P(p => { p.moveTo(54, 152); p.quadraticCurveTo(100, 172, 146, 152); p.lineTo(148, 166); p.quadraticCurveTo(100, 188, 52, 166); p.closePath(); }), '#565052', [52, 152, 96, 30], { spec: .65, tex: scratches(8, .3), rim: G, ra: .6 });
    rivets([[66, 164], [84, 170], [116, 170], [134, 164]]);
  };
  // KOVAN: hasır kovan miğfer, bal ışığı, arılar
  D.kovan = () => {
    const G = '#ffb81f'; seed(204); backLight(G, .5);
    paint(torso(.98), '#33291a', BB, { tex: all(cloth(44, 156), grain(400, '0,0,0', .28)), rim: G, ra: .4 });
    for (const [cx, cy] of [[100, 210], [79, 222], [121, 222], [79, 198], [121, 198], [100, 234], [58, 210], [142, 210]]) { const hx = P(p => { for (let i = 0; i < 6; i++) p[i ? 'lineTo' : 'moveTo'](cx + Math.cos(i * TAU / 6) * 12.5, cy + Math.sin(i * TAU / 6) * 12.5); p.closePath(); }); const lit = R() < .55; paint(hx, lit ? '#a8660c' : '#3e2a12', [cx - 12, cy - 12, 25, 25], { spec: lit ? .6 : .2, line: 2.2, d: 4 }); if (lit) glow(cx, cy, 16, G, .5); }
    paint(P(p => { p.moveTo(14, 190); p.bezierCurveTo(24, 152, 60, 142, 100, 142); p.bezierCurveTo(140, 142, 176, 152, 186, 190); p.quadraticCurveTo(150, 172, 100, 176); p.quadraticCurveTo(50, 172, 14, 190); p.closePath(); }), '#594425', [14, 142, 172, 48], { tex: fur(340, 'rgba(20,10,0,.5)', 'rgba(255,210,120,.28)', 9, 1.4), rim: G, ra: .5 });
    for (let i = 0; i < 8; i++) { const y = 146 - i * 15.5, w = 53 * Math.sqrt(Math.max(.08, 1 - Math.pow(i / 7.7, 2.3))); paint(P(p => p.roundRect(100 - w, y - 9, w * 2, 18, 9)), '#8a6a34', [100 - w, y - 9, w * 2, 18], { spec: .22, d: 4, tex: fur(70, 'rgba(40,20,0,.5)', 'rgba(255,220,140,.35)', 8, .35), rim: G, ra: .55, rw: 3 }); }
    paint(ell(100, 29, 7, 6), '#6a4e24', [93, 23, 14, 12], { d: 2 });
    const h = P(p => { p.moveTo(72, 126); p.bezierCurveTo(70, 82, 84, 74, 100, 74); p.bezierCurveTo(116, 74, 130, 82, 128, 126); p.quadraticCurveTo(100, 136, 72, 126); p.closePath(); }); voidFill(h, G, 1); C.lineWidth = 3.5; C.strokeStyle = '#3a270e'; C.stroke(h);
    C.save(); C.clip(h); for (let i = 0; i < 9; i++) glow(78 + R() * 44, 110 + R() * 18, 5, G, .5); for (let i = -6; i < 14; i++) { line([60 + i * 8, 70, 100 + i * 8, 140], 'rgba(150,110,50,.3)', .7); line([140 - i * 8, 70, 100 - i * 8, 140], 'rgba(150,110,50,.3)', .7); } C.restore();
    eye(88, 98, G, 1.15, .1); eye(112, 98, G, 1.15, -.1);
    // bal damlaları
    for (const [x, y, l, r] of [[79, 129, 13, 4], [93, 132, 24, 5], [115, 131, 17, 4.4]]) { const d = P(p => { p.moveTo(x - 5, y - 3); p.quadraticCurveTo(x - 1.6, y + 1, x - 1.8, y + l * .5); p.quadraticCurveTo(x - r, y + l - 2, x - r, y + l); p.arc(x, y + l, r, Math.PI, 0, true); p.quadraticCurveTo(x + r, y + l - 2, x + 1.8, y + l * .5); p.quadraticCurveTo(x + 1.6, y + 1, x + 5, y - 3); p.closePath(); }); paint(d, '#c87808', [x - 5, y - 3, 10, l + 8], { spec: .35, line: 1, d: 1.5, hi: .35, lo: .5 }); glow(x, y + l, 9, G, .35); C.fillStyle = 'rgba(255,246,210,.9)'; C.fill(ell(x - r * .35, y + l - 1, 1, 1.8, .2)); }
    for (const [x, y, a, s] of [[26, 60, .4, 1.2], [168, 40, -.6, 1], [176, 104, .9, 1.4], [18, 118, -.3, 1], [44, 26, 1.1, .8], [150, 18, .2, .8], [34, 218, .3, 1.5], [170, 216, -.5, 1.2]]) { C.save(); C.translate(x, y); C.rotate(a); C.scale(s, s); glow(0, 0, 10, G, .4); C.fillStyle = 'rgba(230,220,190,.45)'; C.fill(ell(-1, -5, 3, 5.5, .5)); C.fill(ell(3, -5, 3, 5, -.2)); paint(ell(0, 0, 6.5, 3.8), '#c08414', [-6.5, -4, 13, 8], { d: 1, line: .9 }); for (const q of [-2.5, 1]) line([q, -3.4, q, 3.4], '#120a02', 1.7); C.fillStyle = '#120a02'; C.fill(ell(5.4, 0, 2.6, 2.6)); C.restore(); }
  };
  // FALCI: ay tacı, peçe, alın gözü, kader kartları
  D.falci = () => {
    const G = '#7d9bff'; seed(205); backLight(G, .45);
    paint(torso(.9), '#1a2040', BB, { tex: all(cloth(48, 152), grain(400, '0,0,0', .25)), rim: G, ra: .4 });
    paint(P(p => { p.moveTo(30, 180); p.bezierCurveTo(40, 130, 50, 90, 62, 70); p.bezierCurveTo(74, 48, 126, 48, 138, 70); p.bezierCurveTo(150, 90, 160, 130, 170, 180); p.quadraticCurveTo(100, 198, 30, 180); p.closePath(); }), '#232a54', [30, 52, 140, 140], { tex: all(folds([[60, 90, 48, 136, 50, 178], [140, 90, 152, 136, 150, 178]]), grain(400, '0,0,0', .22), (x, y, w, h) => { for (let i = 0; i < 40; i++) { C.fillStyle = `rgba(210,220,255,${R() * .7})`; C.fillRect(x + R() * w, y + R() * h, 1.3, 1.3); } }), rim: G, ra: .5 });
    voidFill(P(p => { p.moveTo(70, 130); p.bezierCurveTo(66, 84, 80, 72, 100, 72); p.bezierCurveTo(120, 72, 134, 84, 130, 130); p.closePath(); }), G, .7);
    eye(87, 101, G, .85, .1); eye(113, 101, G, .85, -.1);
    paint(P(p => { p.moveTo(68, 110); p.quadraticCurveTo(100, 104, 132, 110); p.bezierCurveTo(134, 136, 126, 160, 118, 176); p.lineTo(108, 168); p.lineTo(100, 184); p.lineTo(92, 168); p.lineTo(82, 176); p.bezierCurveTo(74, 160, 66, 136, 68, 110); p.closePath(); }), '#39406e', [68, 106, 64, 78], { tex: folds([[80, 116, 78, 140, 84, 170], [100, 112, 98, 140, 100, 176], [120, 116, 122, 140, 116, 170]], .5), rim: G, ra: .4 });
    for (let i = 0; i < 9; i++) paint(ell(70 + i * 7.5, 111 - Math.sin(i / 8 * Math.PI) * 4, 2.6, 2.6), '#a08a50', [67 + i * 7.5, 105, 6, 6], { spec: .9, line: .7, d: 1 });
    // alın gözü
    glow(100, 74, 34, G, .7); paint(P(p => { p.moveTo(80, 74); p.quadraticCurveTo(100, 58, 120, 74); p.quadraticCurveTo(100, 90, 80, 74); p.closePath(); }), '#b8c4ee', [80, 64, 40, 20], { spec: .6, d: 3 }); C.fillStyle = '#2a44c8'; C.fill(ell(100, 74, 7, 7.4)); C.fillStyle = '#04040c'; C.fill(ell(100, 74, 2, 6.4)); C.fillStyle = '#fff'; C.fill(ell(97.6, 71.4, 1.5, 1.5));
    // hilal taç kukuletanın önünde, içinde yıldız
    glow(100, 26, 40, '#b9c8ff', .5);
    paint(P(p => { p.arc(100, 33, 25, -.62, Math.PI + .62); p.bezierCurveTo(82, 52, 118, 52, 100 + Math.cos(-.62) * 25, 33 + Math.sin(-.62) * 25); p.closePath(); }), '#b4b4c2', [74, 16, 52, 43], { spec: .85, tex: scratches(8, .25), rim: G, ra: .9, d: 4 });
    paint(P(p => { for (let i = 0; i < 16; i++) { const a = i * TAU / 16 - Math.PI / 2, r = i % 2 ? 2.8 : i % 4 ? 5.5 : 11; p[i ? 'lineTo' : 'moveTo'](100 + Math.cos(a) * r, 25 + Math.sin(a) * r); } p.closePath(); }), '#d8c076', [89, 14, 22, 22], { spec: .8, line: 1, d: 2 });
    // kart yelpazesi
    const sym = [() => { C.beginPath(); C.arc(0, -36, 7, 0, TAU); C.fill(); for (let i = 0; i < 8; i++) line([Math.cos(i * .785) * 9, -36 + Math.sin(i * .785) * 9, Math.cos(i * .785) * 13, -36 + Math.sin(i * .785) * 13], G, 1.5); }, () => { C.fill(poly(0, -50, 3, -28, 0, -20, -3, -28)); line([-7, -28, 7, -28], G, 2); }, () => skull(0, -38, .62, '#c4bca8', '#7d9bff'), () => { C.beginPath(); C.arc(0, -36, 10, .6, 5.2); C.arc(5, -38, 8, 4.8, .9, true); C.fill(); }, () => { C.fill(poly(2, -52, -7, -34, 0, -34, -3, -20, 8, -40, 1, -40)); }];
    sym.forEach((f, i) => { C.save(); C.translate(100, 262); C.rotate((i - 2) * .33); C.translate(0, -28); paint(P(p => p.roundRect(-16, -62, 32, 56, 3)), '#141a38', [-16, -62, 32, 56], { rim: G, ra: .5, d: 3, line: 1.6 }); C.lineWidth = 1; C.strokeStyle = '#a08a50'; C.strokeRect(-12.5, -58.5, 25, 49); glow(0, -36, 18, G, .45); C.fillStyle = '#cfdcff'; f(); C.restore(); });
  };
  // ADAK: mum taçlı kan rahibi, akan kan peçe, kadeh
  D.adak = () => {
    const G = '#ff3048'; seed(208); backLight(G, .5);
    paint(torso(.94), '#3a0c14', BB, { tex: all(cloth(46, 154), grain(400, '0,0,0', .28)), rim: G, ra: .45 });
    paint(P(p => { p.moveTo(84, 150); p.lineTo(116, 150); p.lineTo(120, 252); p.lineTo(80, 252); p.closePath(); }), '#1a0a0e', [80, 150, 40, 102], { d: 4 }); for (let i = 0; i < 4; i++) { const y = 206 + i * 14; line([100, y - 6, 107, y, 100, y + 6, 93, y, 100, y - 6], 'rgba(176,136,66,.85)', 1.2); C.fillStyle = '#c01428'; C.fill(ell(100, y, 1.8, 2.2)); } line([84, 160, 80, 250], '#8a6a34', 1.4); line([116, 160, 120, 250], '#8a6a34', 1.4);
    paint(P(p => { p.moveTo(24, 178); p.bezierCurveTo(34, 126, 52, 84, 64, 62); p.bezierCurveTo(76, 44, 124, 44, 136, 62); p.bezierCurveTo(148, 84, 166, 126, 176, 178); p.quadraticCurveTo(100, 200, 24, 178); p.closePath(); }), '#5a0f1a', [24, 46, 152, 150], { tex: all(folds([[58, 84, 40, 134, 44, 178], [142, 84, 160, 134, 156, 178], [70, 150, 60, 170, 70, 186]], .55), grain(500, '0,0,0', .25)), rim: G, ra: .5 });
    // taç + mumlar
    const fl = (x, y, s) => { glow(x, y - 5 * s, 22 * s, '#ffb45a', .75); C.fillStyle = '#ffd9a0'; C.fill(P(p => { p.moveTo(x, y - 14 * s); p.bezierCurveTo(x + 5 * s, y - 5 * s, x + 4 * s, y, x, y); p.bezierCurveTo(x - 4 * s, y, x - 5 * s, y - 5 * s, x, y - 14 * s); p.closePath(); })); };
    for (const [x, y, h] of [[66, 60, 20], [83, 51, 22], [100, 48, 27], [117, 51, 22], [134, 60, 20]]) { paint(P(p => { p.moveTo(x - 5, y + 6); p.lineTo(x - 4.5, y - h + 2); p.quadraticCurveTo(x, y - h - 2, x + 4.5, y - h + 2); p.lineTo(x + 5, y + 6); p.closePath(); }), '#a89a80', [x - 5, y - h, 10, h + 6], { d: 2.5, spec: .3 }); for (const [q, l] of [[-3, 9], [2, 14]]) line([x + q, y - h + 3, x + q, y - h + l], 'rgba(205,190,160,.9)', 2.2); fl(x, y - h, .8); }
    paint(P(p => { p.moveTo(58, 74); p.quadraticCurveTo(100, 40, 142, 74); p.lineTo(139, 84); p.quadraticCurveTo(100, 54, 61, 84); p.closePath(); }), '#6e5426', [58, 54, 84, 30], { spec: .8, tex: scratches(8, .3), rim: G, ra: .5 });
    voidFill(P(p => { p.moveTo(68, 146); p.bezierCurveTo(64, 92, 78, 78, 100, 76); p.bezierCurveTo(122, 78, 136, 92, 132, 146); p.quadraticCurveTo(100, 158, 68, 146); p.closePath(); }), G, .8);
    // kan peçe
    const v = P(p => { p.moveTo(70, 116); p.quadraticCurveTo(100, 108, 130, 116); let x = 131; const L = [150, 176, 142, 196, 148, 168, 144]; p.lineTo(x, 138); for (let i = 0; i < 7; i++) { const nx = x - 8.8; p.lineTo(x - 1.6, L[i] - 4); p.quadraticCurveTo(x - 4.4, L[i] + 5, nx + 1.6, L[i] - 4); p.lineTo(nx, 136); x = nx; } p.closePath(); });
    paint(v, '#7c0a18', [68, 108, 64, 92], { spec: .75, lo: .65, tex: folds([[82, 118, 80, 134, 82, 150], [100, 114, 99, 140, 100, 160], [118, 118, 120, 134, 118, 150]], .45), rim: G, ra: .5 });
    eye(86, 101, G, 1.05, .16); eye(114, 101, G, 1.05, -.16);
    // kadeh
    glow(158, 196, 48, G, .55); const g1 = '#8a6a30';
    paint(P(p => { p.moveTo(136, 184); p.bezierCurveTo(138, 214, 150, 218, 154, 220); p.lineTo(153, 238); p.lineTo(142, 246); p.lineTo(174, 246); p.lineTo(163, 238); p.lineTo(162, 220); p.bezierCurveTo(166, 218, 178, 214, 180, 184); p.closePath(); }), g1, [136, 184, 44, 62], { spec: .85, tex: scratches(8, .3), rim: G, ra: .8 });
    paint(ell(158, 184, 22, 6), '#c01428', [136, 178, 44, 12], { spec: .5, d: 2 });
    for (const [x, y, r] of [[150, 168, 3], [162, 158, 4], [156, 144, 2.4], [168, 170, 2.2]]) paint(ell(x, y, r, r * 1.15), '#b01024', [x - r, y - r, 2 * r, 2 * r], { spec: .8, d: 1, line: .7 });
  };

  // DKR'ye ekleme
  const old = { portrait: DKR.portrait, cached: DKR.cached }, cache = {};
  function portrait(c, id, t = 0) { if (!D[id]) return old.portrait(c, id, t); C = c; c.save(); c.beginPath(); c.rect(0, 0, 200, 250); c.clip(); D[id](t); c.restore(); C = null; }
  DKR.portrait = portrait;
  DKR.cached = (c, id, k = 2) => { if (!D[id]) return old.cached(c, id, k); const key = id + '@' + k; let o = cache[key]; if (!o) { o = cache[key] = document.createElement('canvas'); o.width = 200 * k; o.height = 250 * k; const g = o.getContext('2d'); g.scale(k, k); portrait(g, id, 0); } c.drawImage(o, 0, 0, 200, 250); };
  Object.assign(DKR.NAMES, { mezarci: 'Mezarcı', tasgoz: 'Taşgöz', zincir: 'Zincir', kovan: 'Kovan', falci: 'Falcı', adak: 'Adak' });
  Object.assign(DKR.COLORS, { mezarci: '#e6dc8c', tasgoz: '#c4ff3d', zincir: '#ff6a2a', kovan: '#ffb81f', falci: '#7d9bff', adak: '#ff3048' });
  DKR.IDS.push(...Object.keys(D));
})();

// ---------------------------------------------------------------------------
// 2) SAVAŞ FİGÜRLERİ: oyundaki CH figürleriyle aynı kalıp (tombul gövde, #1b1430 kalın kontur, aynı ölçü ve gölge)
// ---------------------------------------------------------------------------
(() => {
  const TAU = Math.PI * 2, OL = '#1b1430', shade = CH.shade;
  let C = null, LW = 1.6;
  function cel(path, col, o = {}) {
    const s = (o.s ?? 1) * LW * 1.1, h = (o.h ?? 1) * LW * .7;
    C.save(); C.beginPath(); path(C); C.clip();
    C.fillStyle = shade(col, -.3); C.fillRect(-200, -200, 400, 400);
    C.save(); C.translate(-s * .55, -s); C.beginPath(); path(C); C.fillStyle = col; C.fill(); C.restore();
    C.beginPath(); C.rect(-200, -200, 400, 400); C.save(); C.translate(h * .5, h); path(C); C.restore();
    C.fillStyle = shade(col, .38); C.globalAlpha *= .9; C.fill('evenodd'); C.globalAlpha /= .9;
    if (o.g) { const [x, y, rx, ry, a] = o.g; C.fillStyle = 'rgba(255,255,255,.75)'; C.beginPath(); C.ellipse(x, y, rx, ry, a ?? -.5, 0, TAU); C.fill(); }
    C.restore();
    C.beginPath(); path(C); C.lineWidth = LW * (o.lw ?? 1); C.strokeStyle = OL; C.lineJoin = C.lineCap = 'round'; C.stroke();
  }
  const flat = (path, col) => { C.beginPath(); path(C); C.fillStyle = col; C.fill(); };
  const E = (x, y, rx, ry, a = 0) => k => { k.moveTo(x + rx * Math.cos(a), y + rx * Math.sin(a)); k.ellipse(x, y, rx, ry, a, 0, TAU); };
  const RR = (x, y, w, h, r) => k => k.roundRect(x, y, w, h, r);
  const poly = pts => k => { k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); k.closePath(); };
  const stroke = (path, col, w) => { C.beginPath(); path(C); C.strokeStyle = col; C.lineWidth = w; C.lineCap = C.lineJoin = 'round'; C.stroke(); };
  const seg = (...p) => k => { k.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) k.lineTo(p[i], p[i + 1]); };
  function glow(x, y, r, rgb, a) { const g = C.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); C.fillStyle = g; C.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const at = (x, y, r, fn) => { C.save(); C.translate(x, y); C.rotate(r); fn(); C.restore(); };
  // parlayan göz çifti: dış uç yukarıda
  const eyes = (y, gap, col, rgb, s = 1, tilt = .25) => { for (const q of [-1, 1]) { glow(q * gap, y, 5 * s, rgb, .75); flat(E(q * gap, y, 2.5 * s, 1.5 * s, -q * tilt), col); flat(E(q * gap, y, 1.2 * s, .75 * s, -q * tilt), '#fffdf0'); } };
  const body = (col, w = 13, h = 10) => cel(E(0, 4, w, h), col, { g: [-w * .4, 0, w * .25, h * .2] });
  const hands = (col, sw, x = 12) => { for (const q of [-1, 1]) cel(E(q * x, 3 + q * sw * 1.5, 5, 4.5), col); };
  const hood = (col, w = 11.5, top = -20) => cel(k => { k.moveTo(-w, -1); k.quadraticCurveTo(-w - 1.5, top + 2, 0, top); k.quadraticCurveTo(w + 1.5, top + 2, w, -1); k.quadraticCurveTo(0, 4, -w, -1); k.closePath(); }, col, { g: [-w * .45, top + 5, 2.6, 1.3] });
  const hole = (col = '#120c1c', w = 7.6) => cel(E(0, -6.5, w, 7), col, { s: 0, h: 0, lw: .8 });

  // ortak küçük parçalar (figür ve halka birlikte kullanır; orijin = tutma noktası, uç -y)
  const shovel = () => { cel(RR(-1.2, -13, 2.4, 24, 1), '#9a6632', { s: .3, lw: .7 }); cel(k => { k.moveTo(-4.6, -12); k.lineTo(4.6, -12); k.quadraticCurveTo(5, -20, 0, -24); k.quadraticCurveTo(-5, -20, -4.6, -12); k.closePath(); }, '#b4bcc8', { s: .6, lw: .8, g: [-1.8, -17, .8, 2.4, 0] }); cel(RR(-3.4, 9.6, 6.8, 2.6, 1.2), '#7a4a22', { s: .3, lw: .7 }); };
  const hook = () => { cel(k => { k.moveTo(-1.8, 4); k.lineTo(-1.8, -11); k.bezierCurveTo(-1.8, -21, 11, -21, 11, -11); k.lineTo(9, -4.5); k.lineTo(4.6, -8.5); k.lineTo(7.2, -9.6); k.bezierCurveTo(8, -16, 1.8, -16, 1.8, -11); k.lineTo(1.8, 4); k.closePath(); }, '#c3c6d0', { s: .5, lw: .8 }); };
  const link = (x, y, r, flatL) => at(x, y, r, () => { C.lineCap = 'butt'; for (const [w, col] of [[2.6, OL], [1.2, '#b9b4b0']]) { C.beginPath(); C.ellipse(0, 0, 3, flatL ? .6 : 1.9, 0, 0, TAU); C.strokeStyle = col; C.lineWidth = w; C.stroke(); } });
  const bee = t => { const w = Math.sin(t * 40) * .35; for (const q of [-1, 1]) at(0, -2, q * (.55 + w), () => flat(E(0, -3.6, 1.9, 3.6), 'rgba(235,248,255,.8)')); cel(E(0, 0, 5, 3.6), '#ffc21f', { s: .4, lw: .7 }); for (const x of [-2, .8]) stroke(seg(x, -2.6, x, 2.6), '#2a1608', 1.5); flat(E(4, 0, 1.9, 2.1), '#2a1608'); flat(E(4.6, -.7, .7, .7), '#fff'); };
  const SYM = [
    () => { flat(E(0, 0, 2.3, 2.3), '#ffd75a'); for (let i = 0; i < 8; i++) at(0, 0, i * TAU / 8, () => stroke(seg(0, -3.4, 0, -4.8), '#ffd75a', 1)); },
    () => { flat(poly([0, -5.5, 1.4, 2, -1.4, 2]), '#dfe8ff'); stroke(seg(-2.8, 2.4, 2.8, 2.4), '#ffd75a', 1.1); stroke(seg(0, 2.6, 0, 5), '#ffd75a', 1.1); },
    () => { flat(k => { k.moveTo(-3.2, .6); k.bezierCurveTo(-4.2, -5, 4.2, -5, 3.2, .6); k.lineTo(1.9, 1.6); k.lineTo(1.7, 3.8); k.lineTo(-1.7, 3.8); k.lineTo(-1.9, 1.6); k.closePath(); }, '#f4eee0'); for (const q of [-1.4, 1.4]) flat(E(q, 0, 1, 1.1), '#1b1430'); },
    () => flat(poly([1.2, -5.4, -2.8, .6, -.2, .6, -1.4, 5.2, 3, -1.2, .4, -1.2]), '#ffe36a'),
    () => flat(k => { k.arc(0, 0, 4, .7, 5.2); k.quadraticCurveTo(-1.6, 0, 3.06, 2.58); k.closePath(); }, '#dfe8ff'),
  ];
  const card = i => { cel(RR(-5.2, -7.6, 10.4, 15.2, 1.6), '#2c3fa8', { s: .4, lw: .8 }); C.strokeStyle = '#e6c25a'; C.lineWidth = .7; C.strokeRect(-3.9, -6.3, 7.8, 12.6); SYM[i % 5](); };
  const drop = (s = 1) => { C.save(); C.scale(s, s); cel(k => { k.moveTo(0, -8); k.bezierCurveTo(1.6, -3.6, 5, -.8, 5, 2.4); k.arc(0, 2.4, 5, 0, Math.PI); k.bezierCurveTo(-5, -.8, -1.6, -3.6, 0, -8); k.closePath(); }, '#e81f3c', { s: .6, lw: .8, g: [-1.8, 1.4, 1, 1.8, .3] }); C.restore(); };
  const flame = (x, y, t, s = 1) => { const f = Math.sin(t * 9 + x) * .7; glow(x, y - 2, 6 * s, '255,190,90', .7); flat(k => { k.moveTo(x + f, y - 5.2 * s); k.quadraticCurveTo(x + 2.4 * s, y - 1.4 * s, x, y); k.quadraticCurveTo(x - 2.4 * s, y - 1.4 * s, x + f, y - 5.2 * s); k.closePath(); }, '#ffb638'); flat(E(x, y - 1.4 * s, .8 * s, 1.3 * s), '#fff6c8'); };

  const H = {};
  H.mezarci = (t, sw) => {
    at(14.5, 1 + sw, .16, shovel);
    cel(k => { k.moveTo(-12.5, 0); k.lineTo(-14 - sw, 15); k.lineTo(-9, 13.5); k.lineTo(-6, 18); k.lineTo(-2, 14.5); k.lineTo(2, 18.5); k.lineTo(6, 14.5); k.lineTo(10, 17.5); k.lineTo(14 - sw, 13); k.lineTo(12.5, 0); k.closePath(); }, '#7d6a48');
    body('#8f7a52', 12, 9.5);
    cel(RR(2.5, 5, 6, 5.6, .8), '#5d6e58', { s: .3, lw: .7 }); for (const x of [3.6, 5.5, 7.4]) stroke(seg(x, 4.2, x, 6), '#f0dfae', .7);
    stroke(seg(-9, 1.5, 0, 5, 9, 1.5), '#3d2c1c', 1.8);
    hands('#5e4630', sw);
    hood('#66573a');
    cel(poly([5, -19, 14, -20.5, 9.6, -12]), '#66573a', { s: .5 }); flat(poly([4, -18.4, 9, -17.6, 8.6, -12.6, 4, -13]), '#66573a');
    hole();
    cel(k => { k.moveTo(-6, -9); k.quadraticCurveTo(0, -14.5, 6, -9); k.quadraticCurveTo(6.6, -2.5, 3.8, .2); k.lineTo(-3.8, .2); k.quadraticCurveTo(-6.6, -2.5, -6, -9); k.closePath(); }, '#d9b878', { s: .7, lw: .8 });
    for (const q of [-1, 1]) flat(E(q * 2.9, -6.6, 2.4, 2.2), '#2a1a10'); eyes(-6.6, 2.9, '#ffee8a', '255,238,130', .72, 0);
    stroke(k => { k.moveTo(-3.6, -2.4); k.quadraticCurveTo(0, -.8, 3.6, -2.4); }, '#3a2414', 1); for (const x of [-2.4, 0, 2.4]) stroke(seg(x, -3.2, x, -.6), '#3a2414', .8);
    // fener
    at(-15, 7 + sw * 1.4, Math.sin(t * 3) * .12, () => { glow(0, 3, 13, '255,236,130', .6 + .1 * Math.sin(t * 7)); stroke(seg(0, -4, 0, -1), OL, 1.4); cel(RR(-3.2, -.6, 6.4, 8, 1.2), '#ffec8c', { s: .3, lw: .8 }); stroke(seg(0, 0, 0, 7), '#5a4632', .9); cel(poly([-3.8, 0, 0, -3, 3.8, 0]), '#6a5440', { s: .3, lw: .7 }); cel(RR(-3.8, 6.6, 7.6, 2, .8), '#6a5440', { s: .2, lw: .7 }); });
  };
  H.tasgoz = (t, sw) => {
    // yılan saçlar arkadan kıvrılır
    const snake = (a, len, i) => { const w = Math.sin(t * 3.2 + i * 1.7) * .22, b = a + w, x0 = Math.cos(a) * 7, y0 = -8 + Math.sin(a) * 7, x1 = Math.cos(b) * len, y1 = -8 + Math.sin(b) * len, e = a + (i < 3 ? .5 : i > 3 ? -.5 : .3), cx = Math.cos(e) * len * .72, cy = -8 + Math.sin(e) * len * .72, p = k => { k.moveTo(x0, y0); k.quadraticCurveTo(cx, cy, x1, y1); };
      stroke(p, OL, 5.8); stroke(p, '#4f9e3c', 3.2); C.save(); C.setLineDash([1.2, 2.4]); C.lineCap = 'butt'; C.beginPath(); p(C); C.strokeStyle = '#8ed468'; C.lineWidth = 2; C.stroke(); C.restore();
      at(x1, y1, Math.atan2(y1 - cy, x1 - cx), () => { stroke(seg(4, 0, 7.4, 0), '#ff5a6a', .9); cel(E(1.4, 0, 3.9, 2.9), '#5fb846', { s: .4, lw: .8 }); for (const q of [-1.2, 1.2]) flat(E(2.2, q, .8, .7), '#f2ff8a'); }); };
    [-3.35, -2.75, -2.15, -1.57, -1, -.4, .2].forEach((a, i) => snake(a, i % 2 ? 17.5 : 19, i));
    cel(k => { k.moveTo(-11.5, 0); k.quadraticCurveTo(-14 - sw, 14, -9.5, 18.5); k.lineTo(9.5, 18.5); k.quadraticCurveTo(14 - sw, 14, 11.5, 0); k.closePath(); }, '#5c6b4c');
    for (const x of [-4.5, 0, 4.5]) stroke(seg(x, 10, x * 1.15, 17), 'rgba(27,20,48,.45)', 1.1);
    hands('#a3a69a', sw);
    body('#7f8f68', 12, 9);
    cel(RR(-8.5, 7.4, 17, 3, 1.2), '#e0b23c', { s: .3, lw: .7 });
    for (const q of [-1, 1]) { cel(poly([q * 5, -2, q * 10, -5, q * 16, -1.5, q * 15, 4, q * 8.5, 4.6]), '#b3b5aa', { s: .8 }); stroke(seg(q * 11, -3.6, q * 10, 0, q * 12, 2.6), OL, .8); }
    cel(k => { k.moveTo(-8.8, -10); k.bezierCurveTo(-8, -19.5, 8, -19.5, 8.8, -10); k.quadraticCurveTo(8.6, -1.5, 0, 3); k.quadraticCurveTo(-8.6, -1.5, -8.8, -10); k.closePath(); }, '#c2c4b8', { g: [-3.4, -14.4, 2.4, 1.2] });
    stroke(seg(3, -16.4, 1.6, -13.6, 3.6, -11.6), OL, .9); stroke(seg(-5.4, -3.6, -3, -2, -3.6, .2), OL, .9);
    stroke(seg(-2.4, -1, 2.4, -1), '#4a4c46', 1.1);
    cel(RR(-9.8, -10.4, 19.6, 5.6, 1.6), '#565a68', { s: .4, lw: .9 }); for (const q of [-1, 1]) flat(E(q * 8.2, -7.6, .8, .8), '#c9cdd8');
    glow(0, -7.6, 14, '196,255,61', .35 + .12 * Math.sin(t * 3)); eyes(-7.6, 3.7, '#c4ff3d', '196,255,61', 1.05, .12);
  };
  H.zincir = (t, sw) => {
    at(17, 1 + sw, .12, () => { hook(); });
    cel(k => { k.moveTo(-12, 4); k.lineTo(-11 - sw, 18); k.lineTo(11 - sw, 18); k.lineTo(12, 4); k.closePath(); }, '#5a3a30');
    hands('#8a5a44', sw, 14);
    body('#9a5f45', 14.5, 10.5);
    for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const k = i / 5; link(-11.5 * q + k * 23 * q, 3.4 + k * 9, q * .38, i % 2); }
    for (const q of [-1, 1]) { for (const [x, y, r] of [[8.4, -3, .15], [12.6, -3.2, .55], [16, -.6, 1]]) at(q * x, y, q * r, () => cel(poly([-1.9, 1, 0, -5.4, 1.9, 1]), '#d3d6de', { s: .3, lw: .7 })); cel(k => { k.moveTo(q * 5, 1); k.quadraticCurveTo(q * 8, -5.4, q * 14, -3.6); k.quadraticCurveTo(q * 18.6, -1, q * 17.4, 4); k.quadraticCurveTo(q * 11, .6, q * 5, 1); k.closePath(); }, '#6a6876', { s: .7, lw: .9 }); }
    // sivri cellat başlığı
    cel(k => { k.moveTo(-9.4, 1); k.quadraticCurveTo(-12, -13, -3.4, -20); k.quadraticCurveTo(-.6, -23, 0, -28); k.quadraticCurveTo(.8, -23, 3.4, -20); k.quadraticCurveTo(12, -13, 9.4, 1); k.quadraticCurveTo(0, 4, -9.4, 1); k.closePath(); }, '#4a3a4c', { g: [-4.6, -14, 1.6, 2.8, .4] });
    stroke(seg(0, -21, 0, -12), '#241a2a', 1); for (const y of [-19, -16.4, -13.8]) stroke(seg(-1.6, y, 1.6, y + .6), '#d8a878', .8);
    for (const q of [-1, 1]) flat(poly([q * 1.4, -6.6, q * 7.4, -9.6, q * 6.6, -5, q * 2, -4.8]), '#120a10'); eyes(-6.7, 4.2, '#ff7a2a', '255,110,40', 1, .35);
    cel(k => { k.moveTo(-5.4, -3); k.quadraticCurveTo(0, -4.6, 5.4, -3); k.lineTo(4.4, 1.8); k.quadraticCurveTo(0, 3, -4.4, 1.8); k.closePath(); }, '#9a98a6', { s: .4, lw: .8 }); for (const x of [-2.8, 0, 2.8]) stroke(seg(x, -2, x * .9, 1.2), OL, 1.1);
  };
  H.kovan = (t, sw) => {
    cel(k => { k.moveTo(-12, 0); k.quadraticCurveTo(-14.5 - sw, 14, -10, 18.5); k.lineTo(10, 18.5); k.quadraticCurveTo(14.5 - sw, 14, 12, 0); k.closePath(); }, '#7a5326');
    hands('#5e3d1c', sw); body('#96682c', 12.5, 10);
    for (const [x, y, on] of [[-4.4, 6, 1], [0, 8.6, 0], [4.4, 6, 1], [0, 3.6, 1], [-4.4, 11.2, 0], [4.4, 11.2, 1]]) cel(poly(Array.from({ length: 12 }, (_, i) => (i % 2 ? y + Math.sin((i >> 1) * TAU / 6) * 2.8 : x + Math.cos((i >> 1) * TAU / 6) * 2.8))), on ? '#ffb81f' : '#6a4214', { s: .3, lw: .6 });
    // hasır kovan: alttan üste halkalar
    for (const [y, w] of [[-.6, 11.8], [-5.4, 11.8], [-10.2, 10.6], [-15, 8.2], [-19.4, 5]]) { cel(RR(-w, y - 2.9, w * 2, 5.8, 2.9), '#e0ae52', { s: .7, lw: .9 }); for (let x = -w + 3; x < w - 1.5; x += 3.4) stroke(seg(x, y + 1.2, x + 1.4, y - 1.2), 'rgba(110,64,14,.5)', .8); }
    cel(E(0, -23, 2.4, 2), '#b07c30', { s: .3, lw: .8 });
    cel(E(0, -6, 6.4, 6.6), '#2a1608', { s: 0, h: 0 }); glow(0, -4, 7, '255,184,31', .5); eyes(-6.6, 2.8, '#ffd24a', '255,190,40', .95, .12);
    for (const [x, l] of [[-3.4, 2.2], [3, 3.2]]) cel(k => { k.moveTo(x - 1.3, -.2); k.lineTo(x - 1.3, l - .4); k.arc(x, l - .4, 1.3, Math.PI, 0, true); k.lineTo(x + 1.3, -.2); k.closePath(); }, '#ffa312', { s: .3, lw: .6 });
    for (const [i, r] of [[0, 19], [1, 17]]) { const a = t * 2.2 + i * 3.3, x = Math.cos(a) * r, y = -13 + Math.sin(a * 1.6) * 7; C.save(); C.translate(x, y); C.scale(-Math.sin(a) < 0 ? -.62 : .62, .62); bee(t + i); C.restore(); }
  };
  H.falci = (t, sw) => {
    // tacın hilali, arasında yıldız
    cel(k => { k.moveTo(-9.4, -28.5); k.bezierCurveTo(-13, -14, 13, -14, 9.4, -28.5); k.bezierCurveTo(7.6, -20, -7.6, -20, -9.4, -28.5); k.closePath(); }, '#dfe6ff', { s: .6, lw: .9 });
    glow(0, -27, 7, '170,195,255', .6 + .2 * Math.sin(t * 4)); cel(k => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 - Math.PI / 2, r = i % 2 ? 1.3 : 3.8; k[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, -27 + Math.sin(a) * r); } k.closePath(); }, '#ffe9a0', { s: .2, lw: .6 });
    cel(k => { k.moveTo(-12, 0); k.quadraticCurveTo(-15 - sw, 14, -11, 19); k.quadraticCurveTo(0, 21.5, 11, 19); k.quadraticCurveTo(15 - sw, 14, 12, 0); k.closePath(); }, '#2f45a8');
    for (const [x, y] of [[-7, 15], [-1, 17.4], [6, 14.4], [9, 17]]) flat(E(x, y, .8, .8), '#dfe8ff');
    hands('#2a3a8c', sw); body('#3a55c8', 12, 9.5);
    hood('#3f5ad6', 11.5, -20); hole('#0e1030', 7.4); eyes(-6.4, 3, '#a8bcff', '125,155,255', .85, .1);
    cel(k => { k.moveTo(-7.6, -4.4); k.quadraticCurveTo(0, -5.8, 7.6, -4.4); k.quadraticCurveTo(7.4, 2.6, 4, 6.6); k.lineTo(2, 5); k.lineTo(0, 8.2); k.lineTo(-2, 5); k.lineTo(-4, 6.6); k.quadraticCurveTo(-7.4, 2.6, -7.6, -4.4); k.closePath(); }, '#a3b1f7', { s: .6, lw: .8 }); for (const x of [-3.6, 0, 3.6]) stroke(seg(x, -2.4, x * .8, 3.4), 'rgba(44,63,168,.55)', 1);
    for (let i = -3; i <= 3; i++) flat(E(i * 2.3, -4.7 - (3 - Math.abs(i)) * .15, 1, 1), '#ffd75a');
    // alın gözü
    glow(0, -14, 9, '125,155,255', .5); cel(k => { k.moveTo(-5.6, -14); k.quadraticCurveTo(0, -19, 5.6, -14); k.quadraticCurveTo(0, -9.4, -5.6, -14); k.closePath(); }, '#ffffff', { s: .3, lw: .9 }); flat(E(0, -14, 2.1, 2.2), '#2f56e8'); flat(E(0, -14, .7, 1.8), '#0c0c24');
    for (const [i, r] of [[0, -.35], [2, .05], [3, .45]]) at(14 + r * 8, 2 + sw + Math.abs(r) * 2, r, () => { C.scale(.74, .74); card(i); });
  };
  H.adak = (t, sw) => {
    cel(k => { k.moveTo(-12, 0); k.quadraticCurveTo(-15.5 - sw, 14, -11, 19); k.quadraticCurveTo(0, 21, 11, 19); k.quadraticCurveTo(15.5 - sw, 14, 12, 0); k.closePath(); }, '#a01426');
    hands('#7a0f20', sw); body('#c21d32', 12, 9.5);
    cel(poly([-3, 3, 3, 3, 4, 19, -4, 19]), '#3a1020', { s: .3, lw: .7 }); for (const q of [-1, 1]) stroke(seg(q * 3, 4, q * 3.8, 18.4), '#f0bc48', .9);
    hood('#d3263c', 11.5, -19.5); hole('#1c0610');
    for (const [x, y, h] of [[-8.6, -14, 5], [-4.6, -17, 6.4], [0, -18, 8], [4.6, -17, 6.4], [8.6, -14, 5]]) { cel(RR(x - 1.5, y - h, 3, h + 1.5, 1), '#fff0d0', { s: .3, lw: .7 }); flame(x, y - h - .4, t, .8); }
    cel(k => { k.moveTo(-10.6, -11.4); k.quadraticCurveTo(0, -21.4, 10.6, -11.4); k.lineTo(9.8, -8.8); k.quadraticCurveTo(0, -17.6, -9.8, -8.8); k.closePath(); }, '#f0bc48', { s: .4, lw: .9 });
    eyes(-7, 3, '#ff4058', '255,48,72', .95, .28);
    cel(k => { k.moveTo(-6.8, -3.8); k.quadraticCurveTo(0, -5.4, 6.8, -3.8); k.lineTo(6.6, 1.6); k.quadraticCurveTo(5.4, 4, 4.4, 1); k.lineTo(3, 1); k.quadraticCurveTo(1.6, 11, 0, 1.2); k.lineTo(-1.6, 1); k.quadraticCurveTo(-3, 7, -4.2, 1); k.quadraticCurveTo(-5.6, 4, -6.6, 1); k.closePath(); }, '#ef2742', { s: .6, lw: .8, g: [-3.6, -2.4, 1.6, .7] });
    // kadeh
    at(15.4, 2 + sw * 1.4, .08, () => { glow(0, -5, 9, '255,48,72', .4); cel(k => { k.moveTo(-4.6, -5); k.quadraticCurveTo(-4.2, 1, -.9, 1.8); k.lineTo(-.9, 5); k.lineTo(-3.2, 6.8); k.lineTo(3.2, 6.8); k.lineTo(.9, 5); k.lineTo(.9, 1.8); k.quadraticCurveTo(4.2, 1, 4.6, -5); k.closePath(); }, '#f0bc48', { s: .5, lw: .8, g: [-2.4, -2, .7, 1.8, .2] }); cel(E(0, -5, 4.6, 1.5), '#e81f3c', { s: .2, lw: .7 }); });
  };

  // ------------------------------------------------- dönen halkalar (LW 2.2, CH.orbit ile aynı ölçek)
  const ring = (n, t, sp, R, fn) => { for (let i = 0; i < n; i++) { const a = t * sp + i / n * TAU; fn(Math.cos(a) * R, Math.sin(a) * R, a, i); } };
  const O = {
    mezarci(t, n, R) { C.globalAlpha = .32; C.strokeStyle = '#fff2a8'; C.lineWidth = 9; C.beginPath(); C.arc(0, 0, R, t * 3.4, t * 3.4 + 4.2); C.stroke(); C.globalAlpha = 1; ring(n, t, 3.4, R, (x, y, a) => at(x, y, a + Math.PI, () => { C.translate(0, 5); shovel(); })); },
    tasgoz(t, n, R) { ring(n, t, 1.9, R, (x, y, a, i) => { glow(x, y, 12, '196,255,61', .4); at(x, y, t * 1.6 + i * 2, () => { const s = i % 2 ? 5.4 : 7; cel(poly([-s, -s * .3, -s * .3, -s, s * .7, -s * .7, s, s * .2, s * .3, s * .9, -s * .7, s * .7]), '#b9bbae', { s: .7, lw: .8 }); stroke(seg(-s * .3, -s * .5, s * .1, 0, -s * .1, s * .5), '#9ae02a', 1.1); }); }); },
    zincir(t, n, R) { const m = Math.max(12, Math.round(R * TAU / 9 / 2) * 2); for (let i = 0; i < m; i++) { const a = t * 3 + i / m * TAU; at(Math.cos(a) * R, Math.sin(a) * R, a + Math.PI / 2, () => { C.scale(1.7, 1.7); link(0, 0, 0, i % 2); }); } ring(n, t, 3, R, (x, y, a) => at(x, y, a + Math.PI, () => { glow(0, -8, 13, '255,120,50', .35); C.translate(-3, 4); hook(); })); },
    kovan(t, n, R) { ring(n, t, 2.6, R, (x, y, a, i) => { const q = 1 + .13 * Math.sin(t * 6 + i * 2.4); glow(x * q, y * q, 10, '255,196,40', .35); at(x * q, y * q, a + Math.PI / 2, () => { C.scale(1.15, 1.15); bee(t + i); }); }); },
    falci(t, n, R) { C.globalAlpha = .35; C.strokeStyle = '#a8bcff'; C.lineWidth = 2; C.beginPath(); C.arc(0, 0, R, 0, TAU); C.stroke(); C.globalAlpha = 1; ring(n, t, 1.8, R, (x, y, a, i) => { glow(x, y, 15, '125,155,255', .5); at(x, y, a + Math.PI / 2, () => card(i)); }); },
    adak(t, n, R) { C.globalAlpha = .3; C.strokeStyle = '#ff3048'; C.lineWidth = 6; C.beginPath(); C.arc(0, 0, R, 0, TAU); C.stroke(); C.globalAlpha = 1; ring(n, t, 2.4, R, (x, y, a, i) => { glow(x, y, 12, '255,48,72', .5); at(x, y, a, () => drop(i % 2 ? .85 : 1.15)); }); },
  };

  // ------------------------------------------------- CH'ye ekleme
  const old = { hero: CH.hero, orbit: CH.orbit, portrait: CH.portrait, heroGold: CH.heroGold, portraitGold: CH.portraitGold };
  const pose = (t, moving) => { const sw = moving ? Math.sin(t * 12) : 0; return [sw, moving ? Math.abs(sw) * 1.2 : Math.sin(t * 2.5) * .4]; };
  const shadow = (c, x, y, sc) => { c.fillStyle = 'rgba(10,0,30,.35)'; c.beginPath(); c.ellipse(x, y + 14 * sc, 15 * sc, 6 * sc, 0, 0, TAU); c.fill(); };
  function figure(c, id, t, moving, f, sc) { const [sw, bob] = pose(t, moving); C = c; LW = 1.6; c.scale(sc * f, sc); c.translate(0, -bob); c.rotate(sw * .05); H[id](t, sw); C = null; }
  const GL = [null, null];
  function lay(i, w, h) { const o = GL[i] || (GL[i] = document.createElement('canvas')); if (o.width !== w || o.height !== h) { o.width = w; o.height = h; } const g = o.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); return [o, g]; }
  // chibi.js goldify ile aynı altın işlemi
  function goldify(c, x, y, w, h, t, draw) {
    const W = Math.ceil(w * 2), Q = Math.ceil(h * 2), [a, ga] = lay(0, W, Q); ga.save(); ga.scale(2, 2); draw(ga); ga.restore();
    const [b, gb] = lay(1, W, Q); gb.drawImage(a, 0, 0);
    for (const [op, col] of [['saturation', '#808080'], ['multiply', '#ffc23a'], ['color-dodge', '#5a3c00']]) { gb.globalCompositeOperation = op; gb.fillStyle = col; gb.fillRect(0, 0, W, Q); }
    gb.globalCompositeOperation = 'destination-in'; gb.drawImage(a, 0, 0);
    const gx = (((t * .45) % 1.6) - .3) * W, lg = gb.createLinearGradient(gx - W * .12, 0, gx + W * .12, Q * .5); lg.addColorStop(0, 'rgba(255,250,220,0)'); lg.addColorStop(.5, 'rgba(255,250,220,.4)'); lg.addColorStop(1, 'rgba(255,250,220,0)');
    gb.globalCompositeOperation = 'source-atop'; gb.fillStyle = lg; gb.fillRect(0, 0, W, Q); c.drawImage(b, x, y, w, h);
    for (let i = 0; i < 4; i++) { const q = (t * .9 + i * .25) % 1, s = Math.sin(q * Math.PI), r = w * .045 * s + 1; c.save(); c.globalAlpha *= s; c.fillStyle = '#fff6c8'; c.translate(x + w / 2 + Math.sin(i * 2.4 + 1) * w * .26, y + h * (.2 + i * .14)); c.rotate(q); c.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? r * .28 : r, an = j * Math.PI / 4; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); c.fill(); c.restore(); }
  }
  CH.hero = (c, id, x, y, t, moving, f = 1, sc = 1) => { if (!H[id]) return old.hero(c, id, x, y, t, moving, f, sc); c.save(); shadow(c, x, y, sc); c.translate(x, y); figure(c, id, t, moving, f, sc); c.restore(); };
  CH.heroGold = (c, id, x, y, t, moving, f = 1, sc = 1) => { if (!H[id]) return old.heroGold(c, id, x, y, t, moving, f, sc); c.save(); shadow(c, x, y, sc); const w = 90 * sc, h = 100 * sc; goldify(c, x - w / 2, y - 58 * sc, w, h, t, g => { g.translate(w / 2, 58 * sc); figure(g, id, t, moving, f, sc); }); c.restore(); };
  CH.orbit = (c, id, x, y, t, sc = 1, n = CH.ORBIT_N[id], R = 50) => { if (!O[id]) return old.orbit(c, id, x, y, t, sc, n, R); C = c; LW = 1.7; c.save(); c.translate(x, y); c.scale(sc, sc * .92); O[id](t, n, R); c.restore(); C = null; };
  // HUD portresi her karede çizildiği için önbellekten gelir
  CH.portrait = (c, id, t = 0) => H[id] ? DKR.cached(c, id, 2) : old.portrait(c, id, t);
  CH.portraitGold = (c, id, t = 0) => H[id] ? goldify(c, 0, 0, 200, 250, t, g => DKR.cached(g, id, 2)) : old.portraitGold(c, id, t);
  Object.assign(CH.COLORS, { mezarci: '#8f7a52', tasgoz: '#7f8f68', zincir: '#a8482a', kovan: '#d8921c', falci: '#3a55c8', adak: '#c21d32' });
  Object.assign(CH.ORBIT_N, { mezarci: 4, tasgoz: 6, zincir: 2, kovan: 7, falci: 5, adak: 6 });
  CH.IDS.push(...Object.keys(H));
})();
