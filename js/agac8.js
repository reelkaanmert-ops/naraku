// Yetenek ağacının 8 bit çizimi. agac-ui.js'in yerine geçer: AGACUI.svg(...) aynı değerleri alır, HTML döndürür; AGACUI.ciz() çizimi tuvale basar.
// Yerleşim, dokunma alanları (.dg, data-i) ve metinler eskisiyle aynı. agac-ikon.js ve menu8.js'ten sonra yüklenir.
window.AGACUI = (() => {
  const { buf, on, rect, line, px, put, cv, map, outline, ID } = PX;
  const Y = [77, 113, 113, 151, 188, 226], DX = [0, -15, 15, 0, 0, 0], R = [11, 10, 10, 11, 11, 13], H = 252; // oyun pikseli
  const LINK = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5]];
  const icon = n => n.t === 'stat' ? n.i : n.t === 'kit' ? n.sid : n.k === 'kalkan' ? 'kalkan_k' : n.sid || n.k;
  // siluetten piksel simge: bir kez üretilir. c: [ışık, gövde, gölge]
  const IC = new Map();
  function simge(k, s, c) {
    const key = k + s + c, z = IC.get(key); if (z) return z;
    const b = buf(s, s), v = document.createElement('canvas'), S = s * 4; v.width = v.height = S; const g = v.getContext('2d', { willReadFrequently: true });
    g.scale(S / 512, S / 512); g.fill(new Path2D((window.AGACI || {})[k] || '')); const a = g.getImageData(0, 0, S, S).data, D = [];
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { let t = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) t += a[((y * 4 + j) * S + x * 4 + i) * 4 + 3]; D.push(t / 16 > 118); }
    const d = (x, y) => x >= 0 && y >= 0 && x < s && y < s && D[y * s + x];
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) if (d(x, y)) b.d[y * s + x] = ID[!d(x, y - 1) || !d(x - 1, y) ? c[0] : !d(x, y + 1) || !d(x + 1, y) ? c[2] : c[1]];
    IC.set(key, b); return b;
  }
  // düğüm biçimleri: 0-2 yuvarlak, 3 baklava, 4 altıgen, 5 sekizgen. (x, y) noktasının biçim içindeki uzaklığı, 1 = kenar
  const uzak = (j, x, y, r) => { const a = Math.abs(x), b = Math.abs(y); return j < 3 ? Math.hypot(a, b) / r : j === 3 ? (a + b) / (r * 1.32) : j === 4 ? Math.max(b / r, (a + b * .5) / (r * 1.06)) : Math.max(a, b, (a + b) * .72) / r; };
  function dugum(t, j, x, y, o) {
    const r = R[j], n = r + 4;
    for (let v = -n; v <= n; v++) for (let u = -n; u <= n; u++) {
      const q = uzak(j, u, v, r), e = 1 / r; if (q > 1 + e * 3) continue; let c = 0;
      if (q > 1 + e) c = o.sec ? (q > 1 + e * 2 ? 'k' : 'q') : 0; else if (q > 1) c = 'k'; else if (q > 1 - e) c = o.acik ? (u + v < 0 ? 'y' : 'Y') : (u + v < 0 ? 'g' : 's'); else if (q > 1 - e * 2) c = o.acik ? 'M' : 'd'; else if (q > 1 - e * 3) c = 'k';
      else if (o.dolu && q > 1 - e * 5) { const w = (Math.atan2(u, -v) / Math.PI / 2 + 1) % 1; c = w < o.dolu ? o.renk : 'n'; } else c = o.dolu ? 'm' : 'n';
      if (c) px(x + u, y + v, c);
    }
  }
  let son = null;
  // karakter, dağıtım, kayıtlı dağıtım, seviye, seçili düğüm, renk, portre (artık kullanılmaz)
  function svg(c, a, saved, lv, sel) {
    const p = MENU8.p, W = Math.min(210, Math.floor((document.getElementById('view').clientWidth) / p) - 12), X = [.17, .5, .83].map(f => Math.round(W * f)); son = { c, a, saved, sel, W, X };
    let h = ''; const pn = W < 230 ? 'p' : ' puan'; const yaz = (x, y, s, k = '') => `<span class="y ${k}" style="left:${(x - 30) * p}px;top:${y * p}px;width:${60 * p}px"><i>${s}</i></span>`;
    for (let b = 0; b < 3; b++) {
      h += yaz(X[b], 51, `${AGAC.T[c].k[b][0]} ${AGAC.branch(a, b)}`, 'kad');
      for (let j = 0; j < 6; j++) {
        const i = b * 6 + j, n = AGAC.node(c, i), acik = AGAC.open(a, i), v = a[i], x = X[b] + DX[j], r = R[j] + 2, lab = !acik ? n.need + pn : j === 5 ? (v ? 'açık' : '5' + pn) : v + '/' + n.max;
        h += `<button class="dg${sel === i ? ' sec' : ''}" data-i="${i}" style="left:${(x - 14) * p}px;top:${(Y[j] - 14) * p}px;width:${28 * p}px;height:${35 * p}px" aria-label="${n.n}, ${acik ? v + ' / ' + n.max : 'kilitli, bu kolda ' + n.need + ' puan gerekir'}"></button>` + yaz(x, Y[j] + r + (j === 3 ? 3 : 0), lab, v > saved[i] ? 'bek' : v >= n.max ? 'dol' : acik ? '' : 'kil');
      }
    }
    requestAnimationFrame(ciz);
    return `<div class="agac8" role="group" aria-label="Yetenek ağacı" style="width:${W * p}px;height:${H * p}px"><canvas width="${W}" height="${H}" style="width:${W * p}px;height:${H * p}px"></canvas><canvas class="yuz8" style="left:${(X[1] - 18) * p}px;top:${2 * p}px;width:${36 * p}px;height:${40 * p}px"></canvas>${h}</div>`;
  }
  function ciz() {
    const el = document.querySelector('.agac8'); if (!el || !son) return; const { c, a, saved, sel, W, X } = son, t = buf(W, H);
    on(t, () => {
      const hat = (x0, y0, x1, y1, acik) => { for (const [g, k] of [[2, 'k'], [1, acik ? 'Y' : 's'], [0, acik ? 'y' : 'S']]) { const f = (x, y) => rect(x - g, y - g, g * 2 + 1, g * 2 + 1, k); const m = (y0 + y1) >> 1; for (let y = y0; y <= m; y++) f(x0, y); for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) f(x, m); for (let y = m; y <= y1; y++) f(x1, y); } };
      for (let b = 0; b < 3; b++) {
        const g = b * 6, ac = a[g] > 0;
        if (b === 1) hat(X[1], 40, X[1], Y[0], ac); else for (const [q, k] of [[2, 'k'], [1, ac ? 'Y' : 's'], [0, ac ? 'y' : 'S']]) { const x0 = Math.min(X[1], X[b]), w = Math.abs(X[1] - X[b]); rect(x0 - q, 22 - q, w + q * 2 + 1, q * 2 + 1, k); rect(X[b] - q, 22 - q, q * 2 + 1, Y[0] - 22, k); }
        for (const [p, q] of LINK) hat(X[b] + DX[p], Y[p], X[b] + DX[q], Y[q], AGAC.open(a, g + q) && a[g + p] > 0);
        rect(X[b] - 29, 49, 58, 15, 'k'); rect(X[b] - 28, 50, 56, 13, 'Y'); rect(X[b] - 27, 51, 54, 11, 'n');
        for (let j = 0; j < 6; j++) {
          const i = g + j, n = AGAC.node(c, i), acik = AGAC.open(a, i), v = a[i], x = X[b] + DX[j], s = j === 5 ? 16 : 14;
          dugum(t, j, x, Y[j], { acik, sec: sel === i, dolu: v / n.max, renk: v > saved[i] ? 'f' : v >= n.max ? 'q' : 'y' });
          put(GORSEL8.agac(icon(n), acik), x - 8, Y[j] - 8);
        }
      }
      rect(X[1] - 21, 0, 42, 44, 'k'); rect(X[1] - 20, 1, 40, 42, 'Y'); rect(X[1] - 20, 1, 39, 1, 'y'); rect(X[1] - 20, 1, 1, 41, 'y'); rect(X[1] - 19, 2, 38, 40, 'k');
    });
    const k = el.querySelector('canvas'); k.getContext('2d').drawImage(cv(t), 0, 0); MENU8.portre(el.querySelector('.yuz8'), c, { ay: .3 });
  }
  const ico = (k, x, y, s, r) => { const d = r === '#6d625b'; return `<image href="${MENU8.src(window.GORSEL8?.agac?.(k, !d) || simge(k, 16, d ? 'gSs' : 'qyo'))}" x="0" y="0" width="46" height="46" style="image-rendering:pixelated"/>`; }; // seçili düğümün kutusu
  return { svg, icon, ico, ciz, simge };
})();
