// Sekiz ninja karakterinin özel eşyaları. ozel.js'ten SONRA, game.js ve meta.js'ten ÖNCE yüklenir.
// Düşme, güçlendirme, satış ve pencereler ozel.js / ozel-ui.js'teki ortak kurallarla çalışır. Savaş etkisi, karakterin kendi olayını dinler:
// heroes3.js'teki nesnenin (S.hx.X) ilgili işlevi ilk karede sarılır; heroes3.js değişmez.
Object.assign(OZEL.L, {
  muhur: { n: 'Kanlı Hokka', st: 'hasar', v: [.7, 1.1, 1.6, 2.4], t: 'Kapanan her 2. mühür bir kez daha patlar: ortasındaki canavarlara hasarının %{v} kadarını vurur.' },
  nefes: { n: 'Volkan Dişi', st: 'hasar', v: [.6, .9, 1.4, 2.1], t: 'Dolu nefes üfleyince diş kızışır: en yakın 3 canavarın olduğu yer alev alır, hasarının %{v} kadarını vurur.' },
  suret: { n: 'Boş Maske', st: 'hasar', v: [.5, .75, 1.1, 1.65], t: 'Her 8. vuruşunda bütün suretler çevresini keser, hasarının %{v} kadarını vurur.' },
  firdondu: { n: 'Tel Eldiven', st: 'hasar', v: [.5, .75, 1.1, 1.65], t: 'Yıldızı her yakaladığında eldivenden üç tel fırlar: en yakın 3 canavara hasarının %{v} kadarını vurur.' },
  tomar: { n: 'İnci Olta', st: 'hasar', v: [.7, 1.1, 1.6, 2.4], t: 'Balığın her 2. sıçrayışında çevresinden su fışkırır: hasarının %{v} kadarını vurur, 2 saniye yavaşlatır.' },
  pervane: { n: 'Ay Tozu Şişesi', st: 'hasar', v: [.7, 1.1, 1.6, 2.4], t: 'Her 3. toz bulutunda şişe açılır: kalabalığın üstüne ay tozu yağar, hasarının %{v} kadarını vurur.' },
  sekizkol: { n: 'Ruh Tespihi', st: 'hasar', v: [.6, .9, 1.4, 2.1], t: 'Her 16. yumrukta bir boncuk parlar: hedefin çevresine hasarının %{v} kadarını vurur.' },
  kiragi: { n: 'Donmuş Kalp', st: 'can', v: [.01, .015, .023, .035], t: 'Her 12 çarpışmada canının %{v} kadarı dolar.' },
});
(() => {
  const eski = window.OZELX, BENIM = new Set(['muhur', 'nefes', 'suret', 'firdondu', 'tomar', 'pervane', 'sekizkol', 'kiragi']);
  const yeni = (A, it) => {
    if (!BENIM.has(it.c)) return eski(A, it);
    const c = it.c, v = OZEL.eff(it), S = () => A.S, P = () => A.S.p, HO = { pet: 1, oz: 1 }, col = (D.CHARS.find(x => x.id === c) || {}).lc || '#ffd870';
    let n = 0, sira = [], bagli = null;
    const fx = (t2, o) => S().fx.push({ k: 'ozel', t2, col, t: 0, d: .5, ...o });
    const inR = (x, y, r) => A.targets().filter(e => e.hp > 0 && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r * .5) ** 2);
    const alan = (x, y, r, look = 'halka', o = {}) => { fx(look, { x, y, r }); for (const e of inR(x, y, r)) A.hurt(e, P().dmg * v, { ...HO, ...o, from: { x, y } }); };
    const yakin = (k, r = 280) => { const p = P(); return inR(p.x, p.y, r).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, k); };
    // olay: karakterin hangi işlevi dinlenir. Etki aynı karede değil sıradaki karede çalışır: döngü ve zincirleme ölüm içinde çalışmaz.
    const her = (k, f) => { if (++n % k === 0) sira.push(f); };
    const sar = (X, ad, sonra) => { const f = X[ad]; X[ad] = function (...a) { const r = f.apply(this, a); sonra(a, r); return r; }; };
    const BAG = {
      muhur: X => sar(X, 'kapat', ([m]) => { const x = m.reduce((s, q) => s + q.x, 0) / m.length, y = m.reduce((s, q) => s + q.y, 0) / m.length; her(2, () => alan(x, y, 85, 'patla')); }),
      nefes: X => sar(X, 'ufle', ([k]) => { if (k >= X.enc()) sira.push(() => { for (const e of yakin(3, 230)) alan(e.x, e.y, 42, 'patla'); }); }),
      suret: X => sar(X, 'savur', a => { if (!a[5]) her(8, () => { for (const q of S().hx.st.C) if (q.var) alan(q.x, q.y, 72); }); }),
      firdondu: X => sar(X, 'yakala', () => sira.push(() => { const p = P(); for (const e of yakin(3)) { fx('bakis', { x: p.x, y: p.y - 20, x2: e.x, y2: e.y - 14, d: .3 }); A.hurt(e, p.dmg * v, HO); } })),
      tomar: () => {}, // balığın sıçrayışı tick içinde izlenir
      pervane: X => sar(X, 'attack', (a, r) => { if (r) her(3, () => { const t = A.densest(); if (t) alan(t.x, t.y, 85, 'yildiz'); }); }),
      sekizkol: X => sar(X, 'yumruk', ([e]) => { const { x, y } = e; her(16, () => alan(x, y, 80, 'patla', { kb: 8 })); }),
      kiragi: X => sar(X, 'carp', () => her(12, () => { const p = P(); A.heal(p.maxhp * v); fx('halka', { x: p.x, y: p.y, r: 34 }); })),
    }[c];
    return {
      it, mul: () => 1, hit() { }, kill() { }, hurt: d => d,
      tick() {
        const h = S().hx; if (!h) return; if (bagli !== h) { bagli = h; BAG(h.X); }
        if (c === 'tomar') for (const b of h.st.B) { if (b.v && !b.ozV) { const { x, y } = b; her(2, () => { for (const e of inR(x, y, 105)) e.slow = Math.max(e.slow, 2); alan(x, y, 105, 'su'); }); } b.ozV = b.v; }
        if (sira.length) { const L = sira; sira = []; const p = P(); fx('ikon', { c, d: .7, f: p, x: p.x, y: p.y }); for (const f of L) f(); }
      },
    };
  };
  window.OZELX = Object.assign(yeni, { draw: eski.draw, img: eski.img });
})();
