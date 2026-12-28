// 8 bit zindan zemini. ZEMIN8(tohum), js/zemin.js ile aynı kapı: ground, ahead, props. px.js ve art.js'ten sonra yüklenir.
// Dünya biriminden oyun pikseline geçişi tuvalin dönüşümünden okur. Zemin parça parça, dört ışık tonunda bir kez üretilir; karede yalnız hazır parçalar basılır.
window.ZEMIN8 = seed => {
  const { ID, DK, PAL, bay, buf, on, px, rect, line, poly, ell, put, outline } = PX, F = Math.floor, R = Math.round, TS = 28, TH = 18, CW = TS * 8, CH_ = TH * 12;
  const h = (x, y, k) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(k + seed, 2147483629); n = Math.imul(n ^ (n >>> 13), 1274126177); n = Math.imul(n ^ (n >>> 16), 2246822519); return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };
  const noise = (x, y, q) => { const a = F(x), b = F(y), s = t => t * t * (3 - 2 * t), u = s(x - a), v = s(y - b); return (h(a, b, q) * (1 - u) + h(a + 1, b, q) * u) * (1 - v) + (h(a, b + 1, q) * (1 - u) + h(a + 1, b + 1, q) * u) * v; };
  const mod = (a, b) => ((a % b) + b) % b, ids = s => [...s].map(c => ID[c]);
  // ton basamakları: karanlıktan aydınlığa. Taş, yosunlu, kızıl, koyu; SIC = ateş ışığı
  const RAMP = [ids('kkndsSg'), ids('kknccCS'), ids('kkn123o'), ids('kknndsS')], SIC = ids('kk123oy');
  // 8 farklı taş; değerler ton basamağı
  const KARO = Array.from({ length: 8 }, (_, v) => {
    const d = new Int8Array(TS * TH).fill(2), s = (x, y, q) => { if (x >= 0 && y >= 0 && x < TS && y < TH) d[y * TS + x] = q; }, g = (i, k) => { let n = Math.imul(i, 374761393) ^ Math.imul(v, 668265263) ^ Math.imul(k + 7, 2147483629); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
    for (let x = 0; x < TS; x++) for (let y = 0; y < TH; y++) { if (y === 0 || x === 0) s(x, y, 0); else if (y === 1 || x === 1) s(x, y, 3); else if (y === TH - 1 || x === TS - 1) s(x, y, 1); }
    s(1, 1, 1); s(TS - 1, 1, 1); s(1, TH - 1, 0); s(TS - 1, TH - 1, 0);
    for (let i = 0; i < 5; i++) { const x = 4 + F(g(i, 5) * 19), y = 4 + F(g(i, 6) * 10); s(x, y, 1); s(x + 1, y, g(i, 8) > .5 ? 1 : 3); }
    if (v === 1 || v === 5) { let x = v === 1 ? 7 : 19; for (let y = 1; y < TH; y++) { s(x, y, 0); s(x + 1, y, 3); x += g(y, 9) > .55 ? 1 : g(y, 9) < .3 ? -1 : 0; } }
    if (v === 3) for (const [x, y] of [[27, 17], [26, 17], [25, 17], [27, 16], [26, 16], [27, 15], [24, 17], [25, 16]]) s(x, y, 0);
    if (v === 6) for (let i = 0; i < 4; i++) for (let y = 6; y < 12; y++) s(6 + i * 5, y, 0);
    return d;
  });
  // dünya pikselindeki ton (0-4) 
  const taban = (X, Y) => { const j = F(Y / TH), of = mod(j, 2) ? TS >> 1 : 0, i = F((X + of) / TS), q = h(i, j, 1), v = q > .62 ? F(h(i, j, 2) * 8) : [0, 2, 4, 7][F(q * 6.4) & 3]; return KARO[v][(Y - j * TH) * TS + (X + of - i * TS)] + (h(i, j, 4) > .8 ? -1 : 0); };
  const bolge = (i, j) => { const n = noise(i / 9, j / 14, 31), m = noise(i / 11 + 50, j / 17 - 30, 32), r = h(i, j, 33); return r < (.36 - n) * 5 ? 1 : r < (n - .64) * 5 ? 2 : r < (m - .66) * 5 ? 3 : 0; };

  /* ---- parça üstü süsler: aynı tampona palet rengiyle; ışık tonları PX.DK ile çıkar ---- */
  const kafa = (x, y, f) => put(ART.kafa, x, y, { flip: f });
  const BUYUK = {
    hali(r) { // yıpranmış kızıl halı
      const x = 60, y = 34, w = 92, H = 138; rect(x + 2, y + 2, w, H, 'k'); rect(x, y, w, H, 'r'); rect(x + 3, y + 3, w - 6, H - 6, 'M'); rect(x + 4, y + 4, w - 8, H - 8, 'r'); rect(x + 7, y + 7, w - 14, H - 14, 'R'); rect(x + 8, y + 8, w - 16, H - 16, 'r');
      for (const q of [32, 69, 106]) { const X = x + 46, Y = y + q; poly([[X, Y - 15], [X + 26, Y], [X, Y + 15], [X - 26, Y]], 'M'); poly([[X, Y - 13], [X + 23, Y], [X, Y + 13], [X - 23, Y]], 'r'); poly([[X, Y - 7], [X + 12, Y], [X, Y + 7], [X - 12, Y]], 'R'); }
      for (let i = 0; i < w; i += 3) { rect(x + i, y - 2, 1, 2, 'M'); rect(x + i, y + H, 1, 2, 'M'); }
      for (let i = 0; i < 7; i++) { const a = x + r(i) * w, b = y + r(i + 9) * H, q = 4 + r(i + 18) * 7; ell(a, b, q, q * .6, (u, v) => bay(u, v) > -.2 ? 'd' : 0); }
      for (let i = 0; i < 60; i++) px(x + r(i + 40) * w, y + r(i + 110) * H, 'k');
    },
    halka() { // taşa oyulmuş büyü halkası
      const X = 112, Y = 108, C = (q, c, d) => { for (let a = 0; a < 720; a++) { const t = a * Math.PI / 360, u = R(X + Math.cos(t) * q), v = R(Y + Math.sin(t) * q * .72); px(u, v, c); if (d) px(u, v + 1, d); } }; C(74, 'k', 'g'); C(73, 'k'); C(62, 'k', 'S'); C(28, 'k', 'S');
      const N = Array.from({ length: 5 }, (_, i) => [X + Math.cos(i * 1.2566 * 2 - 1.57) * 61, Y + Math.sin(i * 1.2566 * 2 - 1.57) * 44]); N.forEach((p, i) => { const q = N[(i + 1) % 5]; line(p[0], p[1] + 1, q[0], q[1] + 1, 'S'); line(p[0], p[1], q[0], q[1], 'k'); });
      for (let i = 0; i < 10; i++) { const a = i * .6283, u = R(X + Math.cos(a) * 68), v = R(Y + Math.sin(a) * 49); rect(u - 2, v - 2, 4, 4, 'k'); rect(u - 1, v - 1, 2, 2, 'e'); }
    },
    kemik(r) { ell(112, 106, 40, 22, (u, v, a, b) => a * a + b * b < .7 || bay(u, v) > 0 ? 'k' : 0); for (let i = 0; i < 22; i++) { const x = 80 + r(i) * 62, y = 92 + r(i + 30) * 28, k = r(i + 60) > .5 ? 1 : -1; line(x, y + 1, x + 9, y + 1 + k * 4, 'k'); line(x, y, x + 9, y + k * 4, i & 1 ? 'b' : 'B'); rect(x - 1, y - 1, 2, 2, 'b'); rect(x + 9, y + k * 4 - 1, 2, 2, 'b'); } for (let i = 0; i < 6; i++) kafa(82 + r(i + 90) * 54, 88 + r(i + 100) * 26, r(i + 110) > .5); },
    izgara() { const x = 86, y = 88, w = 52, H = 38; rect(x - 1, y - 1, w + 2, H + 2, 'k'); rect(x, y, w, H, 'S'); rect(x, y, w, 1, 'g'); rect(x, y, 1, H, 'g'); rect(x + 3, y + 3, w - 6, H - 6, 'k'); for (let i = 0; i < 6; i++) { rect(x + 6 + i * 7, y + 3, 3, H - 6, 'S'); rect(x + 6 + i * 7, y + 3, 1, H - 6, 'g'); } rect(x + 3, y + 18, w - 6, 3, 'S'); rect(x + 3, y + 18, w - 6, 1, 'g'); for (const [a, b] of [[1, 1], [w - 2, 1], [1, H - 2], [w - 2, H - 2]]) px(x + a, y + b, 'k'); },
    mezar(r) { for (let i = 0; i < 3; i++) { const x = 64 + i * 34, y = 84; rect(x + 1, y + 1, 24, 46, 'k'); rect(x - 1, y - 1, 24, 46, 'k'); rect(x, y, 22, 44, 'S'); rect(x, y, 22, 1, 'g'); rect(x, y, 1, 44, 'g'); rect(x + 21, y + 1, 1, 43, 's'); rect(x + 1, y + 42, 21, 2, 's'); rect(x + 9, y + 7, 4, 24, 'd'); rect(x + 5, y + 13, 12, 4, 'd'); if (r(i) < .5) { line(x + 2, y + 27, x + 9, y + 34, 'k'); line(x + 9, y + 34, x + 20, y + 30, 'k'); line(x + 9, y + 35, x + 12, y + 42, 'k'); } for (let q = 0; q < 6; q++) px(x + 2 + r(i * 9 + q + 20) * 18, y + 36 + r(i * 9 + q + 60) * 6, 'C'); } },
  };
  const ADLAR = Object.keys(BUYUK), TUV = b => { const c = document.createElement('canvas'); c.width = b.w; c.height = b.h; PX.blit(b, c.getContext('2d')); return c; };
  // Dört ışık seviyesi tek pikselde bitişik tutulur.
  const tonlar = RAMP.map(r => [0, 1, 2, 3, 4].map(t =>
    [1, 0, -1, -2].map(d => r[Math.max(0, t + 2 + d)])));
  function uret(cx, cy) {
    const X0 = cx * CW, Y0 = cy * CH_, n = CW * CH_, b = buf(CW, CH_);
    const renk = new Uint8Array(n * 4);
    // Taş deseni  gürültüsü taş başına bir kez hesaplanır.
    for (let y = 0; y < CH_; y += TH) {
      const j = (Y0 + y) / TH, of = mod(j, 2) ? TS >> 1 : 0;
      for (let x = -of; x < CW; x += TS) {
        const i = (X0 + x + of) / TS, q = h(i, j, 1);
        const karo = KARO[q > .62 ? F(h(i, j, 2) * 8) : [0, 2, 4, 7][F(q * 6.4) & 3]];
        const pal = tonlar[bolge(i, j)], golge = h(i, j, 4) > .8 ? 1 : 0;
        const start = Math.max(0, -x), end = Math.min(TS, CW - x);
        for (let v = 0; v < TH; v++) {
          let k = ((y + v) * CW + x + start) * 4;
          for (let u = start; u < end; u++, k += 4) {
            const t = pal[karo[v * TS + u] - golge];
            if (!t) continue;
            renk[k] = t[0]; renk[k+1] = t[1]; renk[k+2] = t[2]; renk[k+3] = t[3];
          }
        }
      }
    }
    on(b, () => {
      const r = k => h(cx, cy, 100 + k);
      if ((cx || cy) && r(0) < .5) BUYUK[ADLAR[F(r(1) * ADLAR.length)]](k => r(10 + k));
      for (let i = 0; i < 5; i++) { const x = 14 + r(300 + i) * (CW - 40), y = 12 + r(310 + i) * (CH_ - 30), z = r(320 + i), g = bolge(F((X0 + x) / TS), F((Y0 + y) / TH));
        if (g === 1) for (let k = 0; k < 46; k++) { const a = r(400 + i * 50 + k) * 6.283, q = r(700 + i * 50 + k) * 13, u = x + Math.cos(a) * q * 1.6, v = y + Math.sin(a) * q * .8; rect(u, v, 2, 1, k % 5 ? 'c' : 'C'); if (k % 11 === 0) px(u, v - 1, 'l'); }
        else if (g === 2 && z < .7) { ell(x, y, 9 + z * 10, 4 + z * 6, (u, v, a, c) => a * a + c * c < .6 || bay(u, v) > 0 ? 'r' : 0); for (let k = 0; k < 7; k++) rect(x + (r(500 + i * 9 + k) - .5) * 44, y + (r(560 + i * 9 + k) - .5) * 20, 2, 1, 'r'); }
        else if (z < .16) { const X = F(x), Y = F(y); rect(X, Y + 5, 9, 1, 'k'); kafa(X, Y, z < .1); }
        else if (z < .34) for (let k = 0; k < 5; k++) { const u = F(x + r(600 + i * 9 + k) * 22), v = F(y + r(640 + i * 9 + k) * 9), w = 2 + F(r(660 + k) * 3); rect(u - 1, v - 1, w + 2, w + 1, 'k'); rect(u, v, w, w - 1, 'S'); rect(u, v, w - 1, 1, 'g'); }
        else if (z < .44) { const X = F(x), Y = F(y); line(X, Y + 1, X + 10, Y + 5, 'k'); line(X, Y, X + 10, Y + 4, 'B'); rect(X - 1, Y - 1, 2, 3, 'B'); rect(X + 10, Y + 3, 2, 3, 'B'); }
      }
    });
    for (let i = 0; i < n; i++) if (b.d[i]) {
      const k = i * 4, c = b.d[i];
      renk[k] = renk[k+1] = c; renk[k+2] = DK[c]; renk[k+3] = DK[DK[c]];
    }
    return renk;
  }
  const cache = new Map();
  const parca = (i, j) => { const k = i + ',' + j; let v = cache.get(k); if (v) { cache.delete(k); cache.set(k, v); return v; } v = uret(i, j); cache.set(k, v); if (cache.size > 16) cache.delete(cache.keys().next().value); return v; };

  /* ---- ayakta duran süsler: 104 piksellik karelerde en çok bir tane ---- */
  const G = 104, SUS = (i, j) => { if (!i && !j) return null; const r = h(i, j, 11); if (r > .5) return null; const x = i * G + 18 + F(h(i, j, 12) * 68), y = j * G + 22 + F(h(i, j, 13) * 64); return { x, y, i, j, k: r < .19 ? 'mangal' : r < .26 ? 'mum' : r < .36 ? 'sutun' : r < .45 ? 'mezar' : 'kazik' }; };
  const tara = (x, y, w, H, f) => { for (let j = F((y - 50) / G); j <= F((y + H + 50) / G); j++) for (let i = F((x - 50) / G); i <= F((x + w + 50) / G); i++) { const s = SUS(i, j); if (s) f(s); } };
  const kare = (t, n, hz) => mod(F(t * hz), n);
  const golgeli = (w, hh, f) => { const g = outline(on(buf(w, hh), f)); return g; };
  const NES = {
    mezar: [golgeli(18, 24, () => { rect(2, 4, 14, 20, 'S'); rect(4, 1, 10, 3, 'S'); rect(3, 2, 12, 2, 'S'); rect(2, 4, 1, 20, 'G'); rect(3, 2, 1, 2, 'G'); rect(4, 1, 9, 1, 'G'); rect(14, 4, 2, 20, 's'); rect(8, 6, 2, 11, 'd'); rect(5, 9, 8, 2, 'd'); line(12, 15, 9, 20, 'd'); line(9, 20, 11, 23, 'd'); for (let i = 0; i < 5; i++) px(3 + i * 2, 22 + (i & 1), 'C'); })],
    sutun: [0, 1].map(q => { const H = q ? 40 : 27; return golgeli(24, H + 6, () => { rect(1, H, 22, 5, 'S'); rect(1, H, 22, 1, 'G'); rect(18, H + 1, 5, 4, 's'); rect(3, H - 3, 18, 3, 'g'); rect(3, H - 3, 18, 1, 'G'); poly(q ? [[5, H - 3], [5, 6], [8, 3], [11, 6], [14, 1], [17, 5], [19, 4], [19, H - 3]] : [[5, H - 3], [5, 3], [9, 6], [13, 2], [16, 7], [19, 5], [19, H - 3]], (x) => x < 7 ? 'G' : x < 9 ? 'g' : x === 11 || x === 14 ? 's' : x > 16 ? 's' : 'S'); line(9, 14, 12, 19, 'k'); line(12, 19, 11, 24, 'k'); }); }),
    kazik: [golgeli(26, 26, () => { for (const [x, q, f] of [[3, 9, 1], [11, 2, 0], [19, 7, 1]]) { rect(x, q + 3, 4, 23 - q, 'o'); rect(x, q + 3, 1, 23 - q, 'y'); rect(x + 3, q + 3, 1, 23 - q, 'M'); poly([[x, q + 4], [x + 2, q], [x + 4, q + 4]], 'b'); } rect(0, 14, 26, 3, 'M'); rect(0, 14, 26, 1, 'o'); for (const x of [4, 12, 20]) { rect(x, 13, 2, 5, 'b'); } })],
  };
  const P0 = (c, b, X, Y) => c.drawImage(PX.cv(b), X, Y);
  let GL = {}; const golge = (c, X, Y, r) => { const b = GL[r] ||= on(buf(r * 2 + 2, 7), () => ell(r + 1, 3.5, r, 3, 'k')); P0(c, b, X - r - 1, Y - 3); };
  // ateş ışığı: altındaki taşın sıcak tonları, nokta geçişli, üç kare
  const isikC = new Map();
  function ates(s) { const k = s.i + ',' + s.j; let v = isikC.get(k); if (v) return v; // Üç alev karesi aynı taşları aydınlatır.
    const tones = new Int8Array(102 * 78);
    for (let y = 0; y < 78; y++) for (let x = 0; x < 102; x++)
      tones[y * 102 + x] = taban(s.x + x - 51, s.y + y - 43);
    v = [46, 50, 48].map(r => { const w = r * 2 + 2, H = R(r * 1.5) + 2, b = buf(w, H), X0 = s.x - r - 1, Y0 = s.y - 4 - (H >> 1); for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const a = x - r - 1, c = (y - H / 2) * 1.35, D = Math.sqrt(a * a + c * c) / r; if (D >= 1) continue; const q = (1 - D) * 2.6 + bay(x + X0, y + Y0) * .5; if (q > .5) b.d[y * w + x] = SIC[Math.max(0, Math.min(6, tones[(y + 39 - (H >> 1)) * 102 + x + 50 - r] + 2 + (q > 1.7 ? 1 : 0)))]; } return { cv: TUV(b), x: X0, y: Y0 }; }); isikC.set(k, v); if (isikC.size > 24) isikC.delete(isikC.keys().next().value); return v; }

  // Ekran boyutu değişene kadar her pikselin ışık seviyesi sabittir.
  let ms = null;
  function maskeler(w, H) {
    if (ms && ms.w === w && ms.h === H) return ms;
    const mask = new Uint8Array(w * H), cv = document.createElement('canvas');
    cv.width = w; cv.height = H;
    const ctx = cv.getContext('2d'), im = ctx.createImageData(w, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
      const a = x - w / 2, b = y - H * .55, q = bay(x, y);
      const d = R(((a / (w * .62)) ** 2 + (b / (H * .56)) ** 2) * 1.7 - .45 + q * .5);
      mask[y*w+x] = d >= 2 ? 3 : d >= 1 ? 2 : Math.hypot(a, (b + 4) * 1.35) + q * 14 < 40 ? 0 : 1;
    }
    return ms = { w, h:H, mask, cv, ctx, im, pixels:new Uint32Array(im.data.buffer) };
  }
  // dünya -> piksel: kök noktası ve ölçek tuvalin dönüşümünden
  const cevir = c => { const m = c.getTransform(); return { k: m.a, ox: R(m.e), oy: R(m.f), w: c.canvas.width, h: c.canvas.height }; };
  const duz = (c, f) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; f(); c.restore(); };
  function ser(m, X, Y) {
    if (X === m.x && Y === m.y) return;
    const { w, h, pixels, mask } = m, rgb = PX.RGB;
    for (let j = F(Y / CH_); j * CH_ < Y + h; j++) {
      for (let i = F(X / CW); i * CW < X + w; i++) {
        const tile = parca(i,j), dx = i * CW - X, dy = j * CH_ - Y;
        const left = Math.max(0, dx), right = Math.min(w, dx + CW), bottom = Math.min(h, dy + CH_);
        for (let y = Math.max(0, dy); y < bottom; y++) {
          let k = ((y - dy) * CW + left - dx) * 4;
          for (let p = y*w + left, end = y*w + right; p < end; p++, k += 4) {
            const tone = mask[p], color = tile[k + tone];
            pixels[p] = color ? rgb[color] : tone === 1 ? 0 : 0xff000000;
          }
        }
      }
    }
    m.ctx.putImageData(m.im, 0, 0);
    m.x = X; m.y = Y;
  }
  let son = null;
  return {
    ground(c, x, y, w, H, t) {
      const v = son = cevir(c), X = -v.ox, Y = -v.oy, m = maskeler(v.w, v.h);
      duz(c, () => {
        ser(m, X, Y);
        c.drawImage(m.cv, 0, 0);
        tara(X, Y, v.w, v.h, s => { if (s.k === 'mangal') { const a = ates(s)[kare(t + s.x, 3, 6)]; c.drawImage(a.cv, a.x - X, a.y - Y); } });
      });
    },
    // hareket yönündeki komşu parçayı önceden hazırlar; karede en çok bir tane
    ahead(x, y, w, H, vx, vy) { if (!son) return; const X = -son.ox, Y = -son.oy, i = F((X + (vx > 0 ? son.w + 60 : vx < 0 ? -60 : son.w / 2)) / CW), j = F((Y + (vy > 0 ? son.h + 60 : vy < 0 ? -60 : son.h / 2)) / CH_); for (const [a, b] of [[i, F((Y + son.h / 2) / CH_)], [F((X + son.w / 2) / CW), j], [i, j]]) if (!cache.has(a + ',' + b)) { parca(a, b); return; } },
    props(x, y, w, H, t) {
      if (!son) return []; const o = [], X = -son.ox, Y = -son.oy; tara(X, Y, son.w, son.h, s => o.push({ y: s.y / son.k, prop: 1, body: c => duz(c, () => {
        const u = s.x - X, v = s.y - Y;
        if (s.k === 'mangal') { golge(c, u, v, 7); P0(c, ART.mangal[kare(t + s.x, 3, 7)], u - 7, v - 17); }
        else if (s.k === 'mum') { golge(c, u, v, 7); P0(c, ART.mum[kare(t, 2, 6)], u - 6, v - 12); P0(c, ART.mum[kare(t + .1, 2, 6)], u + 1, v - 9); }
        else { const b = NES[s.k][s.k === 'sutun' ? s.x & 1 : 0]; golge(c, u, v, (b.w >> 1) + 1); P0(c, b, u - (b.w >> 1), v - b.h + 2); }
      }) })); return o;
    },
  };
};
