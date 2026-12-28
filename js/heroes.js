// 10 özel kahraman: veriler (plan §5d) ve savaş mekanikleri.
(() => {
  const { CHARS, SKILLS } = D;
  const L5 = s => s.split('/').map(v => v.trim());
  // [id, ad, tür, ikon, açıklama, kart değerleri 'a/b/c/d/e', ustalık, oyun sayıları, bekleme]
  const K = (id, n, t, i, d, v, m, x, cd) => ({ id, n, t, i, d, v: L5(v), m, x, cd });
  const HEROES = [
    { id: 'akim', n: 'Akım', c: '#2f6fc8', lc: '#7fb0f0', rar: 2, unlock: 30, hp: 150, dmg: 26.5, spd: 132, range: 190, cd: .5, atk: { k: 'chain', jumps: 1 }, em: 'hbolt',
      d: 'Elektrik hızcısı. Kıvılcımı hedefe vurur ve yakındaki canavara sıçrar.', f5: ['Şarj', 'Her dalga başında 3 sn %30 hızlı.'], f15: ['Yüksek Gerilim', 'Ana kıvılcım 1 canavara daha sıçrar.'],
      kit: [
        K('kisaDevre', 'Kısa Devre', 'Pasif', 'hbolt', 'Ana kıvılcım daha çok canavara sıçrar.', '3/3/4/4/5', 'Her sıçramada hasar %10 artar.', [3, 3, 4, 4, 5]),
        K('yKosu', 'Yıldırım Koşusu', 'Aktif · 6 sn', 'speed', 'Şimşek gibi öne atılır, yolundakilere hasar verir.', '40/55/70/85/100', 'Arkasında 2 sn elektrikli iz kalır.', [40, 55, 70, 85, 100], 6),
        K('statik', 'Statik Alan', 'Sürekli', 'hbolt', 'Etrafındaki canavarlara her saniye hasar verir.', '4/6/8/10/12', 'Alanın çapı iki katına çıkar.', [4, 6, 8, 10, 12]),
        K('asiriYuk', 'Aşırı Yük', 'Pasif', 'blast', 'Her 10. saldırıda biriken enerji çevreye boşalır.', '50/70/90/110/130', 'Her 6. saldırıda boşalır.', [50, 70, 90, 110, 130]),
        K('hareketli', 'Hareketli Hedef', 'Pasif', 'draw', 'Hareket ederken saldırı hızı artar.', '+%8/+%16/+%24/+%32/+%40', 'Dururken de geçerli olur.', [.08, .16, .24, .32, .4]),
        K('paratoner', 'Paratoner', 'Aktif · 12 sn', 'bolt', 'Yere çubuk diker; 4 sn yakındakilere şimşek çeker.', '4/5/6/7/8 vuruş', 'İki çubuk birden diker.', [4, 5, 6, 7, 8], 12),
        K('topraklama', 'Topraklama', 'Pasif · 8 sn', 'guard', 'Hasar alınca çevreye şok verir, 0,5 sn sersemletir.', '20/30/40/50/60', 'Bekleme 4 saniyeye iner.', [20, 30, 40, 50, 60]),
      ] },
    { id: 'bastion', n: 'Bastion', c: '#c9661c', lc: '#f0a060', rar: 3, unlock: 50, hp: 260, dmg: 28, spd: 94, range: 70, cd: .8, atk: { k: 'cone', arc: 130, kb: 30 }, em: 'hhex',
      d: 'Bariyer mühendisi, tank. Kalkan paneliyle önündeki koniyi iter.', f5: ['Sağlam Duruş', "Boss'lardan gelen hasar -%10."], f15: ['Kale Ruhu', 'Canı %30 altındayken -%25 hasar alır.'],
      kit: [
        K('duvar', 'Altıgen Duvar', 'Aktif · 9 sn', 'hhex', 'Önüne canavarların geçemediği bir duvar kurar, 3 sn durur.', '80/100/120/140/160 genişlik', 'Duvara değen canavar hasar alır.', [80, 100, 120, 140, 160], 9),
        K('panel', 'Panel Fırlatma', 'Aktif · 6 sn', 'shield', 'Bumerang gibi gidip dönen bir panel fırlatır.', '30/45/60/75/90', 'İki panel fırlatır.', [30, 45, 60, 75, 90], 6),
        K('kalabalik', 'Kalabalık Zırhı', 'Pasif', 'skin', 'Yakındaki her canavar için gelen hasar %2 azalır.', 'en fazla %10/15/20/25/30', 'Azalma canavar başına %3 olur.', [.1, .15, .2, .25, .3]),
        K('kaleModu', 'Kale Modu', 'Aktif · 14 sn', 'guard', '3 sn yerinden oynamaz ve hasar almaz, bitince şok yayar.', '40/60/80/100/120', "Kale modunda canın %10'u dolar.", [40, 60, 80, 100, 120], 14),
        K('dikkat', 'Dikkat Çek', 'Aktif · 10 sn', 'horn', 'Yakındaki canavarları kendine çeker ve sersemletir.', '1/1,2/1,4/1,7/2 sn', 'Çekilenler 3 sn %20 fazla hasar alır.', [1, 1.2, 1.4, 1.7, 2], 10),
        K('tamir', 'Saha Tamiri', 'Pasif', 'regen', '4 sn hasar almazsa her saniye canının bir kısmı dolar.', '%1/1,5/2/2,5/3', 'Bekleme 2 saniyeye iner.', [.01, .015, .02, .025, .03]),
        K('sarsici', 'Sarsıcı Vuruş', 'Pasif', 'quake', 'Ana vuruş bir şansla 1 sn sersemletir.', '%15/20/25/30/35', 'Sersemleyen canavar 2 kat hasar alır.', [.15, .2, .25, .3, .35]),
      ] },
    { id: 'golge', n: 'Gölge', c: '#4a4268', lc: '#a69ad8', rar: 2, unlock: 30, hp: 135, dmg: 40, spd: 128, range: 60, cd: .38, atk: { k: 'stab' }, em: 'hblade',
      d: 'Sessiz bıçak, suikastçı. En yakın canavara iki bıçakla çok hızlı vurur.', f5: ['Pusu', 'Her dalga başında 3 sn görünmez.'], f15: ['İnfaz', 'Kritik vuruş şansı +%10.'],
      kit: [
        K('sis', 'Sis Bombası', 'Aktif · 10 sn', 'hblade', 'Görünmez olur; görünmezken ilk vuruşu 2 kat.', '2/2,5/3/3,5/4 sn', 'İlk vuruş 3 kat hasar verir.', [2, 2.5, 3, 3.5, 4], 10),
        K('adim', 'Gölge Adımı', 'Aktif · 5 sn', 'speed', 'En yakın canavarın arkasına ışınlanıp vurur.', '40/60/80/100/120', 'İki kez üst üste atlar.', [40, 60, 80, 100, 120], 5),
        K('kesik', 'Kesik', 'Pasif', 'blood', 'Vuruşlar 3 sn kanatır.', '4/8/12/16/20', 'Kanayan ölünce kanama yakındakine geçer.', [4, 8, 12, 16, 20]),
        K('zayif', 'Zayıf Nokta', 'Pasif', 'eye', 'Canı %30 altındaki canavarlara fazla hasar.', '+%20/30/40/50/60', "Canı %15 altındakileri anında keser (boss hariç).", [.2, .3, .4, .5, .6]),
        K('bicak', 'Fırlatma Bıçakları', 'Aktif · 4 sn', 'multi', 'Yelpaze şeklinde bıçak fırlatır.', '3/4/5/6/7 bıçak', 'Bıçaklar delip geçer.', [3, 4, 5, 6, 7], 4),
        K('kacinma', 'Kaçınma', 'Pasif', 'speed', 'Gelen bir darbeyi atlatma şansı.', '%5/9/12/16/20', 'Atlatınca 1 sn görünmez olur.', [.05, .09, .12, .16, .2]),
        K('ikiz', 'Gölge İkizi', 'Aktif · 15 sn', 'hblade', 'Yanında birlikte vuran bir gölge kopyası (%50 hasar).', '4/5/6/7/8 sn', 'Kopya tam hasar verir.', [4, 5, 6, 7, 8], 15),
      ] },
    { id: 'merhem', n: 'Merhem', c: '#1f9a7a', lc: '#6fd8b8', rar: 2, unlock: 30, hp: 130, dmg: 28.5, spd: 108, range: 200, cd: .32, atk: { k: 'beam' }, em: 'hheal',
      d: 'Işık doktoru, şifacı. İnce bir ışık ışını tek hedefe sürekli hasar verir.', f5: ['İlk Yardım', "Dalga sonunda canın ek %10'u dolar."], f15: ['Hayat Bağı', "Verdiği hasarın %2'si can olarak döner."],
      kit: [
        K('drone', "Şifa Drone'u", 'Sürekli', 'hheal', 'Drone her 5 sn can verir.', '3/5/7/9/11', 'İkinci bir drone gelir.', [3, 5, 7, 9, 11]),
        K('adrenalin', 'Adrenalin İğnesi', 'Aktif · 12 sn', 'speed', '4 sn saldırı ve hareket hızı artar.', '+%15/22/30/37/45', "Bitince canın %15'i dolar.", [.15, .22, .3, .37, .45], 12),
        K('genisIsin', 'Geniş Işın', 'Pasif', 'pierce', 'Işın ilk hedefi delip arkadakilere vurur.', '1/2/3/4/5', 'Işın sınırsız deler.', [1, 2, 3, 4, 5]),
        K('defib', 'Defibrilatör', 'Aktif · 9 sn', 'hbolt', 'Etrafa şok verir, canavarları 1 sn sersemletir.', '30/45/60/75/90', 'Şok sonrası 2 sn hasar almaz.', [30, 45, 60, 75, 90], 9),
        K('ikinciSans', 'İkinci Şans', 'Pasif', 'heart', 'Ölünce oyunda bir kez bu kadar canla kalkar.', '%20/30/40/50/60', 'Kalkınca 3 sn hasar almaz ve şok yayar.', [.2, .3, .4, .5, .6]),
        K('asi', 'Aşı', 'Pasif', 'skin', "Boss'lardan ve mermilerden gelen hasar azalır.", '-%8/16/24/32/40', 'Boss vuruşu dalga başına bir kez öldüremez.', [.08, .16, .24, .32, .4]),
        K('karantina', 'Karantina Alanı', 'Aktif · 14 sn', 'regen', '5 sn yeşil alan: içindekiler yavaşlar ve hasar alır; Merhem içindeyken can dolar.', '6/9/12/15/18 sn başı', 'Alan iki kat büyür.', [6, 9, 12, 15, 18], 14),
      ] },
    { id: 'kuyruklu', n: 'Kuyruklu', c: '#c58a12', lc: '#f0c060', rar: 3, unlock: 50, hp: 130, dmg: 28, spd: 118, range: 230, cd: .7, atk: { k: 'shot', sp: 430, boom: 30, look: 'star' }, em: 'hstar',
      d: 'Yıldız pilotu. Değince küçük patlama yapan bir yıldız mermisi atar.', f5: ['Kalkış', 'Her dalga başında kendiliğinden bir Dalış yapar.'], f15: ['Yıldız Parçası', 'Her 4. merminin patlaması iki kat büyük.'],
      kit: [
        K('dalis', 'Dalış', 'Aktif · 8 sn', 'meteor', 'Havalanıp en kalabalık yere çakılır.', '60/90/120/150/180', 'İndiği yerde 3 sn yanan krater kalır.', [60, 90, 120, 150, 180], 8),
        K('toz', 'Yıldız Tozu', 'Pasif', 'hstar', 'Mermiler hasar veren bir iz bırakır.', '4/6/8/10/12 sn başı', 'İz %20 yavaşlatır.', [4, 6, 8, 10, 12]),
        K('kuyruk', 'Ateş Kuyruğu', 'Pasif', 'flame', 'Hareket ederken arkasında yanan iz bırakır.', '5/8/11/15/20 sn başı', 'İz iki kat uzun kalır.', [5, 8, 11, 15, 20]),
        K('supernova', 'Süpernova', 'Aktif · 20 sn', 'blast', 'Etrafında ekran boyunda patlama.', '100/150/200/250/300', 'Bekleme 14 saniyeye iner.', [100, 150, 200, 250, 300], 20),
        K('motor', 'Çift Motor', 'Pasif', 'draw', 'Saldırı hızı artar.', '+%8/16/24/32/40', 'Her 8. atış iki mermi atar.', [.08, .16, .24, .32, .4]),
        K('isik', 'Işık Hızı', 'Aktif · 7 sn', 'speed', 'Çok hızlanır, değdiği canavarlara hasar verir.', '1/1,25/1,5/1,75/2 sn', 'Hızlanırken hasar almaz.', [1, 1.25, 1.5, 1.75, 2], 7),
        K('parca', 'Parçalanan Yıldız', 'Pasif', 'multi', 'Patlayan mermi kıvılcımlar saçar.', '2/3/4/5/6 kıvılcım', 'Kıvılcımlar yakın hedefe yönelir.', [2, 3, 4, 5, 6]),
      ] },
    { id: 'yanki', n: 'Yankı', c: '#b8327a', lc: '#f080b8', rar: 2, unlock: 30, hp: 155, dmg: 36.5, spd: 106, range: 140, cd: .9, atk: { k: 'cone', arc: 90, kb: 12, sound: 1 }, em: 'hsound',
      d: 'Ses ustası. Önündeki koniye vuran ve iten bir ses dalgası yollar.', f5: ['Geri Besleme', 'Hasar alınca itme dalgası yayar (5 sn bekleme).'], f15: ['Kreşendo', "Boss'a her vuruşta hasarı %1 artar, en fazla %30."],
      kit: [
        K('bas', 'Bas Darbesi', 'Aktif · 7 sn', 'hsound', 'Her yöne güçlü bir itme dalgası.', '40/60/80/100/120', 'Canavarlar 1 sn sersemler.', [40, 60, 80, 100, 120], 7),
        K('ritim', 'Ritim', 'Pasif', 'draw', 'Her 4. saldırı daha güçlüdür.', '+%40/55/70/85/100', 'Her 3. saldırıda olur.', [.4, .55, .7, .85, 1]),
        K('rezonans', 'Rezonans', 'Pasif', 'hsound', 'Aynı canavara her vuruşta hasar birikir (5 kat).', '+%5/7/10/12/15', 'Birikme 8 kata çıkar.', [.05, .07, .1, .12, .15]),
        K('ciglik', 'Çığlık', 'Aktif · 12 sn', 'horn', 'Dev bir koni; içindekiler korkup kaçar.', '2/2,5/3/3,5/4 sn', 'Korkan canavarlar %30 fazla hasar alır.', [2, 2.5, 3, 3.5, 4], 12),
        K('kule', 'Hoparlör Kulesi', 'Aktif · 15 sn', 'hsound', 'Yere ses dalgası atan bir hoparlör koyar.', '6/7/8/9/10 sn', 'İki hoparlör koyar.', [6, 7, 8, 9, 10], 15),
        K('sessiz', 'Sessizlik', 'Aktif · 10 sn', 'guard', 'Yakındaki canavar mermilerini yok eder.', '80/100/120/140/160 alan', 'Yok edilen her mermi 3 can verir.', [80, 100, 120, 140, 160], 10),
        K('frekans', 'Frekans', 'Pasif', 'eye', 'Ses konisi genişler ve uzar.', '+%10/20/30/40/50', 'Koni arkaya da küçük dalga yollar.', [.1, .2, .3, .4, .5]),
      ] },
    { id: 'gelgit', n: 'Gelgit', c: '#167f93', lc: '#5cc8dc', rar: 2, unlock: 30, hp: 150, dmg: 27, spd: 104, range: 180, cd: 1, atk: { k: 'wave' }, em: 'hwave',
      d: 'Su kontrolcüsü. Yerde ilerleyip vuran ve iten bir su dalgası yollar.', f5: ['Serinlik', 'Her 5 sn 1 can yenilenir.'], f15: ['Tsunami', 'Her 30 sn kendiliğinden bir Gelgit Duvarı.'],
      kit: [
        K('girdap', 'Girdap', 'Aktif · 9 sn', 'whirl', '3 sn canavarları ortasına çeken girdap.', '10/15/20/25/30 sn başı', 'Sonunda girdap patlar.', [10, 15, 20, 25, 30], 9),
        K('kamci', 'Su Kamçısı', 'Aktif · 5 sn', 'arc', 'Etrafına geniş yay çizen su kamçısı.', '30/45/60/75/90', 'Kamçı tam daire çizer.', [30, 45, 60, 75, 90], 5),
        K('islak', 'Islak', 'Pasif', 'hwave', 'Vurulan canavarlar ıslanır ve yavaşlar.', '%10/15/20/25/30', 'Islaklar her şeyden %25 fazla hasar alır.', [.1, .15, .2, .25, .3]),
        K('gDuvar', 'Gelgit Duvarı', 'Aktif · 14 sn', 'hwave', 'Ekranı geçen dev bir dalga, canavarları geri iter.', '80/110/140/170/200', 'Arka arkaya iki dalga gelir.', [80, 110, 140, 170, 200], 14),
        K('pinar', 'Pınar', 'Aktif · 15 sn', 'regen', 'Yerde 5 sn kalan şifa pınarı.', '2/3/4/5/6 sn başı', 'Pınar seninle birlikte gelir.', [2, 3, 4, 5, 6], 15),
        K('basinc', 'Basınç', 'Pasif', 'power', 'Ana dalga daha uzağa gider ve genişler.', '+%10/20/30/40/50', 'Dalga geri dönerken de vurur.', [.1, .2, .3, .4, .5]),
        K('kopuk', 'Köpük Patlaması', 'Pasif', 'bomb', 'Islak canavar ölünce patlar.', '30/45/60/75/90', 'Patlama yakındakileri de ıslatır.', [30, 45, 60, 75, 90]),
      ] },
    { id: 'cark', n: 'Çark', c: '#a8701e', lc: '#e0a858', rar: 2, unlock: 30, hp: 160, dmg: 42.5, spd: 108, range: 210, cd: .45, atk: { k: 'shot', sp: 580, look: 'rivet' }, em: 'hgear',
      d: 'Genç mucit, robot ustası. Perçin tabancasıyla hızlı atış yapar.', f5: ['Yedek Parça', 'Oyuna bir mini robotla başlar.'], f15: ['Seri Üretim', 'Mini robot sayısı +1.'],
      kit: [
        K('robot', 'Mini Robot', 'Sürekli', 'hgear', 'Küçük robotlar yakındaki canavarlara koşup vurur.', '1/2/2/3/3 robot', 'Robotlar ara sıra patlayıp çevreye vurur.', [1, 2, 2, 3, 3]),
        K('taret', 'Taret', 'Aktif · 10 sn', 'hgear', '8 sn kendi kendine ateş eden taret kurar.', '1/1/2/2/2 taret', 'Taretler küçük roket de atar.', [1, 1, 2, 2, 2], 10),
        K('mayin', 'Kıvılcım Mayını', 'Aktif · 6 sn', 'bomb', 'Basınca patlayan mayınlar bırakır.', '1/2/2/3/3 mayın', 'Mayınlar 1 sn sersemletir.', [1, 2, 2, 3, 3], 6),
        K('cip', 'Hız Çipi', 'Pasif', 'draw', 'Robotlar ve taretler daha hızlı vurur.', '+%10/20/30/40/50', 'Robotlar koşarken de hızlanır.', [.1, .2, .3, .4, .5]),
        K('donusum', 'Geri Dönüşüm', 'Pasif', 'regen', 'Her 25 kesişte can kazanır.', '5/7/9/12/15', 'Her 15 kesişte olur.', [5, 7, 9, 12, 15]),
        K('devRobot', 'Dev Robot', 'Aktif', 'hgear', '6 sn yanında savaşan büyük robot çağırır.', '25/23/21/19/17 sn', 'Dev robot iki kat dayanır, yumruğu yere vurur.', [25, 23, 21, 19, 17]),
        K('percin', 'Çift Perçin', 'Pasif', 'multi', 'Ana atış bir şansla ikinci perçin atar.', '%10/20/30/40/50', 'Perçinler bir canavarı deler.', [.1, .2, .3, .4, .5]),
      ] },
    { id: 'boz', n: 'Boz', c: '#7a5230', lc: '#c8965c', rar: 3, unlock: 50, hp: 200, dmg: 41.5, spd: 98, range: 66, cd: .75, atk: { k: 'cone', arc: 150, kb: 10, claw: 1 }, em: 'hpaw',
      d: 'Ayıya dönüşen korucu. Pençesiyle önüne geniş bir yay hâlinde vurur.', f5: ['Yaban Sezgisi', 'Canı %50 altındayken hareket +%15.'], f15: ['Ana Ayı', "Ayı Formuna geçince canın %15'i dolar."],
      kit: [
        K('ayi', 'Ayı Formu', 'Aktif · 20 sn', 'hpaw', 'Ayıya dönüşür: can ve hasar %30 artar, vuruşu genişler.', '6/7/8/9/10 sn', 'Bekleme 14 saniyeye iner.', [6, 7, 8, 9, 10], 20),
        K('kukreme', 'Kükreme', 'Aktif · 10 sn', 'horn', 'Yakındaki canavarlar korkup kaçar.', '1/1,25/1,5/1,75/2 sn', 'Kükrerken aldığı hasar yarıya iner.', [1, 1.25, 1.5, 1.75, 2], 10),
        K('pence', 'Parçalayan Pençe', 'Pasif', 'arc', 'Her vuruş ikinci bir pençe darbesi ekler.', '%20/30/40/50/60 hasar', 'İkinci darbe kanatır.', [.2, .3, .4, .5, .6]),
        K('post', 'Kalın Post', 'Pasif', 'skin', 'Gelen hasar azalır.', '-%5/10/15/20/25', 'Ayı Formunda azalma iki katına çıkar.', [.05, .1, .15, .2, .25]),
        K('yarali', 'Yaralı Hayvan', 'Pasif', 'blood', 'Canı azaldıkça hasarı artar.', 'en fazla +%15/25/35/45/55', 'Canı %25 altındayken saldırı hızı +%25.', [.15, .25, .35, .45, .55]),
        K('suru', 'Sürü', 'Aktif · 15 sn', 'hpaw', '6 sn onunla savaşan kurtlar çağırır.', '2/2/3/3/4 kurt', 'Kurtlar iki kat hızlı koşar.', [2, 2, 3, 3, 4], 15),
        K('yerPence', 'Yer Pençesi', 'Aktif · 7 sn', 'quake', 'Önüne doğru üç yarık açar.', '40/60/80/100/120', 'Yarıklar 2 sn açık kalıp yavaşlatır.', [40, 60, 80, 100, 120], 7),
      ] },
    { id: 'kutle', n: 'Kütle', c: '#3e4f8f', lc: '#8a9ae0', rar: 3, unlock: 50, hp: 185, dmg: 37, spd: 112, range: 210, cd: 1.1, atk: { k: 'shot', sp: 360, boom: 55, pull: 0, look: 'void' }, em: 'horbit',
      d: 'Yerçekimi bükücü. Değdiği yerde canavarları içine çeken ağır bir küre atar.', f5: ['Hafiflik', 'Hareket +%5.'], f15: ['Tekillik', 'Her 20. küre küçük bir kara delik açar.'],
      kit: [
        K('karaDelik', 'Kara Delik', 'Aktif · 14 sn', 'horbit', '3 sn canavarları içine çeken kara delik.', '15/22/30/37/45 sn başı', 'Büyük bir patlamayla kapanır.', [15, 22, 30, 37, 45], 14),
        K('agir', 'Ağırlaştır', 'Pasif', 'power', 'Vurulan canavarlar yavaşlar.', '%10/15/20/25/30', 'Yavaşlayanlar birbirine çekilir.', [.1, .15, .2, .25, .3]),
        K('ters', 'Ters Çekim', 'Aktif · 9 sn', 'horbit', 'Canavarları havaya kaldırır, düşünce hasar alırlar.', '30/45/60/75/90', 'Havada kalma 2 saniyeye çıkar.', [30, 45, 60, 75, 90], 9),
        K('ezici', 'Ezici Baskı', 'Aktif · 6 sn', 'quake', 'Bir canavara baskı; zırhlılara iki kat.', '50/75/100/125/150', 'Baskı çevreye de yayılır.', [50, 75, 100, 125, 150], 6),
        K('ufuk', 'Olay Ufku', 'Pasif', 'guard', 'Yakından geçen canavar mermileri sapar.', '%10/20/30/40/50 şans', 'Sapan mermi canavarlara döner.', [.1, .2, .3, .4, .5]),
        K('yogun', 'Yoğun Küre', 'Pasif', 'horbit', 'Ana küre büyür ve daha çok vurur.', '+%15/30/45/60/75', 'Küre arkasında çekim alanı bırakır.', [.15, .3, .45, .6, .75]),
        K('goktasi', 'Göktaşı Çek', 'Aktif · 16 sn', 'meteor', 'Gökten kalabalığın üstüne taşlar çeker.', '2/3/3/4/5 taş', 'Taşlar 2 sn çekim alanı bırakır.', [2, 3, 3, 4, 5], 16),
      ] },
  ];
  for (const h of HEROES) {
    const { kit, ...c } = h; c.hero = true; c.kind = 'hero';
    CHARS.push(c);
    SKILLS[h.id] = kit.map(k => ({ ...k, id: h.id + '_' + k.id }));
  }
  D.HEROES = HEROES.map(h => h.id);
  // kadim görevler (Karar 21 Ara, Ekonomi)
  D.ANCIENT.push({ id: 'a_heroes', t: 'Kahraman kilidi aç', k: 'heroesOpen', tiers: [1, 3, 5, 10], e: [100, 200, 300, 1000] },
    ...HEROES.map(h => ({ id: 'a_win_' + h.id, t: h.n + ' ile 15. dalgayı bitir', k: 'win_' + h.id, tiers: [1], e: [50], cards: { [h.id]: 10 } })));
  D.BASIC = ['savasci', 'okcu', 'buyucu'];

  // ---------------- savaş mekanikleri ----------------
  const TAU = Math.PI * 2;
  window.HEROX = (A, ch) => {
    if (!ch.hero) return null;
    const id = ch.id, S = () => A.S, P = () => A.S.p;
    const L = k => A.lv(id + '_' + k), V = k => A.sv(id + '_' + k), M = k => A.mastered(id + '_' + k);
    const cds = {}, st = { n: 0, kills: 0, noHit: 0, orbs: 0, cresc: 0, fbCd: 0, topCd: 0, tsunami: 30, trailT: 0, wet: new WeakMap(), res: new WeakMap() };
    const ready = (k, base, dt) => { cds[k] = (cds[k] ?? .6) - dt; if (cds[k] > 0) return false; cds[k] = base * (1 - (A.S.tree.cd[id + '_' + k] || 0)); return true; };
    const dm = () => P().dmg / ch.dmg; // seviye/ekipman çarpanı
    const ring = (x, y, r, col = '255,220,150') => S().fx.push({ k: 'ring', x, y, r, t: 0, d: .35, col });
    const area = (x, y, r, d, o = {}) => { ring(x, y, r, o.col); for (const e of A.targets()) if ((e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2) A.hurt(e, d, o); };
    const near = (x, y, r) => A.targets().filter(e => (e.x - x) ** 2 + (e.y - y) ** 2 < r * r);
    const sum = { minions: [], towers: [] };
    const H = {
      sum,
      init() {
        const s = S();
        if (id === 'cark' && s.charLv >= 5) st.freeRobot = 1;
      },
      // ---- temel saldırı ----
      attack(dt) {
        const s = S(), p = P(), a = ch.atk;
        let spd = p.atkMul;
        if (L('hareketli') && (p.moving || M('hareketli'))) spd *= 1 + V('hareketli');
        if (p.adr > 0) spd *= 1 + p.adrV;
        if (L('motor')) spd *= 1 + V('motor');
        if (M('yarali') && p.hp < p.maxhp * .25) spd *= 1.25;
        p.atkT -= dt * spd; p.atkAnim = Math.max(0, p.atkAnim - dt * 3);
        if (p.atkT > 0) return;
        let range = p.range * (a.k === 'cone' && L('frekans') ? 1 + V('frekans') : 1) * (a.k === 'wave' && L('basinc') ? 1 + V('basinc') : 1);
        const t = A.nearest(p.x, p.y - 16, range + 10); if (!t) return;
        p.atkT = ch.cd; p.atkAnim = 1; p.f = t.x < p.x ? -1 : 1; st.n++;
        const ang = Math.atan2(t.y - (p.y - 16), t.x - p.x);
        let mul = 1;
        if (L('ritim') && st.n % (M('ritim') ? 3 : 4) === 0) mul *= 1 + V('ritim');
        if (L('asiriYuk') && st.n % (M('asiriYuk') ? 6 : 10) === 0) area(p.x, p.y - 10, 110, V('asiriYuk') * dm(), { col: '140,200,255' });
        const d = p.dmg * mul;
        const twin = p.twin > 0 ? (M('ikiz') ? 1 : .5) : 0;
        if (a.k === 'chain') {
          const jumps = (L('kisaDevre') ? V('kisaDevre') : a.jumps) + (s.charLv >= 15 ? 1 : 0);
          let cur = t, from = { x: p.x + 8 * p.f, y: p.y - 30 }; const hit = new Set(), pts = [from]; let dd = d;
          for (let i = 0; i <= jumps && cur; i++) { hit.add(cur); pts.push({ x: cur.x, y: cur.y - 16 }); A.hurt(cur, dd, { canCrit: true, atk: 1 }); if (M('kisaDevre')) dd *= 1.1; let nx = null, nd = 120 * 120; for (const e of A.targets()) if (!hit.has(e)) { const q = A.dist2(e, cur); if (q < nd) { nd = q; nx = e; } } cur = nx; }
          s.fx.push({ k: 'bolt', pts, t: 0, d: .15 });
        } else if (a.k === 'cone') {
          const arc = (a.arc + (p.bear > 0 ? 60 : 0)) * (L('frekans') ? 1 + V('frekans') : 1), half = arc * Math.PI / 360, r = range + (p.bear > 0 ? 15 : 0);
          s.fx.push({ k: a.sound ? 'cone' : 'swing', x: p.x, y: p.y - 16, a: ang, half, r, t: 0, d: .22, col: a.sound ? 1 : 0 });
          for (const e of A.targets()) {
            const dx = e.x - p.x, dy = e.y - (p.y - 16), q = Math.hypot(dx, dy); if (q > r + e.r) continue;
            const da = Math.abs(((Math.atan2(dy, dx) - ang) % TAU + TAU * 1.5) % TAU - Math.PI);
            if (da <= half || q < 18) {
              A.hurt(e, d * (1 + twin), { kb: a.kb, canCrit: true, atk: 1, stun: L('sarsici') && Math.random() < V('sarsici') ? 1 : 0 });
              if (L('pence')) A.hurt(e, d * V('pence'), {}); if (M('pence')) e.bleed = 3, e.bleedD = 8;
            } else if (M('frekans') && da > Math.PI - .5 && q < r * .6) A.hurt(e, d * .5, { kb: a.kb });
          }
        } else if (a.k === 'stab') {
          s.fx.push({ k: 'swing', x: p.x, y: p.y - 16, a: ang, half: .5, r: range + 6, t: 0, d: .12 });
          let m = 1; if (p.invis > 0 && !p.firstHit) { m = M('sis') ? 3 : 2; p.firstHit = 1; p.invis = 0; }
          for (const e of A.targets().filter(e => { const dx = e.x - p.x, dy = e.y - (p.y - 16), q = Math.hypot(dx, dy); if (q > range + 6 + e.r) return false; return Math.abs(((Math.atan2(dy, dx) - ang) % TAU + TAU * 1.5) % TAU - Math.PI) < .7 || q < 18; }).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, 3)) A.hurt(e, d * m * (1 + twin), { canCrit: true, atk: 1, kb: 3 });
        } else if (a.k === 'beam') {
          const n = L('genisIsin') ? (M('genisIsin') ? 99 : V('genisIsin') + 1) : 1;
          const ex = p.x + Math.cos(ang) * range, ey = p.y - 16 + Math.sin(ang) * range;
          const hits = A.targets().filter(e => { const px = e.x - p.x, py = e.y - 16 - (p.y - 16); const along = px * Math.cos(ang) + py * Math.sin(ang), side = Math.abs(-px * Math.sin(ang) + py * Math.cos(ang)); return along > 0 && along < range && side < e.r + 4; }).sort((x, y) => A.dist2(x, p) - A.dist2(y, p)).slice(0, 1 + n);
          for (const e of hits) A.hurt(e, d * (1 + twin), { canCrit: true, atk: 1 });
          s.fx.push({ k: 'beam', x: p.x + 10 * p.f, y: p.y - 30, x2: hits.length ? hits[hits.length - 1].x : ex, y2: hits.length ? hits[hits.length - 1].y - 16 : ey, t: 0, d: .18 });
        } else if (a.k === 'wave') {
          const w = 26 * (L('basinc') ? 1 + V('basinc') : 1);
          s.proj.push({ k: 'hwave', x: p.x, y: p.y - 8, vx: Math.cos(ang) * 260, vy: Math.sin(ang) * 260, d, w, life: range / 260, hit: new Set(), back: M('basinc') });
        } else {
          if(s.route?.active==='yorunge' && s.fuse.stock){
            const n=s.fuse.stock;s.fuse.stock=0;
            for(let i=0;i<n;i++){
              const a=ang+(i-(n-1)/2)*.09;
              s.proj.push({k:'spark',x:p.x,y:p.y-16,vx:Math.cos(a)*310,vy:Math.sin(a)*310,d:p.dmg*.65,life:.95,home:true,returned:true});
            }
          }
          const shots = [ang];
          if (M('motor') && st.n % 8 === 0) shots.push(ang + .12);
          if (L('percin') && Math.random() < V('percin')) shots.push(ang - .08);
          for (const a2 of shots) {
            const big = id === 'kutle' && L('yogun') ? 1 + V('yogun') : 1;
            s.proj.push({ k: 'hshot', look: a.look, x: p.x + 10 * p.f, y: p.y - 26, vx: Math.cos(a2) * a.sp, vy: Math.sin(a2) * a.sp, d: d * big, life: range / a.sp + .1, boom: (a.boom || 0) * big, pull: a.pull, pierce: (M('percin') ? 1 : 0) + (id === 'cark' ? 1 : 0), hit: new Set(), n: st.n, trailT: 0 });
          }
        }
      },
      // ---- mermiler ----
      proj(b, dt) {
        const s = S(), p = P();
        if (b.k === 'hshot') {
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          if (L('toz') && b.look === 'star') { b.trailT -= dt; if (b.trailT <= 0) { b.trailT = .09; s.zones.push({ k: 'hz', look: 'star', x: b.x, y: b.y + 16, r: 14, t: 1.2, dps: V('toz') * dm(), slow: M('toz') ? .2 : 0 }); } }
          let hitE = null;
          for (const e of A.targets()) if (!b.hit.has(e) && (e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 6) ** 2) { hitE = e; break; }
          if (hitE || b.life <= 0) {
            if (b.boom) {
              let r = b.boom; if (s.charLv >= 15 && id === 'kuyruklu' && b.n % 4 === 0) r *= 2;
              area(b.x, b.y + 16, r, b.d, { col: b.look === 'void' ? '90,80,160' : '255,210,120', atk: 1, canCrit: true });
              if (b.pull) for (const e of near(b.x, b.y + 16, r * 1.8)) if (!e.isBoss) { e.x += (b.x - e.x) * .35; e.y += (b.y + 16 - e.y) * .35; }
              if (L('parca')) for (let i = 0; i < V('parca'); i++) { const a = Math.random() * TAU; s.proj.push({ k: 'spark', x: b.x, y: b.y, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, d: 8 * dm(), life: .5, home: M('parca') }); }
              if (id === 'kutle') { st.orbs++; if (s.charLv >= 15 && st.orbs % 20 === 0) s.zones.push({ k: 'pull', x: b.x, y: b.y + 16, r: 90, t: 2, dps: 15 * dm() }); if (M('yogun')) s.zones.push({ k: 'pull', x: b.x, y: b.y + 16, r: 50, t: 1, dps: 0 }); }
              return false;
            }
            if (hitE) { b.hit.add(hitE); A.hurt(hitE, b.d, { canCrit: true, atk: 1, kb: 3 }); if (b.pierce-- > 0) return true; }
            return false;
          }
          return true;
        }
        if (b.k === 'spark') {
          if (b.home) { const t = A.nearest(b.x, b.y, 150); if (t) { const a = Math.atan2(t.y - 16 - b.y, t.x - b.x); b.vx += Math.cos(a) * 1200 * dt; b.vy += Math.sin(a) * 1200 * dt; } }
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          for (const e of A.targets()) if ((e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 4) ** 2) { A.hurt(e, b.d); return false; }
          if(b.life<=0&&!b.returned&&s.route?.active==='yorunge')s.fuse.stock=Math.min(6,(s.fuse.stock||0)+1);
          return b.life > 0;
        }
        if (b.k === 'hwave' || b.k === 'tide') {
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          const a = Math.atan2(b.vy, b.vx);
          for (const e of A.targets()) { if (b.hit.has(e)) continue; const px = e.x - b.x, py = e.y - b.y; const along = px * Math.cos(a) + py * Math.sin(a), side = Math.abs(-px * Math.sin(a) + py * Math.cos(a)); if (Math.abs(along) < 14 + e.r && side < b.w) { b.hit.add(e); A.hurt(e, b.d, { kb: b.k === 'tide' ? 70 : 18, atk: b.k === 'hwave' ? 1 : 0, from: { x: b.x - b.vx, y: b.y - b.vy } }); } }
          if (b.life <= 0 && b.back) { b.back = false; b.vx *= -1; b.vy *= -1; b.life = .6; b.hit.clear(); }
          return b.life > 0;
        }
        if (b.k === 'panel') {
          b.t += dt; const out = b.t < .45; const sp = 340;
          if (out) { b.x += b.vx * dt; b.y += b.vy * dt; } else { const a = Math.atan2(p.y - 20 - b.y, p.x - b.x); b.x += Math.cos(a) * sp * dt; b.y += Math.sin(a) * sp * dt; if (A.dist2(b, { x: p.x, y: p.y - 20 }) < 400) return false; }
          for (const e of A.targets()) { const k = (out ? 'o' : 'i'); if ((e.hitP || '') .includes(k + b.u)) continue; if ((e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 12) ** 2) { e.hitP = (e.hitP || '') + k + b.u; A.hurt(e, b.d, { kb: 12 }); } }
          return b.t < 2;
        }
        if (b.k === 'knife') {
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          for (const e of A.targets()) if (!b.hit.has(e) && (e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 5) ** 2) { b.hit.add(e); A.hurt(e, b.d, { canCrit: true }); if (!b.pierce) return false; }
          return b.life > 0;
        }
        return null;
      },
      drawProj(c, b) {
        const R2 = window.R;
        if (b.k === 'hshot') {
          if (b.look === 'star') { c.globalAlpha = .4; R2.ell(c, b.x, b.y, 11, 11, '#ffd870'); c.globalAlpha = 1; c.fillStyle = '#fff6c0'; star(c, b.x, b.y, 6); }
          else if (b.look === 'void') { const r = 9 * (L('yogun') ? 1 + V('yogun') * .6 : 1); c.globalAlpha = .35; R2.ell(c, b.x, b.y, r * 1.8, r * 1.8, '#6a5ad0'); c.globalAlpha = 1; R2.ell(c, b.x, b.y, r, r, '#0c0a18'); c.strokeStyle = '#b8b0ff'; c.lineWidth = 1.2; c.beginPath(); c.arc(b.x, b.y, r, 0, TAU); c.stroke(); }
          else { const a = Math.atan2(b.vy, b.vx); c.save(); c.translate(b.x, b.y); c.rotate(a); c.fillStyle = '#c9a050'; c.fillRect(-7, -2, 12, 4); c.fillStyle = '#e8e0d0'; c.fillRect(4, -1.5, 3, 3); c.restore(); }
        } else if (b.k === 'spark') { R2.ell(c, b.x, b.y, 2.5, 2.5, '#ffe9a0'); }
        else if (b.k === 'hwave' || b.k === 'tide') {
          const a = Math.atan2(b.vy, b.vx); c.save(); c.translate(b.x, b.y); c.rotate(a);
          c.globalAlpha = .6; c.fillStyle = '#3cb8d0'; c.beginPath(); c.ellipse(0, 0, 10, b.w, 0, -Math.PI / 2, Math.PI / 2); c.fill();
          c.globalAlpha = .9; c.strokeStyle = '#e8fbff'; c.lineWidth = 2; c.beginPath(); c.ellipse(2, 0, 8, b.w * .9, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); c.restore(); c.globalAlpha = 1;
        } else if (b.k === 'panel') { c.save(); c.translate(b.x, b.y); c.rotate(b.t * 14); c.fillStyle = '#f0a060'; hex(c, 0, 0, 10); c.fill(); c.strokeStyle = '#3a2410'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
        else if (b.k === 'knife') { const a = Math.atan2(b.vy, b.vx); c.save(); c.translate(b.x, b.y); c.rotate(a); c.fillStyle = '#d8dce8'; c.beginPath(); c.moveTo(8, 0); c.lineTo(-4, -2.5); c.lineTo(-4, 2.5); c.fill(); c.restore(); }
      },
      // ---- hasar çarpanları ve vuruş etkileri ----
      dmgMul(e, o) {
        const s = S(), p = P(); let m = 1;
        if (p.bear > 0) m *= 1.3;
        if (L('yarali')) m *= 1 + V('yarali') * (1 - p.hp / p.maxhp);
        if (L('zayif') && e.hp < e.max * .3) m *= 1 + V('zayif');
        if (e.mark > 0) m *= 1.2;
        if (e.wet > 0 && M('islak')) m *= 1.25;
        if (e.fear > 0 && M('ciglik')) m *= 1.3;
        if (e.stun > 0 && M('sarsici')) m *= 2;
        if (L('rezonans') && o.atk) { const k = st.res.get(e) || 0; m *= 1 + V('rezonans') * k; st.res.set(e, Math.min(M('rezonans') ? 8 : 5, k + 1)); }
        if (e.isBoss && s.charLv >= 15 && id === 'yanki' && o.atk) { st.cresc = Math.min(.3, st.cresc + .01); m *= 1 + st.cresc; }
        if (id === 'kutle' && o.crush && (e.isBoss || e.type === 'zirhli')) m *= 2;
        return m;
      },
      critBonus() { return S().charLv >= 15 && id === 'golge' ? .1 : 0; },
      onHit(e, d, o) {
        const s = S(), p = P();
        if (s.charLv >= 15 && id === 'merhem') A.heal(d * .02);
        if (!o.atk) return;
        if (L('kesik')) { e.bleed = 3; e.bleedD = V('kesik') * dm(); }
        if (L('islak')) { e.wet = 3; e.slow = 3; e.slowK = V('islak'); }
        if (L('agir')) { e.slow = 2; e.slowK = V('agir'); if (M('agir')) { const o2 = A.nearest(e.x, e.y, 60); } }
        if (M('zayif') && !e.isBoss && e.hp > 0 && e.hp < e.max * .15) A.hurt(e, e.hp + 1, {});
      },
      onKill(e) {
        const s = S(), p = P(); st.kills++; if (id === 'golge') A.heal(2); else if (id === 'boz' || id === 'bastion') A.heal(1);
        if (L('donusum') && st.kills % (M('donusum') ? 15 : 25) === 0) A.heal(V('donusum'));
        if (e.wet > 0 && L('kopuk')) { area(e.x, e.y, 50, V('kopuk') * dm(), { col: '160,230,255' }); if (M('kopuk')) for (const o of near(e.x, e.y, 70)) { o.wet = 3; o.slow = 3; o.slowK = L('islak') ? V('islak') : .1; } }
        if (e.bleed > 0 && M('kesik')) { const o = A.nearest(e.x, e.y, 90); if (o && o !== e) { o.bleed = 3; o.bleedD = e.bleedD; } }
      },
      // ---- oyuncu hasar alınca ----
      onPlayerHurt(d, src, kind) {
        const s = S(), p = P();
        if (p.fort > 0 || p.lightInv > 0 || p.defInv > 0) return 0;
        if (L('kacinma') && Math.random() < V('kacinma')) { s.fx.push({ k: 'toast', txt: 'Kaçtı!', t: 0, d: .6 }); if (M('kacinma')) p.invis = 1; return 0; }
        if (L('kalabalik')) { const n = near(p.x, p.y, 70).length; d *= 1 - Math.min(V('kalabalik'), n * (M('kalabalik') ? .03 : .02)); }
        if (L('post')) d *= 1 - V('post') * (p.bear > 0 && M('post') ? 2 : 1);
        if (L('asi') && (src?.isBoss || kind === 'proj')) d *= 1 - V('asi');
        if (id === 'bastion' && s.charLv >= 5 && src?.isBoss) d *= .9;
        if (id === 'bastion' && s.charLv >= 15 && p.hp < p.maxhp * .3) d *= .75;
        if (p.roarT > 0 && M('kukreme')) d *= .5;
        if (M('asi') && src?.isBoss && !st.asiUsed && p.hp - d * (1 - p.red) <= 0) { st.asiUsed = 1; d = Math.max(0, (p.hp - 1) / (1 - p.red)); }
        st.noHit = 0;
        if (L('topraklama') && st.topCd <= 0) { st.topCd = M('topraklama') ? 4 : 8; area(p.x, p.y, 95, V('topraklama') * dm(), { stun: .5, col: '140,200,255' }); }
        if (id === 'yanki' && s.charLv >= 5 && st.fbCd <= 0) { st.fbCd = 5; area(p.x, p.y, 90, 5, { kb: 40, col: '240,120,190' }); }
        return d;
      },
      revive() {
        const p = P();
        if (!L('ikinciSans') || st.revived) return false;
        st.revived = 1; p.hp = p.maxhp * V('ikinciSans'); S().fx.push({ k: 'toast', txt: 'İkinci Şans!', t: 0, d: 1.5 });
        if (M('ikinciSans')) { p.inv = 3; area(p.x, p.y, 130, 60 * dm(), { kb: 30, col: '120,240,200' }); } else p.inv = 1;
        return true;
      },
      speedMul() {
        const s = S(), p = P(); let m = 1;
        if (p.charge > 0) m *= 1.3;
        if (p.adr > 0) m *= 1 + p.adrV;
        if (p.light > 0) m *= 2.2;
        if (id === 'boz' && s.charLv >= 5 && p.hp < p.maxhp * .5) m *= 1.15;
        if (id === 'kutle' && s.charLv >= 5) m *= 1.05;
        if (p.fort > 0) m = 0;
        return m;
      },
      waveStart() {
        const s = S(), p = P(); st.asiUsed = 0;
        if (id === 'akim' && s.charLv >= 5) p.charge = 3;
        if (id === 'golge' && s.charLv >= 5) { p.invis = 3; p.firstHit = 0; }
        if (id === 'kuyruklu' && s.charLv >= 5) cds.dalisAuto = .5;
      },
      waveEnd() { const s = S(); if (id === 'merhem' && s.charLv >= 5) A.heal(P().maxhp * .1); },
      // ---- her kare ----
      tick(dt) {
        const s = S(), p = P(), any = s.en.length || s.boss;
        for (const k of ['charge', 'invis', 'adr', 'light', 'lightInv', 'fort', 'defInv', 'bear', 'twin', 'roarT']) if (p[k] > 0) p[k] -= dt;
        if (p.adrEnd && p.adr <= 0) { p.adrEnd = 0; if (M('adrenalin')) A.heal(p.maxhp * .15); }
        if (p.fortEnd && p.fort <= 0) { p.fortEnd = 0; area(p.x, p.y, 120, V('kaleModu') * dm(), { kb: 40 }); }
        if (p.bearOn && p.bear <= 0) { p.bearOn = 0; p.hpBuff = 0; A.recalc(); }
        st.topCd -= dt; st.fbCd -= dt; st.noHit += dt;
        for (const e of A.targets()) { if (e.bleed > 0) { e.bleed -= dt; A.hurt(e, e.bleedD * dt); } if (e.wet > 0) e.wet -= dt; if (e.mark > 0) e.mark -= dt; if (e.lift > 0) { e.lift -= dt; e.stun = Math.max(e.stun, .05); if (e.lift <= 0) A.hurt(e, e.liftD, {}); } }
        // pasif/sürekli
        if (L('statik')) { cds.st = (cds.st || 0) - dt; if (cds.st <= 0) { cds.st = .5; const r = M('statik') ? 140 : 70; for (const e of near(p.x, p.y, r)) A.hurt(e, V('statik') * .5 * dm()); } }
        if (L('tamir') && st.noHit > (M('tamir') ? 2 : 4)) A.heal(p.maxhp * V('tamir') * dt);
        if (L('drone')) { cds.dr = (cds.dr ?? 5) - dt; if (cds.dr <= 0) { cds.dr = 5; A.heal(V('drone') * (M('drone') ? 2 : 1)); s.fx.push({ k: 'ring', x: p.x, y: p.y - 20, r: 26, t: 0, d: .4, col: '120,240,200' }); } }
        if (id === 'gelgit' && s.charLv >= 5) { cds.ser = (cds.ser ?? 5) - dt; if (cds.ser <= 0) { cds.ser = 5; A.heal(1); } }
        if (L('kuyruk') && p.moving) { st.trailT -= dt; if (st.trailT <= 0) { st.trailT = .22; s.zones.push({ k: 'hz', look: 'fire', x: p.x, y: p.y, r: 18, t: M('kuyruk') ? 3 : 1.5, dps: V('kuyruk') * dm() }); } }
        if (p.light > 0) for (const e of near(p.x, p.y, 30)) if (!(e.lightCd > 0)) { e.lightCd = .3; A.hurt(e, 30 * dm(), { kb: 20 }); }
        for (const e of A.targets()) if (e.lightCd > 0) e.lightCd -= dt;
        if (p.ytrail > 0) { p.ytrail -= dt; }
        // aktifler
        if (L('yKosu') && any && A.nearest(p.x, p.y, 150) && ready('yKosu', 6 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 150), a = Math.atan2(t.y - p.y, t.x - p.x); p.dash = { a, t: .22 }; for (const e of A.targets()) { const dx = e.x - p.x, dy = e.y - p.y, al = dx * Math.cos(a) + dy * Math.sin(a), sd = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (al > -10 && al < 110 && sd < 30) A.hurt(e, V('yKosu') * dm(), { kb: 10 }); } s.fx.push({ k: 'dash', x: p.x, y: p.y - 18, a, t: 0, d: .25 }); if (M('yKosu')) for (let i = 0; i < 5; i++) s.zones.push({ k: 'hz', look: 'elec', x: p.x + Math.cos(a) * i * 22, y: p.y + Math.sin(a) * i * 22, r: 18, t: 2, dps: 12 * dm() }); }
        if (L('paratoner') && any && ready('paratoner', 12 * cdm(), dt)) for (let i = 0; i < (M('paratoner') ? 2 : 1); i++) sum.towers.push({ k: 'rod', x: p.x + (i ? 40 : -20), y: p.y + 10, life: 4, rate: 4 / V('paratoner'), t: 0, range: 140, d: 25 * dm() });
        if (L('duvar') && any && ready('duvar', 9 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 200); const a = t ? Math.atan2(t.y - p.y, t.x - p.x) : 0; s.zones.push({ k: 'wall', x: p.x + Math.cos(a) * 50, y: p.y + Math.sin(a) * 50, a: a + Math.PI / 2, w: V('duvar'), t: 3, dmg: M('duvar') ? 20 * dm() : 0 }); }
        if (L('panel') && any && A.nearest(p.x, p.y, 180) && ready('panel', 6 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 180); for (let i = 0; i < (M('panel') ? 2 : 1); i++) { const a = Math.atan2(t.y - p.y, t.x - p.x) + (i ? .5 : 0); s.proj.push({ k: 'panel', u: Math.random().toString(36).slice(2, 6), x: p.x, y: p.y - 20, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, t: 0, d: V('panel') * dm(), life: 1 }); } }
        if (L('kaleModu') && any && near(p.x, p.y, 90).length >= 4 && ready('kaleModu', 14 * cdm(), dt)) { p.fort = 3; p.fortEnd = 1; if (M('kaleModu')) A.heal(p.maxhp * .1); }
        if (L('dikkat') && any && near(p.x, p.y, 170).length >= 3 && ready('dikkat', 10 * cdm(), dt)) { ring(p.x, p.y, 170, '240,160,90'); for (const e of near(p.x, p.y, 170)) { if (!e.isBoss) { e.x += (p.x - e.x) * .5; e.y += (p.y - e.y) * .5; } e.stun = Math.max(e.stun, e.isBoss ? .3 : V('dikkat')); if (M('dikkat')) e.mark = 3; } }
        if (L('sis') && any && ready('sis', 10 * cdm(), dt)) { p.invis = V('sis'); p.firstHit = 0; }
        if (L('adim') && any && A.nearest(p.x, p.y, 220) && ready('adim', 5 * cdm(), dt)) { const jumps = M('adim') ? 2 : 1; for (let i = 0; i < jumps; i++) { const t = A.nearest(p.x, p.y, 220); if (!t) break; const a = Math.atan2(t.y - p.y, t.x - p.x); s.fx.push({ k: 'dash', x: p.x, y: p.y - 18, a, t: 0, d: .2 }); p.x = t.x + Math.cos(a) * 22; p.y = t.y + Math.sin(a) * 22; A.hurt(t, V('adim') * dm(), { canCrit: true }); } }
        if (L('bicak') && any && A.nearest(p.x, p.y, 200) && ready('bicak', 4 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 200), a0 = Math.atan2(t.y - p.y, t.x - p.x), n = V('bicak'); for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * .18; s.proj.push({ k: 'knife', x: p.x, y: p.y - 22, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, d: 20 * dm(), life: .5, hit: new Set(), pierce: M('bicak') }); } }
        if (L('ikiz') && any && ready('ikiz', 15 * cdm(), dt)) p.twin = V('ikiz');
        if (L('adrenalin') && any && ready('adrenalin', 12 * cdm(), dt)) { p.adr = 4; p.adrV = V('adrenalin'); p.adrEnd = 1; }
        if (L('defib') && any && near(p.x, p.y, 100).length && ready('defib', 9 * cdm(), dt)) { area(p.x, p.y, 100, V('defib') * dm(), { stun: 1, col: '140,240,220' }); if (M('defib')) p.defInv = 2; }
        if (L('karantina') && any && ready('karantina', 14 * cdm(), dt)) { const t = A.densest() || p; s.zones.push({ k: 'quar', x: t.x, y: t.y, r: M('karantina') ? 180 : 90, t: 5, dps: V('karantina') * dm() }); }
        if ((L('dalis') && any && ready('dalis', 8 * cdm(), dt)) || (cds.dalisAuto > 0 && (cds.dalisAuto -= dt) <= 0)) { cds.dalisAuto = 0; const t = A.densest(); if (t) { const v = L('dalis') ? V('dalis') : 60; s.fx.push({ k: 'dash', x: p.x, y: p.y - 18, a: Math.atan2(t.y - p.y, t.x - p.x), t: 0, d: .25 }); p.x = t.x; p.y = t.y; p.inv = Math.max(p.inv, .3); area(t.x, t.y, 90, v * dm(), { kb: 30, col: '255,200,100' }); if (M('dalis')) s.zones.push({ k: 'hz', look: 'fire', x: t.x, y: t.y, r: 60, t: 3, dps: 15 * dm() }); } }
        if (L('supernova') && any && A.targets().length >= 6 && ready('supernova', (M('supernova') ? 14 : 20) * cdm(), dt)) area(p.x, p.y, 400, V('supernova') * dm(), { kb: 20, col: '255,240,180' });
        if (L('isik') && any && ready('isik', 7 * cdm(), dt)) { p.light = V('isik'); if (M('isik')) p.lightInv = V('isik'); }
        if (L('bas') && any && near(p.x, p.y, 120).length && ready('bas', 7 * cdm(), dt)) area(p.x, p.y, 120, V('bas') * dm(), { kb: 40, stun: M('bas') ? 1 : 0, col: '240,120,190' });
        if (L('ciglik') && any && A.nearest(p.x, p.y, 200) && ready('ciglik', 12 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 200), a = Math.atan2(t.y - p.y, t.x - p.x); s.fx.push({ k: 'cone', x: p.x, y: p.y - 16, a, r: 220, half: .9, t: 0, d: .4, col: 1 }); for (const e of A.targets()) { const q = Math.hypot(e.x - p.x, e.y - p.y); const da = Math.abs(((Math.atan2(e.y - p.y, e.x - p.x) - a) % TAU + TAU * 1.5) % TAU - Math.PI); if (q < 220 && da < .9) e.fear = e.isBoss ? .5 : V('ciglik'); } }
        if (L('kule') && any && ready('kule', 15 * cdm(), dt)) for (let i = 0; i < (M('kule') ? 2 : 1); i++) sum.towers.push({ k: 'speaker', x: p.x + (i ? 36 : -30), y: p.y + 6, life: V('kule'), rate: .9, t: 0, range: 140, d: p.dmg });
        if (L('sessiz') && s.eproj.length && ready('sessiz', 10 * cdm(), dt)) { const r = V('sessiz'); let n = 0; s.eproj = s.eproj.filter(b => { const k = (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < r * r; if (k) n++; return !k; }); ring(p.x, p.y, r, '240,200,240'); if (M('sessiz')) A.heal(3 * n); }
        if (L('girdap') && any && ready('girdap', 9 * cdm(), dt)) { const t = A.densest(); if (t) s.zones.push({ k: 'pull', x: t.x, y: t.y, r: 100, t: 3, dps: V('girdap') * dm(), end: M('girdap') ? 60 * dm() : 0, look: 'water' }); }
        if (L('kamci') && any && near(p.x, p.y, 100).length && ready('kamci', 5 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 100), a = Math.atan2(t.y - p.y, t.x - p.x), half = M('kamci') ? Math.PI : Math.PI / 2; s.fx.push({ k: 'swing', x: p.x, y: p.y - 16, a, half, r: 100, t: 0, d: .25, water: 1 }); for (const e of near(p.x, p.y, 100 + 10)) { const da = Math.abs(((Math.atan2(e.y - p.y, e.x - p.x) - a) % TAU + TAU * 1.5) % TAU - Math.PI); if (da <= half) A.hurt(e, V('kamci') * dm(), { kb: 14, atk: 1 }); } }
        const tide = (v, n) => { const t = A.nearest(p.x, p.y, 400); const a = t ? Math.atan2(t.y - p.y, t.x - p.x) : 0; for (let i = 0; i < n; i++) s.proj.push({ k: 'tide', x: p.x - Math.cos(a) * (30 + i * 60), y: p.y - Math.sin(a) * (30 + i * 60), vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, d: v * dm(), w: 160, life: 1.6, hit: new Set() }); };
        if (L('gDuvar') && any && ready('gDuvar', 14 * cdm(), dt)) tide(V('gDuvar'), M('gDuvar') ? 2 : 1);
        if (id === 'gelgit' && s.charLv >= 15 && any) { st.tsunami -= dt; if (st.tsunami <= 0) { st.tsunami = 30; tide(L('gDuvar') ? V('gDuvar') : 80, 1); } }
        if (L('pinar') && ready('pinar', 15 * cdm(), dt)) s.zones.push({ k: 'spring', x: p.x, y: p.y, r: 60, t: 5, heal: V('pinar'), follow: M('pinar') });
        const robots = (L('robot') ? V('robot') : 0) + (st.freeRobot || 0) + (id === 'cark' && s.charLv >= 15 && L('robot') ? 1 : 0);
        while (sum.minions.filter(m => m.k === 'robot').length < robots) sum.minions.push({ k: 'robot', x: p.x + A.rnd(-20, 20), y: p.y + 10, life: 1e9, spd: 150, d: 16 * dm(), rate: .8, t: 0, r: 8, pulse: 6 });
        if (L('taret') && any && ready('taret', 10 * cdm(), dt)) for (let i = 0; i < V('taret'); i++) sum.towers.push({ k: 'turret', x: p.x + (i ? 34 : -34), y: p.y + 12, life: 8, rate: .6, t: 0, range: 200, d: 18 * dm(), rocket: M('taret') ? 2 : 0, rt: 2 });
        if (L('mayin') && ready('mayin', 6 * cdm(), dt)) for (let i = 0; i < V('mayin'); i++) s.zones.push({ k: 'mine', x: p.x + A.rnd(-30, 30), y: p.y + A.rnd(-20, 20), r: 16, t: 12, armed: .5, dmg: 40 * dm() });
        if (L('devRobot') && any && ready('devRobot', V('devRobot') * cdm(), dt)) sum.minions.push({ k: 'big', x: p.x + 30, y: p.y, life: M('devRobot') ? 12 : 6, spd: 95, d: 30 * dm(), rate: 1, t: 0, r: 16, slam: M('devRobot') });
        if (L('ayi') && any && ready('ayi', (M('ayi') ? 14 : 20) * cdm(), dt)) { p.bear = V('ayi'); p.bearOn = 1; p.hpBuff = .3; A.recalc(); if (s.charLv >= 15) A.heal(p.maxhp * .15); s.fx.push({ k: 'toast', txt: 'Ayı Formu!', t: 0, d: 1 }); }
        if (L('kukreme') && any && near(p.x, p.y, 150).length >= 3 && ready('kukreme', 10 * cdm(), dt)) { ring(p.x, p.y, 150, '200,150,90'); p.roarT = V('kukreme'); for (const e of near(p.x, p.y, 150)) e.fear = e.isBoss ? .4 : V('kukreme'); }
        if (L('suru') && any && ready('suru', 15 * cdm(), dt)) for (let i = 0; i < V('suru'); i++) sum.minions.push({ k: 'wolf', x: p.x + A.rnd(-30, 30), y: p.y + A.rnd(-30, 30), life: 6, spd: M('suru') ? 300 : 190, d: 12 * dm(), rate: .7, t: 0, r: 9 });
        if (L('yerPence') && any && A.nearest(p.x, p.y, 140) && ready('yerPence', 7 * cdm(), dt)) { const t = A.nearest(p.x, p.y, 140), a0 = Math.atan2(t.y - p.y, t.x - p.x); for (const da of [-.3, 0, .3]) { const a = a0 + da; s.zones.push({ k: 'rift', x: p.x, y: p.y, a, len: 140, t: M('yerPence') ? 2 : .4 }); for (const e of A.targets()) { const dx = e.x - p.x, dy = e.y - p.y, al = dx * Math.cos(a) + dy * Math.sin(a), sd = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (al > 0 && al < 140 && sd < 16 + e.r) { A.hurt(e, V('yerPence') * dm()); if (M('yerPence')) { e.slow = 2; e.slowK = .3; } } } } }
        if (L('karaDelik') && any && ready('karaDelik', 14 * cdm(), dt)) { const t = A.densest(); if (t) s.zones.push({ k: 'pull', x: t.x, y: t.y, r: 130, t: 3, dps: V('karaDelik') * dm(), end: M('karaDelik') ? 100 * dm() : 0 }); }
        if (L('ters') && any && near(p.x, p.y, 120).length >= 2 && ready('ters', 9 * cdm(), dt)) { ring(p.x, p.y, 120, '140,130,230'); for (const e of near(p.x, p.y, 120)) { if (e.isBoss) { A.hurt(e, V('ters') * dm()); continue; } e.lift = M('ters') ? 2 : 1; e.liftD = V('ters') * dm(); } }
        if (L('ezici') && any && A.nearest(p.x, p.y, 220) && ready('ezici', 6 * cdm(), dt)) { const T = A.targets().filter(e => A.dist2(e, p) < 220 * 220); const t = T.find(e => e.isBoss) || T.find(e => e.type === 'zirhli') || A.nearest(p.x, p.y, 220); if (t) { ring(t.x, t.y, 30, '120,110,220'); A.hurt(t, V('ezici') * dm(), { crush: 1 }); if (M('ezici')) area(t.x, t.y, 60, V('ezici') * .4 * dm(), { col: '120,110,220' }); } }
        if (L('goktasi') && any && ready('goktasi', 16 * cdm(), dt)) { const t = A.densest(); if (t) for (let i = 0; i < V('goktasi'); i++) s.zones.push({ k: 'meteor', x: t.x + A.rnd(-70, 70), y: t.y + A.rnd(-70, 70), r: 60, t: .9 + i * .2, d: .9 + i * .2, dmg: 60 * dm(), after: M('goktasi') }); }
        if (L('ufuk')) for (const b of s.eproj) if (!b.ufuk && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 70 * 70) { b.ufuk = 1; if (Math.random() < V('ufuk')) { if (M('ufuk')) { b.vx *= -1; b.vy *= -1; b.back = 1; } else { const a = Math.atan2(b.vy, b.vx) + (Math.random() < .5 ? 1.3 : -1.3), sp = Math.hypot(b.vx, b.vy); b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; } } }
        for (const b of s.eproj) if (b.back) for (const e of A.targets()) if ((e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 5) ** 2) { A.hurt(e, b.d * 2); b.life = 0; break; }
        // çağrılanlar
        const cip = L('cip') ? 1 + V('cip') : 1;
        for (const m of sum.minions) {
          m.life -= dt; m.t -= dt * cip;
          const t = A.nearest(m.x, m.y, 260);
          const sp = m.spd * 1.4 * (M('cip') && m.k === 'robot' ? 1.4 : 1);
          if (t) { const dx = t.x - m.x, dy = t.y - m.y, q = Math.hypot(dx, dy) || 1; if (q > m.r + t.r) { m.x += dx / q * sp * dt; m.y += dy / q * sp * dt; } else if (m.t <= 0) { m.t = m.rate; A.hurt(t, m.d, { kb: 6 }); m.hitA = .15; if (m.slam) area(m.x, m.y, 60, m.d * .5, { col: '230,180,100' }); } m.f = dx < 0 ? -1 : 1; }
          else { const dx = p.x - m.x, dy = p.y - m.y, q = Math.hypot(dx, dy) || 1; if (q > 40) { m.x += dx / q * sp * dt; m.y += dy / q * sp * dt; } }
          if (m.k === 'robot' && M('robot')) { m.pulse -= dt; if (m.pulse <= 0) { m.pulse = 6; area(m.x, m.y, 40, 20 * dm(), { col: '255,200,120' }); } }
          if (m.hitA > 0) m.hitA -= dt;
        }
        sum.minions = sum.minions.filter(m => m.life > 0);
        for (const w of sum.towers) {
          w.life -= dt; w.t -= dt * (w.k === 'turret' ? cip : 1);
          if (w.t <= 0) { const t = A.nearest(w.x, w.y - 10, w.range); if (t) { w.t = w.rate;
            if (w.k === 'rod') { s.fx.push({ k: 'bolt', pts: [{ x: w.x, y: w.y - 40 }, { x: t.x, y: t.y - 16 }], t: 0, d: .2 }); A.hurt(t, w.d); }
            else if (w.k === 'turret') { const a = Math.atan2(t.y - 16 - (w.y - 14), t.x - w.x); s.proj.push({ k: 'hshot', look: 'rivet', x: w.x, y: w.y - 14, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, d: w.d, life: .5, hit: new Set(), pierce: 0, n: 0 }); w.f = a; }
            else { const a = Math.atan2(t.y - w.y, t.x - w.x); s.fx.push({ k: 'cone', x: w.x, y: w.y - 16, a, r: w.range, half: .6, t: 0, d: .2, col: 1 }); for (const e of A.targets()) { const q = Math.hypot(e.x - w.x, e.y - w.y); const da = Math.abs(((Math.atan2(e.y - w.y, e.x - w.x) - a) % TAU + TAU * 1.5) % TAU - Math.PI); if (q < w.range && da < .6) A.hurt(e, w.d, { kb: 10, from: w }); } } } }
          if (w.rocket) { w.rt -= dt; if (w.rt <= 0) { w.rt = 2; const t = A.densest(); if (t) area(t.x, t.y, 40, 30 * dm(), { col: '255,160,80' }); } }
        }
        sum.towers = sum.towers.filter(w => w.life > 0);
        // yer etkileri
        for (const z of s.zones) {
          if (z.k === 'hz') { for (const e of near(z.x, z.y, z.r + 6)) { A.hurt(e, z.dps * dt); if (z.slow) { e.slow = .3; e.slowK = z.slow; } } }
          else if (z.k === 'pull') { for (const e of near(z.x, z.y, z.r)) { if (!e.isBoss) { const q = Math.hypot(z.x - e.x, z.y - e.y) || 1; e.x += (z.x - e.x) / q * 120 * dt; e.y += (z.y - e.y) / q * 120 * dt; } A.hurt(e, z.dps * dt); } if (z.t - dt <= 0 && z.end) area(z.x, z.y, z.r, z.end, { kb: 20, col: '150,130,240' }); }
          else if (z.k === 'quar') { for (const e of near(z.x, z.y, z.r)) { e.slow = .3; e.slowK = .3; A.hurt(e, z.dps * dt); } if (A.dist2(p, z) < z.r * z.r) A.heal(2 * dt); }
          else if (z.k === 'spring') { if (z.follow) { z.x = p.x; z.y = p.y; } if (A.dist2(p, z) < z.r * z.r) A.heal(z.heal * dt); }
          else if (z.k === 'mine') { z.armed -= dt; if (z.armed <= 0) for (const e of s.en) if (!e.fly && (e.x - z.x) ** 2 + (e.y - z.y) ** 2 < (z.r + e.r) ** 2) { area(z.x, z.y, 50, z.dmg, { stun: M('mayin') ? 1 : 0, kb: 15, col: '255,180,90' }); z.t = 0; break; } }
          else if (z.k === 'wall') { const ca = Math.cos(z.a), sa = Math.sin(z.a); for (const e of A.targets()) { if (e.isBoss) continue; const dx = e.x - z.x, dy = e.y - z.y, al = dx * ca + dy * sa, nn = -dx * sa + dy * ca; if (Math.abs(al) < z.w / 2 && Math.abs(nn) < 12 + e.r) { const push = (12 + e.r - Math.abs(nn)) * Math.sign(nn || 1); e.x += -sa * push; e.y += ca * push; if (z.dmg) A.hurt(e, z.dmg * dt); } } }
          else if (z.k === 'meteor' && z.after && z.t - dt <= 0) s.zones.push({ k: 'pull', x: z.x, y: z.y, r: 60, t: 2, dps: 0 });
        }
      },
      // ---- çizim ----
      drawGround(c) {
        const s = S(), t = s.t, R2 = window.R;
        for (const z of s.zones) {
          const a = Math.min(1, z.t);
          if (z.k === 'hz') { c.globalAlpha = .45 * a; R2.ell(c, z.x, z.y, z.r, z.r * .55, z.look === 'fire' ? '#ff7a2a' : z.look === 'elec' ? '#8ad0ff' : '#ffe08a'); }
          else if (z.k === 'pull') { c.save(); c.translate(z.x, z.y); c.scale(1, .55); c.globalAlpha = .55 * a; const g = c.createRadialGradient(0, 0, 4, 0, 0, z.r); g.addColorStop(0, z.look === 'water' ? '#0a3a50' : '#05030c'); g.addColorStop(.6, z.look === 'water' ? 'rgba(40,160,200,.5)' : 'rgba(90,70,200,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, z.r, 0, TAU); c.fill(); c.strokeStyle = z.look === 'water' ? '#bff0ff' : '#b8b0ff'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, z.r * .6, t * 4, t * 4 + 3); c.stroke(); c.restore(); }
          else if (z.k === 'quar') { c.globalAlpha = .28 * a; R2.ell(c, z.x, z.y, z.r, z.r * .55, '#3ce0a0'); c.globalAlpha = .7 * a; c.strokeStyle = '#3ce0a0'; c.lineWidth = 2; c.beginPath(); c.ellipse(z.x, z.y, z.r, z.r * .55, 0, 0, TAU); c.stroke(); }
          else if (z.k === 'spring') { c.globalAlpha = .35 * a; R2.ell(c, z.x, z.y, z.r, z.r * .55, '#7fe0ff'); }
          else if (z.k === 'mine') { c.globalAlpha = 1; R2.ell(c, z.x, z.y, 7, 4, '#3a3a3a'); c.fillStyle = z.armed > 0 ? '#665' : (Math.sin(t * 10) > 0 ? '#ff4030' : '#802018'); c.fillRect(z.x - 1.5, z.y - 3, 3, 3); }
          else if (z.k === 'wall') { c.save(); c.translate(z.x, z.y); c.rotate(z.a); c.globalAlpha = .8 * a; for (let i = -z.w / 2 + 10; i < z.w / 2; i += 20) { c.fillStyle = 'rgba(240,160,96,.55)'; hex(c, i, 0, 10); c.fill(); c.strokeStyle = '#ffd0a0'; c.lineWidth = 1.5; c.stroke(); } c.restore(); }
          else if (z.k === 'rift') { c.globalAlpha = .7 * a; c.strokeStyle = '#2a1608'; c.lineWidth = 6; c.beginPath(); c.moveTo(z.x, z.y); c.lineTo(z.x + Math.cos(z.a) * z.len, z.y + Math.sin(z.a) * z.len); c.stroke(); c.strokeStyle = '#c87a3a'; c.lineWidth = 1.5; c.stroke(); }
          c.globalAlpha = 1;
        }
        // Statik alan / drone halkası
        const p = P();
        if (L('statik')) { c.globalAlpha = .22 + .08 * Math.sin(t * 20); c.strokeStyle = '#8ad0ff'; c.lineWidth = 2; const r = M('statik') ? 140 : 70; c.beginPath(); c.ellipse(p.x, p.y, r, r * .55, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; }
      },
      drawTop(c) {
        const s = S(), t = s.t, p = P(), R2 = window.R;
        for (const m of sum.minions) {
          FG8.yardimci(c, { wolf: 'kurt', big: 'devRobot' }[m.k] || 'robot', m.x, m.y, m.f || 1, t, m.hitA > 0);
        }
        for (const w of sum.towers) {
          if (w.k === 'turret') { FG8.yardimci(c, 'taret', w.x, w.y, Math.cos(w.f || 0) < 0 ? -1 : 1, t, w.rate - w.t < .15); continue; }
          FG8.golge(c, w.x, w.y, 6);
          if (w.k === 'rod') { c.fillStyle = '#b87333'; c.fillRect(w.x - 1.5, w.y - 40, 3, 40); R2.ell(c, w.x, w.y - 41, 4, 4, '#ffe080'); c.globalAlpha = .3 + .2 * Math.sin(t * 30); R2.ell(c, w.x, w.y - 41, 10, 10, '#8ad0ff'); c.globalAlpha = 1; }
          else { c.fillStyle = R2.lit(c, w.x, w.y - 12, 12, '#3a2a34'); c.fillRect(w.x - 9, w.y - 24, 18, 24); R2.ell(c, w.x, w.y - 16, 6, 6, '#b8327a'); R2.ell(c, w.x, w.y - 16, 3, 3, '#20141a'); R2.ell(c, w.x, w.y - 6, 3, 3, '#b8327a'); }
        }
        if (L('drone')) for (let i = 0; i < (M('drone') ? 2 : 1); i++) { const a = t * 2 + i * Math.PI; FG8.yardimci(c, 'drone', p.x + Math.cos(a) * 34, p.y + Math.sin(a) * 12 - 24, Math.cos(a) > 0 ? -1 : 1, t); }
      },
      playerAlpha() { const p = P(); return p.invis > 0 ? .35 : 1; },
    };
    const cdm = () => 1 - P().cdr;
    return H;
  };
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); }
  function hex(c, x, y, r) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }
})();
