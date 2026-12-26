// Haritadaki sandıklar ve anlık güçler (Dünya ve içerik). index.html'de game.js'ten önce yüklenir.
// Harita karelere bölünür; bir karede ne olduğu tohumdan bellidir. Yürüyen bulur, duran bulamaz.
window.HARITA = (() => {
  const VERI = {
    kare: 1200, doluluk: .4, bosBas: 450, // kare kenarı, karede eşya olma olasılığı, başlangıcın çevresindeki boş alan
    pay: { sandik: .34, miknatis: .24, iksir: .22, bomba: .20 },
    al: 36, sandikAl: 46, isaret: 1300, enCokIsaret: 2, // alma mesafesi, kenar işaretinin menzili ve sayısı
    iksir: .25, bombaElit: .4, bombaBoss: .08, bombaEnAz: 3,
    sandik: { altin: 15, exp: .1 }, boss: { altin: 40, exp: .2 },
  };
  const AD = { sandik: 'Sandık', miknatis: 'Mıknatıs', iksir: 'Can iksiri', bomba: 'Bomba' };
  function kur(A) {
    const S = () => A.S, P = () => A.S.p, V = VERI, kareler = new Map(), yer = []; let tohum = (Math.random() * 1e9) | 0, tara = 0;
    const ist = { sandik: 0, miknatis: 0, iksir: 0, bomba: 0, boss: 0 };
    const zar = (x, y, n) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(n + 1, 1274126177) ^ tohum; h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
    const sec = r => { for (const k in V.pay) { if (r < V.pay[k]) return k; r -= V.pay[k]; } return 'sandik'; };
    function kareAc(cx, cy) {
      const k = cx + ',' + cy; if (kareler.has(k)) return; kareler.set(k, 1); if (zar(cx, cy, 0) > V.doluluk) return;
      const x = (cx + .15 + .7 * zar(cx, cy, 1)) * V.kare, y = (cy + .15 + .7 * zar(cx, cy, 2)) * V.kare;
      if (Math.hypot(x - 120, y - 120) > V.bosBas) yer.push({ harita: 1, id: sec(zar(cx, cy, 3)), x, y });
    }
    // şimdi almaya değer mi: can doluyken iksir, ortalık boşken bomba yerde bekler
    function gerekli(o) {
      if (o.id === 'iksir') return P().hp < P().maxhp * .95 && S().ol.iyilesme() > 0;
      if (o.id === 'bomba') return !!S().boss || yakindakiler().length >= V.bombaEnAz;
      return true;
    }
    const ekranda = e => { const [w, h] = A.gorus(); return Math.abs(e.x - P().x) < w / 2 + 20 && e.y > P().y - h * .55 - 20 && e.y < P().y + h * .45 + 40; };
    const yakindakiler = () => S().en.filter(e => e.hp > 0 && ekranda(e));
    const halka = (o, r, col, k = 'ring') => S().fx.push({ k, x: o.x, y: o.y - 14, r, t: 0, d: .5, col });
    const yaz = t => S().nums.push({ x: P().x, y: P().y - 62, v: t, t: 0, crit: true }); // oyuncunun üstünde, duyurularla çakışmaz
    function al(o) {
      const s = S(), p = P(); ist[o.boss ? 'boss' : o.id]++;
      if (o.id === 'sandik') {
        const G = o.boss ? V.boss : V.sandik, v = Math.max(1, Math.round(p.need * G.exp / 4));
        s.bonusGold = (s.bonusGold || 0) + G.altin; yaz('+' + G.altin + ' altın');
        for (let i = 0; i < 4; i++) s.gems.push({ x: o.x + A.rnd(-24, 24), y: o.y + A.rnd(-16, 16), v, pull: false });
        const guc = o.boss ? ['miknatis', 'iksir'] : [A.pick(['miknatis', 'iksir', 'bomba'])], a = p.moving ? Math.atan2(p.my, p.mx) : A.rnd(0, 6.28);
        guc.forEach((id, i) => yer.push({ harita: 1, id, x: o.x + Math.cos(a + (i - (guc.length - 1) / 2)) * 62, y: o.y + Math.sin(a + (i - (guc.length - 1) / 2)) * 62, bekle: .35 }));
        halka(o, 60, '255,205,110');
      } else if (o.id === 'miknatis') {
        if (s.farXp) { s.gems.push({ x: p.x + A.rnd(-200, 200), y: p.y - 300, v: s.farXp, pull: true }); s.farXp = 0; }
        for (const g of s.gems) g.pull = true; halka(o, 260, '110,200,255'); A.toast('Mıknatıs! Bütün EXP geliyor');
      } else if (o.id === 'iksir') { A.heal(p.maxhp * V.iksir); halka(o, 60, '255,90,100'); yaz('+%' + V.iksir * 100 + ' can'); }
      else {
        s.fx.push({ k: 'boom', x: p.x, y: p.y, r: A.gorus()[1] * .5, t: 0, d: .5, col: '255,150,60' }); A.toast('Bomba!');
        for (const e of yakindakiler()) A.hurt(e, e.elite ? e.max * V.bombaElit : e.hp + 1);
        const b = s.boss; if (b && ekranda(b)) A.hurt(b, b.max * V.bombaBoss);
      }
    }
    function guncelle(dt) {
      const p = P(); if ((tara -= dt) <= 0) { tara = .5; const cx = Math.floor(p.x / V.kare), cy = Math.floor(p.y / V.kare); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) kareAc(cx + i, cy + j); }
      for (let i = yer.length - 1; i >= 0; i--) { const o = yer[i]; if (o.bekle > 0) { o.bekle -= dt; continue; } const r = o.id === 'sandik' ? V.sandikAl : V.al; if (A.dist2(o, p) < r * r && gerekli(o)) { yer.splice(i, 1); al(o); if (S().over) return; } }
    }
    return {
      yer, ist, guncelle, gerekli,
      // yarım kalan savaş: açılan kareler ve yerde kalanlar saklanır, sayfa yenileyince alınanlar geri gelmez
      yedek: () => ({ tohum, k: [...kareler.keys()], yer: yer.map(o => ({ ...o })) }),
      geri(d) { if (!d) return; tohum = d.tohum; for (const k of d.k) kareler.set(k, 1); yer.push(...d.yer); },
      bossDustu(b) { yer.push({ harita: 1, id: 'sandik', boss: 1, x: b.x, y: b.y, bekle: .6 }); },
      gorunen: (x, y, w, h) => yer.filter(o => o.x > x - 60 && o.x < x + w + 60 && o.y > y - 20 && o.y < y + h + 90),
      isaretler: () => yer.map(o => [A.dist2(o, P()), o]).filter(q => q[0] < V.isaret ** 2 && gerekli(q[1])).sort((a, b) => a[0] - b[0]).map(q => q[1]),
    };
  }
  kur.VERI = VERI; kur.AD = AD; return kur;
})();
