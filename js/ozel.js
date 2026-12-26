// Karaktere özel eşyalar: veri, düşme, güçlendirme ve savaş etkisi (plan §6e).
// data.js, heroes.js ve heroes2.js'ten sonra, game.js ve meta.js'ten önce yüklenir. DOM kullanmaz.
// Yeni karakter eklemek: L içine bir satır yeter (ad, stat, etki değerleri, yazı ve davranış).
window.OZEL = (() => {
  const { PLUS_U, SELL, MERGE_COST } = D;
  const pc = v => (v >= .3 ? Math.round(v * 100) : Math.round(v * 1000) / 10).toLocaleString('tr-TR');
  // st: hasar ya da can. v: etkinin sıradan / nadir / epik / efsanevi değeri. t: yazı ({v} = yüzde).
  // Her değer bir öncekinin en az 1,45 katı: +0 üst nadirlik, +9 alt nadirlikten hiçbir zaman zayıf olmaz.
  const L = {
    savasci: { n: 'Son Nöbet Kalkanı', st: 'can', v: [1.2, 1.8, 2.7, 4], t: 'Hasar alınca kalkan çınlar: çevrendeki canavarlar itilir ve hasarının %{v} kadarını yer. 4 saniyede bir.' },
    okcu: { n: 'Rüzgâr Yayı', st: 'hasar', v: [.6, .9, 1.4, 2.1], t: 'Her 6. atışta bir rüzgâr oku da çıkar: yolundaki bütün canavarları deler, hasarının %{v} kadarını vurur.' },
    buyucu: { n: 'Kırık Yıldız Asası', st: 'hasar', v: [.35, .55, .8, 1.2], t: 'Her 4. büyüde kalabalığın üstüne bir yıldız kırığı düşer, hasarının %{v} kadarını vurur.' },
    akim: { n: 'Fırtına Bobini', st: 'hasar', v: [.5, .75, 1.1, 1.65], t: 'Her 10. vuruşta bobin boşalır: en yakın 5 canavara hasarının %{v} kadar şimşek çakar.' },
    bastion: { n: 'Kale Eldiveni', st: 'can', v: [.04, .06, .09, .135], t: 'Yakınında en az 3 canavar varken gelen hasar %{v} azalır.' },
    golge: { n: 'Gece Dişi', st: 'hasar', v: [.07, .11, .16, .24], t: 'Hiç yara almamış canavara vuruşun %{v} fazla hasar verir.' },
    merhem: { n: 'Şafak Feneri', st: 'can', v: [.01, .015, .023, .035], t: 'Her 12 kesişte canının %{v} kadarı dolar.' },
    kuyruklu: { n: 'Yıldız Pusulası', st: 'hasar', v: [.5, .75, 1.1, 1.65], t: 'Her 8. atışta kalabalığın üstüne bir kuyruklu yıldız iner, hasarının %{v} kadarını vurur.' },
    yanki: { n: 'Çatlak Çan', st: 'hasar', v: [.6, .9, 1.4, 2.1], t: 'Her 5. vuruşta çan çalar: ses bütün çevrene yayılır, hasarının %{v} kadarını vurur.' },
    gelgit: { n: 'Dip Mızrağı', st: 'hasar', v: [.7, 1.1, 1.6, 2.4], t: 'Her 5. dalgada hedefin altından su fışkırır: hasarının %{v} kadarını vurur, 2 saniye yavaşlatır.' },
    cark: { n: 'Usta Anahtarı', st: 'hasar', v: [.6, .9, 1.4, 2.1], t: 'Her 10. atışta anahtar kıvılcım saçar: en yakın 3 canavarın olduğu yer patlar, hasarının %{v} kadarını vurur.' },
    boz: { n: 'Ata Başlığı', st: 'hasar', v: [.4, .6, .9, 1.35], t: 'Her 6. pençede ata ayı da pençe atar: hedefin çevresindeki bütün canavarlara hasarının %{v} kadarını vurur.' },
    kutle: { n: 'Karanlık Çekirdek', st: 'hasar', v: [.3, .45, .7, 1.05], t: 'Her 5. kürede hedefin çevresi içeri çöker: canavarlar bir noktaya toplanır, hasarının %{v} kadarını yer.' },
    mezarci: { n: 'Ölü Çobanı Asası', st: 'hasar', v: [.4, .6, .9, 1.35], t: 'Her 25 kesişte asa uğuldar: çevrendekiler 1 saniye korkup kaçar ve hasarının %{v} kadarını yer.' },
    tasgoz: { n: 'Geri Bakan Ayna', st: 'hasar', v: [2.2, 3.3, 5, 7.5], t: 'Her 5 saniyede ayna en yakın 5 canavara bakar: 1 saniye donarlar, hasarının %{v} kadarını yerler.' },
    zincir: { n: 'Cellat Kancası', st: 'hasar', v: [.05, .08, .12, .18], t: 'Uzağındaki canavarlara %{v} fazla hasar verirsin.' },
    kovan: { n: 'Kraliçe Tacı', st: 'hasar', v: [.3, .45, .7, 1.05], t: 'Her 8 kesişte taç üç muhafız arı salar: en yakın 3 canavara hasarının %{v} kadarını vururlar.' },
    falci: { n: 'Kanlı Joker', st: 'hasar', v: [2.6, 3.9, 6, 9], t: 'Her 13 saniyede joker açılır: en yakın 5 canavara hasarının %{v} kadarını vurur.' },
    adak: { n: 'Dolmayan Kadeh', st: 'can', v: [.005, .008, .012, .018], t: 'Canın %75 altındayken verdiğin hasarın %{v} kadarı can olarak döner.' },
  };
  const STAT = [.02, .04, .08, .16]; // ana stat, nadirlikle iki katına çıkar (silahın 5 / 10 / 20 / 40'ından küçük)
  const plus = it => it.p || 0, mul = it => 1 + .05 * plus(it);
  const val = it => STAT[it.r] * mul(it), eff = it => L[it.c].v[it.r] * mul(it);
  const statTxt = it => `+%${pc(val(it))} ${L[it.c].st}`, effTxt = it => L[it.c].t.replace('{v}', pc(eff(it)));

  // ---------- kayıt: ST.oz ----------
  // inv: [{u, c: karakter, r: nadirlik, p: + seviyesi}], eq: {karakter: u}, since: son düşenden beri kesilen boss, u: sıradaki numara, run: süren savaş {w: bakılan son boss dalgası, l: düşenler}
  const fresh = () => ({ inv: [], eq: {}, since: 0, ilk: false, u: 1 });
  const worn = (o, c) => o.inv.find(x => x.u === o.eq[c]), isWorn = (o, it) => o.eq[it.c] === it.u;
  const better = (o, it) => { const w = worn(o, it.c); return !w || val(it) > val(w) + 1e-9; };
  function add(o, c, r, p) { const it = { u: o.u++, c, r }; if (p) it.p = p; o.inv.push(it); return it; }
  // gearBonus() sonucuna eklenir; takılı eşya yalnız kendi karakterinde çalışır
  function addTo(g, o, c) { const it = worn(o, c); if (it) g[L[c].st] += val(it); return g; }

  // ---------- düşme ----------
  const DROP = { 5: .04, 10: .07, 15: .1 }, SONSUZ = .03, SUZ = 25, PAY = .6, NAD = [.92, .07, .01, 0], KABUS = [0, .92, .075, .005];
  // boss kesilince bir kez çağrılır. c: oynanan karakter, open: açık karakterler. Eşya düştüyse çantaya ekleyip döndürür.
  function roll(o, { wave, c, open, kabus = 0, rnd = Math.random }) {
    o.since++;
    const kesin = !o.ilk || o.since >= SUZ;
    if (rnd() >= (DROP[wave] ?? SONSUZ) && !kesin) return null;
    o.since = 0; o.ilk = true;
    const tab = kabus && wave === 15 ? KABUS : NAD; let q = rnd(), r = 0; while (r < 3 && q >= tab[r]) q -= tab[r++]; if (!tab[r]) r = tab.findIndex(x => x);
    const has = o.inv.some(x => x.c === c), oth = open.filter(x => x !== c && L[x]);
    const to = !L[c] ? oth[(rnd() * oth.length) | 0] : !has || !oth.length || rnd() < PAY ? c : oth[(rnd() * oth.length) | 0];
    if (!to) return null;
    const it = add(o, to, r); if (to === c && !worn(o, c)) o.eq[c] = it.u; // oynadığın karakterin yuvası boşsa kendiliğinden takılır
    return it;
  }

  // ---------- güçlendirme, + seviyesi, satış ----------
  const plusCost = it => PLUS_U[it.r] * (plus(it) + 1), plusL = (r, p) => PLUS_U[r] * p * (p + 1) / 2;
  const sell = it => SELL[it.r] + Math.floor(plusL(it.r, plus(it)) / 2);
  // malzeme: aynı nadirlikte başka iki özel eşya, hangi karakterin olduğu fark etmez. Sıra: takılı olmayan, + seviyesi düşük, başka karakterin
  const mats = (o, it) => it.r > 2 ? [] : o.inv.filter(x => x !== it && x.r === it.r).sort((a, b) => isWorn(o, a) - isWorn(o, b) || plus(a) - plus(b) || (a.c === it.c) - (b.c === it.c) || a.u - b.u);
  const auto = (o, it) => mats(o, it).filter(x => !isWorn(o, x)).slice(0, 2);
  const upCost = it => MERGE_COST[it.r];
  // sonuç: + ücretleri aktarılır, artanı altın olarak döner (ekipman birleştirmesiyle aynı kural)
  function upPlan(it, m) { const T = [it, ...m].reduce((t, x) => t + plusL(x.r, plus(x)), 0), r = it.r + 1; let p = 0; while (p < 9 && plusL(r, p + 1) <= T) p++; return { r, p, back: T - plusL(r, p) }; }
  function up(o, it, m) {
    const q = upPlan(it, m); o.inv = o.inv.filter(x => !m.includes(x));
    for (const x of m) if (isWorn(o, x)) delete o.eq[x.c];
    it.r = q.r; if (q.p) it.p = q.p; else delete it.p; return q;
  }
  return { L, STAT, DROP, SUZ, PAY, NAD, KABUS, fresh, add, addTo, worn, isWorn, better, val, eff, statTxt, effTxt, plus, pc, roll, plusCost, sell, mats, auto, upCost, upPlan, up };
})();

// ---------- savaş: S.oz = OZELX(API, takılı eşya) ----------
window.OZELX = (A, it) => {
  const c = it.c, v = OZEL.eff(it), P = () => A.S.p, S = () => A.S, col = (D.CHARS.find(x => x.id === c) || {}).lc || '#ffd870';
  let n = 0, prev = 0, kills = 0, cd = 0, T = 0, near3 = false;
  const HO = { pet: 1, oz: 1 }; // pet: can çalma ve yetenek zincirlerini tetiklemez
  const fx = (t2, o) => S().fx.push({ k: 'ozel', t2, col, t: 0, d: .5, ...o });
  const say = () => { const p = P(); fx('ikon', { c, d: .7, f: p, x: p.x, y: p.y }); };
  const inR = (x, y, r) => A.targets().filter(e => e.hp > 0 && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r * .5) ** 2);
  const area = (x, y, r, o = {}, look = 'halka') => { fx(look, { x, y, r }); for (const e of inR(x, y, r)) A.hurt(e, P().dmg * v, { ...HO, ...o, from: { x, y } }); };
  const yakin = (k, r = 280) => { const p = P(); return inR(p.x, p.y, r).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, k); };
  const tgt = () => { const p = P(); return A.nearest(p.x, p.y, 320); };
  // her N. saldırıda
  const EV = {
    okcu: [6, () => { const p = P(), t = tgt(); if (!t) return; const a = Math.atan2(t.y - p.y, t.x - p.x); fx('ruzgar', { x: p.x, y: p.y - 20, a, r: 360, d: .45 });
      for (const e of A.targets()) { const dx = e.x - p.x, dy = e.y - 16 - (p.y - 20), al = dx * Math.cos(a) + dy * Math.sin(a), sd = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (al > 0 && al < 360 && sd < 16 + e.r) A.hurt(e, p.dmg * v, { ...HO, kb: 12 }); } }],
    buyucu: [4, () => { const t = A.densest(); if (t) area(t.x, t.y, 70, {}, 'yildiz'); }],
    akim: [10, () => { const p = P(); for (const e of yakin(5)) { fx('simsek', { x: p.x, y: p.y - 24, x2: e.x, y2: e.y - 14, d: .3 }); A.hurt(e, p.dmg * v, HO); } }],
    kuyruklu: [8, () => { const t = A.densest(); if (t) area(t.x, t.y, 80, {}, 'yildiz'); }],
    yanki: [5, () => { const p = P(); area(p.x, p.y, 130, { kb: 14 }); }],
    gelgit: [5, () => { const t = tgt(); if (!t) return; const { x, y } = t; for (const e of inR(x, y, 75)) { e.slow = Math.max(e.slow, 2); } area(x, y, 75, {}, 'su'); }],
    cark: [10, () => { for (const e of yakin(3)) area(e.x, e.y, 42, {}, 'patla'); }],
    boz: [6, () => { const t = tgt(); if (t) area(t.x, t.y, 80, { kb: 10 }, 'pence'); }],
    kutle: [5, () => { const t = tgt(); if (!t) return; const { x, y } = t; for (const e of inR(x, y, 110)) if (!e.isBoss) { e.x += (x - e.x) * .6; e.y += (y - e.y) * .6; } area(x, y, 90, {}, 'cokme'); }],
  }[c];
  const KILL = {
    merhem: [12, () => { const p = P(); A.heal(p.maxhp * v); fx('halka', { x: p.x, y: p.y, r: 34 }); }],
    mezarci: [25, () => { const p = P(); for (const e of inR(p.x, p.y, 150)) if (!e.isBoss) e.fear = Math.max(e.fear, 1); area(p.x, p.y, 150); }],
    kovan: [8, () => { const p = P(); for (const e of yakin(3)) { fx('ari', { x: p.x, y: p.y - 30, x2: e.x, y2: e.y - 14, d: .35 }); A.hurt(e, p.dmg * v, HO); } }],
  }[c];
  const TIME = {
    tasgoz: [5, () => { const p = P(), Y = yakin(5, 220); for (const e of Y) { fx('bakis', { x: p.x, y: p.y - 34, x2: e.x, y2: e.y - 14, d: .4 }); A.hurt(e, p.dmg * v, { ...HO, stun: 1 }); } return Y.length; }],
    falci: [13, () => { const Y = yakin(5); for (const e of Y) { fx('kart', { x: e.x, y: e.y - 14, d: .5 }); A.hurt(e, P().dmg * v, HO); } return Y.length; }],
  }[c];
  let bekle = 0; // kesişle tetiklenen etki bir sonraki karede çalışır, zincirleme ölüm içinde çalışmaz
  return {
    it,
    mul(e, o) {
      if (o.oz) return 1; const p = P();
      if (c === 'golge') return e.hp >= e.max * .999 ? 1 + v : 1;
      if (c === 'zincir') return A.dist2(e, p) > 110 * 110 ? 1 + v : 1;
      return 1;
    },
    hit(e, d) { if (c === 'adak') { const p = P(); if (p.hp < p.maxhp * .75) A.heal(d * v); } },
    kill() { if (KILL && ++kills % KILL[0] === 0) bekle++; },
    hurt(d) { // zırhtan önce çağrılır; ikisi de çarpan olduğu için sıra fark etmez
      if (c === 'bastion' && near3) d *= 1 - v;
      if (c === 'savasci' && cd <= 0) { cd = 4; bekle++; }
      return d;
    },
    tick(dt) {
      const p = P(); cd -= dt; T += dt;
      if (c === 'bastion') near3 = inR(p.x, p.y, 110).length >= 3;
      if (EV) { if (p.atkAnim > prev + .01 && ++n % EV[0] === 0) { say(); EV[1](); } prev = p.atkAnim; }
      if (TIME && T >= TIME[0] && TIME[1]()) { T = 0; say(); }
      if (bekle) { bekle = 0; say(); if (KILL) KILL[1](); else area(p.x, p.y, 105, { kb: 45 }); }
    },
  };
};
// çizim: game.js fx döngüsünde f.k === 'ozel' olanlar. k: 0..1 ilerleme. ell: R.ell
OZELX.draw = (g, f, k) => {
  const q = 1 - k, TAU = Math.PI * 2, el = (x, y, r, a) => { g.globalAlpha = a; g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, TAU); };
  g.save(); g.strokeStyle = g.fillStyle = f.col; g.lineCap = 'round';
  if (f.t2 === 'halka' || f.t2 === 'su' || f.t2 === 'patla' || f.t2 === 'cokme') {
    const kk = f.t2 === 'cokme' ? q : 1 - q * q; g.lineWidth = 5 * q + 1; el(f.x, f.y, f.r * kk + 4, .9 * q + .05); g.stroke(); el(f.x, f.y, f.r * kk * .8 + 2, .22 * q); g.fill();
    if (f.t2 !== 'halka') { g.globalAlpha = q; g.lineWidth = 2.5; for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + 1, r = f.r * kk * .75, x = f.x + Math.cos(a) * r, y = f.y + Math.sin(a) * r * .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 8, y - (f.t2 === 'su' ? 34 : 16) * Math.sin(Math.min(1, k * 1.4) * Math.PI)); g.stroke(); } }
  } else if (f.t2 === 'yildiz') {
    const d = Math.min(1, k * 2.6); if (d < 1) { const x = f.x + 70 * (1 - d), y = f.y - 190 * (1 - d); g.globalAlpha = .9; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 34, y - 92); g.lineTo(x, y); g.stroke(); g.fillStyle = g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + 18, y - 48); g.lineTo(x, y); g.stroke(); g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
    else { const r = f.r * (.5 + .5 * k); el(f.x, f.y, r, .45 * q); g.fill(); g.lineWidth = 3; el(f.x, f.y, r, q); g.stroke(); }
  } else if (f.t2 === 'pence') {
    el(f.x, f.y, f.r, .18 * q); g.fill(); const m = Math.min(1, k * 2.4); g.globalAlpha = q;
    for (const [w, cl] of [[9, f.col], [3.5, '#fff']]) { g.strokeStyle = cl; g.lineWidth = w; for (let i = -1; i < 2; i++) { const x = f.x + i * 26 + 24, y = f.y - 58; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 6 - 10 * m, y + 40 * m, x - 48 * m, y + 78 * m); g.stroke(); } }
  } else if (f.t2 === 'ruzgar') {
    g.translate(f.x, f.y); g.rotate(f.a); const h = f.r * Math.min(1, k * 1.7); for (const [o, w, a] of [[0, 5, .95], [-7, 2.5, .6], [7, 2.5, .6], [-13, 1.5, .4], [13, 1.5, .4]]) { g.globalAlpha = a * q; g.lineWidth = w; g.beginPath(); g.moveTo(Math.max(0, h - 170), o); g.lineTo(h - Math.abs(o) * 2, o * .6); g.stroke(); }
    g.globalAlpha = q; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(h + 14, 0); g.lineTo(h - 6, -6); g.lineTo(h - 2, 0); g.lineTo(h - 6, 6); g.fill();
  } else if (f.x2 != null) { // simsek, ari, bakis: oyuncudan canavara
    const dx = f.x2 - f.x, dy = f.y2 - f.y, l = Math.hypot(dx, dy) || 1;
    if (f.t2 === 'ari') { g.globalAlpha = 1; for (let i = 0; i < 3; i++) { const m = Math.min(1, k * 1.3 - i * .1); if (m <= 0) continue; const x = f.x + dx * m + Math.sin(k * 20 + i * 2) * 6, y = f.y + dy * m + Math.cos(k * 17 + i) * 6; g.fillStyle = '#1a1208'; g.beginPath(); g.arc(x, y, 4.5, 0, TAU); g.fill(); g.fillStyle = '#ffc83a'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } }
    else for (const [w, cl] of [[7, f.col], [2.5, '#fff']]) { g.globalAlpha = q * (w > 3 ? .6 : 1); g.strokeStyle = cl; g.lineWidth = w; g.beginPath(); g.moveTo(f.x, f.y); if (f.t2 === 'simsek') for (let i = 1; i < 5; i++) { const o = (i % 2 ? 9 : -9); g.lineTo(f.x + dx * i / 5 - dy / l * o, f.y + dy * i / 5 + dx / l * o); } g.lineTo(f.x2, f.y2); g.stroke(); }
  } else if (f.t2 === 'kart') {
    g.translate(f.x, f.y - 26 * Math.min(1, k * 3)); g.scale(Math.cos(Math.min(1, k * 2.2) * Math.PI) || .01, 1); g.globalAlpha = Math.min(1, q * 2); g.fillStyle = '#0d080a'; g.fillRect(-11, -16, 22, 32); g.fillStyle = '#c03040'; g.fillRect(-9, -14, 18, 28); g.fillStyle = '#ffe1a0'; g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 0); g.lineTo(0, 8); g.lineTo(-6, 0); g.fill();
  } else if (f.t2 === 'ikon' || f.t2 === 'dusen') {
    const I = OZELX.img(f.c), p = f.f || f, s = f.t2 === 'ikon' ? 26 : 40, y = f.t2 === 'ikon' ? p.y - 78 - 14 * k : f.y - 30 - 26 * Math.min(1, k * 4);
    if (f.t2 === 'dusen') { const b = g.createLinearGradient(0, f.y - 170, 0, f.y); b.addColorStop(0, 'transparent'); b.addColorStop(1, f.col); g.globalAlpha = .55 * Math.min(1, q * 3); g.fillStyle = b; g.fillRect(f.x - 20, f.y - 170, 40, 170); el(f.x, f.y, 28, .6 * Math.min(1, q * 3)); g.fill(); }
    g.globalAlpha = Math.min(1, q * 3); if (I && I.complete && I.naturalWidth) g.drawImage(I, p.x - s / 2, y - s / 2, s, s);
  }
  g.restore(); g.globalAlpha = 1;
};
OZELX.img = (() => { const C = {}; return id => C[id] ??= window.OZELI && window.Image ? Object.assign(new Image(), { src: 'data:image/webp;base64,' + OZELI.P[id] }) : null; })();
