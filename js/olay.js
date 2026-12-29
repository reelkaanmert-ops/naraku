// Dalga arası olaylar ve elit canavarlar: referans uygulama (Dünya ve içerik).
// Bütün sayılar VERI içinde. OLAY(A) savaş başına bir kez kurulur; kancalar: kancalar.js
window.OLAY = (() => {
  const VERI = {
    elit: {
      ilk: 3, saniye: 8, ikili: 9, enCok: 2, // ilk dalga, dalganın kaçıncı saniyesi, iki elitin geldiği ilk dalga, sahadaki üst sınır
      sira: { 3: 'kalkanli', 4: 'patlayan', 6: 'bolunen' }, // tanıtım dalgaları; sonrası rastgele
      dalgaCan: .1, // hpMul üstüne dalga başına ek can
      ganimet: { exp: .15, altin: 10, et: .3, parsomen: 5 }, // level ihtiyacının payı, altın, et olasılığı, kaç elitte bir parşömen
      tur: {
        kalkanli: { n: 'Kalkanlı İskelet', taban: 'iskelet', hp: 150, kalkan: 110, dmg: 16, spd: 42, r: 20, boy: 1.6, renk: '#6fb7ff', dolum: 4, sersem: 1.5, kirilgan: 1.5, kirSure: 3 },
        bolunen: { n: 'Bölünen Goblin', taban: 'goblin', hp: 200, dmg: 14, spd: 60, r: 19, boy: 1.6, renk: '#8dff5a', yavru: 3, yavruCan: 45 },
        patlayan: { n: 'Patlayan Yarasa', taban: 'yarasa', hp: 130, dmg: 8, spd: 78, r: 16, boy: 1.7, renk: '#ff7a1a', fitilMesafe: 55, fitil: .9, alan: 85, patla: 22, canavara: 100 },
      },
    },
    olay: {
      dalgalar: [3, 7, 12], sonsuzHer: 4,
      sandik: {
        oranlar: [['altin', .45], ['yetenek', .35], ['ikiYetenek', .20]], altin: 80, arindir: .2, // canın %20'si
        lanet: [
          { id: 'hiz', n: 'Kudurma', t: 'Sonraki dalgada canavarlar %30 hızlı', v: 1.3 },
          { id: 'hasar', n: 'Kan Hırsı', t: 'Sonraki dalgada canavarlar %40 fazla hasar verir', v: 1.4 },
          { id: 'iyilesme', n: 'Kuruma', t: 'Sonraki dalgada can kazanamazsın', v: 0 },
        ],
      },
      tuccar: { // fiyat = kat × biten dalga (haritadakinde kat × geldiği dalga)
        harita: { ilk: 75, aralik: 140, kalma: 45, uzak: [480, 640], yakin: 46, uzaklas: 90 }, // savaş saniyesi ve birim; uzaklas: Geç dedikten sonra yeniden açılması için uzaklaşma
        ucuz: { kat: 8, mal: [{ id: 'iksir', n: 'Can iksiri', t: 'Canın %40\'ı dolar', v: .4 }, { id: 'kese', n: 'Taş kesesi', t: 'Yarım level EXP', v: .5 }] },
        orta: { kat: 14, mal: [{ id: 'bileme', n: 'Bileme taşı', t: 'Oyun sonuna kadar hasar +%8', v: .08 }, { id: 'yelek', n: 'Deri yelek', t: 'Oyun sonuna kadar en yüksek can +%12', v: .12 }] },
        pahali: { kat: 22, mal: [{ id: 'parsomen', n: 'Yetenek parşömeni', t: '3 kart açılır, birini seçersin' }, { id: 'tilsim', n: 'Diriliş tılsımı', t: 'Ölünce bir kez %30 canla kalkarsın', v: .3 }] },
      },
      sunak: [
        { id: 'kan', n: 'Kan adağı', bedel: 'Canının yarısı gider', odul: 'Kitinden 3 kart açılır, seçtiğin 2 seviye birden yükselir', can: .5, arti: 2 },
        { id: 'kemik', n: 'Kemik adağı', bedel: 'En yüksek canın %15 azalır (oyun sonuna kadar)', odul: 'Hasarın %15 artar (oyun sonuna kadar)', can: .85, hasar: 1.15 },
        { id: 'cam', n: 'Cam yemini', bedel: 'Aldığın hasar %20 artar (oyun sonuna kadar)', odul: 'Saldırı hızın %15 artar (oyun sonuna kadar)', gelen: 1.2, hiz: 1.15 },
        { id: 'unut', n: 'Unutuş', bedel: 'En düşük seviyeli yeteneğin silinir', odul: 'En yüksek seviyeli yeteneğin 2 seviye yükselir' },
        { id: 'av', n: 'Av çağrısı', bedel: 'Sonraki dalgada 3 elit birden gelir', odul: 'O dalgada elitler iki kat ganimet düşürür' },
      ],
    },
  };
  const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function kur(A, kapali) {
    const E = VERI.elit, O = VERI.olay, S = () => A.S, P = () => A.S.p;
    const m = { can: 1, hasar: 1, hiz: 1, gelen: 1 }; // oyun sonuna kadar süren çarpanlar
    let tc = null, sayac = O.tuccar.harita.ilk, lanet = null, av = false, tilsim = false, kesilen = 0, kuyruk = [], sirada = null, acik = null, torba = [];
    const ist = { elit: 0, kesilen: 0, sure: [], olay: {}, dogrudan: 0 };

    // ---------- elitler ----------
    function elitDogur(id) {
      const T = E.tur[id], w = S().wave, k = A.hpMul(w) * (1 + E.dalgaCan * w), e = A.spawnEnemy(T.taban);
      Object.assign(e, { elite: id, hp: T.hp * k, max: T.hp * k, dmg: T.dmg * (S().kb ? S().kb.dmg : 1) * (1 + .05 * (w - 1)), spd: T.spd * (1 + Math.min(.25, .015 * w)), r: T.r, xp: 1, w, dogum: S().t });
      if (T.kalkan) e.kalkan = e.kalkanMax = T.kalkan * k;
      ist.elit++; A.toast('Elit: ' + (D.V2.eliteName(id,e)||T.n)); return e;
    }
    function dalgaBasi() {
      const w = S().wave; kuyruk = [];
      if (kapali || w < E.ilk || (w % 5 === 0 && !av)) return;
      const n = av ? 3 : w >= E.ikili ? 2 : 1, tur = Object.keys(E.tur), sec = av ? karistir(tur) : [E.sira[w] || A.pick(tur)];
      while (sec.length < n) sec.push(A.pick(tur));
      sec.forEach((id, i) => kuyruk.push({ id, t: E.saniye + (av ? 0 : i * 10) }));
    }
    function tik(dt) { // dalga sürerken her karede
      for (const q of kuyruk) q.t -= dt;
      while (kuyruk.length && kuyruk[0].t <= 0) { const q = kuyruk.shift(); if (av || S().en.filter(e => e.elite).length < E.enCok) elitDogur(q.id); }
    }
    // canavar döngüsünde; true dönerse canavar o kare yürümez
    function elitTik(e, dt, d) {
      const T = E.tur[e.elite];
      for (const k of ['frozen', 'stun', 'root', 'fear']) if (e[k] > 0) e[k] -= dt; // kontrol etkileri yarı sürer
      if (e.kirik > 0) e.kirik -= dt;
      if (T.kalkan) { e.sakin = (e.sakin || 0) + dt; if (e.sakin > T.dolum && !(e.kirik > 0)) e.kalkan = e.kalkanMax; }
      if (e.elite === 'patlayan') {
        if (e.fitil > 0) { e.fitil -= dt; if (e.fitil <= 0) { e.hp = 0; e.dead = 1; ist.dogrudan++; } return true; } // kendi patladı: ganimet yok
        if (d < T.fitilMesafe) { e.fitil = T.fitil; patlat(e, T.fitil); return true; }
      }
      return false;
    }
    function patlat(e, sure) {
      const T = E.tur.patlayan, x = e.x, y = e.y; e.patladi = 1;
      S().zones.push({ k: 'tele', shape: 'circle', x, y, r: T.alan, t: sure, d: sure, fn: () => {
        S().fx.push({ k: 'boom', x, y, r: T.alan, t: 0, d: .4, col: '255,130,40' });
        if ((P().x - x) ** 2 + (P().y - y) ** 2 < T.alan ** 2) A.hitPlayer(T.patla * (1 + .05 * (e.w - 1)));
        for (const o of S().en.slice()) if (!o.elite && o.hp > 0 && (o.x - x) ** 2 + (o.y - y) ** 2 < T.alan ** 2) A.hurt(o, T.canavara * A.hpMul(e.w));
      } });
    }
    function elitHasar(e, d) { // cana gidecek hasarı döndürür
      const T = E.tur[e.elite]; if (!T.kalkan) return d;
      e.sakin = 0;
      if (e.kalkan > 0) {
        e.kalkan -= d; if (e.kalkan > 0) return 0;
        d = -e.kalkan; e.kalkan = 0; e.stun = T.sersem * 2; e.kirik = T.kirSure; A.toast('Kalkan kırıldı!');
        S().fx.push({ k: 'ring', x: e.x, y: e.y - 20, r: 60, t: 0, d: .4, col: '111,183,255' });
      }
      return e.kirik > 0 ? d * T.kirilgan : d;
    }
    function elitOldu(e) {
      const s = S(), p = P(), G = E.ganimet, kat = av ? 2 : 1, T = E.tur[e.elite];
      kesilen++; ist.kesilen++; ist.sure.push(+(s.t - e.dogum).toFixed(1));
      const v = Math.max(1, Math.round(p.need * G.exp * kat)); // tek değerli taş
      s.gems.push({ x: e.x, y: e.y, v, pull: false });
      if (Math.random() < G.et) s.meat.push({ x: e.x, y: e.y + 8, t: 0 }); s.bonusGold = (s.bonusGold || 0) + G.altin * kat; A.toast('+' + G.altin * kat + ' altın');
      if (e.elite === 'bolunen') for (let i = 0; i < T.yavru; i++) { const y = A.spawnEnemy('goblin', e); y.hp = y.max = T.yavruCan * A.hpMul(e.w); }
      if (e.elite === 'patlayan' && !e.patladi) patlat(e, T.fitil);
      if (kesilen % G.parsomen === 0) { A.toast('Yetenek parşömeni!'); parsomen(); }
    }
    const parsomen = () => { S().scroll = (S().scroll || 0) + 1; S().pendingLv++; };

    // ---------- olaylar ----------
    function dalgaSonu() {
      const w = S().wave; lanet = null; av = false; kuyruk = [];
      if (kapali) return;
      if (O.dalgalar.includes(w) || (w > 15 && (w - 15) % O.sonsuzHer === 0)) { if (!torba.length) torba = karistir(['sandik', 'tuccar', 'sunak']); sirada = torba.pop(); S().betweenT = 3; }
    }
    // mola sayacı 1,5 sn'ye inince ve bekleyen level kartı kalmayınca olay açılır
    function acilsinMi() { return !!sirada && S().betweenT <= 1.5 && !S().pendingLv; }
    const malSec = w => ['ucuz', 'orta', 'pahali'].map(k => { const M = O.tuccar[k], mal = A.pick(M.mal.filter(x => x.id !== 'tilsim' || !tilsim)); return { ...mal, fiyat: M.kat * w, odul: mal.t }; });
    // ---------- haritada gezen tüccar: her karede; alışveriş açılacaksa olayı döndürür ----------
    function gezgin(dt) {
      const s = S(), p = P(), V = O.tuccar.harita; if (kapali || !s.wave || sirada) return null; // dalga arası olay beklerken durur
      if (!tc) {
        if (s.boss || s.wave % 5 === 0) return null; // boss dalgasında sayaç durur, tüccar gelmez
        if ((sayac -= dt) > 0) return null;
        const a = p.moving ? Math.atan2(p.my, p.mx) + A.rnd(-1.2, 1.2) : A.rnd(0, Math.PI * 2), u = A.rnd(V.uzak[0], V.uzak[1]);
        tc = { gezgin: 1, x: p.x + Math.cos(a) * u, y: p.y + Math.sin(a) * u, t: V.kalma, mal: malSec(s.wave) };
        ist.gezgin = (ist.gezgin || 0) + 1; A.toast('Gizemli tüccar yakında!'); return null;
      }
      tc.t -= dt; const d = Math.hypot(tc.x - p.x, tc.y - p.y);
      if (d > V.uzaklas) tc.kapandi = false;
      if (tc.t <= 0) { gitti(); A.toast('Tüccar gitti'); return null; }
      if (d > V.yakin || tc.kapandi || s.pendingLv) return null;
      acik = { id: 'tuccar', gezgin: 1, n: 'Gizemli tüccar', sec: tc.mal }; fiyatla(); return acik;
    }
    function gitti() { S().fx.push({ k: 'ring', x: tc.x, y: tc.y - 20, r: 60, t: 0, d: .5, col: '255,190,90' }); tc = null; sayac = O.tuccar.harita.aralik; }
    // pencere kapandı: bir şey alındıysa tüccar gider, alınmadıysa süresi bitene kadar bekler
    function gezginKapat() { const p = P(); if (!tc.korundu) { tc.korundu = 1; p.inv = Math.max(p.inv, 1); } if (tc.mal.some(x => x.alindi)) gitti(); else tc.kapandi = true; }
    const kese = () => { // bu oyunda şimdiye kadar kazanılan altın (Talih hariç)
      const s = S(), n = Math.min(15, s.wavesDone), x = Math.max(0, s.wavesDone - 15);
      return 20 * n + 25 * x + s.bossesKilled.reduce((a, w) => a + (w === 15 ? 150 : w === 5 || w === 10 ? 50 : 0), 0) + (s.bonusGold || 0);
    };
    const sahip = f => Object.keys(P().sk).filter(f || (() => true));
    const yukselebilir = () => sahip(id => P().sk[id] < 5);
    function ac() {
      const id = sirada, w = S().wavesDone; sirada = null; ist.olay[id] = (ist.olay[id] || 0) + 1;
      if (id === 'sandik') {
        const l = A.pick(O.sandik.lanet), kilit = P().hp <= P().maxhp * (O.sandik.arindir + .1);
        acik = { id, n: 'Lanetli sandık', lanet: l, sec: [
          { id: 'ac', n: 'Aç', bedel: l.t, odul: 'İçinden ne çıkacağı belli değil' },
          { id: 'arindir', n: 'Kanınla arındır', bedel: 'Canının %20\'si gider', odul: 'Sandık lanetsiz açılır', kilit: kilit && 'Canın yetmiyor' }] };
      } else if (id === 'tuccar') {
        acik = { id, n: 'Gizemli tüccar', kese: kese(), sec: malSec(w) };
        fiyatla();
      } else {
        const uygun = O.sunak.filter(x => x.id === 'kan' ? P().hp > P().maxhp * .4 && A.avail('kit').length : x.id === 'unut' ? sahip().length >= 3 && yukselebilir().length >= 2 : x.id === 'av' ? S().wave % 5 !== 4 : true);
        acik = { id, n: 'Riskli sunak', sec: karistir(uygun).slice(0, 2).map(x => ({ ...x })) };
      }
      return acik;
    }
    const fiyatla = () => { acik.kese = kese(); for (const x of acik.sec) x.kilit = x.alindi ? 'Alındı' : acik.gezgin && acik.sec.some(y => y.alindi) ? 'Tek mal satar' : x.id === 'tilsim' && tilsim ? 'Zaten sende var' : (!(typeof Hesap !== 'undefined' && Hesap.gm) && x.fiyat > acik.kese) ? 'Altının yetmiyor' : ''; };
    // i: seçilen sıra, -1: geç. { bitti, mesaj, ev } döner; bitti ise pencere kapanır
    function sec(i) {
      const s = S(), p = P(), ev = acik; if (!ev) return { bitti: true };
      if (i < 0) { if (ev.gezgin) gezginKapat(); acik = null; return { bitti: true }; }
      const x = ev.sec[i]; if (!x || x.kilit) return { bitti: false, ev };
      let mesaj = '';
      if (ev.id === 'sandik') {
        if (x.id === 'arindir') p.hp -= p.maxhp * O.sandik.arindir; else lanet = ev.lanet;
        let r = Math.random(), od = 'altin'; for (const [k, o] of O.sandik.oranlar) { if (r < o) { od = k; break; } r -= o; }
        const ad = []; if (od !== 'altin') for (let k = 0; k < (od === 'yetenek' ? 1 : 2); k++) { const y = yukselebilir(); if (y.length) { const id = A.pick(y); A.grant(id, 1); ad.push(s.skMap[id].n + ' Sv' + p.sk[id]); } }
        if (ad.length) mesaj = ad.join(' ve '); else { s.bonusGold = (s.bonusGold || 0) + O.sandik.altin; mesaj = O.sandik.altin + ' altın'; }
      } else if (ev.id === 'tuccar') {
        if (!(typeof Hesap !== 'undefined' && Hesap.gm)) s.bonusGold = (s.bonusGold || 0) - x.fiyat; x.alindi = 1; mesaj = x.n + ' alındı';
        if (x.id === 'iksir') A.heal(p.maxhp * x.v); else if (x.id === 'kese') A.gainXp(p.need * x.v / p.xpMul, true);
        else if (x.id === 'bileme') m.hasar *= 1 + x.v; else if (x.id === 'yelek') m.can *= 1 + x.v;
        else if (x.id === 'parsomen') parsomen(); else tilsim = true;
        A.recalc(); fiyatla(); return { bitti: false, mesaj, ev };
      } else {
        if (x.id === 'kan') { p.hp *= x.can; s.offerOpt = { pool: 'kit', arti: x.arti, baslik: 'Kan adağı' }; s.pendingLv++; }
        else if (x.id === 'kemik') { m.can *= x.can; m.hasar *= x.hasar; } else if (x.id === 'cam') { m.gelen *= x.gelen; m.hiz *= x.hiz; }
        else if (x.id === 'av') av = true;
        else { const y = sahip().sort((a, b) => p.sk[a] - p.sk[b]), alt = y[0], ust = y.filter(k => p.sk[k] < 5 && k !== alt).pop(); delete p.sk[alt]; if (ust) A.grant(ust, 2); mesaj = s.skMap[alt].n + ' silindi' + (ust ? ', ' + s.skMap[ust].n + ' Sv' + p.sk[ust] : ''); }
        A.recalc(); mesaj = mesaj || x.n;
      }
      acik = null; return { bitti: true, mesaj };
    }
    return {
      VERI, m, ist, dalgaBasi, tik, elitTik, elitHasar, elitOldu, dalgaSonu, acilsinMi, ac, sec, elitDogur, gezgin, get tuccar() { return tc; },
      yedek: () => ({ m: { ...m }, tilsim, kesilen, torba, sirada: sirada || (acik && !acik.gezgin && acik.id) || null, sayac, tc: tc && { ...tc, mal: tc.mal.map(x => ({ ...x })) } }), geri(d) { if (d) { Object.assign(m, d.m); tilsim = d.tilsim; kesilen = d.kesilen; torba = d.torba || []; sirada = d.sirada || null; sayac = d.sayac ?? O.tuccar.harita.ilk; tc = d.tc || null; } },
      get kesilen() { return kesilen; }, get lanet() { return lanet; }, get av() { return av; },
      canavarHiz: () => lanet && lanet.id === 'hiz' ? lanet.v : 1, canavarHasar: () => lanet && lanet.id === 'hasar' ? lanet.v : 1, iyilesme: () => lanet && lanet.id === 'iyilesme' ? 0 : 1,
      dirilis() { if (!tilsim) return false; tilsim = false; P().hp = P().maxhp * .3; P().inv = 2; A.toast('Diriliş tılsımı!'); return true; },
    };
  }
  kur.VERI = VERI; return kur;
})();
