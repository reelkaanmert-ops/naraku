// Sınırsız zindan zemini. Zemin 480 birimlik parçalar hâlinde, oyuncu yaklaştıkça üretilir.
// ZEMIN(tohum): ground(c, x, y, w, h) zemini çizer, props(x, y, w, h) ayakta duran süsleri verir (figürlerle derinlik sırasına girer). Hiçbiri yolu kapatmaz.
window.ZEMIN = seed => {
  const CS = 480, TS = 48, Q = 1.25, TAU = Math.PI * 2, F = Math.floor;
  const h = (x, y, k) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(k + seed, 2147483629); n = Math.imul(n ^ (n >>> 13), 1274126177); n = Math.imul(n ^ (n >>> 16), 2246822519); return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };
  const noise = (x, y) => { const a = F(x), b = F(y), s = t => t * t * (3 - 2 * t), u = s(x - a), v = s(y - b); return (h(a, b, 1) * (1 - u) + h(a + 1, b, 1) * u) * (1 - v) + (h(a, b + 1, 1) * (1 - u) + h(a + 1, b + 1, 1) * u) * v; };
  const STONE = [74, 66, 58], MOSS = [58, 72, 54], BLOOD = [84, 54, 50], COLD = [58, 64, 78];
  const tone = (x, y) => { const n = noise(x / 900, y / 900), m = noise(x / 1100 + 50, y / 1100 - 30), c = STONE.slice(), mix = (b, k) => { k = Math.max(0, Math.min(1, k)); for (let i = 0; i < 3; i++) c[i] += (b[i] - c[i]) * k; }; mix(MOSS, (.36 - n) * 5); mix(BLOOD, (n - .64) * 5); mix(COLD, (m - .66) * 5); return c; };
  const E = (c, x, y, rx, ry, f, a = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
  const BIG = {
    hali(c, r) { // yıpranmış halı
      c.rotate((r(1) - .5) * .5); const w = 74, l = 150; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-w + 3, -l + 5, w * 2, l * 2); c.fillStyle = '#4e1c1e'; c.fillRect(-w, -l, w * 2, l * 2); c.strokeStyle = '#8a6a3a'; c.lineWidth = 4; c.strokeRect(-w + 9, -l + 9, w * 2 - 18, l * 2 - 18);
      c.lineWidth = 2; for (const y of [-80, 0, 80]) { c.beginPath(); c.moveTo(0, y - 30); c.lineTo(28, y); c.lineTo(0, y + 30); c.lineTo(-28, y); c.closePath(); c.stroke(); }
      for (let i = 0; i < 6; i++) E(c, (r(i + 5) - .5) * w * 1.7, (r(i + 15) - .5) * l * 1.8, 7 + r(i + 25) * 12, 4 + r(i + 35) * 8, 'rgba(30,22,20,.55)', r(i) * 3);
    },
    halka(c) { // taşa oyulmuş büyü halkası
      c.scale(1, .72); for (const [q, w] of [[112, 6], [92, 2.5], [44, 3]]) { c.lineWidth = w; c.strokeStyle = 'rgba(12,9,8,.6)'; c.beginPath(); c.arc(0, 0, q, 0, TAU); c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(200,150,90,.22)'; c.beginPath(); c.arc(0, 2, q + 2, 0, TAU); c.stroke(); }
      c.lineWidth = 2.5; c.strokeStyle = 'rgba(12,9,8,.55)'; c.beginPath(); for (let i = 0; i <= 5; i++) { const a = i * TAU * 2 / 5 - 1.57; c.lineTo(Math.cos(a) * 92, Math.sin(a) * 92); } c.stroke();
      for (let i = 0; i < 10; i++) { const a = i * TAU / 10; c.fillStyle = 'rgba(210,90,50,.32)'; c.beginPath(); c.arc(Math.cos(a) * 102, Math.sin(a) * 102, 3.4, 0, TAU); c.fill(); }
    },
    kemik(c, r) { E(c, 0, 0, 80, 44, 'rgba(0,0,0,.28)'); for (let i = 0; i < 20; i++) { const x = (r(i + 3) - .5) * 125, y = (r(i + 23) - .5) * 62, a = r(i + 43) * 3; c.strokeStyle = '#1a1512'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 9); c.stroke(); c.strokeStyle = '#a89c80'; c.lineWidth = 3.4; c.stroke(); } for (let i = 0; i < 4; i++) skull(c, (r(i + 60) - .5) * 90, (r(i + 70) - .5) * 40, 1.2); },
    izgara(c) { c.fillStyle = '#0a0807'; c.fillRect(-62, -44, 124, 88); c.strokeStyle = '#4d4a4c'; c.lineWidth = 6; c.strokeRect(-62, -44, 124, 88); for (let x = -46; x <= 46; x += 18) { c.beginPath(); c.moveTo(x, -42); c.lineTo(x, 42); c.stroke(); } c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1.2; for (let x = -48; x <= 46; x += 18) { c.beginPath(); c.moveTo(x, -42); c.lineTo(x, 42); c.stroke(); } },
    mezar(c, r) { for (let i = 0; i < 3; i++) { const x = (i - 1) * 74; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - 24, -48, 54, 104); c.fillStyle = '#57504a'; c.fillRect(x - 27, -52, 54, 104); c.strokeStyle = '#17120f'; c.lineWidth = 3; c.strokeRect(x - 27, -52, 54, 104); c.strokeStyle = 'rgba(20,15,12,.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, -36); c.lineTo(x, 22); c.moveTo(x - 13, -18); c.lineTo(x + 13, -18); c.stroke(); if (r(i) < .4) { c.lineWidth = 2; c.beginPath(); c.moveTo(x - 27, 10); c.lineTo(x - 4, 20); c.lineTo(x + 6, 12); c.lineTo(x + 27, 30); c.stroke(); } } },
  };
  function skull(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); E(c, 0, 0, 7, 6.4, '#1a1512'); E(c, 0, -.4, 5.8, 5.2, '#b9ad90'); c.fillStyle = '#b9ad90'; c.fillRect(-3, 3, 6, 4); E(c, -2.3, 0, 1.6, 1.8, '#1a1512'); E(c, 2.3, 0, 1.6, 1.8, '#1a1512'); c.restore(); }
  function make(cx, cy) {
    const cv = document.createElement('canvas'); cv.width = cv.height = CS * Q; const c = cv.getContext('2d'), X = cx * CS, Y = cy * CS; c.scale(Q, Q); c.fillStyle = '#1d1814'; c.fillRect(0, 0, CS, CS);
    for (let j = 0; j < 10; j++) for (let i = -1; i < 11; i++) {
      const gx = cx * 10 + i, gy = cy * 10 + j, x = i * TS + (gy & 1 ? TS / 2 : 0), y = j * TS, v = 1 + (h(gx, gy, 2) - .5) * .2, t = tone(gx * TS, gy * TS), q = h(gx, gy, 3);
      c.fillStyle = `rgb(${t.map(n => n * v | 0)})`; c.fillRect(x + 1, y + 1, TS - 2, TS - 2); c.fillStyle = 'rgba(255,240,210,.05)'; c.fillRect(x + 1, y + 1, TS - 2, 3); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x + 1, y + TS - 4, TS - 2, 3);
      const a = x + 8 + h(gx, gy, 4) * 28, b = y + 5 + h(gx, gy, 5) * 14, z = h(gx, gy, 6);
      if (q < .11) { c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(a, b); c.lineTo(a + z * 14 - 7, b + 12); c.lineTo(a + z * 20 - 12, b + 25); c.stroke(); }
      else if (q < .145) for (let k = 0; k < 4; k++) E(c, a + h(gx, k, 7 + gy) * 14, b + h(gy, k, 8 + gx) * 14, 2 + z * 2, 1.6 + z, '#6b6156');
      else if (q < .165) E(c, a, b + 8, 3, 2, '#d8cfb4');
      if (t[1] > t[0] && q > .7) for (let k = 0; k < 5; k++) E(c, a + (h(gx, k, 9 + gy) - .5) * 26, b + 8 + (h(gy, k, 10 + gx) - .5) * 20, 3 + z * 5, 2 + z * 3, 'rgba(78,104,58,.5)');
    }
    // parçanın kenarına taşmayan süsler
    const r = k => h(cx, cy, 100 + k), K = Object.keys(BIG);
    if ((cx || cy) && r(0) < .6) { c.save(); c.translate(165 + r(1) * 150, 165 + r(2) * 150); BIG[K[r(3) * K.length | 0]](c, k => r(10 + k)); c.restore(); }
    for (let i = 0; i < 3; i++) { const x = 40 + r(200 + i) * 400, y = 40 + r(210 + i) * 400, z = r(220 + i); if (z < .3) skull(c, x, y, 1.1); else if (z < .55) { for (let k = 0; k < 5; k++) E(c, x + (r(230 + i * 9 + k) - .5) * 44, y + (r(260 + i * 9 + k) - .5) * 26, 4 + r(290 + k) * 12, 3 + r(300 + k) * 7, 'rgba(70,12,14,.42)'); } }
    return cv;
  }
  const cache = new Map();
  function chunk(cx, cy) { const k = cx + ',' + cy; let v = cache.get(k); if (v) { cache.delete(k); cache.set(k, v); return v; } v = make(cx, cy); cache.set(k, v); if (cache.size > 26) cache.delete(cache.keys().next().value); return v; }
  // ayakta duran süsler: 240 birimlik karelerde en çok bir tane
  let glow = null;
  function light(c, x, y, r) {
    if (!glow) { glow = document.createElement('canvas'); glow.width = glow.height = 128; const g = glow.getContext('2d'), q = g.createRadialGradient(64, 64, 2, 64, 64, 64); q.addColorStop(0, 'rgba(255,170,70,.34)'); q.addColorStop(1, 'rgba(255,140,50,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
    c.drawImage(glow, x - r, y - r, r * 2, r * 2);
  }
  const each = (x, y, w, H, f) => { for (let j = F((y - 60) / 240); j <= F((y + H + 90) / 240); j++) for (let i = F((x - 60) / 240); i <= F((x + w + 60) / 240); i++) { if (!i && !j) continue; const k = h(i, j, 20); if (k < .5) f(i * 240 + 40 + h(i, j, 21) * 160, j * 240 + 40 + h(i, j, 22) * 160, k); } };
  function brazier(c, x, y, t) {
    const fl = .8 + .2 * Math.sin(t * 9 + x) * Math.sin(t * 13 + y); E(c, x, y + 1, 15, 5, 'rgba(0,0,0,.4)');
    c.strokeStyle = '#17120f'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x, y - 18); c.lineTo(x + 10, y); c.moveTo(x, y); c.lineTo(x, y - 20); c.stroke(); c.strokeStyle = '#5d5a60'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#17120f'; c.beginPath(); c.moveTo(x - 15, y - 31); c.lineTo(x + 15, y - 31); c.lineTo(x + 9, y - 17); c.lineTo(x - 9, y - 17); c.fill(); c.fillStyle = '#4a474d'; c.beginPath(); c.moveTo(x - 12, y - 29); c.lineTo(x + 12, y - 29); c.lineTo(x + 7, y - 19); c.lineTo(x - 7, y - 19); c.fill();
    E(c, x, y - 38, 8 * fl, 13 * fl, '#e8702a'); E(c, x + 1, y - 35, 5, 9 * fl, '#ffb347'); E(c, x, y - 33, 2.6, 5, '#fff2b0');
  }
  function column(c, x, y, k) {
    const H = 26 + (k * 200 % 1) * 34; E(c, x, y + 2, 25, 9, 'rgba(0,0,0,.42)'); c.fillStyle = '#17120f'; c.fillRect(x - 21, y - 9, 42, 12); c.fillStyle = '#6a6158'; c.fillRect(x - 19, y - 8, 38, 9);
    c.beginPath(); c.moveTo(x - 15, y - 6); c.lineTo(x - 15, y - H); c.lineTo(x - 6, y - H - 8); c.lineTo(x + 2, y - H + 2); c.lineTo(x + 9, y - H - 5); c.lineTo(x + 15, y - H + 4); c.lineTo(x + 15, y - 6); c.closePath(); c.fillStyle = '#70675d'; c.fill(); c.strokeStyle = '#17120f'; c.lineWidth = 2.6; c.lineJoin = 'round'; c.stroke();
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x + 5, y - H + 6, 9, H - 13); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.6; for (const q of [-8, -1]) { c.beginPath(); c.moveTo(x + q, y - H + 5); c.lineTo(x + q, y - 9); c.stroke(); }
    E(c, x + 26, y + 4, 6, 4, '#5d554c'); E(c, x - 27, y + 5, 4, 3, '#5d554c');
  }
  return {
    ground(c, x, y, w, H, t) {
      for (let j = F(y / CS); j <= F((y + H) / CS); j++) for (let i = F(x / CS); i <= F((x + w) / CS); i++) c.drawImage(chunk(i, j), i * CS, j * CS, CS + .6, CS + .6);
      each(x, y, w, H, (px, py, k) => { if (k < .3) light(c, px, py - 20, 125 * (.86 + .14 * Math.sin(t * 9 + px) * Math.sin(t * 13 + py))); });
    },
    // hareket yönündeki komşu parçayı önceden hazırlar; karede en çok bir tane
    ahead(x, y, w, H, vx, vy) { const i = F((x + (vx > 0 ? w + 160 : vx < 0 ? -160 : w / 2)) / CS), j = F((y + (vy > 0 ? H + 160 : vy < 0 ? -160 : H / 2)) / CS); for (const [a, b] of [[i, F((y + H / 2) / CS)], [F((x + w / 2) / CS), j], [i, j]]) if (!cache.has(a + ',' + b)) { chunk(a, b); return; } },
    props(x, y, w, H, t) { const o = []; each(x, y, w, H, (px, py, k) => o.push({ y: py, prop: 1, body: c => k < .3 ? brazier(c, px, py, t) : column(c, px, py, k) })); return o; },
  };
};
