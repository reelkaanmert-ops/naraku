// Oyun verileri: karakterler, yetenekler, canavarlar, ekonomi.
// Yeni karakter eklemek: CHARS listesine bir satır ve SKILLS içine bir kit eklemek yeterli.
window.D = (() => {
  const CHARS = [
    { id: 'savasci', n: 'Savaşçı', c: '#b3262d', lc: '#e0565c', hp: 195, dmg: 27, spd: 92, kind: 'melee', range: 78, cd: 0.85, arc: 120,
      d: 'Canı yüksek, yavaş. Önündeki canavarları yay şeklinde kılıç savurarak keser.', pas: ['Dev Avcısı', "Boss'lara ve zırhlı canavarlara %30 fazla hasar."],
      f5: ['Son Direniş', 'Can %20 altına inince 3 sn hasar almaz (oyunda 1 kez).'],
      f15: ['Öfke', 'Her 100 kesişte 5 sn %30 fazla hasar.'] },
    { id: 'okcu', n: 'Okçu', c: '#3f7a3a', lc: '#76b86f', hp: 120, dmg: 19, spd: 122, kind: 'arrow', range: 250, cd: 0.55,
      d: 'Hızlı, canı az. Uzaktaki tek bir hedefe ok atar.',
      f5: ['Kaçış Adımı', 'Hasar alınca 1 sn %40 hızlanır (5 sn bekleme).'],
      f15: ['Keskin Nişan', 'Her 5. ok iki kat hasar verir ve deler.'] },
    { id: 'buyucu', n: 'Büyücü', c: '#6a3ea1', lc: '#a77fe0', hp: 145, dmg: 26, spd: 104, kind: 'magic', range: 220, cd: 1.15, aoe: 46,
      d: 'Canı orta. Yavaş ateş eder, büyüsü patlayıp alana hasar verir.',
      f5: ['Mana Kalkanı', 'Her dalga başında bir darbeyi emen kalkan.'],
      f15: ['Büyük Büyü', 'Patlama alanı %25 büyür.'] },
  ];
  const F10 = ['Hazırlık', 'Oyuna kitinden rastgele 1 yetenekle başlar.'];

  // v: kartta görünen değerler; x: oyunun kullandığı sayılar
  const S = (n, t, i, d, v, m, x, o = {}) => ({ n, t, i, d, v, m, x, ...o });
  const SKILLS = {
    savasci: [
      S('Geniş Savuruş', 'Pasif', 'arc', 'Kılıç savuruşunun yayı genişler, savuruş hasarı her seviyede %10 artar.', ['140°', '160°', '180°', '210°', '240°'], 'Savuruş arkaya da küçük bir darbe vurur.', [140, 160, 180, 210, 240], { id: 'genis' }),
      S('Kalkan Darbesi', 'Aktif · 6 sn', 'shield', 'Kalkanla öne hücum eder; canavarları geri iter ve 1 sn sersemletir.', ['40', '55', '70', '85', '100'], 'Bekleme süresi 4 saniyeye iner.', [40, 55, 70, 85, 100], { id: 'kalkan', cd: 6 }),
      S('Kasırga', 'Aktif · 8 sn', 'whirl', 'Kendi etrafında döner, değdiği canavara saniyede 3 kez vurur.', ['1 sn', '1,5 sn', '2 sn', '2,5 sn', '3 sn'], 'Dönerken hasar almaz.', [1, 1.5, 2, 2.5, 3], { id: 'kasirga', cd: 8 }),
      S('Savaş Narası', 'Aktif · 12 sn', 'horn', 'Yakındaki canavarlar %30 yavaşlar, hasarın 4 sn artar.', ['+%10', '+%15', '+%20', '+%25', '+%30'], 'Canavarlar 1 sn korkup kaçar.', [.10, .15, .20, .25, .30], { id: 'nara', cd: 12 }),
      S('Demir Deri', 'Pasif', 'skin', 'Gelen bütün hasar azalır.', ['-%6', '-%12', '-%18', '-%24', '-%30'], 'Can %25 altına inince 3 sn hasar almaz (dalga başına 1 kez).', [.06, .12, .18, .24, .30], { id: 'demir' }),
      S('Kan Bağı', 'Pasif', 'blood', 'Verdiğin hasarın bir kısmı can olarak döner; saniyede en çok canın %3\'ü.', ['%1', '%2', '%3', '%4', '%5'], 'Her kesilen canavar ayrıca 1 can verir.', [.01, .02, .03, .04, .05], { id: 'kan' }),
      S('Yer Sarsıntısı', 'Aktif', 'quake', 'Her 3. savuruşta yere vurur, halka şeklinde şok dalgası yayılır.', ['30', '45', '60', '75', '90'], 'Her 2 savuruşta bir yere vurur.', [30, 45, 60, 75, 90], { id: 'sarsinti' }),
    ],
    okcu: [
      S('Çoklu Atış', 'Pasif', 'multi', 'Her atışta yelpaze şeklinde fazladan ok.', ['2 ok', '3 ok', '3 ok, +%10', '4 ok', '5 ok'], 'Oklar hedefe doğru kıvrılır.', [2, 3, 3, 4, 5], { id: 'coklu' }),
      S('Delici Ok', 'Pasif', 'pierce', 'Oklar arkadaki canavarları da deler.', ['1', '2', '3', '4', '5'], 'Oklar sınırsız deler.', [1, 2, 3, 4, 5], { id: 'delici' }),
      S('Ok Yağmuru', 'Aktif · 7 sn', 'rain', 'En kalabalık noktaya ok yağdırır.', ['50', '70', '90', '110', '130'], 'Yağmur iki noktaya düşer.', [50, 70, 90, 110, 130], { id: 'yagmur', cd: 7 }),
      S('Zehirli Uç', 'Pasif', 'poison', 'Oklar 3 sn zehirler, her saniye hasar verir.', ['5', '10', '15', '20', '25'], 'Zehirle ölen canavar zehir bulutu bırakır.', [5, 10, 15, 20, 25], { id: 'zehir' }),
      S('Hızlı Germe', 'Pasif', 'draw', 'Atış hızı artar.', ['+%10', '+%20', '+%30', '+%40', '+%50'], 'Her 10. ok iki kat hasar verir.', [.1, .2, .3, .4, .5], { id: 'germe' }),
      S('Kartal Gözü', 'Pasif', 'eye', 'Kritik şansı artar (2 kat hasar), menzil biraz uzar.', ['%5', '%10', '%15', '%20', '%25'], 'Kritik 3 kat hasar verir.', [.05, .10, .15, .20, .25], { id: 'kartal' }),
      S('Diken Tuzağı', 'Aktif · 6 sn', 'trap', 'Yere tuzak bırakır; basan canavar köklenir ve hasar alır.', ['1 tuzak', '1, 1,5 sn', '2 tuzak', '2, 2 sn', '3 tuzak'], 'Tuzak kapanınca patlar.', [[1, 1], [1, 1.5], [2, 1.5], [2, 2], [3, 2]], { id: 'tuzak', cd: 6 }),
    ],
    buyucu: [
      S('Büyük Patlama', 'Pasif', 'blast', 'Ana büyünün patlama alanı ve hasarı büyür.', ['+%15', '+%30', '+%45', '+%60', '+%75'], 'Ardından ikinci, küçük bir patlama gelir.', [.15, .30, .45, .60, .75], { id: 'patlama' }),
      S('Zincir Şimşek', 'Aktif · 5 sn', 'bolt', 'Şimşek çakar, yakındakilere sıçrar.', ['3', '4', '5', '6', '8'], 'Şimşek 0,5 sn sersemletir.', [3, 4, 5, 6, 8], { id: 'simsek', cd: 5 }),
      S('Buz Halkası', 'Aktif · 10 sn', 'ice', 'Etrafında buz halkası patlar, canavarlar donar.', ['1 sn', '1,5 sn', '1,5 sn, +alan', '2 sn', '2,5 sn'], 'Donmuş canavar %50 fazla hasar alır.', [1, 1.5, 1.5, 2, 2.5], { id: 'buz', cd: 10 }),
      S('Meteor', 'Aktif · 12 sn', 'meteor', 'En kalabalık yere meteor düşürür.', ['120', '170', '220', '290', '360'], 'Ardından 3 küçük meteor düşer.', [120, 170, 220, 290, 360], { id: 'meteor', cd: 12 }),
      S('Kristal Küreler', 'Sürekli', 'orbs', 'Etrafında dönen küreler değdiği canavara vurur.', ['1 küre', '2 küre', '2, hızlı', '3 küre', '4 küre'], 'Küreler canavarı geri iter.', [1, 2, 2, 3, 4], { id: 'kure' }),
      S('Mana Akışı', 'Pasif', 'mana', 'Bütün bekleme süreleri kısalır.', ['-%6', '-%12', '-%18', '-%24', '-%30'], 'Her 20 sn bir yetenek anında hazır olur.', [.06, .12, .18, .24, .30], { id: 'mana' }),
      S('Alev İzi', 'Pasif', 'flame', 'Patlamalar yerde 2 sn yanan alev bırakır.', ['8', '12', '16', '20', '25'], 'Alev 4 sn yanar ve yavaşlatır.', [8, 12, 16, 20, 25], { id: 'alev' }),
    ],
    ortak: [
      S('Güç', 'Pasif', 'power', 'Bütün hasar artar.', ['+%8', '+%16', '+%24', '+%32', '+%40'], "Boss'lara ayrıca +%15 hasar.", [.08, .16, .24, .32, .40], { id: 'guc' }),
      S('Dayanıklılık', 'Pasif', 'heart', 'En yüksek can artar.', ['+%10', '+%20', '+%30', '+%40', '+%50'], 'Seçildiği an can tamamen dolar.', [.1, .2, .3, .4, .5], { id: 'day' }),
      S('Çeviklik', 'Pasif', 'speed', 'Hareket hızı artar.', ['+%6', '+%12', '+%18', '+%24', '+%30'], 'Canavarların arasında yavaşlamaz.', [.06, .12, .18, .24, .30], { id: 'cevik' }),
      S('Mıknatıs', 'Pasif', 'magnet', 'EXP taşı çekme alanı büyür.', ['+%30', '+%60', '+%90', '+%120', '+%150'], 'Dalga sonunda bütün taşlar çekilir.', [.3, .6, .9, 1.2, 1.5], { id: 'miknatis' }),
      S('Bilgelik', 'Pasif', 'book', 'Toplanan EXP artar.', ['+%6', '+%12', '+%18', '+%24', '+%30'], 'Bir sonraki level atlamada 4 kart çıkar.', [.06, .12, .18, .24, .30], { id: 'bilgi' }),
      S('Yenilenme', 'Pasif', 'regen', 'Her 5 saniyede can yenilenir.', ['1', '2', '3', '4', '5'], 'Dalga aralarında canın %20\'si dolar.', [1, 2, 3, 4, 5], { id: 'yenilen' }),
      S('Talih', 'Pasif', 'coin', 'Oyundan kazanılan altın artar.', ['+%10', '+%20', '+%30', '+%40', '+%50'], "Boss'lar ekstra 1 elmas düşürür.", [.1, .2, .3, .4, .5], { id: 'talih' }),
      S('Dikenli Zırh', 'Pasif', 'thorns', 'Sana değen canavar hasarın bir kısmını geri alır.', ['%10', '%20', '%30', '%40', '%50'], 'Değen canavar geri itilir.', [.1, .2, .3, .4, .5], { id: 'diken' }),
      S('Koruyucu Kalkan', 'Aktif', 'guard', 'Bir darbeyi engelleyen kalkan, kırılınca yeniden dolar.', ['20 sn', '18 sn', '16 sn', '14 sn', '12 sn'], 'Kırılınca şok dalgası yayar.', [20, 18, 16, 14, 12], { id: 'koruyucu' }),
      S('Bomba', 'Aktif · 8 sn', 'bomb', 'Yakındaki bir canavarın üstüne bomba atar.', ['40', '60', '80', '100', '120'], 'Her seferinde 2 bomba atar.', [40, 60, 80, 100, 120], { id: 'bomba', cd: 8 }),
    ],
  };

  // Canavarlar (zindan dünyası)
  const ENEMIES = {
    iskelet: { n: 'İskelet', hp: 26, dmg: 9, spd: 46, r: 13, xp: 1, col: '#e6dcc3' },
    goblin: { n: 'Goblin', hp: 18, dmg: 7, spd: 72, r: 11, xp: 1, col: '#6f9a3c' },
    yarasa: { n: 'Yarasa', hp: 9, dmg: 5, spd: 98, r: 9, xp: 1, col: '#4a3a56', fly: 1 },
    zirhli: { n: 'Zırhlı İskelet', hp: 90, dmg: 15, spd: 36, r: 16, xp: 3, col: '#9aa0a6' },
    okcuIsk: { n: 'İskelet Okçu', hp: 22, dmg: 8, spd: 40, r: 12, xp: 2, col: '#d8cfb4', ranged: 1 },
  };
  const BOSSES = {
    5: { id: 'sovalye', n: 'Kara Şövalye', hp: 900, dmg: 20, spd: 58, r: 26 },
    10: { id: 'goblinSef', n: 'Goblin Şefi', hp: 3000, dmg: 24, spd: 50, r: 30 },
    15: { id: 'ejder', n: 'Kemik Ejderi', hp: 6500, dmg: 30, spd: 44, r: 40 },
  };
  const WORLD = { n: 'Zindan' }; // harita sınırsız, zemin: zemin.js

  // Ekonomi (plan §5-8, Karar)
  const LV_CARDS = [0, 2, 5, 8, 12, 18, 25, 32, 40, 50, 60, 72, 85, 100, 120, 140, 160, 185, 210, 250];
  const LV_GOLD = [0, 100, 200, 300, 500, 750, 1000, 1300, 1600, 2000, 2500, 3000, 3600, 4300, 5000, 6000, 7000, 8000, 9000, 10000];
  const RAR = [
    { n: 'Sıradan', c: '#9aa0a6', m: 1 }, { n: 'Nadir', c: '#3b82c4', m: 2 },
    { n: 'Epik', c: '#9a4fd0', m: 4 }, { n: 'Efsanevi', c: '#e0a020', m: 8 },
  ];
  const MERGE_COST = [200, 1000, 5000];
  const SELL = [50, 200, 800, 4000]; // +0 satış fiyatı (Karar, plan §6b)
  const PLUS_U = [20, 60, 180, 540], PLUS_P = [95, 90, 85, 80, 70, 60, 50, 40, 30]; // + seviyesi: ilk ücret ve +1..+9 başarı şansı (%)
  const SLOTS = [
    { id: 'silah', n: 'Silah', stat: 'hasar', v: .05, designs: ['Kılıç', 'Balta'] },
    { id: 'zirh', n: 'Zırh', stat: 'can', v: .05, designs: ['Zincir Zırh', 'Plaka Zırh'] },
    { id: 'yuzuk', n: 'Yüzük', stat: 'saldırı hızı', v: .03, designs: ['Yakut Yüzük', 'Safir Yüzük'] },
    { id: 'kolye', n: 'Kolye', stat: 'hareket hızı', v: .04, designs: ['Kemik Kolye', 'Ay Kolyesi'] },
  ];
  const LOGIN = [
    { g: 200, t: '200 altın' }, { rc: 5, t: '5 kart' }, { g: 300, t: '300 altın' }, { e: 20, t: '20 elmas' },
    { chest: 1, t: '1 ekipman sandığı' }, { g: 500, t: '500 altın' }, { e: 50, wc: 10, rare: 1, t: '50 elmas, 10 seçmeli kart, nadir ekipman' },
  ];
  const DAILY_POOL = [
    { id: 'oyna2', t: '2 oyun oyna', k: 'games', n: 2 },
    { id: 'kes300', t: '300 canavar kes', k: 'kills', n: 300 },
    { id: 'dalga10', t: '10. dalgaya ulaş', k: 'wave10', n: 1 },
    { id: 'mini', t: 'Bir mini boss yen', k: 'miniboss', n: 1 },
    { id: 'sandik', t: '1 ekipman sandığı aç', k: 'chests', n: 1 },
    { id: 'market', t: 'Marketten 1 şey al', k: 'buys', n: 1 },
    { id: 'gelistir', t: 'Karakter yükselt ya da birleştir', k: 'upgrades', n: 1 },
    { id: 'kart15', t: '15 yetenek kartı seç', k: 'picks', n: 15 },
  ];
  const WEEKLY = [
    { id: 'w_oyun', t: '15 oyun oyna', k: 'games', n: 15 },
    { id: 'w_kes', t: '5.000 canavar kes', k: 'kills', n: 5000 },
    { id: 'w_bitir', t: '3 kez 15. dalgayı bitir', k: 'wins', n: 3 },
    { id: 'w_cekilis', t: '10 çekiliş ya da sandık aç', k: 'draws', n: 10 },
    { id: 'w_uc', t: 'Üç karakterle de oyna', k: 'charsPlayed', n: 3 },
  ];
  const ANCIENT = [
    { id: 'a_kes', t: 'Canavar kes', k: 'kills', tiers: [1000, 10000, 100000, 1000000], e: [50, 100, 250, 500] },
    { id: 'a_sv', t: 'Bir karakteri seviye yükselt', k: 'maxCharLv', tiers: [5, 10, 15, 20], e: [30, 60, 120, 250] },
    { id: 'a_sonsuz', t: 'Sonsuz modda dalgaya ulaş', k: 'endlessBest', tiers: [20, 30, 50], e: [100, 200, 400] },
    ...CHARS.map(c => ({ id: 'a_win_' + c.id, t: c.n + ' ile 15. dalgayı bitir', k: 'win_' + c.id, tiers: [1], e: [100], cards: { [c.id]: 20 } })),
    { id: 'a_efs', t: 'İlk efsanevi ekipman', k: 'legendary', tiers: [1], e: [200] },
  ];
  const bpFree = t => (t % 5 === 0 ? { e: 30 } : (t % 5 === 1 || t % 5 === 3) ? { g: 300 } : { wc: 3 });
  const bpPrem = t => (t % 5 === 0 ? { e: 60 } : (t % 5 === 1 || t % 5 === 3) ? { g: 600 } : { wc: 6 });
  const BP_SEASON0 = '2026-12-01';

  return { CHARS, F10, SKILLS, ENEMIES, BOSSES, WORLD, LV_CARDS, LV_GOLD, RAR, MERGE_COST, SELL, PLUS_U, PLUS_P, SLOTS, LOGIN, DAILY_POOL, WEEKLY, ANCIENT, bpFree, bpPrem, BP_SEASON0 };
})();
