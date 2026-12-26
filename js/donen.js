// Dönen silah yeteneği (plan §4f). data.js'ten SONRA, game.js'ten ÖNCE yüklenir. Bağlantılar: kancalar-donen.js
// D.DONEN[karakter] = { n: kartta görünen ad, h: CH.orbit çiziminin kendi dönüş hızı }. Çizime t = açı / h verilince resim ile vuruş aynı yerde olur.
D.DONEN = {
  savasci: { n: 'Dönen Kılıçlar', h: 4 }, okcu: { n: 'Dönen Oklar', h: 3 }, buyucu: { h: -2 }, akim: { n: 'Dönen Şimşekler', h: 2.6 },
  bastion: { n: 'Dönen Paneller', h: 1.8 }, golge: { n: 'Dönen Bıçaklar', h: 6 }, merhem: { n: 'Dönen Işıklar', h: 1.6 }, kuyruklu: { n: 'Dönen Yıldızlar', h: 3.2 },
  yanki: { n: 'Dönen Hoparlörler', h: -2 }, gelgit: { n: 'Dönen Damlalar', h: 2.4 }, cark: { n: 'Dönen Çarklar', h: 2 }, boz: { n: 'Dönen Pençeler', h: 5 },
  kutle: { n: 'Dönen Gezegenler', h: 1.4 }, mezarci: { n: 'Dönen Kürekler', h: 3.4 }, tasgoz: { n: 'Dönen Taşlar', h: 1.9 }, zincir: { n: 'Dönen Kancalar', h: 3 },
  kovan: { h: 2.6 }, falci: { n: 'Dönen Kartlar', h: 1.8 }, adak: { n: 'Dönen Kan Damlaları', h: 2.4 },
  muhur: { n: 'Dönen Mühürler', h: 2 }, nefes: { n: 'Dönen Alevler', h: 3 }, suret: { n: 'Dönen Maskeler', h: 2.2 }, firdondu: { n: 'Dönen Yıldızlar', h: 4.4 },
  tomar: { n: 'Dönen Tomarlar', h: 2 }, pervane: { n: 'Dönen Pullar', h: 1.7 }, sekizkol: { n: 'Dönen Yumruklar', h: 3.6 }, kiragi: { n: 'Dönen Buzlar', h: 2.6 },
};
// x: [silah sayısı, vuruş hasarı]. yok: zaten dönen yeteneği olanlar (Kristal Küreler, Muhafız Arılar)
D.SKILLS.ortak.push({ id: 'donen', n: 'Dönen Silahlar', t: 'Sürekli', i: 'orbs', d: 'Etrafında dönen silahlar değdiği canavara vurur.', v: ['2 silah, 8 hasar', '2 silah, 11 hasar', '3 silah, 11 hasar', '3 silah, 14 hasar', '4 silah, 14 hasar'], m: 'Silahlar değdiği canavar mermilerini de yok eder.', x: [[2, 8], [2, 11], [3, 11], [3, 14], [4, 14]], yok: ['buyucu', 'kovan'] });
