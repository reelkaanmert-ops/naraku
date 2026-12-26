// Yarı gerçekçi karanlık portreler (Görsel ve sanat, 21 Ara akşam).
// Doğal oranlar (baş omuz genişliğinin ~2,6'da biri), boyalı yumuşak hacim, ince kontur, metal/kumaş/kürk dokusu.
// Yüzler yine gizli: miğfer, kukuleta, maske; gözler parlıyor.
// DKR.portrait(c,id,t)  200x250 birimlik alan (DK.portrait ile aynı)
// DKR.cached(c,id,scale) önbellekli hızlı çizim (menüler için)
window.DKR = (() => {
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
  // 1 SAVAŞÇI: kova miğfer, katmanlı omuzluk, zincir zırh, yırtık kızıl tabar
  D.savasci = t => {
    seed(11); backLight('#ff7a1a', .5);
    // kılıç kabzası omuz arkasında
    C.save(); C.translate(150, 96); C.rotate(.42);
    paint(P(p => p.rect(-3.5, -70, 7, 58)), '#3a2a22', [-4, -70, 8, 58], { tex: fur(20, 'rgba(0,0,0,.4)', 'rgba(255,220,180,.15)', 4, 0) });
    paint(P(p => p.rect(-20, -14, 40, 7)), '#5c606a', [-20, -14, 40, 7], { spec: .6, d: 2 });
    for (const s of [-1, 1]) paint(ell(s * 20, -10.5, 4, 4.5), '#5c606a', [s * 20 - 4, -15, 8, 9], { spec: .6, d: 1 });
    paint(ell(0, -74, 7, 7), '#6b5a3a', [-7, -81, 14, 14], { spec: .6 });
    C.restore();
    // pelerin arka
    paint(P(p => { p.moveTo(2, 252); p.bezierCurveTo(4, 200, 20, 168, 40, 150); p.lineTo(160, 150); p.bezierCurveTo(180, 168, 196, 200, 198, 252); p.closePath(); }), '#3a0c10', [0, 150, 200, 100], { tex: folds([[30, 170, 20, 210, 24, 250], [172, 170, 182, 210, 178, 250]]) });
    // zincir zırh boyun + gövde
    paint(torso(.94), '#3d4048', BB, { tex: all(mail(10, 128, 180, 124)), lo: .8 });
    // kızıl tabar
    paint(P(p => { p.moveTo(64, 252); p.lineTo(66, 168); p.quadraticCurveTo(100, 158, 134, 168); p.lineTo(136, 252); p.closePath(); }), '#6e1216', [64, 158, 72, 94], { tex: all(folds([[82, 176, 78, 214, 84, 250], [118, 176, 124, 214, 116, 250]], .5), grain(240, '0,0,0', .25)), rim: '#ff7a1a', ra: .35 });
    // arma: soluk kafatası
    paint(P(p => { p.moveTo(90, 206); p.quadraticCurveTo(90, 190, 100, 190); p.quadraticCurveTo(110, 190, 110, 206); p.lineTo(105, 214); p.lineTo(95, 214); p.closePath(); }), '#b5ab92', [90, 190, 20, 24], { line: .9, sh: .25 });
    for (const x of [95.5, 104.5]) blurFill(ell(x, 202, 2.8, 3.4), 'rgba(10,6,6,.95)', .4);
    // omuzluklar: üç katmanlı lame
    for (const s of [-1, 1]) {
      for (let i = 2; i >= 0; i--) {
        const cx = 100 + s * (58 + i * 6), cy = 160 + i * 13;
        paint(P(p => { p.moveTo(cx - s * 34, cy - 10); p.quadraticCurveTo(cx, cy - 26 + i * 4, cx + s * 30, cy - 2); p.quadraticCurveTo(cx + s * 30, cy + 10, cx + s * 22, cy + 14); p.quadraticCurveTo(cx, cy + 2, cx - s * 30, cy + 6); p.closePath(); }), i ? '#454a54' : '#565b66', [cx - 34, cy - 26, 68, 42], { spec: .55, tex: scratches(5), rim: s > 0 ? '#ff7a1a' : null, ra: .5, lx: s > 0 ? .25 : .4 });
      }
      rivets([[100 + s * 46, 152], [100 + s * 70, 156]]);
    }
    ao(100, 132, 40, 10, .75);
    // miğfer
    const helm = P(p => { p.moveTo(68, 134); p.lineTo(64, 74); p.bezierCurveTo(64, 40, 136, 40, 136, 74); p.lineTo(132, 134); p.quadraticCurveTo(100, 142, 68, 134); p.closePath(); });
    paint(helm, '#5d626d', [64, 40, 72, 102], { spec: .65, tex: all(scratches(14, .28), grain(300, '0,0,0', .18)), rim: '#ff7a1a', ra: .55, lx: .3, ly: .25 });
    // göçük
    blurFill(ell(118, 64, 6, 4, .6), 'rgba(0,0,0,.35)', 1.5); curve(113, 61, 118, 66, 123, 64, 'rgba(255,240,220,.35)', 1, .4);
    // alın bandı + dikey sırt
    paint(P(p => { p.moveTo(64, 76); p.quadraticCurveTo(100, 70, 136, 76); p.lineTo(136, 82); p.quadraticCurveTo(100, 76, 64, 82); p.closePath(); }), '#4a4e58', [64, 70, 72, 12], { spec: .5 });
    paint(P(p => p.rect(97, 44, 6, 34)), '#4a4e58', [97, 44, 6, 34], { spec: .5 });
    // T yarığı
    const slit = P(p => { p.moveTo(70, 92); p.quadraticCurveTo(100, 88, 130, 92); p.lineTo(130, 97); p.quadraticCurveTo(100, 93, 70, 97); p.closePath(); p.rect(97.5, 95, 5, 26); });
    C.fillStyle = '#060406'; C.fill(slit);
    eye(85, 93.5, '#ff7a1a', 1, .04); eye(115, 93.5, '#ff7a1a', 1, -.04);
    // nefes delikleri
    for (const y of [108, 116, 124]) for (const s of [-1, 1]) { C.beginPath(); C.arc(100 + s * 13, y, 1.5, 0, TAU); C.fillStyle = '#060406'; C.fill(); }
    rivets([[70, 80], [130, 80], [70, 128], [130, 128]]);
    // kırmızı tüy (gerçekçi, ince lifli)
    paint(P(p => { p.moveTo(96, 46); p.bezierCurveTo(98, 24, 120, 10, 150, 14); p.bezierCurveTo(138, 22, 150, 30, 160, 34); p.bezierCurveTo(132, 36, 116, 40, 106, 50); p.closePath(); }), '#7a1418', [96, 10, 64, 40], { tex: fur(60, 'rgba(0,0,0,.35)', 'rgba(255,140,120,.2)', 10, -.3), rim: '#ff7a1a', ra: .4 });
  };
  // 2 OKÇU: ağır kumaş kukuleta, deri omuzluk, kumaş maske
  D.okcu = t => {
    seed(22); backLight('#8dff5a', .3);
    // yay kenarı
    paint(P(p => { p.moveTo(24, 10); p.bezierCurveTo(-6, 90, -6, 170, 24, 250); p.lineTo(30, 250); p.bezierCurveTo(4, 170, 4, 90, 30, 10); p.closePath(); }), '#3a2a1c', [0, 10, 30, 240], { tex: fur(30, 'rgba(0,0,0,.4)', 'rgba(255,220,170,.15)', 6, 1.5), line: 1 });
    line([27, 12, 27, 248], 'rgba(220,210,190,.55)', .8);
    paint(torso(.96), '#2b3424', BB, { tex: all(folds([[40, 170, 50, 210, 44, 250], [150, 168, 140, 210, 156, 250]]), grain(400, '0,0,0', .25)), rim: '#8dff5a', ra: .25 });
    // deri göğüs kayışı + sadak
    paint(P(p => { p.moveTo(52, 150); p.lineTo(62, 146); p.lineTo(156, 248); p.lineTo(142, 252); p.closePath(); }), '#3b2a1e', [52, 146, 104, 106], { spec: .2, tex: grain(160, '0,0,0', .3) });
    for (const [x, y] of [[78, 176], [104, 204], [130, 232]]) paint(P(p => p.rect(x - 4, y - 4, 8, 8)), '#6a5a3a', [x - 4, y - 4, 8, 8], { spec: .6, line: .8 });
    for (let i = 0; i < 4; i++) { const x = 146 + i * 7; paint(P(p => { p.moveTo(x, 152); p.lineTo(x + 4, 120); p.lineTo(x + 8, 152); p.closePath(); }), '#3c4a33', [x, 120, 8, 32], { line: .8, sh: .2 }); line([x + 4, 152, x + 4, 170], '#2a1d14', 2); }
    // sol deri omuzluk
    paint(P(p => { p.moveTo(18, 178); p.bezierCurveTo(20, 150, 46, 140, 70, 150); p.quadraticCurveTo(58, 170, 50, 192); p.quadraticCurveTo(30, 186, 18, 178); p.closePath(); }), '#4a3424', [18, 140, 52, 52], { spec: .3, tex: all(scratches(8, .3), grain(200, '0,0,0', .25)) });
    rivets([[34, 168], [46, 160], [58, 154]], '#6a5a3a');
    // kukuleta
    const hd = hood(34, 44, 10);
    paint(hd, '#2f3e2a', [34, 30, 132, 150], { tex: all(folds([[60, 60, 52, 110, 58, 160], [140, 60, 150, 110, 142, 160], [100, 36, 108, 50, 104, 70]]), grain(500, '0,0,0', .22)), rim: '#8dff5a', ra: .28, lx: .32, ly: .15 });
    const hole = hoodHole(76, 30, 142);
    voidFill(hole, '#8dff5a', .5);
    // kumaş maske
    paint(P(p => { p.moveTo(72, 116); p.quadraticCurveTo(100, 108, 128, 116); p.lineTo(130, 142); p.quadraticCurveTo(100, 152, 70, 142); p.closePath(); }), '#262a22', [70, 108, 60, 44], { tex: folds([[78, 126, 100, 122, 122, 126], [80, 136, 100, 132, 120, 136]], .5), sh: .3 });
    eye(87, 100, '#8dff5a', .95, .1); eye(113, 100, '#8dff5a', .95, -.1);
  };
  // 3 BÜYÜCÜ: sivri kukuleta, çatlak porselen maske, rün dikişleri, kafatası asa
  D.buyucu = t => {
    seed(33); backLight('#c06bff', .45);
    // asa
    paint(P(p => p.rect(160, 40, 7, 212)), '#2a1e18', [160, 40, 7, 212], { tex: fur(30, 'rgba(0,0,0,.4)', 'rgba(255,220,180,.12)', 6, 1.57) });
    glow(163, 30, 50, '#c06bff', .55);
    paint(P(p => { p.moveTo(152, 34); p.bezierCurveTo(150, 12, 176, 12, 174, 34); p.lineTo(170, 44); p.lineTo(156, 44); p.closePath(); }), '#b8ae96', [150, 12, 26, 32], { spec: .3, tex: scratches(6, .3), rim: '#c06bff', ra: .6 });
    for (const x of [158.5, 167.5]) { C.fillStyle = '#060407'; C.fill(ell(x, 28, 3.2, 3.8)); eye(x, 28, '#c06bff', .45); }
    paint(torso(.92), '#2a1a3a', BB, { tex: all(folds([[44, 170, 52, 210, 46, 250], [156, 170, 148, 210, 154, 250]]), grain(400, '0,0,0', .22)), rim: '#c06bff', ra: .35 });
    // dikiş rünleri (ön açıklık)
    paint(P(p => { p.moveTo(88, 252); p.lineTo(92, 150); p.lineTo(108, 150); p.lineTo(112, 252); p.closePath(); }), '#160e20', [88, 150, 24, 102], { sh: .2 });
    for (let i = 0; i < 6; i++) { const y = 162 + i * 15; glow(100, y, 9, '#c06bff', .35); line([95, y - 3, 100, y, 95, y + 3], 'rgba(226,190,255,.9)', 1.1); line([105, y - 3, 100, y], 'rgba(226,190,255,.6)', .9); }
    const hd = P(p => { p.moveTo(30, 168); p.bezierCurveTo(36, 120, 50, 80, 72, 58); p.bezierCurveTo(90, 40, 104, 20, 118, 2); p.bezierCurveTo(124, 30, 136, 52, 140, 66); p.bezierCurveTo(160, 92, 166, 130, 170, 168); p.quadraticCurveTo(100, 184, 30, 168); p.closePath(); });
    paint(hd, '#2c1b40', [30, 2, 140, 180], { tex: all(folds([[58, 80, 50, 130, 56, 166], [142, 86, 152, 130, 146, 166], [112, 14, 106, 40, 100, 64]]), grain(500, '0,0,0', .2)), rim: '#c06bff', ra: .4, ly: .3 });
    voidFill(hoodHole(78, 30, 146), '#c06bff', .6);
    // porselen maske (insan yüzü değil, oyulmuş)
    const mask = P(p => { p.moveTo(78, 94); p.bezierCurveTo(78, 80, 122, 80, 122, 94); p.bezierCurveTo(122, 118, 112, 138, 100, 142); p.bezierCurveTo(88, 138, 78, 118, 78, 94); p.closePath(); });
    paint(mask, '#a6a0ac', [78, 80, 44, 62], { spec: .55, tex: grain(120, '0,0,0', .2), rim: '#c06bff', ra: .55, lo: .6 });
    for (const s of [-1, 1]) { const p2 = P(p => { p.moveTo(100 + s * 4, 98); p.quadraticCurveTo(100 + s * 12, 92, 100 + s * 19, 98); p.quadraticCurveTo(100 + s * 12, 103, 100 + s * 4, 98); p.closePath(); }); C.fillStyle = '#07050a'; C.fill(p2); eye(100 + s * 11.5, 98, '#c06bff', .8); }
    line([100, 84, 103, 96, 98, 108, 102, 120], 'rgba(10,6,12,.8)', 1); // çatlak
    line([90, 124, 110, 124], 'rgba(10,6,12,.75)', 1.4);
    for (const s of [-1, 1]) { glow(100 + s * 17, 118, 7, '#c06bff', .35); line([100 + s * 14, 110, 100 + s * 18, 120, 100 + s * 14, 128], 'rgba(226,190,255,.85)', 1); }
  };
  // 4 GÖLGE: atkı maskesi, tek göz, deri kayış zırh, omuz arkasında hançerler
  D.golge = t => {
    seed(44); backLight('#6fe8ff', .35);
    for (const s of [-1, 1]) { C.save(); C.translate(100 + s * 44, 120); C.rotate(s * -.55);
      paint(P(p => { p.moveTo(-3, -6); p.lineTo(-2, -48); p.lineTo(0, -54); p.lineTo(2, -48); p.lineTo(3, -6); p.closePath(); }), '#7a808c', [-3, -54, 6, 48], { spec: .7, rim: '#6fe8ff', ra: .6, line: 1 });
      paint(P(p => p.rect(-10, -7, 20, 4)), '#2a2d36', [-10, -7, 20, 4], { spec: .4, line: .8 }); paint(P(p => p.rect(-2.5, -3, 5, 18)), '#1c1820', [-2.5, -3, 5, 18], { tex: fur(10, 'rgba(0,0,0,.5)', 'rgba(255,255,255,.1)', 3, 0), line: .8 }); C.restore(); }
    paint(torso(.9), '#1f1d27', BB, { tex: grain(400, '0,0,0', .25), rim: '#6fe8ff', ra: .3 });
    // çapraz deri kayışlar
    for (const [a, b, c2, d2] of [[30, 160, 170, 240], [170, 160, 30, 240]]) paint(P(p => { p.moveTo(a, b - 5); p.lineTo(c2, d2 - 5); p.lineTo(c2, d2 + 5); p.lineTo(a, b + 5); p.closePath(); }), '#2e2620', [Math.min(a, c2), b - 5, 140, 90], { spec: .25, line: .9, sh: .2 });
    paint(ell(100, 200, 8, 8), '#4a4e58', [92, 192, 16, 16], { spec: .7 });
    // omuz deri plakaları
    for (const s of [-1, 1]) paint(P(p => { p.moveTo(100 + s * 30, 146); p.quadraticCurveTo(100 + s * 66, 140, 100 + s * 84, 168); p.quadraticCurveTo(100 + s * 70, 176, 100 + s * 50, 170); p.closePath(); }), '#2a2630', [s > 0 ? 130 : 16, 140, 54, 36], { spec: .3, tex: scratches(5, .3) });
    // kukuleta
    paint(hood(40, 42, 0), '#1b1922', [36, 36, 128, 144], { tex: all(folds([[62, 70, 54, 120, 60, 160], [138, 70, 146, 120, 140, 160]]), grain(400, '0,0,0', .25)), rim: '#6fe8ff', ra: .3 });
    voidFill(hoodHole(80, 28, 140), '#6fe8ff', .3);
    // sargı maske (alt yüz + burun)
    paint(P(p => { p.moveTo(72, 104); p.quadraticCurveTo(100, 96, 128, 104); p.lineTo(130, 140); p.quadraticCurveTo(100, 152, 70, 140); p.closePath(); }), '#3a3846', [70, 96, 60, 56], { tex: folds([[74, 112, 100, 106, 126, 112], [74, 122, 100, 116, 126, 122], [74, 132, 100, 126, 126, 132]], .55), sh: .3 });
    // atkı ucu
    paint(P(p => { p.moveTo(122, 138); p.bezierCurveTo(150, 150, 170, 170, 190, 206); p.lineTo(180, 210); p.bezierCurveTo(166, 184, 146, 166, 118, 150); p.closePath(); }), '#33303f', [118, 138, 72, 72], { tex: folds([[130, 148, 156, 164, 182, 204]], .4) });
    eye(87, 92, '#6fe8ff', 1, .12);
    // yara: öteki göz tarafında dikiş
    line([108, 82, 118, 100], 'rgba(10,8,12,.9)', 1.6); for (let i = 0; i < 4; i++) line([109 + i * 2.6, 86 + i * 4, 114 + i * 2.6, 84 + i * 4], 'rgba(160,30,40,.75)', .8);
  };
  // 5 BOZ: ayı kafatası miğfer, kürk post, savaş boyası, kemik pençe
  D.boz = t => {
    seed(55); backLight('#ff7a1a', .45);
    paint(torso(1), '#5a4434', BB, { tex: grain(300, '0,0,0', .25), rim: '#ff7a1a', ra: .4 });
    // deri göğüs + kan boyası
    for (const s of [-1, 1]) line([100 + s * 22, 160, 100 + s * 16, 210, 100 + s * 24, 250], 'rgba(150,26,20,.8)', 6, 1);
    // kürk post omuzlara
    const pelt = P(p => { p.moveTo(4, 236); p.bezierCurveTo(0, 190, 18, 150, 54, 134); p.bezierCurveTo(80, 124, 120, 124, 146, 134); p.bezierCurveTo(182, 150, 200, 190, 196, 236); p.bezierCurveTo(180, 214, 172, 200, 160, 196); p.bezierCurveTo(140, 168, 60, 168, 40, 196); p.bezierCurveTo(28, 200, 20, 214, 4, 236); p.closePath(); });
    paint(pelt, '#4a3426', [0, 124, 200, 112], { tex: fur(520, 'rgba(0,0,0,.45)', 'rgba(255,210,160,.18)', 11, 1.3), rim: '#ff7a1a', ra: .45 });
    // kemik pençe kolye
    for (let i = 0; i < 5; i++) { const x = 72 + i * 14, y = 176 + Math.abs(i - 2) * -4; paint(P(p => { p.moveTo(x - 3, y); p.quadraticCurveTo(x, y + 16, x + 5, y + 20); p.quadraticCurveTo(x + 3, y + 8, x + 3, y); p.closePath(); }), '#c9bea2', [x - 3, y, 8, 20], { spec: .5, line: .9 }); }
    curve(66, 172, 100, 188, 134, 172, 'rgba(40,26,18,.9)', 2);
    ao(100, 128, 40, 12, .7);
    // yüz: gölgede, yalnız sakal ve boya seçiliyor
    const face = P(p => { p.moveTo(70, 96); p.bezierCurveTo(70, 70, 130, 70, 130, 96); p.bezierCurveTo(132, 130, 116, 152, 100, 154); p.bezierCurveTo(84, 152, 68, 130, 70, 96); p.closePath(); });
    paint(face, '#2a1e18', [68, 70, 64, 84], { sh: .5, lo: .85, rim: '#ff7a1a', ra: .5 });
    paint(P(p => { p.moveTo(76, 120); p.bezierCurveTo(74, 150, 90, 168, 100, 172); p.bezierCurveTo(110, 168, 126, 150, 124, 120); p.quadraticCurveTo(100, 132, 76, 120); p.closePath(); }), '#24160f', [74, 120, 52, 52], { tex: fur(160, 'rgba(0,0,0,.5)', 'rgba(200,150,110,.18)', 8, 1.6), sh: .3 });
    for (const s of [-1, 1]) line([100 + s * 8, 90, 100 + s * 24, 116], 'rgba(160,28,20,.85)', 3.2, .6);
    eye(88, 100, '#ff7a1a', .95, .12); eye(112, 100, '#ff7a1a', .95, -.12);
    // ayı kafatası
    const skull = P(p => { p.moveTo(62, 100); p.bezierCurveTo(54, 56, 76, 30, 100, 30); p.bezierCurveTo(124, 30, 146, 56, 138, 100); p.bezierCurveTo(132, 84, 118, 78, 100, 78); p.bezierCurveTo(82, 78, 68, 84, 62, 100); p.closePath(); });
    paint(skull, '#b9ad90', [54, 30, 92, 70], { spec: .45, tex: all(scratches(10, .3), grain(250, '60,40,20', .25)), rim: '#ff7a1a', ra: .5 });
    for (const s of [-1, 1]) { C.fillStyle = '#0a0706'; C.fill(ell(100 + s * 19, 52, 8, 7, s * .3)); }
    paint(P(p => { p.moveTo(88, 66); p.quadraticCurveTo(100, 58, 112, 66); p.lineTo(110, 80); p.quadraticCurveTo(100, 84, 90, 80); p.closePath(); }), '#a69a7e', [88, 58, 24, 26], { line: 1 });
    for (const x of [96, 104]) { C.fillStyle = '#0a0706'; C.fill(ell(x, 70, 2.4, 2)); }
    for (const s of [-1, 1]) paint(P(p => { p.moveTo(100 + s * 14, 78); p.quadraticCurveTo(100 + s * 12, 92, 100 + s * 8, 100); p.quadraticCurveTo(100 + s * 8, 88, 100 + s * 6, 79); p.closePath(); }), '#ddd3ba', [100 + s * 6 - 8, 78, 16, 22], { spec: .5, line: .9 });
    for (const s of [-1, 1]) paint(ell(100 + s * 40, 42, 11, 9, s * .4), '#4a3426', [100 + s * 40 - 11, 33, 22, 18], { tex: fur(40, 'rgba(0,0,0,.45)', 'rgba(255,210,160,.15)', 5, 1.3) });
    line([80, 40, 86, 50, 82, 58], 'rgba(20,12,8,.7)', 1);
  };
  // 6 AKIM: fırtına şövalyesi, şimşek ibikli dar miğfer, mavi oymalı plaka
  D.akim = t => {
    seed(66); backLight('#8fd8ff', .45);
    paint(torso(.92), '#2a3142', BB, { tex: grain(300, '0,0,0', .25), rim: '#8fd8ff', ra: .35 });
    // göğüs plakası
    const cp = P(p => { p.moveTo(56, 252); p.bezierCurveTo(54, 196, 70, 160, 100, 154); p.bezierCurveTo(130, 160, 146, 196, 144, 252); p.closePath(); });
    paint(cp, '#3d4658', [54, 154, 92, 98], { spec: .6, tex: scratches(12, .28), rim: '#8fd8ff', ra: .45 });
    glow(100, 200, 30, '#8fd8ff', .45);
    line([100, 172, 92, 196, 104, 198, 96, 226], '#d8f4ff', 2.4); line([100, 172, 92, 196, 104, 198, 96, 226], 'rgba(143,216,255,.6)', 6, 2);
    for (const s of [-1, 1]) { paint(P(p => { p.moveTo(100 + s * 34, 150); p.bezierCurveTo(100 + s * 60, 138, 100 + s * 86, 150, 100 + s * 92, 178); p.quadraticCurveTo(100 + s * 70, 186, 100 + s * 48, 178); p.closePath(); }), '#465068', [s > 0 ? 134 : 8, 138, 58, 48], { spec: .6, tex: scratches(5), rim: s > 0 ? '#8fd8ff' : null }); rivets([[100 + s * 62, 160], [100 + s * 76, 166]]); }
    // omuzdan kopan şimşek
    C.save(); seed(Math.floor(t * 8) + 7); for (let k = 0; k < 2; k++) { const pts = [160, 150]; let x = 160, y = 150; for (let i = 0; i < 6; i++) { x += 4 + R() * 6; y -= 8 + R() * 8; pts.push(x + (R() - .5) * 8, y); } line(pts, 'rgba(143,216,255,.5)', 5, 2); line(pts, '#eafaff', 1.4); } C.restore(); seed(66);
    ao(100, 130, 34, 10, .75);
    const helm = P(p => { p.moveTo(70, 132); p.lineTo(66, 82); p.bezierCurveTo(66, 46, 134, 46, 134, 82); p.lineTo(130, 132); p.lineTo(112, 140); p.lineTo(88, 140); p.closePath(); });
    paint(helm, '#4a5468', [66, 46, 68, 94], { spec: .7, tex: all(scratches(10, .25), grain(200, '0,0,0', .18)), rim: '#8fd8ff', ra: .5 });
    // V vizör
    const vis = P(p => { p.moveTo(72, 88); p.lineTo(100, 104); p.lineTo(128, 88); p.lineTo(128, 96); p.lineTo(100, 112); p.lineTo(72, 96); p.closePath(); });
    C.fillStyle = '#05070a'; C.fill(vis); glow(100, 100, 40, '#8fd8ff', .35);
    eye(86, 96, '#8fd8ff', .9, .5); eye(114, 96, '#8fd8ff', .9, -.5);
    // şimşek ibiği
    paint(poly(96, 52, 110, 14, 106, 36, 120, 30, 102, 66), '#2a3142', [96, 14, 24, 52], { spec: .5, rim: '#8fd8ff', ra: .8 });
    for (const s of [-1, 1]) paint(poly(100 + s * 30, 70, 100 + s * 50, 52, 100 + s * 36, 80), '#3d4658', [100 + s * 30 - 20, 52, 40, 28], { spec: .5 });
  };
  // 7 BASTİON: ağır kale zırhı, ızgara vizör, önünde köz rünlü altıgen kalkan kenarı
  D.bastion = t => {
    seed(77); backLight('#ff8a2a', .45);
    paint(torso(1.04), '#3b3a3a', BB, { tex: grain(300, '0,0,0', .25) });
    const cp = P(p => { p.moveTo(52, 252); p.bezierCurveTo(50, 190, 66, 150, 100, 146); p.bezierCurveTo(134, 150, 150, 190, 148, 252); p.closePath(); });
    paint(cp, '#545050', [50, 146, 100, 106], { spec: .55, tex: all(scratches(14, .3), grain(250, '0,0,0', .2)) });
    for (let i = 0; i < 3; i++) curve(60, 186 + i * 20, 100, 178 + i * 20, 140, 186 + i * 20, 'rgba(0,0,0,.5)', 2.2);
    rivets([[66, 176], [134, 176], [62, 206], [138, 206]], '#7a6a50');
    paint(P(p => { p.moveTo(64, 146); p.quadraticCurveTo(100, 130, 136, 146); p.lineTo(132, 158); p.quadraticCurveTo(100, 144, 68, 158); p.closePath(); }), '#4a4442', [64, 130, 72, 28], { spec: .5 });
    // dev omuzluklar (yuvarlak, kalın)
    for (const s of [-1, 1]) { const sh = P(p => { p.moveTo(100 + s * 26, 146); p.bezierCurveTo(100 + s * 40, 116, 100 + s * 96, 120, 100 + s * 98, 168); p.bezierCurveTo(100 + s * 98, 184, 100 + s * 80, 190, 100 + s * 58, 182); p.bezierCurveTo(100 + s * 40, 176, 100 + s * 28, 166, 100 + s * 26, 146); p.closePath(); }); paint(sh, '#5a5048', [s > 0 ? 126 : 2, 118, 72, 72], { spec: .5, tex: all(scratches(10, .3), grain(200, '0,0,0', .2)), rim: s > 0 ? '#ff8a2a' : null, ra: .5 }); rivets([[100 + s * 50, 134], [100 + s * 72, 136], [100 + s * 88, 152], [100 + s * 90, 172]], '#7a6a50'); }
    // altıgen kalkan alt köşe
    const hx = (cx, cy, r) => P(p => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; p[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } p.closePath(); });
    paint(hx(150, 236, 46), '#4a4442', [104, 190, 92, 92], { spec: .6, tex: scratches(10, .3), rim: '#ff8a2a', ra: .5 });
    paint(hx(150, 236, 30), '#2a2624', [120, 206, 60, 60], { sh: .2 });
    glow(150, 236, 30, '#ff8a2a', .55); line([140, 226, 150, 246, 160, 226, 150, 234], '#ffd0a0', 2);
    ao(100, 132, 36, 10, .75);
    // kare miğfer
    const helm = P(p => { p.moveTo(68, 136); p.lineTo(66, 70); p.quadraticCurveTo(66, 50, 86, 48); p.lineTo(114, 48); p.quadraticCurveTo(134, 50, 134, 70); p.lineTo(132, 136); p.closePath(); });
    paint(helm, '#5e5650', [66, 48, 68, 88], { spec: .6, tex: all(scratches(14, .3), grain(250, '0,0,0', .2)), rim: '#ff8a2a', ra: .5 });
    // ızgara
    const gr = P(p => p.rect(76, 84, 48, 34));
    C.fillStyle = '#0a0706'; C.fill(gr); glow(100, 100, 30, '#ff8a2a', .35);
    eye(88, 97, '#ff8a2a', .9); eye(112, 97, '#ff8a2a', .9);
    for (let i = 0; i < 7; i++) paint(P(p => p.rect(77 + i * 7, 84, 3, 34)), '#4a443e', [77 + i * 7, 84, 3, 34], { spec: .5, line: .6, d: 1 });
    paint(P(p => p.rect(74, 82, 52, 5)), '#4a443e', [74, 82, 52, 5], { spec: .5, d: 2 }); paint(P(p => p.rect(74, 116, 52, 5)), '#4a443e', [74, 116, 52, 5], { spec: .5, d: 2 });
    rivets([[72, 60], [128, 60], [72, 128], [128, 128], [100, 56]], '#7a6a50');
  };
  // 8 MERHEM: veba hekimi gagalı deri maske, geniş şapka, yüksek yakalı palto, fener
  D.merhem = t => {
    seed(88); backLight('#5affc8', .35);
    paint(torso(.94), '#1e2422', BB, { tex: all(folds([[60, 170, 56, 210, 62, 250], [140, 170, 144, 210, 138, 250]]), grain(300, '0,0,0', .25)), rim: '#5affc8', ra: .25 });
    // palto yakası
    for (const s of [-1, 1]) paint(P(p => { p.moveTo(100, 160); p.lineTo(100 + s * 40, 120); p.lineTo(100 + s * 56, 150); p.lineTo(100 + s * 10, 200); p.closePath(); }), '#262e2c', [s > 0 ? 100 : 44, 120, 56, 80], { tex: grain(150, '0,0,0', .3), spec: .15 });
    for (const y of [190, 210, 230]) paint(ell(100, y, 3.5, 3.5), '#6a5a3a', [96, y - 4, 8, 8], { spec: .7, line: .8 });
    // fener
    C.save(); C.translate(160, 214); line([0, -30, 0, -12], '#2a2420', 2);
    glow(0, 6, 44, '#5affc8', .5);
    paint(P(p => p.rect(-10, -12, 20, 28)), '#2a2a26', [-10, -12, 20, 28], { spec: .5 });
    C.fillStyle = 'rgba(160,255,220,.85)'; C.fillRect(-7, -8, 14, 20); glow(0, 2, 14, '#e0fff4', .8);
    for (const x of [-4, 4]) { C.fillStyle = '#1a1a18'; C.fillRect(x - 1, -8, 2, 20); }
    C.restore();
    // gaga maske
    const beak = P(p => { p.moveTo(80, 104); p.bezierCurveTo(84, 96, 116, 96, 120, 104); p.bezierCurveTo(122, 118, 116, 128, 108, 136); p.bezierCurveTo(104, 152, 100, 168, 96, 182); p.bezierCurveTo(94, 168, 90, 148, 88, 136); p.bezierCurveTo(80, 128, 78, 118, 80, 104); p.closePath(); });
    paint(beak, '#4a3a2c', [78, 96, 44, 86], { spec: .3, tex: all(grain(260, '0,0,0', .3), scratches(6, .3)), lx: .35 });
    line([100, 130, 98, 180], 'rgba(0,0,0,.45)', 1.2); for (let i = 0; i < 4; i++) line([94 + i * .3, 140 + i * 10, 104 - i * 1.2, 142 + i * 10], 'rgba(20,14,10,.7)', 1);
    // cam gözler (pirinç çerçeve)
    for (const s of [-1, 1]) { const ex = 100 + s * 12, ey = 110; paint(ell(ex, ey, 9, 9), '#6a5a3a', [ex - 9, ey - 9, 18, 18], { spec: .8, line: 1 }); C.fillStyle = '#071410'; C.fill(ell(ex, ey, 6.5, 6.5)); glow(ex, ey, 18, '#5affc8', .6); C.fillStyle = 'rgba(90,255,200,.85)'; C.fill(ell(ex, ey, 4.5, 4.5)); C.fillStyle = 'rgba(255,255,255,.85)'; C.fill(ell(ex - 2, ey - 2, 1.4, 1.2)); }
    // geniş kenarlı şapka
    paint(P(p => { p.moveTo(28, 92); p.bezierCurveTo(40, 80, 160, 80, 172, 92); p.bezierCurveTo(164, 100, 36, 100, 28, 92); p.closePath(); }), '#1a1c1a', [28, 80, 144, 20], { spec: .2, tex: grain(200, '0,0,0', .3) });
    paint(P(p => { p.moveTo(66, 88); p.lineTo(70, 42); p.quadraticCurveTo(100, 34, 130, 42); p.lineTo(134, 88); p.quadraticCurveTo(100, 94, 66, 88); p.closePath(); }), '#202420', [66, 34, 68, 60], { spec: .15, tex: all(folds([[80, 46, 78, 66, 82, 86]], .4), grain(200, '0,0,0', .3)), rim: '#5affc8', ra: .3 });
    paint(P(p => { p.moveTo(67, 76); p.quadraticCurveTo(100, 70, 133, 76); p.lineTo(134, 86); p.quadraticCurveTo(100, 80, 66, 86); p.closePath(); }), '#3a2a1e', [66, 70, 68, 16], { spec: .3 });
  };
  // 9 KUYRUKLU: düşen yıldız hacısı; meteor demirinden yıldız taç, yıldız serpintili pelerin, omuzda yanan kuyrukluyıldız
  D.kuyruklu = t => {
    seed(99); backLight('#ffc94a', .5);
    // kuyrukluyıldız izi (arka)
    C.save(); const tr = C.createLinearGradient(30, 20, 150, 150); tr.addColorStop(0, 'rgba(255,201,74,0)'); tr.addColorStop(1, 'rgba(255,201,74,.5)'); C.filter = 'blur(3px)'; C.strokeStyle = tr; C.lineWidth = 10; C.lineCap = 'round'; C.beginPath(); C.moveTo(196, 4); C.quadraticCurveTo(176, 70, 158, 116); C.stroke(); C.restore();
    paint(torso(.94), '#1e2032', BB, { tex: all(folds([[46, 170, 54, 210, 48, 250], [154, 170, 146, 210, 152, 250]]), grain(300, '0,0,0', .25)), rim: '#ffc94a', ra: .3 });
    for (let i = 0; i < 40; i++) { const x = 10 + R() * 180, y = 160 + R() * 90; C.fillStyle = `rgba(255,230,170,${.3 + R() * .5})`; C.fillRect(x, y, 1.2, 1.2); }
    // meteor demiri omuz plakası (tek, sağ)
    paint(P(p => { p.moveTo(128, 150); p.bezierCurveTo(150, 136, 182, 146, 192, 176); p.quadraticCurveTo(170, 186, 146, 178); p.closePath(); }), '#3e3a3a', [128, 136, 64, 50], { spec: .5, tex: all(scratches(10, .35), grain(200, '255,170,60', .12)), rim: '#ffc94a', ra: .35 });
    // yanan kuyrukluyıldız (omuzda)
    glow(158, 116, 30, '#ffc94a', .6); paint(ell(158, 116, 6.5, 6), '#4a3220', [151, 110, 14, 12], { rim: '#ffd88a', ra: .9, line: 1, d: 1.5 }); glow(158, 116, 9, '#fff2c0', .8);
    // kukuleta
    paint(hood(38, 44, 4), '#22263a', [34, 34, 132, 146], { tex: all(folds([[62, 70, 54, 120, 60, 160], [138, 70, 146, 120, 140, 160]]), grain(400, '0,0,0', .22)), rim: '#ffc94a', ra: .35 });
    voidFill(hoodHole(80, 29, 142), '#ffc94a', .55);
    eye(88, 104, '#ffc94a', 1, .08); eye(112, 104, '#ffc94a', 1, -.08);
    // yıldız taç: meteor demiri sivri uçlar, kukuletanın üstünde
    paint(P(p => { p.moveTo(62, 64); p.quadraticCurveTo(100, 50, 138, 64); p.lineTo(136, 72); p.quadraticCurveTo(100, 60, 64, 72); p.closePath(); }), '#4a4038', [62, 50, 76, 22], { spec: .5, tex: scratches(6, .3) });
    for (let i = 0; i < 5; i++) { const x = 70 + i * 15, hgt = i === 2 ? 30 : i % 2 ? 18 : 22; paint(poly(x - 4, 64 - (i === 2 ? 4 : 2), x, 64 - hgt - (i === 2 ? 8 : 0), x + 4, 64 - (i === 2 ? 4 : 2)), '#4a4038', [x - 4, 30, 8, 36], { spec: .55, rim: '#ffc94a', ra: .6, line: 1, d: 2 }); }
    glow(100, 26, 12, '#ffc94a', .8); C.fillStyle = '#fff2c0'; C.fill(ell(100, 26, 2, 2));
  };
  // 10 YANKI: çan maskeli keşiş; dökme demir çan maske, zincirli çan, tespih, ses halkaları
  D.yanki = t => {
    seed(110); backLight('#e0508f', .4);
    for (let i = 0; i < 3; i++) { C.save(); C.globalAlpha = .35 - i * .1; C.strokeStyle = '#e0508f'; C.lineWidth = 2; C.filter = 'blur(1px)'; C.beginPath(); C.arc(100, 100, 66 + i * 14, -.9, .9); C.stroke(); C.beginPath(); C.arc(100, 100, 66 + i * 14, Math.PI - .9, Math.PI + .9); C.stroke(); C.restore(); }
    paint(torso(.92), '#2a2026', BB, { tex: all(folds([[52, 170, 60, 210, 54, 250], [148, 170, 140, 210, 146, 250]]), grain(300, '0,0,0', .25)), rim: '#e0508f', ra: .3 });
    // tespih
    for (let i = 0; i < 13; i++) { const a = .3 + i / 12 * (Math.PI - .6), x = 100 + Math.cos(a) * 46, y = 150 + Math.sin(a) * 50; paint(ell(x, y, 3.6, 3.6), '#5a4a3e', [x - 4, y - 4, 8, 8], { spec: .7, line: .8, d: 1 }); }
    // zincirli küçük çan
    C.save(); C.translate(100, 214); paint(P(p => { p.moveTo(-12, 10); p.bezierCurveTo(-12, -10, 12, -10, 12, 10); p.lineTo(15, 14); p.lineTo(-15, 14); p.closePath(); }), '#6a5a40', [-15, -10, 30, 24], { spec: .7, tex: scratches(4, .3), rim: '#e0508f', ra: .5 }); C.restore();
    paint(hood(42, 40, 0), '#2e2228', [40, 38, 120, 142], { tex: all(folds([[66, 70, 58, 120, 64, 160], [134, 70, 142, 120, 136, 160]]), grain(400, '0,0,0', .22)), rim: '#e0508f', ra: .3 });
    voidFill(hoodHole(78, 28, 140), '#e0508f', .3);
    // çan maske
    const bell = P(p => { p.moveTo(76, 138); p.bezierCurveTo(78, 116, 80, 86, 100, 80); p.bezierCurveTo(120, 86, 122, 116, 124, 138); p.quadraticCurveTo(128, 142, 126, 146); p.lineTo(74, 146); p.quadraticCurveTo(72, 142, 76, 138); p.closePath(); });
    paint(bell, '#4a4440', [72, 80, 56, 66], { spec: .65, tex: all(scratches(10, .3), grain(200, '40,60,50', .25)), rim: '#e0508f', ra: .5 });
    C.fillStyle = '#060406'; C.fillRect(82, 108, 36, 3.2); glow(100, 110, 26, '#e0508f', .45); eye(91, 109.5, '#ff7ab0', .7); eye(109, 109.5, '#ff7ab0', .7);
    for (let i = 0; i < 5; i++) line([80 + i * 10, 132, 80 + i * 10, 140], 'rgba(0,0,0,.45)', 1);
  };
  // 11 GELGİT: boğulmuş muhafız; ıslak kukuleta, mercan-midye maske, yosun, mızrak uçları
  D.gelgit = t => {
    seed(121); backLight('#3fe0d0', .4);
    C.save(); C.translate(170, 40); C.rotate(.12); paint(P(p => p.rect(-3, 0, 6, 220)), '#2a3a38', [-3, 0, 6, 220], { tex: grain(80, '0,0,0', .3) });
    for (const dx of [-12, 0, 12]) paint(poly(dx - 3, 6, dx, -22 - (dx ? 0 : 8), dx + 3, 6), '#5a706c', [dx - 3, -30, 6, 36], { spec: .7, rim: '#3fe0d0', ra: .6, d: 1.5 }); paint(P(p => p.rect(-15, 4, 30, 5)), '#3a4a46', [-15, 4, 30, 5], { spec: .5, d: 2 }); C.restore();
    paint(torso(.94), '#18302e', BB, { tex: all(folds([[48, 170, 56, 210, 50, 250], [152, 170, 144, 210, 150, 250]]), grain(300, '0,0,0', .25)), rim: '#3fe0d0', ra: .35, spec: .25 });
    // yosun şeritleri
    for (let i = 0; i < 9; i++) { const x = 40 + i * 15; curve(x, 150 + (i % 3) * 6, x + 6, 190, x - 2, 230 + (i % 2) * 14, 'rgba(30,70,40,.9)', 3.5); }
    paint(hood(40, 44, 2), '#1c3a38', [34, 36, 132, 144], { tex: all(folds([[60, 70, 52, 120, 58, 160], [140, 70, 148, 120, 142, 160]]), grain(400, '0,0,0', .22)), rim: '#3fe0d0', ra: .35, spec: .35 });
    // damlalar
    for (let i = 0; i < 7; i++) { const x = 46 + R() * 108, y = 120 + R() * 50; paint(ell(x, y, 1.6, 2.4), '#8ef0e8', [x - 2, y - 3, 4, 5], { line: 0, spec: .8, d: .5 }); }
    voidFill(hoodHole(80, 29, 142), '#3fe0d0', .4);
    // mercan-midye maske (alt yüz)
    paint(P(p => { p.moveTo(74, 112); p.quadraticCurveTo(100, 104, 126, 112); p.lineTo(126, 138); p.quadraticCurveTo(100, 150, 74, 138); p.closePath(); }), '#3a4a44', [74, 104, 52, 46], { tex: grain(300, '0,0,0', .35), sh: .3 });
    for (const [x, y, r] of [[82, 122, 5], [96, 130, 6], [114, 124, 5], [104, 116, 4], [120, 136, 4], [88, 138, 4]]) { paint(P(p => { p.moveTo(x - r, y + r * .6); p.quadraticCurveTo(x, y - r * 1.4, x + r, y + r * .6); p.closePath(); }), '#9a948a', [x - r, y - r, 2 * r, 2 * r], { spec: .4, line: .8, d: 1 }); C.fillStyle = '#0a0a0a'; C.fill(ell(x, y, r * .3, r * .2)); }
    eye(88, 98, '#3fe0d0', .95, .1); eye(112, 98, '#3fe0d0', .95, -.1);
  };
  // 12 ÇARK: saatçi; deri başlık, pirinç gözlük-maske (tek lens yanıyor), dişli omuzluk, mekanik kol
  D.cark = t => {
    seed(132); backLight('#ffb347', .4);
    paint(torso(.95), '#3a2c22', BB, { tex: grain(300, '0,0,0', .28) });
    // deri önlük kayışları + aletler
    paint(P(p => { p.moveTo(62, 252); p.lineTo(66, 168); p.quadraticCurveTo(100, 160, 134, 168); p.lineTo(138, 252); p.closePath(); }), '#4a3424', [62, 160, 76, 92], { spec: .2, tex: all(scratches(8, .3), grain(200, '0,0,0', .3)) });
    for (const [x, h] of [[80, 26], [92, 20], [106, 30]]) { paint(P(p => p.rect(x - 2, 200 - h, 4, h)), '#7a7a7e', [x - 2, 200 - h, 4, h], { spec: .7, line: .7, d: 1 }); }
    paint(P(p => p.rect(70, 196, 60, 14)), '#2e2018', [70, 196, 60, 14], { line: 1 });
    // dişli omuzluk
    const gear = (cx, cy, r, n) => P(p => { for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, rr = i % 2 ? r : r * .84; p[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } p.closePath(); });
    const gr = t * .6;
    C.save(); C.translate(160, 164); C.rotate(gr); paint(gear(0, 0, 34, 12), '#8a6a3a', [-34, -34, 68, 68], { spec: .7, tex: scratches(10, .3), rim: '#ffb347', ra: .5 }); C.fillStyle = '#1a1410'; C.fill(ell(0, 0, 10, 10)); C.restore();
    C.save(); C.translate(40, 166); C.rotate(-gr * 1.4); paint(gear(0, 0, 24, 9), '#6a5030', [-24, -24, 48, 48], { spec: .6, tex: scratches(6, .3) }); C.fillStyle = '#1a1410'; C.fill(ell(0, 0, 7, 7)); C.restore();
    ao(100, 132, 34, 10, .7);
    // deri başlık
    const cap = P(p => { p.moveTo(64, 136); p.bezierCurveTo(56, 90, 66, 48, 100, 46); p.bezierCurveTo(134, 48, 144, 90, 136, 136); p.quadraticCurveTo(100, 146, 64, 136); p.closePath(); });
    paint(cap, '#3e2c20', [56, 46, 88, 100], { spec: .25, tex: all(scratches(10, .3), grain(300, '0,0,0', .3)), rim: '#ffb347', ra: .4 });
    line([100, 48, 100, 80], 'rgba(0,0,0,.5)', 1.4); for (let i = 0; i < 6; i++) line([97, 52 + i * 5, 103, 54 + i * 5], 'rgba(200,170,120,.4)', .8);
    // alt yüz: deri maske + solunum filtresi
    paint(P(p => { p.moveTo(72, 112); p.quadraticCurveTo(100, 106, 128, 112); p.lineTo(126, 136); p.quadraticCurveTo(100, 146, 74, 136); p.closePath(); }), '#2a1e16', [72, 106, 56, 40], { sh: .3 });
    paint(ell(100, 128, 10, 9), '#5a5a5e', [90, 119, 20, 18], { spec: .7, line: 1 }); for (let i = -1; i <= 1; i++) line([94, 128 + i * 3.5, 106, 128 + i * 3.5], 'rgba(0,0,0,.6)', 1.2);
    // gözlük
    paint(P(p => p.rect(66, 88, 68, 8)), '#3a2a1e', [66, 88, 68, 8], { d: 2 });
    for (const [s, on] of [[-1, true], [1, false]]) { const ex = 100 + s * 15, ey = 96; paint(ell(ex, ey, 12, 12), '#8a6a3a', [ex - 12, ey - 12, 24, 24], { spec: .8, tex: scratches(3, .3) }); C.fillStyle = on ? '#2a1608' : '#0e0c0a'; C.fill(ell(ex, ey, 8.5, 8.5)); if (on) { glow(ex, ey, 22, '#ffb347', .7); C.fillStyle = 'rgba(255,190,90,.9)'; C.fill(ell(ex, ey, 6, 6)); C.fillStyle = '#fff4d8'; C.fill(ell(ex, ey, 2.4, 2.4)); } else { C.fillStyle = 'rgba(255,255,255,.18)'; C.fill(ell(ex - 3, ey - 3, 3, 2)); line([ex - 6, ey + 4, ex + 5, ey - 6], 'rgba(255,255,255,.25)', .8); } }
    for (const s of [-1, 1]) rivets([[100 + s * 26, 88], [100 + s * 26, 104]], '#8a6a3a');
  };
  // 13 KÜTLE: boşluk kukuletası; içinde yıldızlar, iki mor göz; omuz üstünde kütleçekim küresi ve bükülen ışık halkası
  D.kutle = t => {
    seed(143); backLight('#9a8cff', .4);
    paint(torso(.94), '#1c1c2c', BB, { tex: all(folds([[50, 170, 58, 210, 52, 250], [150, 170, 142, 210, 148, 250]]), grain(300, '0,0,0', .25)), rim: '#9a8cff', ra: .35 });
    // yerçekimi halkaları kumaşa çöküyor
    for (let i = 0; i < 3; i++) { C.save(); C.globalAlpha = .25; C.strokeStyle = '#9a8cff'; C.lineWidth = 1.2; C.beginPath(); C.ellipse(100, 210, 40 + i * 18, 10 + i * 4, 0, 0, TAU); C.stroke(); C.restore(); }
    paint(hood(36, 44, 6), '#1e1c30', [34, 32, 132, 148], { tex: all(folds([[60, 70, 52, 120, 58, 160], [140, 70, 148, 120, 142, 160]]), grain(400, '0,0,0', .22)), rim: '#9a8cff', ra: .4 });
    const hole = hoodHole(78, 30, 144);
    voidFill(hole, '#9a8cff', .7);
    C.save(); C.clip(hole); for (let i = 0; i < 40; i++) { const x = 70 + R() * 60, y = 74 + R() * 70; C.fillStyle = `rgba(220,215,255,${.25 + R() * .6})`; C.fillRect(x, y, R() < .2 ? 1.6 : 1, R() < .2 ? 1.6 : 1); } C.restore();
    eye(88, 104, '#b8acff', .95, .05); eye(112, 104, '#b8acff', .95, -.05);
    // kara küre + mercek halkası
    const ox = 158, oy = 70;
    glow(ox, oy, 46, '#9a8cff', .45);
    C.save(); C.translate(ox, oy); C.rotate(-.35); C.strokeStyle = 'rgba(210,200,255,.85)'; C.lineWidth = 2.2; C.filter = 'blur(.6px)'; C.beginPath(); C.ellipse(0, 0, 30, 8, 0, Math.PI, TAU); C.stroke(); C.restore();
    C.fillStyle = '#020104'; C.fill(ell(ox, oy, 15, 15)); C.save(); C.strokeStyle = 'rgba(200,190,255,.9)'; C.lineWidth = 1.5; C.filter = 'blur(.8px)'; C.beginPath(); C.arc(ox, oy, 15.5, 0, TAU); C.stroke(); C.restore();
    C.save(); C.translate(ox, oy); C.rotate(-.35); C.strokeStyle = 'rgba(230,224,255,.95)'; C.lineWidth = 2.2; C.beginPath(); C.ellipse(0, 0, 30, 8, 0, 0, Math.PI); C.stroke(); C.restore();
    // omuzdaki ağır yaka (kütle demiri)
    paint(P(p => { p.moveTo(56, 150); p.quadraticCurveTo(100, 136, 144, 150); p.lineTo(150, 166); p.quadraticCurveTo(100, 150, 50, 166); p.closePath(); }), '#33324a', [50, 136, 100, 30], { spec: .5, tex: scratches(8, .3), rim: '#9a8cff', ra: .5 });
    paint(ell(100, 156, 7, 7), '#0a0812', [93, 149, 14, 14], { spec: .6 }); glow(100, 156, 10, '#9a8cff', .6);
  };

  const IDS = ['savasci', 'okcu', 'buyucu', 'akim', 'bastion', 'golge', 'merhem', 'kuyruklu', 'yanki', 'gelgit', 'cark', 'boz', 'kutle'];
  const NAMES = { savasci: 'Savaşçı', okcu: 'Okçu', buyucu: 'Büyücü', akim: 'Akım', bastion: 'Bastion', golge: 'Gölge', merhem: 'Merhem', kuyruklu: 'Kuyruklu', yanki: 'Yankı', gelgit: 'Gelgit', cark: 'Çark', boz: 'Boz', kutle: 'Kütle' };
  const COLORS = { savasci: '#ff7a1a', okcu: '#8dff5a', buyucu: '#c06bff', akim: '#8fd8ff', bastion: '#ff8a2a', golge: '#6fe8ff', merhem: '#5affc8', kuyruklu: '#ffc94a', yanki: '#e0508f', gelgit: '#3fe0d0', cark: '#ffb347', boz: '#ff7a1a', kutle: '#9a8cff' };
  function portrait(c, id, t = 0) { C = c; c.save(); D[id](t); c.restore(); C = null; }
  const cache = {};
  function cached(c, id, k = 2) {
    const key = id + '@' + k; let o = cache[key];
    if (!o) { o = cache[key] = document.createElement('canvas'); o.width = 200 * k; o.height = 250 * k; const g = o.getContext('2d'); g.scale(k, k); portrait(g, id, 0); }
    c.drawImage(o, 0, 0, 200, 250);
  }
  return { portrait, cached, IDS, NAMES, COLORS, shade };
})();
