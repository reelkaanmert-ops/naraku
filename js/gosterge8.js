// Savaş göstergesi, 8 bit. GOSTERGE8.ciz(c, s, W, H, ek): c oyun pikseli ızgarasında çizen 2D bağlam (1 birim = 1 oyun pikseli),
// s oyunun durumu (game.js S), W,H ekranın oyun pikseli boyu, ek: { usta(id), ust: üst güvenli boşluk }. Yalnız okur, durumu değiştirmez.
window.GOSTERGE8 = (() => {
  const { buf, on, rect, text, tw, big, wrap, put, cv, map, outline } = PX, bigW = s => [...s].reduce((w, q) => w + (q === ' ' ? 7 : PX.BIG[q][0].length + 1), -1), C = PX.PAL, F = Math.floor, R = Math.round, I = IKON8;
  const T = new Map(); // yazılar bir kez tampona basılır
  const tut = (k, f) => { let b = T.get(k); if (!b) { if (T.size > 400) T.clear(); T.set(k, b = cv(f())); } return b; };
  const temiz = s => [...String(s)].filter(q => q === ' ' || PX.F[q]).join('');
  function yaz(c, s, x, y, col, o = {}) { s = temiz(s); const w = tw(s, o.b), b = tut(s + col + (o.b ? 1 : 0) + (o.bg || ''), () => { const g = on(buf(w + 2, 14), () => text(s, 1, 4, col, { b: o.b })); return o.duz ? g : on(buf(w + 4, 16), () => put(outline(g), 0, 0)); }), d = o.duz ? 0 : 1; c.drawImage(b, R(x - (o.al === 'c' ? w / 2 : o.al === 'r' ? w : 0)) - 1 - d, R(y) - 4 - d); return w; }
  const kutu = (c, x, y, w, h, k) => { c.fillStyle = C[k]; c.fillRect(R(x), R(y), R(w), R(h)); };
  function cubuk(c, x, y, w, h, o, a, b, z) { kutu(c, x - 1, y - 1, w + 2, h + 2, 'k'); kutu(c, x, y, w, h, z); const q = R(w * Math.max(0, Math.min(1, o))); if (q) { kutu(c, x, y, q, h, a); if (h > 3) kutu(c, x, y, q, 1, b); } }
  const yuzB = {}; function yuz(id, altin) { if(id==='v2_akim'&&D.V2?.akimArt)return D.V2.akimArt.face; if(D.V2?.rosterArt?.[id])return D.V2.rosterArt[id].face; const Y = window.FIGUR8?.yuz?.[id]; if (!Y) return null; const k = id + (altin ? 1 : 0); return yuzB[k] || (yuzB[k] = cv(altin ? PX.altin(Y) : Y)); }
  const mini = id => { const b = window.GORSEL8?.yetenekK?.[id]; return b && cv(b); };
  const PARS = map(`
.y.y.y.
yyyyyyy
.yqyqy.
.yyyyy.`), PARS0 = map(`
.S.S.S.
SSSSSSS
.SsSsS.
.SSSSS.`), OKSAG = outline(map(`
ee.....
eeee...
.eeeee.
..eeeee
.eeeee.
eeee...
RR.....`));
  const CIZGI = 10; // satır aralığı

  function ciz(c, s, W, H, ek = {}) {
    const p = s.p, u = ek.ust || 0; c.save(); c.imageSmoothingEnabled = false; c.globalAlpha = 1;
    // sol üst: yüz, ad, level, can, EXP
    kutu(c, 3, 3 + u, 26, 26, 'k'); kutu(c, 4, 4 + u, 24, 24, 'Y'); kutu(c, 4, 4 + u, 23, 1, 'y'); kutu(c, 4, 4 + u, 1, 23, 'y'); kutu(c, 5, 5 + u, 22, 22, 'k'); const y0 = yuz(s.ch.id, s.gold20); if (y0) c.drawImage(y0, 5, 5 + u);
    const w0 = yaz(c, s.ch.n, 32, 5 + u, 'w'); yaz(c, 'Lv ' + p.lv, 32 + w0 + 4, 5 + u, 'y');
    const cw = 64; cubuk(c, 32, 15 + u, cw, 9, p.hp / p.maxhp, 'e', 'f', 'r'); yaz(c, Math.ceil(p.hp) + '/' + Math.ceil(p.maxhp), 32 + cw / 2, 16 + u, 'w', { al: 'c', duz: 1 });
    cubuk(c, 32, 26 + u, cw, 3, p.xp / p.need, 'T', 'T', 't');
    const akim=s.ch.id==='v2_akim',offset=akim?13:0;
    if(akim){const st=s.hx.st; cubuk(c,32,32+u,cw,10,st.charge/100,'T','w','t');yaz(c,st.form>0?'ENERJİ':'YÜK '+F(st.charge),32+cw/2,33+u,'w',{al:'c'});}
    // yetenekler: küçük resim ve seviyesi; 7'den fazlası ikinci sıraya geçer
    let i = 0; const yan = Math.max(4, Math.min(10, F((W - 28) / 18)));
    for (const id in p.sk) { const x = 4 + (i % yan) * 18, y = 33 + u + offset + F(i / yan) * 19, usta = ek.usta?.(id), m = mini(id); if (m) c.drawImage(m, x, y); else { kutu(c, x, y, 16, 16, 'k'); kutu(c, x + 1, y + 1, 14, 14, s.skMap[id].pool === 'ortak' ? '5' : 'Y'); kutu(c, x + 2, y + 2, 12, 12, 'd'); }
      const n = p.sk[id] >= 5 ? '★' : String(p.sk[id]), nw = tw(n); kutu(c, x + 15 - nw, y + 8, nw + 2, 9, 'k'); yaz(c, n, x + 16 - nw, y + 9, usta || p.sk[id] >= 5 ? 'y' : 'w', { duz: 1 }); i++; }
    // sağ üst: dalga (duraklat düğmesinin altı)
    const dal = s.kb ? s.kb.n+' '+Game.clock(s.t) : 'Dalga ' + Math.max(1, s.wave) + (s.endless ? '' : '/15'), sira = Math.ceil(i / yan), genis = Math.max(tw(temiz(dal), 1), s.ol.lanet ? tw(temiz('Lanet: ' + s.ol.lanet.n)) : 0, 60); let sy = 33 + u + offset + (i && 4 + Math.min(i, yan) * 18 > W - 8 - genis ? sira * 19 : 0); // yetenek sırasına değecekse altına iner
    yaz(c, dal, W - 5, sy, 'q', { b: 1, al: 'r' }); sy += CIZGI;
    if (!s.kb && !s.boss && s.wave && s.betweenT <= 0 && s.wave % 5) { cubuk(c, W - 65, sy, 60, 2, s.waveT / s.waveLen, 'f', 'f', 'm'); sy += 5; }
    if (s.ol.kesilen) { for (let j = 0; j < 5; j++) c.drawImage(cv(j < s.ol.kesilen % 5 ? PARS : PARS0), W - 47 + j * 9, sy); sy += 7; }
    if (s.ol.lanet || s.ol.av) yaz(c, s.ol.lanet ? 'Lanet: ' + s.ol.lanet.n : 'Av çağrısı', W - 5, sy + 1, s.ol.lanet ? 'v' : 'f', { al: 'r' });
    // boss
    if (s.boss) { const b = s.boss, bw = W - 28; yaz(c, b.n, 14, H - 29, 'q', { b: 1 }); cubuk(c, 14, H - 18, bw, 7, b.hp / b.max, 'e', 'f', 'r'); kutu(c, 13, H - 20, bw + 2, 1, 'Y'); kutu(c, 13, H - 10, bw + 2, 1, 'Y');
      if (b.age > 45) yaz(c, 'Yorgun ×' + (1 + .5 * F((b.age - 45) / 15 + 1)).toFixed(1).replace('.', ','), W - 14, H - 29, 'y', { al: 'r' }); }
    if (s.banner.t > 0) bant(c, s.banner.txt, W, F(H * .3), s.banner.t);
    for (const f of s.fx) if (f.k === 'toast' && f.t < f.d) { const n = satir(f.txt, W - 16); n.forEach((q, j) => yaz(c, q, W / 2, H * .42 - f.t * 7 + j * CIZGI, 'y', { al: 'c', b: 1 })); }
    if (s.tutorial && s.wave <= 1 && s.t < 9) { const n = [...satir('Ekranın altına dokunup sürükle (PC: WASD ya da oklar).', W - 24), ...satir('Saldırı kendiliğinden olur. EXP taşlarını topla!', W - 24)], h = n.length * CIZGI + 7, y = H - 32 - h; kutu(c, 5, y - 1, W - 10, h + 2, 'k'); kutu(c, 6, y, W - 12, h, 'Y'); kutu(c, 7, y + 1, W - 14, h - 2, 'n'); n.forEach((q, j) => yaz(c, q, W / 2, y + 5 + j * CIZGI, 'w', { al: 'c', duz: 1 })); }
    c.restore();
  }
  const satir = (s, w) => wrap(temiz(s), w, 0);
  // orta bant: kısa yazı başlık harfiyle, sığmazsa kalın harfle
  function bant(c, s, W, y, t) { if (t < .25 && F(t * 20) % 2) return; const b = [...s].every(q => q === ' ' || PX.BIG[buyuk(q)]) && bigW(ust(s)) < W - 8; kutu(c, 0, y - 14, W, 26, 'k'); kutu(c, 0, y - 13, W, 1, 'Y'); kutu(c, 0, y + 10, W, 1, 'Y');
    if (b) c.drawImage(tut('B' + s, () => on(buf(bigW(ust(s)) + 4, 24), () => big(ust(s), (bigW(ust(s)) + 4) >> 1, 5))), R(W / 2 - bigW(ust(s)) / 2) - 2, y - 14); else satir(s, W - 10).slice(0, 2).forEach((q, j, n) => yaz(c, q, W / 2, y - 5 + (j - (n.length - 1) / 2) * CIZGI, 'y', { b: 1, al: 'c' })); }
  const ust = s => s.toLocaleUpperCase('tr-TR'), buyuk = q => ust(q);
  // hasar sayısı: x,y oyun pikseli; kritik kalın ve sarı. Büyüme yok, yalnız yükselir (yükselmeyi çağıran hesaplar)
  const sayi = (c, x, y, n, kritik) => yaz(c, n, x, y, kritik ? 'y' : 'w', { al: 'c', b: kritik });
  // ekran dışındaki elit ya da boss'u gösteren ok: 8 yön, döndürme yok
  const YON = new Map(); function ok(c, x, y, a) { const n = ((R(a / (Math.PI / 4)) % 8) + 8) % 8; let b = YON.get(n); if (!b) YON.set(n, b = okB(n)); c.drawImage(cv(b), R(x) - 6, R(y) - 6); }
  const okB = n => outline(on(buf(11, 11), () => { const a = n * Math.PI / 4, X = Math.cos(a), Y = Math.sin(a), k = n % 2; for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const q = x * X + y * Y, v = Math.abs(-x * Y + y * X); if (k ? q > -2 && v < 5.2 - q && q < 6 : q >= -3 && v <= 4 - Math.max(0, q) && q < 5) PX.px(x + 5, y + 5, v > 2.5 ? 'R' : 'e'); } }));
  return { ciz, sayi, ok, yaz, cubuk };
})();
