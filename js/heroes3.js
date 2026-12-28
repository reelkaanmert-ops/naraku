// Ninja esintili 8 karakter: veriler ve savaş mekanikleri (plan §5f). heroes2.js'ten SONRA, game.js'ten ÖNCE yüklenir.
// heroes.js ile aynı arayüz: HEROX(API, ch). Çizim yok: savaş görüntüsü js/8/efekt8c.js'te, st içindeki listeleri okur.
// Ek kanca: yonet(e, dt, d) true dönerse canavarı o kare bu dosya yürütür (rüya, kayma, çekilme); game.js çağırır.
(() => {
  const { CHARS, SKILLS } = D;
  const K = (id, n, t, d, v, m, x, cd) => ({ id, n, t, d, v: v.split('/'), m, x, cd });
  const HEROES = [
    { id: 'muhur', n: 'Mühür', c: '#cc3420', lc: '#ff5a38', rar: 3, unlock: 50, hp: 225, dmg: 53, spd: 112, range: 70, cd: .9, atk: { k: 'damga' },
      d: 'Yürüdüğün yere mühür basar. Üçüncü mühür üçgeni kapatır, içinde kalan her şey patlar.', f5: ['Hazır Mühür','Her dalgaya yerde bir mühürle başlar.'], f15: ['Koyu Mürekkep','Her 3. üçgen iki kat vurur.'],
      kit: [
        K('genis', 'Geniş Üçgen', 'Pasif', 'Üçgen büyüdükçe patlama daha sert vurur.', 'en çok +%20/35/50/65/80', 'Mühürlerin arasındaki çizgilere değen de hasar alır.', [.2, .35, .5, .65, .8]),
        K('kilit', 'Kilit', 'Pasif', 'Üçgen kapanınca içeridekiler bir süre kıpırdayamaz.', '0,6/0,9/1,2/1,5/1,8 sn', 'Kilitli canavar %25 fazla hasar alır.', [.6, .9, 1.2, 1.5, 1.8]),
        K('dort', 'Dördüncü Mühür', 'Pasif', 'Üçgen yerine dörtgen çizersin, patlama daha sert vurur.', '+%15/30/45/60/75', 'Dördüncü mühür kendiliğinden basılır.', [.15, .3, .45, .6, .75]),
        K('kagit', 'Patlayan Kâğıt', 'Sürekli', 'Her saniye yakındaki bir canavara kâğıt yapıştırır, kâğıt 1 saniye sonra patlar.', '18/27/36/45/54 hasar', 'Aynı anda iki kâğıt yapıştırır.', [18, 27, 36, 45, 54]),
        K('muska', 'Koruma Muskası', 'Aktif · 16 sn', 'Üstüne gelen darbeleri emen bir muska asar.', '1/1/2/2/3 darbe', 'Yırtılan muska çevreni iter.', [1, 1, 2, 2, 3], 16),
        K('murekkep', 'Çabuk Fırça', 'Pasif', 'Mühürler daha kısa yolda basılır.', '-%8/16/24/32/40 yol', 'Mühürler iki kat uzun durur.', [.08, .16, .24, .32, .4]),
        K('kapi', 'Kapı Mührü', 'Aktif · 12 sn', 'En kalabalık yere üç mührü birden atıp hemen kapatır.', 'üçgenin %60/75/90/105/120’si', 'Bekleme 8 saniyeye iner.', [.6, .75, .9, 1.05, 1.2], 12),
      ] },
    { id: 'nefes', n: 'Nefes', c: '#d64a06', lc: '#ff8a18', rar: 2, unlock: 30, hp: 225, dmg: 54, spd: 104, range: 170, cd: 1, atk: { k: 'nefes' },
      d: 'Durdukça ateş toplar, yürüyünce hepsini üfler.', f5: ['Sıcak Karşılama','Her dalgaya dolu nefesle başlar.'], f15: ['Son Köz','Dolu nefesle kesilen her canavar 1 can verir.'],
      kit: [
        K('derin', 'Derin Nefes', 'Pasif', 'Dördüncü kademe açılır.', '4. kademe %540/590/640/690/740', 'Dördüncü kademe arkana da üfler.', [5.4, 5.9, 6.4, 6.9, 7.4]),
        K('kor', 'Kor Zemin', 'Pasif', 'Alevin geçtiği yer 3 saniye yanmaya devam eder.', '8/13/18/23/28 hasar, saniyede', 'Zemin 5 saniye yanar.', [8, 13, 18, 23, 28]),
        K('kul', 'Kül Örtüsü', 'Pasif', 'Nefes toplarken yaklaşanlar yanar.', '12/19/26/33/40 hasar, saniyede', 'Nefes toplarken %30 az hasar alırsın.', [12, 19, 26, 33, 40]),
        K('soluk', 'Hızlı Soluk', 'Pasif', 'Kademeler daha çabuk dolar.', '+%10/20/30/40/50', 'İlk kademe yürürken de dolar.', [.1, .2, .3, .4, .5]),
        K('agiz', 'Geniş Ağız', 'Pasif', 'Alev genişler.', '+%10/20/30/40/50', 'Alev %25 uzağa ulaşır.', [.1, .2, .3, .4, .5]),
        K('top', 'Ateş Topu', 'Aktif · 8 sn', 'Kalabalığa patlayan bir ateş topu tükürür.', '60/85/110/135/160 hasar', 'Üç top birden çıkar.', [60, 85, 110, 135, 160], 8),
        K('ejder', 'Ejder Başı', 'Aktif · 18 sn', 'Omzunda ateşten bir ejder başı belirir, kendi başına üfler.', '4/5/6/7/8 sn', 'İki baş çıkar.', [4, 5, 6, 7, 8], 18),
      ] },
    { id: 'suret', n: 'Suret', c: '#7486b4', lc: '#b4c6f0', rar: 3, unlock: 50, hp: 178, dmg: 49, spd: 120, range: 62, cd: .6, atk: { k: 'suret' },
      d: 'Geçmiş hâlleri arkandan gelir, aynı yolu yürür, aynı vuruşu tekrarlar.', f5: ['Taze Hatıra','Her dalganın ilk 10 saniyesinde bir sureti fazladır.'], f15: ['Canlı Hatıra','Suretler %20 şansla iki kat vurur.'],
      kit: [
        K('cogal', 'Bir Suret Daha', 'Pasif', 'Peşindeki suret sayısı artar.', '+1/+1/+2/+2/+3', 'Suretler %60 yerine %80 vurur.', [1, 1, 2, 2, 3]),
        K('yer', 'Yer Değiştir', 'Aktif · 10 sn', 'Çevren sarılınca en arkadaki suretinle yer değiştirirsin, iki yerde de patlama olur.', '40/60/80/100/120 hasar', 'Ardından 1 sn hasar almazsın.', [40, 60, 80, 100, 120], 10),
        K('duman', 'Dağılan Duman', 'Pasif', 'Kaybolan suret çevresini 2 saniye yavaşlatır.', '%20/28/36/44/52', 'Duman hasar da verir.', [.2, .28, .36, .44, .52]),
        K('maske', 'Keskin Maske', 'Pasif', 'Suretler daha sert vurur.', '+%10/20/30/40/50', 'En arkadaki suret iki kat vurur.', [.1, .2, .3, .4, .5]),
        K('yara', 'Eski Yara', 'Pasif', 'Hem senin hem suretinin vurduğu canavar ek hasar alır.', '12/18/24/30/36 hasar', 'Yara 3 sn kanar.', [12, 18, 24, 30, 36]),
        K('perde', 'Duman Perdesi', 'Aktif · 14 sn', 'Canavarlar kısa süre seni değil suretlerini kovalar.', '2/2,5/3/3,5/4 sn', 'Perde kalkarken patlar.', [2, 2.5, 3, 3.5, 4], 14),
        K('adim', 'Hafif Adım', 'Pasif', 'Daha hızlı yürürsün.', '+%4/8/12/16/20', 'Suretlerin geçtiği yol 1 sn boyunca keser.', [.04, .08, .12, .16, .2]),
      ] },
    { id: 'firdondu', n: 'Fırdöndü', c: '#3a8c90', lc: '#7ce0d4', rar: 2, unlock: 30, hp: 185, dmg: 56, spd: 116, range: 220, cd: .35, atk: { k: 'yildiz' },
      d: 'Dev yıldızını fırlatır, dönüşünde yakalarsın. Her yakalayışta yıldız büyür.', f5: ['Isınmış El','Her dalgaya iki yakalayış birikmiş başlar.'], f15: ['Usta El','Kaçırınca birikenlerin yarısı kalır.'],
      kit: [
        K('ruzgar', 'Keskin Rüzgâr', 'Pasif', 'Yıldızın arkasında kesen bir rüzgâr kalır.', '10/16/22/28/34 hasar', 'Rüzgâr canavarları kenara iter.', [10, 16, 22, 28, 34]),
        K('geri', 'Geri Çağır', 'Aktif · 9 sn', 'Yıldız hemen sana döner, yolundakileri daha sert keser.', '+%40/60/80/100/120', 'Geri çağırma iki yakalayış sayılır.', [.4, .6, .8, 1, 1.2], 9),
        K('ikiz', 'İkiz Yıldız', 'Pasif', 'İkinci bir yıldız ters yöne uçar.', 'hasarın %40/50/60/70/80’i', 'Üçüncü bir yıldız da uçar.', [.4, .5, .6, .7, .8]),
        K('avuc', 'Geniş Avuç', 'Pasif', 'Yıldızı daha uzaktan yakalarsın.', '+%20/35/50/65/80', 'Her yakalayış çevrene rüzgâr vurur.', [.2, .35, .5, .65, .8]),
        K('celik', 'Ağır Çelik', 'Pasif', 'Yıldız daha sert vurur.', '+%12/24/36/48/60', 'Beş yakalayış birikince vurduğunu sersemletir.', [.12, .24, .36, .48, .6]),
        K('hortum', 'Hortum', 'Aktif · 13 sn', 'Yıldız en uzak noktada dönüp canavarları içine çeker.', '1,5/2/2,5/3/3,5 sn', 'Biterken hepsini savurur.', [1.5, 2, 2.5, 3, 3.5], 13),
        K('adim', 'Rüzgâr Adımı', 'Pasif', 'Yıldızı yakalayınca 2 saniye hızlanırsın.', '+%10/15/20/25/30', 'O sürede %25 az hasar alırsın.', [.1, .15, .2, .25, .3]),
      ] },
    { id: 'tomar', n: 'Tomar', c: '#1c62be', lc: '#3c98ff', rar: 3, unlock: 50, hp: 195, dmg: 42, spd: 102, range: 150, cd: .9, atk: { k: 'serit' },
      d: 'Mürekkepten bir yayın balığı çağırır. Balık zeminin altında yüzer, en kalabalık yerden fırlayıp yutar.', f5: ['Uyanık Balık','Her dalga başında balık hemen sıçrar.'], f15: ['Derin Su','Balık boss’a %40 fazla vurur.'],
      kit: [
        K('kabar', 'Kabaran Mürekkep', 'Pasif', 'Balık büyür, bir sıçrayışta daha çok canavar yutar.', '+%12/24/36/48/60', 'Yuttuğu her 5 canavar 2 can verir.', [.12, .24, .36, .48, .6]),
        K('kuyruk', 'Kuyruk Darbesi', 'Pasif', 'Balık dalarken çevresini savurur.', '25/38/51/64/77 hasar', 'Savrulanlar 1 sn sersemler.', [25, 38, 51, 64, 77]),
        K('ikinci', 'İkinci Tomar', 'Aktif · 20 sn', 'Kısa süre iki balık birden avlanır.', '5/6/7/8/9 sn', 'O sürede balıklar %25 daha sık sıçrar.', [5, 6, 7, 8, 9], 20),
        K('leke', 'Mürekkep Lekesi', 'Pasif', 'Balığın çıktığı yerde 3 saniye yavaşlatan bir leke kalır.', '%25/30/35/40/45', 'Lekedekiler %20 fazla hasar alır.', [.25, .3, .35, .4, .45]),
        K('yem', 'Yem', 'Aktif · 11 sn', 'Kalabalığın ortasına yem atar, canavarlar başına üşüşür.', '70/80/90/100/110 alan', 'Balık hemen yemin olduğu yere sıçrar.', [70, 80, 90, 100, 110], 11),
        K('serit', 'Keskin Kâğıt', 'Pasif', 'Kâğıt şeridin daha sert vurur.', '+%20/40/60/80/100', 'Şerit arkana da uzanır.', [.2, .4, .6, .8, 1]),
        K('pul', 'Pul Zırh', 'Pasif', 'Balık yakınındayken gelen hasar azalır.', '-%6/12/18/24/30', 'Oyunda bir kez ölümcül vuruşta balık seni yutup korur.', [.06, .12, .18, .24, .3]),
      ] },
    { id: 'pervane', n: 'Pervane', c: '#9238c4', lc: '#d874ff', rar: 2, unlock: 30, hp: 200, dmg: 42, spd: 112, range: 190, cd: 1.3, atk: { k: 'toz' },
      d: 'Kanatlarından pul tozu saçar. Tozu soluyan canavar rüyaya dalar, kendi sürüsüne saldırır.', f5: ['Toz Bulutu','Her dalganın ilk tozu iki kat geniş yayılır.'], f15: ['Derin Rüya','Rüyadaki canavarlar %30 daha sert vurur.'],
      kit: [
        K('uyku', 'Ağır Uyku', 'Pasif', 'Rüya daha uzun sürer.', '+0,5/1/1,5/2/2,5 sn', 'Aynı anda 4 canavar daha rüyaya dalabilir.', [.5, 1, 1.5, 2, 2.5]),
        K('bulas', 'Bulaşan Rüya', 'Pasif', 'Rüyadakinin öldürdüğü canavarın yanındaki de rüyaya dalar.', '%20/35/50/65/80 şans', 'İki canavara birden bulaşır.', [.2, .35, .5, .65, .8]),
        K('uyanis', 'Uyanış', 'Pasif', 'Rüya bitince canavar patlar.', '30/45/60/75/90 hasar', 'Patlama alanı %50 büyür.', [30, 45, 60, 75, 90]),
        K('cirp', 'Kanat Çırpışı', 'Aktif · 9 sn', 'Çevrendeki canavarları savurup hasar verir.', '25/40/55/70/85 hasar', 'Savrulanlar 1,5 sn yavaşlar.', [25, 40, 55, 70, 85], 9),
        K('isik', 'Işığa Çekilen', 'Aktif · 14 sn', 'Bir ışık bırakır, canavarlar başına toplanır.', '3/3,5/4/4,5/5 sn', 'Işık sönerken patlar.', [3, 3.5, 4, 4.5, 5], 14),
        K('zehir', 'Zehirli Pul', 'Pasif', 'Toz daha çok hasar verir.', '+%12/24/36/48/60', 'Toz 3 sn zehirler.', [.12, .24, .36, .48, .6]),
        K('koza', 'Koza', 'Pasif · 40 sn', 'Canın %30’un altına inince 2 saniye kozaya girer, hasar almaz, canın dolar.', '%10/14/18/22/26 can', 'Bekleme 25 saniyeye iner.', [.1, .14, .18, .22, .26], 40),
      ] },
    { id: 'sekizkol', n: 'Sekizkol', c: '#c07410', lc: '#ffb43c', rar: 3, unlock: 50, hp: 235, dmg: 38, spd: 110, range: 58, cd: .45, atk: { k: 'yumruk' },
      d: 'Çıplak elle dövüşür. Ara vermeden vurdukça ruh kolları çoğalır, seri dolunca yeri sarsar.', f5: ['Isınma','Her dalgaya dört kolla başlar.'], f15: ['Artçı','Yer sarsıldıktan sonra kollar 3 saniye açık kalır.'],
      kit: [
        K('ritim', 'Bitmeyen Ritim', 'Pasif', 'Seri daha geç bozulur.', '+0,5/1/1,5/2/2,5 sn', 'Seri bozulunca yarısı kalır.', [.5, 1, 1.5, 2, 2.5]),
        K('avuc', 'Demir Avuç', 'Pasif', 'Açık her kol vuruşu sertleştirir.', 'kol başına +%2/3/4/5/6', 'Her 10. vuruş iki kat vurur.', [.02, .03, .04, .05, .06]),
        K('yon', 'Sekiz Yön', 'Pasif', 'Sekiz kol açıkken her yöne birden vurursun.', '20/30/40/50/60 hasar', 'Altı kolda başlar.', [20, 30, 40, 50, 60]),
        K('siper', 'Kol Siperi', 'Pasif', 'Açık her kol gelen hasarı azaltır.', 'kol başına -%1/1,5/2/2,5/3', 'Kollar canavar mermilerini yakalar.', [.01, .015, .02, .025, .03]),
        K('uzan', 'Uzanan Yumruk', 'Aktif · 7 sn', 'Ruh kolları uzaktaki canavarlara uzanıp vurur, seriye sayılır.', '2/3/4/5/6 canavar', 'Vurduğunu yanına çeker.', [2, 3, 4, 5, 6], 7),
        K('can', 'Savaş Soluğu', 'Pasif', 'Her 20 vuruşta canın dolar.', '1/1,5/2/2,5/3 can', 'Canın %40’ın altındayken iki katı dolar.', [1, 1.5, 2, 2.5, 3]),
        K('dev', 'Dev Avuç', 'Aktif · 15 sn', 'Kalabalığın üstüne gökten dev bir ruh eli iner.', '120/170/220/270/320 hasar', 'Ezilenler 1,5 sn sersemler.', [120, 170, 220, 270, 320], 15),
      ] },
    { id: 'kiragi', n: 'Kırağı', c: '#4a9cc4', lc: '#98e2ff', rar: 2, unlock: 30, hp: 150, dmg: 30, spd: 124, range: 60, cd: .7, atk: { k: 'yelpaze' },
      d: 'Geçtiği yer buz tutar. Buza basan canavar kayar, birbirine çarpanlar kırılır.', f5: ['İlk Kar','Her dalga başında çevresi buz tutar.'], f15: ['Kırılgan','Kayan canavar %25 fazla hasar alır.'],
      kit: [
        K('kis', 'Uzun Kış', 'Pasif', 'Buz yolu daha geç erir.', '+0,6/1,2/1,8/2,4/3 sn', 'Buz yolu %40 genişler.', [.6, 1.2, 1.8, 2.4, 3]),
        K('donus', 'Keskin Dönüş', 'Pasif', 'Kendi buzunda hızlanır, geçerken değdiğini kesersin.', '+%6/10/14/18/22 hız', 'Geçerken iki kat sert kesersin.', [.06, .1, .14, .18, .22]),
        K('cember', 'Buz Çemberi', 'Pasif', 'Yolunla bir halka kapatırsan içindekiler donar.', '1/1,4/1,8/2,2/2,6 sn', 'Çözülürken patlarlar.', [1, 1.4, 1.8, 2.2, 2.6]),
        K('carpis', 'Sert Çarpışma', 'Pasif', 'Çarpışan canavarlar daha çok hasar alır.', '+%15/30/45/60/75', 'Kırılan canavar çevreye buz saçar.', [.15, .3, .45, .6, .75]),
        K('sarkit', 'Sarkıt', 'Aktif · 8 sn', 'Tavandan canavarların üstüne sarkıtlar düşer.', '3/4/5/6/7 sarkıt', 'Düştükleri yer buz tutar.', [3, 4, 5, 6, 7], 8),
        K('ortu', 'Kar Örtüsü', 'Pasif', 'Hareket ederken gelen hasar azalır.', '-%4/8/12/16/20', 'Her 8 saniyede bir darbeyi emer.', [.04, .08, .12, .16, .2]),
        K('tipi', 'Tipi', 'Aktif · 15 sn', '4 saniye seninle gelen bir kar fırtınası çıkarır.', '20/30/40/50/60 hasar, saniyede', 'Tipidekiler bir kez 1 sn donar.', [20, 30, 40, 50, 60], 15),
      ] },
  ];
  for (const h of HEROES) {
    const { kit, ...c } = h; c.hero = true; c.kind = 'hero';
    CHARS.push(c); SKILLS[h.id] = kit.map(k => ({ ...k, id: h.id + '_' + k.id }));
  }
  D.HEROES8 = HEROES.map(h => h.id);
  D.HEROES.push(...D.HEROES8); // çekiliş havuzu ve sezon yıldızı: sona eklenir, eski sıra değişmez
  D.ANCIENT.push(...HEROES.map(h => ({ id: 'a_win_' + h.id, t: h.n + ' ile 15. dalgayı bitir', k: 'win_' + h.id, tiers: [1], e: [50], cards: { [h.id]: 10 } })));

  const TAU = Math.PI * 2, base = window.HEROX, MINE = new Set(D.HEROES8), { cos, sin, hypot, atan2, min, max, PI } = Math;
  // nokta çokgenin içinde mi (köşeler sıralı, dışbükey)
  const icinde = (M, x, y) => { let a = 0, b = 0; for (let i = 0; i < M.length; i++) { const p = M[i], q = M[(i + 1) % M.length], s = (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x); if (s >= 0) a++; if (s <= 0) b++; } return a === M.length || b === M.length; };
  const cizgiUzak = (a, b, x, y) => { const vx = b.x - a.x, vy = b.y - a.y, k = max(0, min(1, ((x - a.x) * vx + (y - a.y) * vy) / (vx * vx + vy * vy || 1))); return hypot(x - a.x - vx * k, y - a.y - vy * k); };
  const alan = M => { let s = 0; for (let i = 0; i < M.length; i++) { const p = M[i], q = M[(i + 1) % M.length]; s += p.x * q.y - q.x * p.y; } return Math.abs(s) / 2; };
  const sirala = M => { const x = M.reduce((s, q) => s + q.x, 0) / M.length, y = M.reduce((s, q) => s + q.y, 0) / M.length; return M.slice().sort((a, b) => atan2(a.y - y, a.x - x) - atan2(b.y - y, b.x - x)); };

  window.HEROX = (A, ch) => {
    if (!MINE.has(ch.id)) return base(A, ch);
    const id = ch.id, S = () => A.S, P = () => A.S.p;
    const L = k => A.lv(id + '_' + k), V = k => A.sv(id + '_' + k), M = k => A.mastered(id + '_' + k);
    const cds = {}, st = { n: 0, kills: 0, t: 0 }, sum = { minions: [], towers: [] };
    let later = [];
    const dm = () => P().dmg / ch.dmg, f15 = () => S().charLv >= 15;
    const ready = (k, b, dt) => { cds[k] = (cds[k] ?? .6) - dt; if (cds[k] > 0) return false; cds[k] = b * (1 - P().cdr) * (1 - (A.S.tree.cd[id + '_' + k] || 0)); return true; };
    const near = (x, y, r) => A.targets().filter(e => e.hp > 0 && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2);
    const closest = (l, x, y) => { let b = null, q = 1e18; for (const e of l) { const d = (e.x - x) ** 2 + (e.y - y) ** 2; if (d < q) { q = d; b = e; } } return b; };
    const wait = (t, fn) => later.push({ t, fn });
    const fx = (ad, x, y, d, o) => S().fx.push({ k: 'n3', ad, x, y, t: 0, d, ...o }); // çizimi efekt8c.js'te
    const area = (ad, x, y, r, d, o = {}, sure = .4) => { fx(ad, x, y, sure, { r }); const l = near(x, y, r); for (const e of l) A.hurt(e, d, { from: { x, y }, ...o }); return l; };
    const say = t => S().fx.push({ k: 'toast', txt: t, t: 0, d: 1 });
    const slow = (e, t, k) => { e.slow = max(e.slow, t); e.slowK = e.isBoss ? k * .6 : k; };
    const arasi = (e, k, t) => { const c = e.n3 ||= {}; if (c[k] > st.t) return false; c[k] = st.t + t; return true; }; // aynı canavara aynı etki t saniyede bir
    const aci = (e, x, y, a) => Math.abs(atan2(sin(atan2(e.y - y, e.x - x) - a), cos(atan2(e.y - y, e.x - x) - a)));
    const bleed = (e, d) => { e.bleed = 3; e.bleedD = d * dm(); };
    // canavarı (x, y) noktasına yürütür; dur: kaç birim kala bekler
    const git = (e, x, y, k, dur, dt) => { const dx = x - e.x, dy = y - e.y, q = hypot(dx, dy) || 1, v = e.spd * HIS.CANAVAR * k * (e.slow > 0 ? 1 - (e.slowK || .3) : 1); e.vx = dx / q * v; e.vy = dy / q * v; if (q > dur) { e.x += e.vx * dt; e.y += e.vy * dt; } return q; };

    // ===== MÜHÜR: yürürken mühür basar, kapanan şekil patlar =====
    const muhur = {
      init() { st.M = []; st.yak = []; st.yol = 0; st.uc = 0; st.kg = []; st.muska = 0; },
      adet: () => L('dort') ? 4 : 3,
      bas(x, y) {
        st.M.push({ x, y, t: M('murekkep') ? 16 : 8, y0: 0 });
        if (M('dort') && st.M.length === 3) { const [a, b, c] = st.M; st.M.push({ x: a.x + c.x - b.x, y: a.y + c.y - b.y, t: 8, y0: 0 }); }
        if (st.M.length >= this.adet()) { const m = st.M; st.M = []; this.kapat(m, 1); }
      },
      kapat(m, k, o = {}) {
        const mx_ = m.reduce((a, q) => a + q.x, 0) / m.length, my = m.reduce((a, q) => a + q.y, 0) / m.length, s = sirala(m).map(q => { const u = hypot(q.x - mx_, q.y - my) || 1; return { x: q.x + (q.x - mx_) / u * 26, y: q.y + (q.y - my) / u * 26 }; }); st.uc++; // patlama mühürlerin biraz dışına taşar
         let d = o.d ? o.d * dm() : P().dmg * 3.2 * k * (L('dort') ? 1 + V('dort') : 1) * (L('genis') ? 1 + V('genis') * min(1, alan(s) / 9000) : 1);
        if (!o.d && f15() && st.uc % 3 === 0) d *= 2;
        const kl = max(o.kilit || 0, L('kilit') ? V('kilit') : 0);
        st.yak.push({ M: s, t: 0, g: o.g || .45, d });
        if (kl) for (const e of A.targets()) if (this.ic(s, e)) { e.kilit = kl; if (!e.isBoss) e.root = max(e.root, kl); else slow(e, kl, .4); }
      },
      ic: (m, e) => icinde(m, e.x, e.y) || m.some((q, i) => cizgiUzak(q, m[(i + 1) % m.length], e.x, e.y) < e.r + 8),
      attack() {
        const p = P(), t = A.nearest(p.x, p.y, p.range + 12); if (!t) return false; p.f = t.x < p.x ? -1 : 1;
        fx('damga', t.x, t.y, .3); for (const e of near(t.x, t.y, 34)) A.hurt(e, p.dmg, { canCrit: true, atk: 1, kb: 9 }); return true;
      },
      tick(dt, any) {
        const p = P(), y = hypot(p.x - (st.px ?? p.x), p.y - (st.py ?? p.y)); st.px = p.x; st.py = p.y;
        if (y < 60) st.yol += y; const adim = 90 * (L('murekkep') ? 1 - V('murekkep') : 1);
        if (st.yol >= adim) { // mühür bir sağa bir sola düşer: düz yürürken de gerçek bir üçgen çıkar
          st.yol = 0; st.yan = -(st.yan || 1); const a = p.moving ? atan2(p.my, p.mx) : 0; this.bas(p.x - sin(a) * 38 * st.yan, p.y + cos(a) * 38 * st.yan);
        }
        for (const m of st.M) { m.t -= dt; m.y0 += dt; } st.M = st.M.filter(m => m.t > 0);
        for (const e of A.targets()) if (e.kilit > 0) e.kilit -= dt;
        for (const q of st.yak) { q.t += dt; if (!q.v && q.t >= q.g) { q.v = 1; for (const e of A.targets()) if (this.ic(q.M, e)) A.hurt(e, q.d, { kb: 4, from: q.M[0] }); if (S().his) S().his.shake(2.5); } } st.yak = st.yak.filter(q => q.t < q.g + .4);
        if (M('genis')) for (let i = 0; i + 1 < st.M.length; i++) for (const e of A.targets()) if (cizgiUzak(st.M[i], st.M[i + 1], e.x, e.y) < e.r + 8 && arasi(e, 'cizgi', .4)) A.hurt(e, 14 * dm());
        if (L('kagit') && any && ready('kagit', 1, dt)) for (const e of near(p.x, p.y, 200).filter(e => !e.kagit).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, M('kagit') ? 2 : 1)) { e.kagit = 1; const d = V('kagit') * dm(); wait(1, () => { e.kagit = 0; area('patla', e.x, e.y - 8, 46, d, { kb: 5 }); }); }
        if (L('muska') && st.muska <= 0 && any && ready('muska', 16, dt)) st.muska = V('muska');
        if (L('kapi') && any && near(p.x, p.y, 300).length >= 3 && ready('kapi', M('kapi') ? 8 : 12, dt)) { const t = A.densest(); if (t) { const a = Math.random() * TAU; this.kapat([0, 1, 2].map(i => ({ x: t.x + cos(a + i * TAU / 3) * 88, y: t.y + sin(a + i * TAU / 3) * 88 })), V('kapi')); } }
      },
      onHurt(d) { if (st.muska > 0) { st.muska--; P().inv = .35; if (M('muska')) area('dalga', P().x, P().y, 110, 20 * dm(), { kb: 45 }); else fx('dalga', P().x, P().y, .3, { r: 34 }); return 0; } return d; },
      mul: e => e.kilit > 0 && M('kilit') ? 1.25 : 1,
      waveStart() { if (S().charLv >= 5 && !st.M.length) st.M.push({ x: P().x + 20, y: P().y + 6, t: 16, y0: 0 }); },
    };

    // ===== NEFES: durdukça dolar, yürüyünce üfler =====
    const nefes = {
      init() { st.dol = 0; st.kiv = 0; st.kor = []; st.bas_ = 0; st.basT = 0; st.lav = 0; },
      enc: () => L('derin') ? 4 : 3,
      koni(x, y, a, r, half, d, k, o = {}) {
        fx('alev', x, y, .5, { a, r, half, kd: k, dragon: Math.sign(x - P().x) }); let n = 0;
        for (const e of near(x, y, r)) if (aci(e, x, y, a) <= half || (e.x - x) ** 2 + (e.y - y) ** 2 < 26 * 26) { const c = e.hp > 0; A.hurt(e, d, { canCrit: true, kb: 6 + k * 8, from: { x, y }, ...o }); if (c && e.hp <= 0) n++; }
        if (L('kor')) for (const q of [.35, .65, .92]) { if (st.kor.length > 40) st.kor.shift(); st.kor.push({ x: x + cos(a) * r * q, y: y + sin(a) * r * q, r: 14 + r * q * Math.tan(min(.8, half)) * .42, t: M('kor') ? 5 : 3 }); }
        return n;
      },
      ufle(k) {
        const pillar=S().route?.active==='sutun' && k===4;
        const p = P(), C = [1.2, 1.7, 3, 4.6, L('derin') ? V('derin') : 0], r = (pillar?2:1) * p.range * (1 + .06 * k) * (M('agiz') ? 1.25 : 1), t = closest(near(p.x, p.y, r), p.x, p.y);
        const a = t ? atan2(t.y - p.y, t.x - p.x) : p.f < 0 ? PI : 0, half = pillar ? .23 : (k ? .44 + .05 * k : .3) * (L('agiz') ? 1 + V('agiz') : 1); p.f = cos(a) < 0 ? -1 : 1; p.atkAnim = 1;
        if(pillar)C[k]*=1.6;
        if(S().route?.active==='salvo' && k<=1 && t){
          const x=t.x,y=t.y,d=p.dmg*1.6;
          fx('top',p.x,p.y-26,.25,{x2:x,y2:y-8});
          wait(.25,()=>area('patla',x,y,62,d,{kb:12},.35));
        }
        let n = this.koni(p.x, p.y, a, r, half, p.dmg * C[k], k, { atk: 1 }); if (k === 4 && M('derin')) n += this.koni(p.x, p.y, a + PI, r, half, p.dmg * C[k], k);
        if (f15() && k >= this.enc()) A.heal(n);
      },
      attack: () => false,
      tick(dt, any) {
        const p = P(), hiz = dt / .4 * p.atkMul * (L('soluk') ? 1 + V('soluk') : 1);
        if (p.moving) {
          if (st.dol >= 1) { const k = Math.floor(st.dol); st.dol = 0; st.kiv = 0; this.ufle(k); }
          st.kiv += dt * p.atkMul; if (st.kiv >= ch.cd && A.nearest(p.x, p.y, p.range)) { st.kiv = 0; this.ufle(M('soluk') ? 1 : 0); }
        } else {
          st.dol = min(this.enc(), st.dol + hiz);
          if (L('kul')) for (const e of near(p.x, p.y, 92)) A.hurt(e, V('kul') * dm() * dt, { dot: 1 });
        }
        for (const z of st.kor) z.t -= dt; st.kor = st.kor.filter(z => z.t > 0);
        if (st.kor.length) for (const e of A.targets()) if (st.kor.some(z => (e.x - z.x) ** 2 + (e.y - z.y) ** 2 < z.r * z.r)) A.hurt(e, V('kor') * dm() * dt, { dot: 1 });
        if (L('top') && any && A.nearest(p.x, p.y, 280) && ready('top', 8, dt)) for (let i = 0; i < (M('top') ? 3 : 1); i++) wait(i * .15, () => { const t = A.densest(); if (!t) return; const x = t.x, y = t.y, d = V('top') * dm(); fx('top', P().x, P().y - 26, .4, { x2: x, y2: y - 8 }); wait(.4, () => area('patla', x, y, 66, d, { kb: 14 }, .45)); });
        if (L('ejder') && any && st.bas_ <= 0 && A.nearest(p.x, p.y, 260) && ready('ejder', 18, dt)) { st.bas_ = V('ejder'); st.basT = 0; }
        if (st.bas_ > 0) { st.bas_ -= dt; st.basT -= dt; if (st.basT <= 0) { st.basT = .7; const l = near(p.x, p.y, 180); for (let i = 0; i < (M('ejder') ? 2 : 1) && l.length; i++) { const t = i ? A.pick(l) : closest(l, p.x, p.y), x = p.x + (i ? 22 : -22), y = p.y; st.basA = [st.basA?.[0] || 0, 0]; const a = atan2(t.y - y, t.x - x); st.basA[i] = a; this.koni(x, y, a, 170, .4, 26 * dm(), 1); } } }
      },
      onHurt: d => M('kul') && !P().moving ? d * .7 : d,
      waveStart() { if (S().charLv >= 5) st.dol = this.enc(); },
    };

    // ===== SURET: geçmiş hâller aynı yolu ve vuruşu tekrarlar =====
    const ARA = 1.2;
    const suret = {
      init() { st.iz = []; st.vur = []; st.C = []; st.duman = []; st.ek = 0; st.perde = 0; st.gecit = null; },
      sayi: () => 1 + (L('cogal') ? V('cogal') : 0) + (st.ek > 0 ? 1 : 0),
      an(t) { const I = st.iz; if (!I.length || t < I[0].t) return null; let a = 0, b = I.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (I[m].t <= t) a = m; else b = m - 1; } return I[a]; },
      savur(x, y, a, d, suretMi) {
        const p = P(), r = p.range; fx('kesik', x, y, .24, { a, r, s: suretMi ? 1 : 0 });
        for (const e of near(x, y, r)) if (aci(e, x, y, a) <= 1.25 || (e.x - x) ** 2 + (e.y - y) ** 2 < 24 * 24) {
          A.hurt(e, d, { canCrit: true, atk: suretMi ? 0 : 1, kb: 5, from: { x, y } });
          if (L('yara') && e.hp > 0) { const c = e.n3 ||= {}; c[suretMi ? 'ys' : 'yp'] = st.t + 3; if (c.ys > st.t && c.yp > st.t) { c.ys = c.yp = 0; fx('yara', e.x, e.y, .3); A.hurt(e, V('yara') * dm()); if (M('yara')) bleed(e, 10); } }
        }
      },
      attack() { const p = P(), t = A.nearest(p.x, p.y, p.range + 12); if (!t) return false; const a = atan2(t.y - p.y, t.x - p.x); p.f = cos(a) < 0 ? -1 : 1; this.savur(p.x, p.y, a, p.dmg); st.vur.push({ t: st.t, a }); return true; },
      tick(dt, any) {
        const p = P(); st.ek -= dt; st.iz.push({ t: st.t, x: p.x, y: p.y, f: p.f }); const n = this.sayi();
        const eski = st.t - ARA * 6 - .5; let k = 0; while (k < st.iz.length && st.iz[k].t < eski) k++; if (k > 60) st.iz.splice(0, k); st.vur = st.vur.filter(v => v.t > eski);
        while (st.C.length < n) st.C.push({ var: 0 }); if (st.C.length > n) st.C.length = n;
        const kuv = (M('cogal') ? .8 : .6) * (L('maske') ? 1 + V('maske') : 1);
        st.C.forEach((c, i) => {
          const g = this.an(st.t - ARA * (i + 1)); if (!g) { c.var = 0; return; } const onc = c.var;
          c.yur = hypot(g.x - (c.x ?? g.x), g.y - (c.y ?? g.y)) > .2; c.x = g.x; c.y = g.y; c.f = g.f; if (c.at > 0) c.at -= dt * 3; c.var = hypot(g.x - p.x, g.y - p.y) > 14 ? 1 : 0;
          if (onc && !c.var) { fx('duman', c.x, c.y, .5, { r: 30 }); if (L('duman')) st.duman.push({ x: c.x, y: c.y, t: 2 }); }
          if (!c.var) return;
          for (const v of st.vur) { const z = v.t + ARA * (i + 1); if (z <= st.t && z > st.t - dt) { const t = A.nearest(c.x, c.y, p.range + 12); c.at = 1; this.savur(c.x, c.y, t ? atan2(t.y - c.y, t.x - c.x) : v.a, p.dmg * kuv * (M('maske') && i === n - 1 ? 2 : 1) * (f15() && Math.random() < .2 ? 2 : 1), 1); } }
          if (M('adim')) for (let q = 0; q < 6; q++) { const h = this.an(st.t - ARA * (i + 1) - q / 6); if (h) for (const e of near(h.x, h.y, 10)) if (arasi(e, 'yol', .5)) A.hurt(e, 11 * dm()); }
        });
        for (const z of st.duman) { z.t -= dt; for (const e of near(z.x, z.y, 58)) { slow(e, .3, V('duman')); if (M('duman')) A.hurt(e, 16 * dm() * dt, { dot: 1 }); } } st.duman = st.duman.filter(z => z.t > 0);
        const C = st.C.filter(c => c.var), son = C[C.length - 1];
        if (L('yer') && son && near(p.x, p.y, 85).length >= 4 && ready('yer', 10, dt)) { const x = p.x, y = p.y, d = V('yer') * dm(); area('duman', x, y, 84, d, { kb: 12 }, .5); p.x = son.x; p.y = son.y; area('duman', p.x, p.y, 84, d, { kb: 20 }, .5); if (M('yer')) p.inv = max(p.inv, 1); }
        if (L('perde') && near(p.x, p.y, 150).length >= 4 && ready('perde', 14, dt)) { st.perde = V('perde'); st.perdeN = { x: p.x, y: p.y }; fx('duman', p.x, p.y, .6, { r: 70 }); say('Duman Perdesi!'); }
        if (st.perde > 0) { st.perde -= dt; if (st.perde <= 0 && M('perde')) for (const c of C.length ? C : [st.perdeN]) area('duman', c.x, c.y, 80, 60 * dm(), { kb: 18 }, .5); }
        const G = st.gecit; if (G) { G.t += dt; for (const q of G.K) { const i = (G.t - q.g) * 3.2 / 3 * G.yol.length; q.var = i >= 0 && i < G.yol.length; if (!q.var) continue; const h = G.yol[i | 0]; q.x = h.x; q.y = h.y; q.f = h.f; for (const e of near(q.x, q.y, 34)) if (!q.v.has(e)) { q.v.add(e); fx('kesik', e.x, e.y, .2, { a: Math.random() * TAU, r: 34, s: 1 }); A.hurt(e, 46 * dm(), { kb: 6 }); } } if (G.t > 2.4) st.gecit = null; }
      },
      gecit() { const y = st.iz.filter(q => q.t > st.t - 3), z = y.filter((_, i) => i % 2 === 0); if (z.length > 8) st.gecit = { t: 0, yol: z, K: [0, 1, 2, 3, 4, 5].map(i => ({ g: i * .22, v: new Set(), x: 0, y: 0 })) }; },
      yonet(e, dt) { if (!(st.perde > 0)) return false; const t = closest(st.C.filter(c => c.var), e.x, e.y) || st.perdeN; git(e, t.x, t.y, 1, 16 + e.seed * 2, dt); return true; },
      speed: () => L('adim') ? 1 + V('adim') : 1,
      waveStart() { if (S().charLv >= 5) st.ek = 10; },
    };

    // ===== FIRDÖNDÜ: dev yıldız gider döner, düştüğü yerde yakalanır =====
    const firdondu = {
      init() { st.Y = []; st.bir = 0; st.bekle = 0; st.iz = []; st.hiz = 0; st.a = 0; },
      boy: y => (1 + .12 * st.bir) * (y && y.yan ? .8 : 1),
      firlat(a, yan) { const p = P(); st.Y.push({ x: p.x, y: p.y - 14, a, t: 0, yan, k: 1, h: 0 }); },
      attack() {
        const p = P(); if (st.Y.some(y => !y.yan) || st.bekle > 0) return false; const t = A.nearest(p.x, p.y, p.range * 1.15); if (!t) return false;
        const a = atan2(t.y - p.y, t.x - p.x); p.f = cos(a) < 0 ? -1 : 1; this.firlat(a);
        if (L('ikiz')) { this.firlat(a + PI, V('ikiz')); if (M('ikiz')) this.firlat(a + PI / 2 * (st.n++ % 2 ? 1 : -1), V('ikiz')); } return true;
      },
      yakala(n) {
        const p = P(); st.bir = min(5, st.bir + n); fx('yakala', p.x, p.y, .35, { r: 40 }); p.atkT = 0;
        if (L('adim')) st.hiz = 2; if (M('avuc')) area('ruzgar', p.x, p.y, 92, 34 * dm(), { kb: 14 });
      },
      tick(dt0) {
        const p = P(), G = .62, dt = dt0; st.a += dt * 13; st.hiz -= dt; st.bekle -= dt;
        for (const y of st.Y) {
          const hz = p.atkMul, dt = dt0 * hz; y.t += dt; const u = p.range * (y.yan ? .8 : 1.05);
          if (y.hor > 0) { // Hortum: uzak noktada döner
            y.hor -= dt0; for (const e of near(y.x, y.y + 14, 130)) if (!e.isBoss) { const q = hypot(y.x - e.x, y.y + 14 - e.y) || 1; if (q > 16) { e.x += (y.x - e.x) / q * 120 * dt; e.y += (y.y + 14 - e.y) / q * 120 * dt; } }
            if (y.hor <= 0) { if (M('hortum')) area('ruzgar', y.x, y.y + 14, 130, 40 * dm(), { kb: 60 }); }
          } else if (y.t < G) { const v = u / G * 2 * (1 - y.t / G); y.x += cos(y.a) * v * dt; y.y += sin(y.a) * v * dt; }
          else {
            if (!y.don) {
              if (!y.yan && !y.hb && L('hortum') && near(y.x, y.y + 14, 130).length >= 3 && ready('hortum', 13, 0)) { y.hb = 1; y.hor = V('hortum'); continue; }
              y.don = 1; const a = p.moving ? atan2(p.my, p.mx) + A.rnd(-.7, .7) : Math.random() * TAU, r = p.moving ? 90 : 50; y.hx = p.x + cos(a) * r; y.hy = p.y + sin(a) * r;
            }
            if (!y.yan && !y.geri && L('geri') && y.t > G + .1 && ready('geri', 9, 0)) { y.geri = 1; y.k *= 1 + V('geri'); }
            const ev = y.yan || y.geri, hx = ev ? p.x : y.hx, hy = (ev ? p.y : y.hy) - 14, q = hypot(hx - y.x, hy - y.y), v = min(y.geri ? 520 : 330, 90 + (y.t - G) * 520), av = 46 * (L('avuc') ? 1 + V('avuc') : 1);
            if (hypot(p.x - y.x, p.y - 14 - y.y) < (ev ? 22 : av * .6) || (q < 9 && hypot(p.x - hx, p.y - 14 - hy) < av)) { y.bit = 1; if (!y.yan) this.yakala(y.geri && M('geri') ? 2 : 1); }
            else if (q < 9) { y.bekle = (y.bekle || 0) + dt0; if (y.bekle > .35) { y.bit = 1; st.bekle = 1.65; st.bir = f15() ? st.bir >> 1 : 0; fx('dustu', y.x, y.y + 14, .4); } }
            else { const w = min(q, v * dt); y.x += (hx - y.x) / q * w; y.y += (hy - y.y) / q * w; }
          }
          const d = p.dmg * (1 + .12 * st.bir) * (L('celik') ? 1 + V('celik') : 1) * y.k * (y.yan || 1), r = 25 * this.boy(y);
          for (const e of near(y.x, y.y + 14, r)) if (arasi(e, y.yan ? 'yan' : 'yil', .34 / hz)) A.hurt(e, d, { canCrit: true, atk: 1, kb: 3, from: y, stun: M('celik') && st.bir >= 5 ? .4 : 0 });
          if (L('ruzgar')) { y.h -= dt; if (y.h <= 0) { y.h = .06; st.iz.push({ x: y.x, y: y.y + 14, t: .9, a: st.a }); } }
        }
        st.Y = st.Y.filter(y => !y.bit); for (const z of st.iz) z.t -= dt; st.iz = st.iz.filter(z => z.t > 0);
        if (st.iz.length) for (const e of A.targets()) { const z = st.iz.find(z => (e.x - z.x) ** 2 + (e.y - z.y) ** 2 < (15 + e.r) ** 2); if (z && arasi(e, 'ruz', .5)) A.hurt(e, V('ruzgar') * dm(), { kb: M('ruzgar') ? 16 : 0, from: z }); }
        for (const k of ['geri', 'hortum']) if (cds[k] > 0) cds[k] -= dt;
      },
      onHurt: d => st.hiz > 0 && M('adim') ? d * .75 : d,
      speed: () => st.hiz > 0 && L('adim') ? 1 + V('adim') : 1,
      waveStart() { if (S().charLv >= 5) st.bir = max(2, st.bir); },
    };

    // ===== TOMAR: mürekkep balığı yerin altında yüzer, kalabalıkta sıçrar =====
    const UZAK = 220;
    const tomar = {
      init() { st.B = [this.yeni(0)]; st.leke = []; st.yem = null; st.iki = 0; st.yut = 0; st.dev = null; },
      yeni(cd) { const p = P(); return { x: p.x + 30, y: p.y + 14, cd, s: 0, f: 1, iz: 0 }; },
      boy: () => L('kabar') ? 1 + V('kabar') : 1,
      attack() {
        const p = P(), t = A.nearest(p.x, p.y, p.range); if (!t) return false; const a = atan2(t.y - p.y, t.x - p.x); p.f = cos(a) < 0 ? -1 : 1;
        const d = p.dmg * .7 * (L('serit') ? 1 + V('serit') : 1), v = b => { const u = { x: p.x + cos(b) * p.range, y: p.y + sin(b) * p.range }; fx('serit', p.x, p.y, .26, { x2: u.x, y2: u.y }); for (const e of near(p.x, p.y, p.range)) if (cizgiUzak(p, u, e.x, e.y) < e.r + 9) A.hurt(e, d, { canCrit: true, atk: 1, kb: 4 }); };
        v(a); if (M('serit')) v(a + PI); return true;
      },
      hedef(b) {
        const p = P(); if (st.yem) return st.yem; const l = A.targets().filter(e => e.hp > 0 && A.dist2(e, p) < UZAK * UZAK); let g = null, gn = 0;
        for (let i = 0; i < min(14, l.length); i++) { const e = l.length > 14 ? A.pick(l) : l[i]; if (st.B.some(o => o !== b && o.h && A.dist2(o.h, e) < 60 * 60)) continue; let n = e.isBoss ? 4 : 0; for (const o of l) if (A.dist2(o, e) < 62 * 62) n++; if (n > gn) { gn = n; g = e; } } return g;
      },
      tick(dt, any) {
        const p = P(), sik = st.iki > 0 && M('ikinci') ? 1.25 : 1;
        if (L('ikinci') && any && st.iki <= 0 && ready('ikinci', 20, dt)) { st.iki = V('ikinci'); st.B.push(this.yeni(.4)); say('İkinci Tomar!'); }
        if (st.iki > 0) { st.iki -= dt; if (st.iki <= 0) st.B.length = 1; }
        if (L('yem') && any && !st.yem && A.nearest(p.x, p.y, UZAK) && ready('yem', 11, dt)) { const t = this.hedef(null); if (t) { st.yem = { x: t.x, y: t.y, t: 2.5, r: V('yem') * 1.5 }; if (M('yem')) st.B[0].cd = 0; } }
        if (st.yem && (st.yem.t -= dt) <= 0) st.yem = null;
        for (const b of st.B) {
          b.cd -= dt * sik * p.atkMul / (1 - p.cdr);
          if (b.s > 0) {
            b.s -= dt; const r = 62 * this.boy();
            if (!b.v && b.s < .5) {
              b.v = 1; let n = 0; fx('sicra', b.x, b.y, .5, { r }); if (S().his) S().his.shake(2);
              for (const e of near(b.x, b.y, r)) { A.hurt(e, p.dmg * 3.5 * (e.isBoss && f15() ? 1.4 : 1), { canCrit: true, kb: 5, from: b }); if (e.hp <= 0) n++; }
              if (M('kabar')) { st.yut += n; while (st.yut >= 5) { st.yut -= 5; A.heal(2); } }
              if (L('leke')) st.leke.push({ x: b.x, y: b.y, r: r * .95, t: 3 });
            }
            if (b.s <= 0) { b.h = null; if (L('kuyruk')) area('dalga', b.x, b.y, 96, V('kuyruk') * dm(), { kb: 34, stun: M('kuyruk') ? 1 : 0 }); } continue;
          }
          b.ara = (b.ara || 0) - dt; if (b.ara <= 0 || (b.h && b.h.hp <= 0)) { b.ara = .35; b.h = this.hedef(b); }
          if (hypot(b.x - p.x, b.y - p.y) > 700) { b.x = p.x; b.y = p.y; }
          const h = b.h || { x: p.x - 34 * p.f, y: p.y + 16 }, dx = h.x - b.x, dy = h.y - b.y, q = hypot(dx, dy) || 1; if (Math.abs(dx) > 3) b.f = dx < 0 ? -1 : 1;
          if (q > 10) { const v = min(q / dt, 250); b.x += dx / q * v * dt; b.y += dy / q * v * dt; b.yuz = 1; } else b.yuz = 0;
          if (b.cd <= 0 && b.h && q < 30) { b.cd = 3.2; b.s = .7; b.v = 0; }
        }
        for (const z of st.leke) { z.t -= dt; for (const e of near(z.x, z.y, z.r - 8)) { slow(e, .3, V('leke')); e.lekeT = st.t + .3; } } st.leke = st.leke.filter(z => z.t > 0);
        const G = st.dev; if (G) { G.t += dt; G.x += G.y0 * 520 * dt; for (const e of near(G.x, G.y, 82)) if (!G.v.has(e)) { G.v.add(e); A.hurt(e, 135 * dm(), { kb: 12 }); } if (G.t > 1.5) st.dev = null; }
      },
      devGel() { const t = A.densest(); if (!t) return; const y0 = Math.random() < .5 ? 1 : -1; st.dev = { t: 0, x: t.x - y0 * 390, y: t.y, y0, v: new Set() }; if (S().his) S().his.shake(5); },
      yonet(e, dt) { const y = st.yem; if (!y || A.dist2(e, y) > y.r * y.r) return false; git(e, y.x, y.y, 1.5, 8 + e.seed * 2, dt); return true; },
      mul: e => e.lekeT > st.t && M('leke') ? 1.2 : 1,
      onHurt: d => L('pul') && st.B.some(b => A.dist2(b, P()) < 130 * 130) ? d * (1 - V('pul')) : d,
      revive() { const p = P(); if (!M('pul') || p.balikUsed) return false; p.balikUsed = true; p.hp = p.maxhp * .2; p.inv = 2.5; st.B[0].x = p.x; st.B[0].y = p.y; st.B[0].s = .7; st.B[0].v = 0; say('Balık seni yuttu!'); return true; },
      waveStart() { if (S().charLv >= 5) for (const b of st.B) b.cd = 0; },
    };

    // ===== PERVANE: toz soluyan canavar rüyaya dalar, sürüsüne saldırır =====
    const pervane = {
      init() { st.T = []; st.isik = null; st.kz = 0; st.kzT = 0; st.ilk = 0; },
      ruyada: () => S().en.filter(e => e.ruya > 0),
      daldir(e, t, sonsuz) { if (e.hp <= 0) return; if (e.isBoss) { slow(e, 3, .3 / .6); return; } e.ruya = (t || 3) + (L('uyku') ? V('uyku') : 0); if (e.elite) e.ruya *= .5; e.ruyaV = .3; e.sonsuz = sonsuz; fx('dalis', e.x, e.y, .3); },
      attack() {
        const p = P(), t0 = A.nearest(p.x, p.y, p.range); if (!t0) return false; const l = near(p.x, p.y, p.range).filter(e => !(e.ruya > 0)); let g = t0, gn = 0;
        for (let i = 0; i < min(12, l.length); i++) { const e = l.length > 12 ? A.pick(l) : l[i]; let n = 0; for (const o of l) if (A.dist2(o, e) < 58 * 58) n++; if (n > gn) { gn = n; g = e; } }
        p.f = g.x < p.x ? -1 : 1; const r = 58 * (st.ilk ? 1.42 : 1); st.ilk = 0; const z = { x: g.x, y: g.y, x0: p.x, y0: p.y - 18, r, t: 0 }; st.T.push(z);
        wait(.3, () => { const c = near(z.x, z.y, r), d = P().dmg * (L('zehir') ? 1 + V('zehir') : 1); for (const e of c) { A.hurt(e, d, { canCrit: true, atk: 1 }); if (M('zehir')) { e.poison = 3; e.pdps = 9 * dm(); } }
          let bos = 6 + (M('uyku') ? 4 : 0) - this.ruyada().length, n = 4; for (const e of c.sort((a, b) => b.hp - a.hp)) { if (e.hp <= 0) continue; if (e.isBoss) this.daldir(e); else if (!(e.ruya > 0) && n > 0 && bos > 0) { n--; bos--; this.daldir(e); } } });
        return true;
      },
      uyan(e) { if (L('uyanis') || e.sonsuz) { const d = max(L('uyanis') ? V('uyanis') : 0, e.sonsuz ? 80 : 0) * dm(); e.sonsuz = 0; area('toz', e.x, e.y, 54 * (M('uyanis') ? 1.23 : 1), d, { kb: 5 }); } },
      tick(dt, any) {
        const p = P(); for (const z of st.T) z.t += dt; st.T = st.T.filter(z => z.t < 1.2);
        for (const e of this.ruyada()) { e.ruya -= dt; if (e.ruya <= 0) this.uyan(e); }
        if (L('cirp') && near(p.x, p.y, 100).length >= 3 && ready('cirp', 9, dt)) for (const e of area('cirp', p.x, p.y, 125, V('cirp') * dm(), { kb: 55 }, .45)) if (M('cirp')) slow(e, 1.5, .4);
        if (L('isik') && any && !st.isik && A.nearest(p.x, p.y, 230) && ready('isik', 14, dt)) { const t = A.densest(); if (t) st.isik = { x: t.x, y: t.y, t: V('isik'), r: 170 }; }
        if (st.isik && (st.isik.t -= dt) <= 0) { if (M('isik')) area('toz', st.isik.x, st.isik.y, 95, 70 * dm(), { kb: 12 }, .5); st.isik = null; }
        st.kz -= dt; st.kzT -= dt; if (L('koza') && p.hp > 0 && p.hp < p.maxhp * .3 && st.kzT <= 0) { st.kzT = M('koza') ? 25 : 40; st.kz = 2; p.inv = max(p.inv, 2); A.heal(p.maxhp * V('koza')); say('Koza!'); }
      },
      yonet(e, dt) {
        if (e.ruya > 0) {
          let g = null, q = 280 * 280; for (const o of A.targets()) if (o !== e && o.hp > 0 && !(o.ruya > 0)) { const d = A.dist2(o, e); if (d < q) { q = d; g = o; } } if (!g) { e.vx = e.vy = 0; return true; }
          git(e, g.x, g.y, 1.7, e.r + g.r, dt); e.ruyaV -= dt;
          if (e.ruyaV <= 0 && A.dist2(e, g) < (e.r + g.r + 6) ** 2) {
            e.ruyaV = .5; e.hitCd = .7; fx('isir', g.x, g.y, .2); A.hurt(g, P().dmg * (f15() ? 1.3 : 1), { from: e, kb: 3 });
            if (g.hp <= 0 && !g.isBoss && L('bulas') && Math.random() < V('bulas')) for (const o of near(g.x, g.y, 90).filter(o => !o.isBoss && !(o.ruya > 0)).slice(0, M('bulas') ? 2 : 1)) if (this.ruyada().length < 6 + (M('uyku') ? 4 : 0)) this.daldir(o);
          } return true;
        }
        const z = st.isik; if (z && A.dist2(e, z) < z.r * z.r) { git(e, z.x, z.y, 1.2, 10 + e.seed * 2.5, dt); return true; } return false;
      },
      hepsi() { for (const e of near(P().x, P().y, 420)) this.daldir(e, 3, 1); },
      speed: () => st.kz > 0 ? .5 : 1,
      waveStart() { if (S().charLv >= 5) st.ilk = 1; },
    };

    // ===== SEKİZKOL: seri uzadıkça kollar çoğalır =====
    const sekizkol = {
      init() { st.seri = 0; st.bos = 0; st.art = 0; st.Y = []; st.say = 0; st.can = 0; st.yonT = 0; st.yak = 0; },
      kol: () => st.art > 0 ? 8 : min(8, 2 + Math.floor(st.seri / 8)),
      yumruk(e, d, o) {
        const p = P(); st.seri++; st.bos = 0; st.say++; st.can++; fx('yumruk', p.x, p.y - 26, .18, { x2: e.x, y2: e.y - 12 }); A.hurt(e, d * (L('avuc') ? 1 + V('avuc') * this.kol() : 1) * (M('avuc') && st.say % 10 === 0 ? 2 : 1), { canCrit: true, atk: 1, kb: 3, ...o });
        if (L('can') && st.can >= 20) { st.can = 0; A.heal(V('can') * (M('can') && p.hp < p.maxhp * .4 ? 2 : 1)); }
        if (st.seri >= 48) { st.seri = 0; if (f15()) st.art = 3; area('sarsinti', p.x, p.y, 150, p.dmg * 4, { kb: 24, stun: .5 }, .55); if (S().his) S().his.shake(6); }
      },
      attack() {
        const p = P(), n = this.kol(), r = p.range + 6 + n * 2, l = near(p.x, p.y, r); if (!l.length) return false; l.sort((a, b) => A.dist2(a, p) - A.dist2(b, p)); p.f = l[0].x < p.x ? -1 : 1;
        for (const e of l.slice(0, Math.ceil(n / 2))) this.yumruk(e, p.dmg); return true;
      },
      hiz() { return 1 + .04 * this.kol(); },
      tick(dt, any) {
        const p = P(), n = this.kol(); st.art -= dt; st.bos += dt; st.yak -= dt;
        if (st.seri && st.bos > 2 + (L('ritim') ? V('ritim') : 0)) { st.seri = M('ritim') ? st.seri >> 1 : 0; st.bos = 0; }
        if (L('yon') && n >= (M('yon') ? 6 : 8) && near(p.x, p.y, 120).length && ready('yon', .9, dt)) area('yon', p.x, p.y, 122, V('yon') * dm(), { kb: 8 }, .3);
        if (M('siper') && st.yak <= 0) { const b = S().eproj.find(b => hypot(b.x - p.x, b.y - p.y + 18) < 48); if (b) { b.life = 0; st.yak = .4; fx('yumruk', p.x, p.y - 26, .18, { x2: b.x, y2: b.y }); } }
        if (L('uzan') && any && near(p.x, p.y, 250).length && ready('uzan', 7, dt)) for (const e of near(p.x, p.y, 250).sort((a, b) => A.dist2(b, p) - A.dist2(a, p)).slice(0, V('uzan'))) { this.yumruk(e, p.dmg * 1.5, { kb: 0, stun: .3 }); if (M('uzan') && !e.isBoss && e.hp > 0) { e.x += (p.x - e.x) * .7; e.y += (p.y - e.y) * .7; } }
        if (L('dev') && any && ready('dev', 15, dt)) { const t = A.densest(); if (t) { const x = t.x, y = t.y; fx('devel', x, y, .95, { r: 100 }); wait(.55, () => { for (const e of near(x, y, 100)) A.hurt(e, V('dev') * dm(), { kb: 6, from: { x, y }, stun: M('dev') ? 1.5 : 0 }); if (S().his) S().his.shake(5); }); } }
      },
      onHurt(d) { return L('siper') ? d * (1 - V('siper') * this.kol()) : d; },
      waveStart() { if (S().charLv >= 5) { st.seri = max(16, st.seri); st.bos = 0; } },
    };

    // ===== KIRAĞI: buz yolu, kayan ve çarpışan canavarlar =====
    const kiragi = {
      init() { st.B = []; st.son = null; st.tipi = 0; st.don = 0; st.emT = 0; st.zemin = 0; st.halka = 0; },
      buz(x, y, r, t) { if (st.B.length > 240) st.B.shift(); st.B.push({ x, y, r, t, T: t, y0: 0, s: Math.random() }); },
      attack() {
        const p = P(), t = A.nearest(p.x, p.y, p.range + 12); if (!t) return false; const a = atan2(t.y - p.y, t.x - p.x); p.f = cos(a) < 0 ? -1 : 1; fx('kesik', p.x, p.y, .22, { a, r: p.range, s: 0 });
        for (const e of near(p.x, p.y, p.range)) if (aci(e, p.x, p.y, a) <= 1 || A.dist2(e, p) < 24 * 24) A.hurt(e, p.dmg, { canCrit: true, atk: 1, kb: 9 }); return true;
      },
      kay(e, a) { if (e.isBoss) { slow(e, .3, .25 / .6); return; } if (e.kay > 0 || e.kayT > st.t || e.frozen > 0) return; e.kay = 1; e.kvx = cos(a) * 165; e.kvy = sin(a) * 165; },
      carp(a, b) {
        const d = P().dmg * 1.8 * (L('carpis') ? 1 + V('carpis') : 1), x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; fx('kirik', x, y, .3);
        for (const e of [a, b]) { e.kay = 0; e.kayT = st.t + .7; A.hurt(e, d, { kb: 6, from: { x, y } }); if (e.hp <= 0 && M('carpis') && st.sac < 6) { st.sac++; area('kirik', e.x, e.y, 48, 26 * dm(), {}, .3); } }
      },
      tick(dt, any) {
        const p = P(), om = 2.6 + (L('kis') ? V('kis') : 0), gen = 21 * (M('kis') ? 1.4 : 1); st.sac = 0; st.halka -= dt; st.emT -= dt; st.zemin -= dt;
        if (!st.son || A.dist2(st.son, p) > 13 * 13) { st.son = { x: p.x, y: p.y }; this.buz(p.x, p.y, gen, om); st.B[st.B.length - 1].yol = 1; this.cemberBak(); }
        for (const b of st.B) { b.t -= dt; b.y0 += dt; } st.B = st.B.filter(b => b.t > 0);
        for (const e of A.targets()) {
          if (e.donP && !(e.frozen > 0)) { e.donP = 0; if (e.hp > 0) area('kirik', e.x, e.y, 50, 45 * dm(), {}, .35); }
          if (e.kay > 0) continue; const b = st.zemin > 0 || st.B.find(b => (e.x - b.x) ** 2 + (e.y - b.y) ** 2 < (b.r + e.r * .4) ** 2); if (b) this.kay(e, atan2(p.y - e.y, p.x - e.x) + A.rnd(-.9, .9));
        }
        const K = S().en.filter(e => e.kay > 0 && e.hp > 0);
        for (const e of K) { if (!(e.kay > 0) || e.hp <= 0) continue; const o = S().en.find(o => o !== e && o.hp > 0 && !(o.kayT > st.t) && (o.x - e.x) ** 2 + (o.y - e.y) ** 2 < (o.r + e.r) ** 2 * .8); if (o && e.kay < .92) this.carp(e, o); }
        if (L('donus')) { st.kos = st.B.some(b => b.y0 > .35 && A.dist2(b, p) < b.r * b.r); if (st.kos) for (const e of near(p.x, p.y, 24)) if (arasi(e, 'don', .5)) A.hurt(e, (M('donus') ? 44 : 22) * dm(), { kb: 4 }); }
        if (L('sarkit') && any && A.nearest(p.x, p.y, 260) && ready('sarkit', 8, dt)) for (let i = 0; i < V('sarkit'); i++) wait(i * .1, () => this.sarkit(M('sarkit')));
        if (L('tipi') && any && st.tipi <= 0 && near(p.x, p.y, 140).length >= 3 && ready('tipi', 15, dt)) { st.tipi = 4; st.tipiN = (st.tipiN || 0) + 1; }
        if (st.tipi > 0) { st.tipi -= dt; for (const e of near(p.x, p.y, 125)) { A.hurt(e, V('tipi') * dm() * dt, { dot: 1 }); if (M('tipi') && e.tipiN !== st.tipiN) { e.tipiN = st.tipiN; e.frozen = max(e.frozen, e.isBoss ? .3 : 1); } } }
      },
      sarkit(buz) { const l = near(P().x, P().y, 270); if (!l.length) return; const t = A.pick(l), x = t.x, y = t.y; fx('sarkit', x, y, .7); wait(.42, () => { for (const e of near(x, y, 34)) A.hurt(e, 55 * dm(), { kb: 4, from: { x, y } }); if (buz) this.buz(x, y, 34, 2.6); }); },
      cemberBak() { // yol kendini keserse içindekiler donar
        if (!L('cember') || st.halka > 0) return; const Y = st.B.filter(b => b.yol), n = Y.length, s = Y[n - 1]; let i = -1; for (let k = n - 14; k >= 0; k--) if ((Y[k].x - s.x) ** 2 + (Y[k].y - s.y) ** 2 < 24 * 24) { i = k; break; } if (i < 0) return;
        const C = Y.slice(i); if (alan(C) < 3000) return; st.halka = 1.2; const ic = (x, y) => { let c = false; for (let a = 0, b = C.length - 1; a < C.length; b = a++) if ((C[a].y > y) !== (C[b].y > y) && x < (C[b].x - C[a].x) * (y - C[a].y) / (C[b].y - C[a].y) + C[a].x) c = !c; return c; };
        fx('halka', C.reduce((q, b) => q + b.x, 0) / C.length, C.reduce((q, b) => q + b.y, 0) / C.length, .5, { r: Math.sqrt(alan(C) / PI) });
        for (const e of A.targets()) if (ic(e.x, e.y)) { e.kay = 0; e.frozen = max(e.frozen, V('cember') * (e.isBoss ? .3 : 1)); if (M('cember')) e.donP = 1; }
      },
      yonet(e, dt) { if (!(e.kay > 0)) return false; e.kay -= dt; e.x += e.kvx * dt; e.y += e.kvy * dt; e.vx = e.kvx; if (e.kay <= 0) e.kayT = st.t + .5; return true; },
      mul: e => e.kay > 0 && f15() ? 1.25 : 1,
      onHurt(d) { if (M('ortu') && st.emT <= 0) { st.emT = 8; P().inv = .35; fx('kirik', P().x, P().y - 14, .3); return 0; } return L('ortu') && P().moving ? d * (1 - V('ortu')) : d; },
      speed: () => st.kos && L('donus') ? 1 + V('donus') : 1,
      waveStart() { if (S().charLv >= 5) { const p = P(); for (const [r, n] of [[0, 1], [38, 6], [74, 11]]) for (let i = 0; i < n; i++) this.buz(p.x + cos(i * TAU / n) * r, p.y + sin(i * TAU / n) * r, 26, 5); } },
    };

    const X = { muhur, nefes, suret, firdondu, tomar, pervane, sekizkol, kiragi }[id];
    return {
      sum, st, X, fx, area, near, wait, dm,
      init() { X.init(); },
      attack(dt) { const p = P(); p.atkAnim = max(0, p.atkAnim - dt * 3); p.atkT -= dt * p.atkMul * (X.hiz ? X.hiz() : 1); if (p.atkT > 0) return; if (X.attack()) { p.atkT = ch.cd; p.atkAnim = 1; } },
      proj() { return null; }, drawProj() { }, drawGround() { }, drawTop() { },
      dmgMul(e, o) { return o.pure || !X.mul ? 1 : X.mul(e, o); },
      critBonus() { return 0; },
      onHit() { }, onKill() { st.kills++; },
      onPlayerHurt(d, src, kind) { return X.onHurt ? X.onHurt(d, src, kind) : d; },
      revive() { return X.revive ? X.revive() : false; },
      speedMul() { return X.speed ? X.speed() : 1; },
      yonet(e, dt, d) { return X.yonet ? X.yonet(e, dt, d) : false; },
      waveStart() { if (X.waveStart) X.waveStart(); }, waveEnd() { },
      tick(dt) {
        const s = S(), any = s.en.length || s.boss; st.t += dt;
        for (const w of later) { w.t -= dt; if (w.t <= 0 && !w.v) { w.v = 1; w.fn(); } } later = later.filter(w => !w.v);
        for (const e of A.targets()) if (e.bleed > 0) { e.bleed -= dt; A.hurt(e, e.bleedD * dt, { dot: 1 }); }
        X.tick(dt, any);
      },
      playerAlpha() { return 1; },
    };
  };
})();
