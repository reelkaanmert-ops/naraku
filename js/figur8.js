// 8 bit figürlerin oyuna bağlanması: hangi karenin, hangi renkte, nereye basılacağını seçer. Kareler sanat/8bit/figur/ dosyalarında.
// Yalnız çizer, savaş kuralına dokunmaz. x, y her yerde ayak noktasıdır (dünya birimi).
window.FG8 = (() => {
  const F = Math.floor, F8 = () => window.FIGUR8, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // renk ve seyreltme hâlleri: her kare için bir kez üretilir
  const HAL = {
    parlak: b => { const o = PX.buf(b.w, b.h); for (let i = 0; i < o.d.length; i++) if (b.d[i]) o.d[i] = b.d[i] === PX.ID.k ? PX.ID.k : PX.ID.q; return o; }, buz: b => PX.buzlu(b), tas: b => PX.tasli(b),
    ...Object.fromEntries([1, 2, 3].map(n => ['s' + n, b => { const o = PX.buf(b.w, b.h); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (PX.bay(x, y) + .5 > n / 4) o.d[y * b.w + x] = b.d[y * b.w + x]; return o; }]))
  };
  function hal(b, ad) { if (!ad) return b; const k = '_' + ad; if (!b[k]) { const o = HAL[ad](b); o.ax = b.ax; o.ay = b.ay; b[k] = o; } return b[k]; }
  const koy = (c, b, x, y, f, h) => P8.bas(c, hal(b, h), x, y, { ax: b.ax, ay: b.ay, flip: f < 0 });
  const kare = (s, ad, i) => { const L = s[ad] || s.bekle; return L[((F(i) % L.length) + L.length) % L.length]; }, son = (s, ad, i) => { const L = s[ad]; return L[clamp(F(i), 0, L.length - 1)]; };
  // yere basan sert kenarlı gölge
  const GL = new Map(); function golge(c, x, y, r) { let cv = GL.get(r); if (!cv) { const h = Math.max(1, Math.round(r * .32)); cv = document.createElement('canvas'); cv.width = r * 2 + 1; cv.height = h * 2 + 1; const g = cv.getContext('2d'); g.fillStyle = 'rgba(7,6,12,.5)'; for (let j = -h; j <= h; j++) { const w = F(r * Math.sqrt(Math.max(0, 1 - (j / (h + .4)) ** 2))); g.fillRect(r - w, j + h, w * 2 + 1, 1); } GL.set(r, cv); } P8.bas(c, cv, x, y, { ax: r, ay: cv.height >> 1 }); }
  // yerde 1 piksellik halka; seyrek: noktalı
  const HK = new Map(); function halka(c, x, y, r, col, seyrek, yas = .55) { const q = c.getTransform().a, rx = Math.round(r * q), ry = Math.max(1, Math.round(r * q * yas)), k = rx + ',' + ry + col + (seyrek ? 1 : 0); let cv = HK.get(k); if (!cv) { if (HK.size > 300) HK.clear(); const b = PX.buf(rx * 2 + 1, ry * 2 + 1), n = Math.ceil(rx * 9); PX.on(b, () => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832; if (seyrek && F(i / n * rx * 3) % 2) continue; PX.px(Math.round(rx + Math.cos(a) * rx), Math.round(ry + Math.sin(a) * ry), col); } }); cv = PX.cv(b); HK.set(k, cv); } P8.bas(c, cv, x, y, { ax: rx, ay: ry }); }
  // figür altındaki can çubuğu; w oyun pikseli
  function cubuk(c, x, y, w, o, col = 'e', dy = 2, h = 1) { const m = c.getTransform(), X = Math.round(m.a * x + m.e) - (w >> 1), Y = Math.round(m.d * y + m.f) + dy; P8.duz(c, () => { c.fillStyle = PX.PAL.k; c.fillRect(X - 1, Y - 1, w + 2, h + 2); c.fillStyle = PX.PAL.r; c.fillRect(X, Y, w, h); c.fillStyle = PX.PAL[col]; c.fillRect(X, Y, Math.ceil(w * clamp(o, 0, 1)), h); }); }

  // vuruş parlaması: sürekli hasarda yanıp sönmesin diye en çok 0,8 sn'de bir, kısa süre
  function parla(e, t, vuruldu) { if (vuruldu && !(t - e.pz < .8)) e.pz = t; return t - e.pz < .05; }
  function kahraman(c, s, t) {
    const p = s.p, id = s.ch.id, L = p.bear > 0 ? F8().yardimci.ayi : (s.gold20 ? F8().altin : F8().kahraman)[id], v = p.wt || t, tas = s.pet && s.pet.stone > 0;
    golge(c, p.x, p.y, p.bear > 0 ? 14 : 9); halka(c, p.x, p.y, 27, P8.renk(s.ch.c), 1, .4);
    let b; if (tas) b = L.bekle[0]; else if (p.atkAnim > 0) b = son(L, 'saldir', (1 - p.atkAnim) * 3); else if (p.inv > .2 && p.inv <= .35) b = L.vurul[0]; else if (p.moving) b = kare(L, 'yuru', v / .12); else b = kare(L, 'bekle', t / .45);
    const ak = p.atkAnim > .55 && !tas ? Math.sin((1 - p.atkAnim) / .45 * Math.PI) : 0, h = tas ? 'tas' : p.invis > 0 ? 's2' : p.inv > .3 && p.inv <= .35 ? 'parlak' : p.inv > 0 && p.inv <= .35 && ((t * 12) | 0) % 2 ? 's1' : ''; if (p.inv > .4) halka(c, p.x, p.y, 34, 'q', 0, .4); // uzun dokunulmazlık: yerde parlak halka
    if (p.twin > 0) koy(c, b, p.x - 24 * p.f, p.y + 4, p.f, 's2');
    koy(c, b, p.x + p.f * ak * 7, p.y, p.f, h);
    if (p.shield) EFEKT8.kalkan(c, p.x, p.y, t, 'kalkan'); if (p.manaShield) EFEKT8.kalkan(c, p.x, p.y, t + .4, 'mana');
  }
  // canavar: '@s0' asker, '@b1' bekçi (vuruyor), '#tür' heykel, '%tür' taşlaşıyor
  function canavar(c, e, t) {
    const y8 = F8(), a = e.type[0], f = e.vx < 0 ? -1 : 1, v = t + e.seed;
    if (a === '@') { const L = y8.yardimci[e.type[1] === 'b' ? 'bekci' : 'asker']; golge(c, e.x, e.y, e.type[1] === 'b' ? 12 : 7); koy(c, e.type[2] === '1' ? L.saldir[1] : kare(L, 'yuru', v / .12), e.x, e.y, f); return; }
    const tur = a === '#' || a === '%' ? e.type.slice(1) : e.type, L = e.elite ? y8.elit[e.elite] : y8.canavar[tur];
    if (e.petK && e.petK < .55) return; // mimik yuttu
    if (a === '#') { golge(c, e.x, e.y, 11); NESNE8.kaide(c, e.x, e.y); koy(c, L.bekle[0], e.x, e.y - 8, f, parla(e, t, e.flash > 0) ? 'parlak' : 'tas'); return; }
    const don = e.frozen > 0, dur = don || e.stun > 0 || e.root > 0; let b;
    if (e.hitA > 0 && !e.elite) b = L.vurul[0]; else if (e.elite && e.fitil > 0) b = kare(L, 'uyari', t / .1); else if (dur) b = L.bekle[0];
    else if (e.ranged && e.shootT < .2) b = L.saldir[0]; else if (e.ranged && e.shootT > 2) b = son(L, 'saldir', 1 + (2.2 - e.shootT) / .1); else if (e.hitCd > .5) b = son(L, 'saldir', 1 + (.7 - e.hitCd) / .1);
    else b = kare(L, 'yuru', v / (tur === 'yarasa' ? .09 : .12));
    golge(c, e.x, e.y, e.elite ? 13 : tur === 'yarasa' ? 6 : 8);
    if (e.elite) halka(c, e.x, e.y, 44, { kalkanli: '6', bolunen: 'L', patlayan: 'f' }[e.elite], 1, .4);
    const hk = e.hitA > 0 ? Math.sin(e.hitA / .16 * Math.PI) * 6 * Math.cos(e.va || 0) : 0;
    koy(c, b, e.x + hk, e.y, f, parla(e, t, e.flash > 0 || e.hitA > 0) ? 'parlak' : don ? 'buz' : a === '%' && ((t * 8) | 0) % 2 ? 'tas' : '');
    if (e.elite) { const k = e.kalkanMax ? e.kalkan / e.kalkanMax : 0; if (k > 0) koy(c, y8.kalkanKubbe[k < .35 ? 0 : k < .7 ? 1 : 2], e.x, e.y, f); cubuk(c, e.x, e.y, 20, e.hp / e.max, 'e', 4, 2); if (k > 0) cubuk(c, e.x, e.y, 20, k, '6', 1); }
    else if (e.hp < e.max) cubuk(c, e.x, e.y, 9, e.hp / e.max);
  }
  function boss(c, b, t) {
    const L = F8().boss[b.bid], f = b.vx < 0 ? -1 : 1; let ad = 'yuru', i = t / .13, tek = 0;
    const uz = b.bid === 'ejder' ? [b.t1, 5.5, .9] : b.bid === 'goblinSef' ? [b.t2, 3, 1.1] : [0, 0, 0]; const g = uz[1] - uz[0]; // uzak saldırıdan geçen süre
    if (b.frozen > 0 || b.stun > 0) { ad = 'bekle'; i = 0; } else if (b.state === 'tele' || (uz[1] && g >= 0 && g < uz[2] && b.age > 3.2)) { ad = 'uyari'; i = t / .22; }
    else if (b.state === 'charge') { ad = 'saldir'; i = 1; tek = 1; } else if (uz[1] && g >= uz[2] && g < uz[2] + .3 && b.age > 3.2) { ad = 'saldir'; i = (g - uz[2]) / .1; tek = 1; } else if (b.atk > 0) { ad = 'saldir'; i = (1 - b.atk) / .34; tek = 1; }
    golge(c, b.x, b.y, 26); koy(c, tek ? son(L, ad, i) : kare(L, ad, i), b.x, b.y, f, parla(b, t, b.flash > 0) ? 'parlak' : b.frozen > 0 ? 'buz' : '');
  }
  function pet(c, id, q) {
    const L = F8().pet[id]; golge(c, q.x, q.y, id === 'kuzgun' || id === 'fener' ? 6 : 9);
    koy(c, q.a > 0 ? son(L, 'saldir', q.a * L.saldir.length) : q.r > .45 ? kare(L, 'yuru', q.ph * L.yuru.length) : kare(L, 'bekle', q.t / .45), q.x, q.y, q.f);
    if (q.carry.length) cubuk(c, q.x + q.f * 22, q.y - 34, 3, 1, 'L', 0, 2); // kuzgunun taşıdığı taş
  }
  // çağrılanlar: robot, devRobot, taret, drone, kurt, bekci...; vur: vuruş anı
  function yardimci(c, ad, x, y, f, t, vur, h) { const L = F8().yardimci[ad]; golge(c, x, y, ad === 'devRobot' || ad === 'bekci' ? 14 : ad === 'drone' ? 4 : 8); koy(c, vur ? L.saldir[1] : kare(L, 'yuru', t / .12), x, y, f, h); }
  // ölen canavar: vurulma karesi savrulur ve seyrelerek silinir; k 0..1
  function olen(c, e, x, y, k) { const a = e.type[0]; if (a === '@') return; const y8 = F8(), L = e.elite ? y8.elit[e.elite] : y8.canavar[a === '#' || a === '%' ? e.type.slice(1) : e.type]; if (L) koy(c, L.vurul[0], x, y, e.vx < 0 ? -1 : 1, k < .2 ? 'parlak' : ['', 's1', 's2', 's3'][Math.min(3, F(k * 4))]); }
  return { kahraman, canavar, boss, pet, yardimci, olen, golge, halka, cubuk, hal };
})();
