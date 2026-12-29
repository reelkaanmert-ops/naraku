// 8 bit menü katmanı: çerçeveler, ikonlar, portreler. px.js ve ikon8.js'ten sonra; gi.js, ikonlar.js, ek-ikon.js, yetenek-gorsel.js,
// ozel-ikon.js'ten sonra; meta.js'ten önce yüklenir. Eski çağrılar (GI.svg, ICOND.svg, YG.img, OZELI.svg) aynı kalır, resimleri buradan gelir.
window.MENU8 = (() => {
  const { buf, on, rect, cv, ID } = PX, I = IKON8, root = document.documentElement;
  const F8 = () => window.FIGUR8 || {}, G8 = () => window.GORSEL8 || {};
  let k = 2, p = 1; // k: bir oyun pikselinin ekran pikseli, p: CSS boyu (sanat/8bit/KURALLAR.md)
  function olcu() {
    const d = devicePixelRatio || 1, raw = document.getElementById('app')?.clientWidth || innerWidth;
    const w = innerWidth/innerHeight>=1.2 ? Math.min(raw,Math.max(340,Math.min(420,innerHeight*.60))) : raw;
    k = Math.max(1, Math.floor(w * d / 178)); p = k / d; root.style.setProperty('--p', p + 'px');
  }

  /* ---- tampon -> SVG: çerçeveler her yoğunlukta keskin kalsın ---- */
  const svg = b => { let s = ''; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w;) { const v = b.d[y * b.w + x]; let e = x + 1; while (e < b.w && b.d[y * b.w + e] === v) e++; if (v) s += `<path fill='${PX.PAL[KEY[v]]}' d='M${x} ${y}h${e - x}v1H${x}z'/>`; x = e; }
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${b.w}' height='${b.h}' viewBox='0 0 ${b.w} ${b.h}' shape-rendering='crispEdges'>${s}</svg>`)}")`; };
  const KEY = {}; for (const c in ID) KEY[ID[c]] = c;
  const kare = (w, a, b, m, kose, ic) => on(buf(w, w), () => { // bronz çerçeve; dış 1 px siyah
    rect(0, 0, w, w, 'k'); rect(1, 1, w - 2, w - 2, b); rect(1, 1, w - 3, 1, a); rect(1, 1, 1, w - 3, a); rect(2, 2, w - 4, w - 4, m); rect(3, 3, w - 6, w - 6, 'k'); if (ic) rect(4, 4, w - 8, w - 8, ic);
    if (kose) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = i ? w - 8 : 0, Y = j ? w - 8 : 0; rect(X, Y, 8, 8, 'k'); rect(X + 1, Y + 1, 6, 6, 'y'); rect(X + 2, Y + 2, 5, 5, 'Y'); rect(X + 2, Y + 2, 4, 4, 'R'); rect(X + 2, Y + 2, 2, 2, 'e'); }
  });
  const oyuk = b => { const m = b.w === 24 ? 8 : 4; for (let y = m; y < b.h - m; y++) for (let x = m; x < b.w - m; x++) b.d[y * b.w + x] = 0; return b; }; // ortası boş
  function cerceveler() {
    const s = (n, b) => root.style.setProperty('--c-' + n, svg(oyuk(b)));
    s('panel', kare(24, 'y', 'Y', 'M', 1, 'n'));
    { const b = kare(24, 'y', 'Y', 'M', 1, 'n'); for (let i = 0; i < b.d.length; i++) if (b.d[i] === ID.n) b.d[i] = 0; s('oyna', b); } /* içi saydam: altından düğme zemini görünür */
    s('duz', kare(12, 'y', 'Y', 'M')); s('on', kare(12, 'q', 'y', 'M')); s('sonuk', kare(12, 'g', 'S', 's')); s('kapali', kare(12, 'S', 's', 'd'));
    root.style.setProperty('--c-serit', svg(on(buf(18, 4), () => { rect(0, 0, 18, 4, 'k'); rect(0, 1, 18, 1, 'Y'); rect(0, 2, 18, 1, 'M'); rect(8, 0, 3, 3, 'y'); rect(9, 1, 1, 1, 'e'); })));
    root.style.setProperty('--c-sol', svg(I.solOk)); root.style.setProperty('--c-sag', svg(I.sagOk));
    for (const m of ['Savas', 'Kabus', 'Ortak']) root.style.setProperty('--m-' + m.toLowerCase(), svg(I['mod' + m]));
    root.style.setProperty('--c-duvar', svg(duvar(120, 112, []))); root.style.setProperty('--c-gem', svg(on(buf(24, 12), () => { const { poly } = PX; poly([[0, 5], [12, 1], [24, 5], [12, 12]], 'k'); poly([[2, 5], [12, 2], [22, 5], [12, 10]], 'Y'); poly([[8, 5], [12, 2], [16, 5], [12, 9]], 'e'); rect(11, 4, 1, 1, 'q'); })));
  }

  /* ---- taş duvar ---- */
  const h2 = (x, y, q = 0) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(q + 7, 2147483629); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const TON = [['k', 'k', 'n', 'n'], ['k', 'n', 'n', 'd'], ['k', 'n', '1', '2'], ['n', '1', '2', '3'], ['m', '2', '3', 'o']].map(r => r.map(c => ID[c]));
  function duvar(w, h, isik, x0 = 0, y0 = 0) { // isik: [x, y, yarıçap]; 120x112'de kendini tekrar eder
    const b = buf(w, h);
    for (let yy = 0; yy < h; yy++) { const y = yy + y0, j = Math.floor(y / 14), v = y % 14; for (let xx = 0; xx < w; xx++) { const x = xx + x0 + (j & 1 ? 15 : 0), i = Math.floor(x / 30) % 4, u = x % 30, J = j % 8;
      let s = 1 + (h2(i, J) > .6 ? 1 : 0); if (!v || !u) s = 0; else if ((v === 1 || u === 1) && h2(i, J, 2) > .2) s = 3; else if (v === 13 || u === 29) s = 1; else if (h2((x % 120) >> 1, (y % 112) >> 1, 3) > .985) s = 0;
      let L = 0; for (const [a, c, r] of isik) { const d = Math.hypot(xx - a, (yy - c) * .9); if (d < r) L += (1 - d / r) * 4.6; }
      b.d[yy * w + xx] = TON[Math.max(0, Math.min(4, Math.round(L + PX.bay(xx, yy) * (L ? .7 : 0))))][s]; } }
    return b;
  }
  let isikli = '';
  function anaDuvar() { // ana ekranın arkası: iki meşalenin aydınlattığı duvar
    const v = document.getElementById('view'), f = v?.querySelector('.fwrap'); if (!f || !v.clientWidth || v.dataset.tab !== 'savas') return; // savaştayken menü gizli
    const a = v.getBoundingClientRect(), app = document.getElementById('app').getBoundingClientRect(), r = f.getBoundingClientRect(), W = Math.ceil(v.clientWidth / p), H = Math.ceil(v.clientHeight / p), ox = Math.round((v.offsetLeft) / p), oy = Math.round(v.offsetTop / p);
    const M = [...v.querySelectorAll('.mes')].map(e => { const q = e.getBoundingClientRect(); return [Math.round((q.left - a.left + q.width / 2) / p), Math.round((q.top - a.top + q.height / 2) / p), 74]; });
    const key = [W, H, ox, oy, M].join(); if (key !== isikli || !v._d8) { if (key !== isikli) { isikli = key; anaDuvar.b = cv(duvar(W, H, M, ox, oy)); } }
    let c = v.querySelector('canvas.duvar8'); if (!c) { c = document.createElement('canvas'); c.className = 'duvar8'; v.prepend(c); }
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } c.getContext('2d').drawImage(anaDuvar.b, 0, 0); c.style.width = W * p + 'px'; c.style.height = H * p + 'px';
  }

  /* ---- resimler: tamponun gerçek boyunda, --p ile büyür ---- */
  const url = new Map();
  const src = b => { let u = url.get(b); if (!u) url.set(b, u = cv(b).toDataURL()); return u; };
  const img = (b, cls = '', alt = '') => `<img class="p8 ${cls}" alt="${alt}" draggable="false" src="${src(b)}" style="--w:${b.w};--h:${b.h}">`;

  // Üç boylu resim: --b 48, --o 28, --s 16. Kutusuna göre hangisinin basılacağını menu8.css seçer; resim hiç ölçeklenmez, kutudan taşan kenar kırpılır.
  // Adresler sınıf kuralında durur, böylece yüzlerce kutulu envanter sayfayı şişirmez.
  const BOS = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==', sinif = new Map(); let stil;
  function kat3(b, o, s, cls) {
    let n = sinif.get(b);
    if (!n) { sinif.set(b, n = 'r8-' + sinif.size); if (!stil) document.head.append(stil = document.createElement('style')); stil.sheet.insertRule(`.${n}{--b:url(${src(b)});--o:url(${src(o || b)});--s:url(${src(s || b)})}`, 0); }
    return `<img class="r8 ${n} ${o ? '' : 'yarim'} ${cls}" alt="" draggable="false" src="${BOS}">`;
  }

  /* ---- eski ikon çağrıları ---- */
  const IK = { shop: 'sMarket', pet: 'sPet', battle: 'sSavas', quest: 'sGorev', hero: 'sKarakter', gear: 'sAyar', coin: 'sAltin', gem: 'sElmas', gacha: 'sandik', star: 'yildizB', card: 'kart' };
  const TUR = ['silah', 'zirh', 'yuzuk', 'kolye'], ESKI = { silah: 'silah0', zirh: 'zirh1', yuzuk: 'yuzuk0', kolye: 'kolye1' };
  const gi = GI.svg, gig = GI.gear, ic = ICOND.svg, yg = YG.img;
  GI.svg = (n, c = '') => n === 'mesale' ? `<span class="mes8 ${c}">${I.mesale.map(b => img(b)).join('')}</span>` : IK[n] ? img(I[IK[n]], c) : gi(n, c);
  const ekip = (n, c) => { const b = G8().ekipman?.[n]; return b ? kat3(b, G8().ekipmanO?.[n], G8().ekipmanK?.[n], 'es48 ' + c) : ''; };
  GI.gear = (s, d, r) => { const n = TUR[s] + d; return (r === 3 && ekip(n + '_a', 'dz')) || ekip(n, 'dz') || gig(s, d, r); };
  ICOND.svg = (n, c = '') => IK[n] ? img(I[IK[n]], c) : ekip(ESKI[n] || n, c) || ic(n, c);
  YG.img = (id, c = '') => id.startsWith('mod_') ? `<i class="yg m8 ${id}"></i>` : G8().yetenek?.[id] ? kat3(G8().yetenek[id], G8().yetenek[id], G8().yetenekK?.[id], 'yg y48 ' + c) : yg(id, c);
  if (window.OZELI) { const oz = OZELI.svg; OZELI.svg = (id, ...a) => G8().ozel?.[id] ? kat3(G8().ozel[id], G8().ozelO?.[id], G8().ozelK?.[id], 'es48') : oz(id, ...a); const oy = OZELI.yuz; OZELI.yuz = (id, ...a) => F8().yuz?.[id] ? kat3(F8().yuz[id], null, null, 'yz8') : oy(id, ...a); }

  /* ---- portreler ---- */
  // Tuvali gerçek ekran pikselinde çizer: w,h CSS boyu. Dar kutuda (30 oyun pikselinden az) 22x22 yüz kullanılır.
  const ara = new Map(), ton = (b, o) => { if (!o.locked && !o.gold) return b; const n = o.locked ? 'l' : 'g'; let m = ara.get(b); if (!m) ara.set(b, m = {}); return m[n] || (m[n] = o.gold ? PX.altin(b) : on(buf(b.w, b.h), () => PX.put(b, 0, 0, { dark: 2 }))); };
  // Menüye özel ışık ve zemin. Orijinal sprite ve savaş tamponlarına dokunma.
  const portraits = new WeakMap();
  function litPortrait(b, id, gold) {
    let pair = portraits.get(b);
    if (!pair) portraits.set(b, pair = []);
    if (pair[+gold]) return pair[+gold];
    const frame = document.createElement('canvas');
    const W = frame.width = b.w, H = frame.height = b.h;
    const ctx = frame.getContext('2d');
    const tint = PX.GUC[id + '2'] || '#eabc65', light = PX.GUC[id + '3'] || '#fff0cc';
    const bg = ctx.createRadialGradient(W/2, H*.42, 2, W/2, H*.42, W*.68);
    bg.addColorStop(0, tint + 'a0'); bg.addColorStop(.65, tint + '35'); bg.addColorStop(1, '#0b0913');
    ctx.fillStyle = '#0b0913'; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);
    // Yalnız dış kenara bağlı siyah alanı aç, göz ve zırh çizgileri korunsun.
    const outside = new Uint8Array(W*H), stack = [];
    function visit(i) {
      if (!outside[i] && (!b.d[i] || b.d[i] === ID.k)) { outside[i] = 1; stack.push(i); }
    }
    for (let x=0;x<W;x++) { visit(x); visit((H-1)*W+x); }
    for (let y=0;y<H;y++) { visit(y*W); visit(y*W+W-1); }
    while (stack.length) {
      const i = stack.pop();
      if (i%W) visit(i-1);
      if (i%W<W-1) visit(i+1);
      if (i>=W) visit(i-W);
      if (i<W*(H-1)) visit(i+W);
    }
    const src = cv(b).getContext('2d').getImageData(0,0,W,H).data;
    const layer = ctx.getImageData(0,0,W,H), dst = layer.data;
    const accent = [1,3,5].map(i => parseInt(tint.slice(i,i+2),16));
    const rim = gold ? [255,186,74] : accent;
    for (let i=0;i<b.d.length;i++) {
      const x=i%W, y=Math.floor(i/W), j=4*i;
      if (outside[i]) {
        const ring = Math.round(Math.hypot(x-W/2,y-H*.42));
        const halo = ring === 31 || (ring===34 && (x+y)%5<3);
        for (let c=0;c<3;c++) dst[j+c]+=halo ? accent[c]*.33 : ((x*17+y*31)%113===0 ? 80 : 0);
        continue;
      }
      const bevel = y>0 && b.d[i-W] !== b.d[i] && b.d[i]!==ID.k;
      const edge = x>0 && outside[i-1] || y>0 && outside[i-W];
      const shade = 1.08 - .24*x/W - .16*y/H + (bevel ? .17 : 0);
      for (let c=0;c<3;c++) {
        dst[j+c]=src[j+c]*shade + (edge ? rim[c]*.64 : x>W*.65 && b.d[i]!==ID.k ? accent[c]*.1 : 0);
      }
    }
    ctx.putImageData(layer,0,0);
    const dot = (x,y,color,w=1,h=1) => {ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
    function gem(x,y) {
      for (let i=-3;i<=3;i++) {
        const r=3-Math.abs(i); dot(x-r,y+i,'#2a1526',2*r+1);
        if (r) dot(x-r+1,y+i,i<0?light:tint,2*r-1);
      }
      dot(x,y-1,'#fff8db',1,2);
    }
    if (id==='buyucu') {
      gem(38,20);
      for (const side of [-1,1]) {
        for (let i=0;i<6;i++) dot(38+side*(3+i),20-Math.floor(i/2),'#ebba60');
        for (let i=0;i<5;i++) dot(38+side*(5+i),46+Math.floor(i/2),i===0?light:'#7c49af');
        dot(side<0?32:41,39,light,3); dot(side<0?33:42,38,'#b873ff');
      }
      gem(38,66);
    } else if (id==='savasci') {
      gem(38,26);
      for (const x of [26,44]) {
        dot(x,35,'#ff4829',6,2); dot(x+1,35,'#fffacb',4);
        for (let j=0;j<3;j++) dot(x+1,43+4*j,'#2c1f2a',2,2);
      }
    }
    if (gold) for (const [x,y] of [[9,24],[65,47],[17,62]]) {
      dot(x-1,y,'#ffbb53',3);dot(x,y-2,'#ffdb86',1,5);dot(x,y,'#ffffe6');
    }
    return pair[+gold]=frame;
  }
  function portre(tuval, id, o = {}) {
    const P = F8().portre?.[id], Y = F8().yuz?.[id]; if (!P && !Y) return false;
    const d = devicePixelRatio || 1, W = Math.round(tuval.clientWidth * d), H = Math.round(tuval.clientHeight * d); if (!W) return false;
    if (tuval.width !== W || tuval.height !== H) { tuval.width = W; tuval.height = H; }
    const compact = W/k < 31 && Y, b = compact || P || Y;
    const c = tuval.getContext('2d');
    c.imageSmoothingEnabled = false;
    c.fillStyle = PX.PAL.k; c.fillRect(0,0,W,H);
    if (b === Y) {
      const size = Math.min(W/b.w,H/b.h);
      c.drawImage(cv(ton(b, {locked:o.locked})),Math.round((W-size*b.w)/2),Math.round((H-size*b.h)/2),Math.round(size*b.w),Math.round(size*b.h));
    } else {
      const art = litPortrait(b,id,!!o.gold);
      const scale = Math.max(W/b.w,H/b.h);
      const sw = Math.min(b.w,Math.round(W/scale)), sh = Math.min(b.h,Math.round(H/scale));
      const y = Math.round((b.h-sh)*.26);
      c.drawImage(art,Math.floor((b.w-sw)/2),y,sw,sh,0,0,W,H);
      if (o.locked) { c.fillStyle='#08061088'; c.fillRect(0,0,W,H); }
    }
    return true;
  }

  /* ---- vektör çizimi piksele çevir: 8 bit figürü gelmemiş pet, sandık ve olay nesneleri için ---- */
  const RGB = Object.values(PX.PAL).map(s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16))), LUT = new Int16Array(32768).fill(-1);
  const yakin = (r, g, b) => { const q = (r >> 3) << 10 | (g >> 3) << 5 | b >> 3; let v = LUT[q]; if (v < 0) { let m = 1e9; RGB.forEach((c, i) => { const e = (c[0] - r) ** 2 * .3 + (c[1] - g) ** 2 * .59 + (c[2] - b) ** 2 * .11; if (e < m) { m = e; v = i; } }); LUT[q] = v; } return RGB[v]; };
  function pikselle(c, esik = 110) { const w = c.canvas.width, h = c.canvas.height, m = c.getImageData(0, 0, w, h), a = m.data; for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < esik) { a[i + 3] = 0; continue; } const n = yakin(a[i], a[i + 1], a[i + 2]); a[i] = n[0]; a[i + 1] = n[1]; a[i + 2] = n[2]; a[i + 3] = 255; } c.putImageData(m, 0, 0); }

  function kur() { document.body.classList.add('s8'); olcu(); cerceveler(); addEventListener('resize', () => { olcu(); anaDuvar(); }); }
  kur();
  return { img, src, portre, pikselle, anaDuvar, olcu, duvar, I, get p() { return p; }, get k() { return k; } };
})();
