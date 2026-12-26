// 6 yeni karakter: veriler ve savaş mekanikleri (plan §5e). heroes.js'ten SONRA, game.js'ten ÖNCE yüklenir.
// heroes.js ile aynı arayüz: HEROX(API, ch). Eski kahramanlara dokunmaz.
(() => {
  const { CHARS, SKILLS } = D;
  const L5 = s => s.split('/').map(v => v.trim());
  const K = (id, n, t, i, d, v, m, x, cd) => ({ id, n, t, i, d, v: L5(v), m, x, cd });
  const HEROES = [
    { id: 'mezarci', n: 'Mezarcı', c: '#6e6238', lc: '#e6dc8c', rar: 2, unlock: 30, hp: 210, dmg: 42, spd: 104, range: 66, cd: .8, atk: { k: 'cone', arc: 120, kb: 8 }, em: 'hshovel',
      d: 'Öldürdüklerinden ordu kurar. Kestiği canavar iskelet olarak kalkıp onun için savaşır.', f5: ['Eski Dostlar', 'Her dalgaya 2 iskeletle başlar.'], f15: ['Ölüm Yürüyüşü', 'İskeletler %25 daha sert vurur.'],
      kit: [
        K('ordu', 'Kalabalık Ordu', 'Pasif', 'hskull', 'Aynı anda daha çok iskelet yaşar.', '+1/+2/+3/+4/+5', 'İskeletler %25 daha hızlı vurur.', [1, 2, 3, 4, 5]),
        K('toplu', 'Toplu Mezar', 'Aktif · 14 sn', 'hskull', 'Yerdeki cesetler aynı anda kalkar, ordu sınırını aşabilir.', '3/4/5/6/7 ceset', 'Kalkanlar iki kat uzun yaşar.', [3, 4, 5, 6, 7], 14),
        K('kemik', 'Kemik Zırh', 'Pasif', 'skin', 'Yaşayan her iskelet aldığın hasarı azaltır (en fazla %30).', '-%1,5/2/2,5/3/3,5', 'İskeletler değdikleri canavar mermilerini durdurur.', [.015, .02, .025, .03, .035]),
        K('gorev', 'Son Görev', 'Pasif', 'blast', 'Ölen iskelet patlayıp çevresine vurur.', '20/30/40/50/60', 'Patlama alanı %50 büyür.', [20, 30, 40, 50, 60]),
        K('bekci', 'Mezar Bekçisi', 'Aktif · 20 sn', 'hskull', 'Beş iskelet birleşip dev bir bekçi olur.', '8/9/10/11/12 sn', 'Bekçi her vuruşta yeri sarsıp çevreye de vurur.', [8, 9, 10, 11, 12], 20),
        K('kurek', 'Ağır Kürek', 'Pasif', 'arc', 'Kürek daha sert vurur.', '+%15/30/45/60/75', 'Her 4. vuruş 1 sn sersemletir.', [.15, .3, .45, .6, .75]),
        K('fener', 'Ruh Feneri', 'Sürekli', 'flame', 'Fenerin ışığındaki iskeletler daha sert vurur.', '+%10/20/30/40/50', 'Işıktaki iskeletlerin ömrü azalmaz.', [.1, .2, .3, .4, .5]),
      ] },
    { id: 'tasgoz', n: 'Taşgöz', c: '#4f6a22', lc: '#c4ff3d', rar: 3, unlock: 50, hp: 135, dmg: 10, spd: 104, range: 160, cd: .25, atk: { k: 'gaze', arc: 70 }, em: 'hgaze',
      d: 'Baktığını taşa çevirir. Heykeller yolu kapatır, kırılınca taş saçar.', f5: ['Soğuk Karşılama', 'Her dalga başında 4 sn her yöne bakar.'], f15: ['Yankılanan Taş', 'Saçılan taşlar vurduğu canavarı da taşlaştırmaya başlar.'],
      kit: [
        K('keskin', 'Keskin Bakış', 'Pasif', 'eye', 'Canavarlar daha çabuk taşlaşır.', '+%15/30/45/60/75', 'Bakış %50 genişler.', [.15, .3, .45, .6, .75]),
        K('uzun', 'Uzun Bakış', 'Pasif', 'eye', 'Bakış daha uzağa ulaşır.', '+%8/16/24/32/40', "Bakıştaki boss %25 fazla hasar alır.", [.08, .16, .24, .32, .4]),
        K('bahce', 'Heykel Bahçesi', 'Pasif', 'guard', 'Heykeller 2 sn daha uzun durur, kırılınca daha sert taş saçar.', '+%20/35/50/65/80', 'Heykelin yanından geçen canavarlar yavaşlar.', [.2, .35, .5, .65, .8]),
        K('catlat', 'Çatlat', 'Aktif · 10 sn', 'quake', 'En az 3 heykel varken hepsini aynı anda patlatır, taşlar daha sert vurur.', '+%30/45/60/75/90', 'Bekleme 6 saniyeye iner.', [.3, .45, .6, .75, .9], 10),
        K('yilan', 'Yılan Isırığı', 'Sürekli', 'poison', 'Yılanlar her saniye bakışın dışındaki en yakın 2 canavarı ısırır.', '14/21/28/35/42', 'Isırık 3 sn zehirler.', [14, 21, 28, 35, 42]),
        K('band', 'Bandı Çıkar', 'Aktif · 18 sn', 'blast', 'Kısa süre her yöne birden bakar.', '2/2,5/3/3,5/4 sn', 'Bu sürede hasar almaz.', [2, 2.5, 3, 3.5, 4], 18),
        K('kabuk', 'Taş Kabuk', 'Pasif', 'skin', 'Gelen hasar azalır.', '-%5/10/15/20/25', 'Sana vuran canavar anında taşlaşır (4 sn bekleme).', [.05, .1, .15, .2, .25]),
      ] },
    { id: 'zincir', n: 'Zincir', c: '#a8431a', lc: '#ff8a52', rar: 2, unlock: 30, hp: 185, dmg: 24, spd: 102, range: 190, cd: .7, atk: { k: 'hook' }, em: 'hhook',
      d: 'Kancasını uzaktaki bir canavara takar, onu gürz gibi çevirip kalabalığa fırlatır.', f5: ['Hazır Kanca', 'Her dalganın ilk savuruşunda iki canavar yakalar.'], f15: ['Cellat', "Canı %30'un altındakilere %25 fazla hasar."],
      kit: [
        K('agir', 'Ağır Yük', 'Pasif', 'power', 'Savurma hasarı artar, zırhlı canavarla artış iki katına çıkar.', '+%12/24/36/48/60', 'Fırlatılan canavar düştüğü yeri 1 sn sersemletir.', [.12, .24, .36, .48, .6]),
        K('cifte', 'Çifte Kanca', 'Pasif', 'multi', 'Bir şansla iki canavarı birden çevirir.', '%20/35/50/65/80', 'Her zaman iki canavar yakalar.', [.2, .35, .5, .65, .8]),
        K('uzun', 'Uzun Zincir', 'Pasif', 'hhook', 'Çevirme alanı genişler.', '+%8/16/24/32/40', 'Savuruş 1 sn uzun sürer.', [.08, .16, .24, .32, .4]),
        K('idam', 'İdam', 'Aktif · 8 sn', 'hhook', 'Canı azalmış bir canavarı anında bitirir. Boss’a 120 hasar verir.', '%25/32/39/46/55 can altı', 'Üç canavarı birden bitirir.', [.25, .32, .39, .46, .55], 8),
        K('ag', 'Zincir Ağı', 'Aktif · 12 sn', 'hhook', "4 sn canavarları birbirine bağlar; birine vurulan hasarın %40'ı ötekilere geçer.", '4/5/6/7/8 canavar', 'Bağlananlar 1,5 sn kıpırdayamaz.', [4, 5, 6, 7, 8], 12),
        K('kizgin', 'Kızgın Demir', 'Pasif', 'flame', 'Savrulanın çarptığı canavarlar 3 sn yanar.', '6/11/16/21/26 sn başı', 'Yanarken ölen canavar çevresini de tutuşturur.', [6, 11, 16, 21, 26]),
        K('tasma', 'Demir Tasma', 'Pasif', 'skin', 'Canavar çevirirken gelen hasar azalır.', '-%8/16/24/32/40', 'Dönen zincir canavar mermilerini parçalar.', [.08, .16, .24, .32, .4]),
      ] },
    { id: 'kovan', n: 'Kovan', c: '#9a6a10', lc: '#ffc848', rar: 2, unlock: 30, hp: 145, dmg: 22.5, spd: 114, range: 200, cd: 1.6, atk: { k: 'swarm' }, em: 'hbee',
      d: 'Arı sürüsünü canavarlara salar. Ölen canavardaki sürü ikiye bölünüp yakındakilere atlar.', f5: ['Uyanan Kovan', 'Her dalganın ilk salışında 3 sürü birden çıkar.'], f15: ['Öfkeli Sürü', "Boss'un üstünde 3 yerine 5 sürü birikir."],
      kit: [
        K('kralice', 'Kraliçe Arı', 'Pasif', 'hbee', 'Sürü bir şansla ikiye değil üçe bölünür.', '%20/40/60/80/100', 'Sürüler %50 uzağa atlar.', [.2, .4, .6, .8, 1]),
        K('igne', 'Zehirli İğne', 'Pasif', 'poison', 'Sürüler daha çok hasar verir.', '+%12/24/36/48/60', 'Sürünün üstünde olduğu canavar %25 yavaşlar.', [.12, .24, .36, .48, .6]),
        K('bal', 'Bal Tuzağı', 'Aktif · 9 sn', 'trap', 'Kalabalığın önüne 5 sn duran, basanı %45 yavaşlatan bal döker.', '60/70/80/90/100 alan', 'Baldaki canavara sürüler %40 fazla vurur.', [60, 70, 80, 90, 100], 9),
        K('ofke', 'Öfkeli Kovan', 'Pasif · 6 sn', 'hbee', 'Hasar alınca çevrendeki canavarlara sürü salar.', '2/3/4/5/6 sürü', 'Bekleme 3 saniyeye iner.', [2, 3, 4, 5, 6]),
        K('balmumu', 'Balmumu', 'Pasif', 'heart', 'Sürüden ölen her canavar can verir.', '0,3/0,5/0,7/0,9/1,1', 'Her 40 ölümde bir yere et düşer.', [.3, .5, .7, .9, 1.1]),
        K('muhafiz', 'Muhafız Arılar', 'Sürekli', 'hbee', 'Sana yaklaşanlara sürekli hasar verir.', '12/19/26/33/40 sn başı', 'Yaklaşan canavarlar geri itilir.', [12, 19, 26, 33, 40]),
        K('ogul', 'Oğul', 'Aktif · 15 sn', 'hbee', 'En kalabalık yere bir anda çok sürü salar.', '3/4/5/6/7 sürü', 'Bu sürüler iki kat hızlı ısırır.', [3, 4, 5, 6, 7], 15),
      ] },
    { id: 'falci', n: 'Falcı', c: '#34489a', lc: '#9db4ff', rar: 2, unlock: 30, hp: 140, dmg: 26.5, spd: 110, range: 210, cd: .75, atk: { k: 'card' }, em: 'hcard',
      d: 'Her 4 saniyede bir kart çeker, saldırısı o karta göre değişir. Sıradaki kart önceden görünür.', f5: ['Uğurlu Başlangıç', 'Her dalganın ilk kartı çift açılır.'], f15: ['Kaderin Eli', 'Kart saldırıları %10 şansla iki kat vurur.'],
      kit: [
        K('karistir', 'Kaderi Karıştır', 'Pasif', 'hcard', 'Yakında canavar yokken yakın dövüş kartı gelirse onu atıp yenisini çeker.', '12/10/8/6/4 sn bekleme', 'Değişen kart %30 daha güçlüdür.', [12, 10, 8, 6, 4]),
        K('kehanet', 'Çifte Kehanet', 'Pasif', 'hcard', 'Bir şansla iki kart birden açılır.', '%15/25/35/45/55', 'Bazen (%20) üçüncü kart da açılır.', [.15, .25, .35, .45, .55]),
        K('ters', 'Ters Kart', 'Pasif · 15 sn', 'heart', "Canın %60'ın altındayken çekilen kart ters gelir: can verir, sıradaki kart hemen açılır.", '%8/11/14/17/20 can', 'Ardından 2 sn hasar almazsın.', [.08, .11, .14, .17, .2]),
        K('arkana', 'Büyük Arkana', 'Pasif', 'hstar', 'Her 10. kart ekrandaki bütün canavarlara vurur.', '80/120/160/200/240', 'Her 7. kartta olur.', [80, 120, 160, 200, 240]),
        K('el', 'Çabuk El', 'Pasif', 'draw', 'Kart saldırıları hızlanır.', '+%8/16/24/32/40', 'Kart açılırken çevreye hasar yayar.', [.08, .16, .24, .32, .4]),
        K('murekkep', 'Parlak Mürekkep', 'Pasif', 'power', 'Kart hasarı artar.', '+%12/24/36/48/60', 'Her kart ilk saniyesinde iki kat vurur.', [.12, .24, .36, .48, .6]),
        K('harita', 'Yıldız Haritası', 'Pasif', 'eye', 'Kartların alanı ve menzili büyür.', '+%8/16/24/32/40', '6 kılıç döner, Kuru Kafa 6 canavarı işaretler.', [.08, .16, .24, .32, .4]),
      ] },
    { id: 'adak', n: 'Adak', c: '#8c1426', lc: '#ff6a7c', rar: 3, unlock: 50, hp: 155, dmg: 27.5, spd: 106, range: 82, cd: .8, atk: { k: 'nova', cost: .025 }, em: 'hblood',
      d: 'Saldırmak için canını harcar, kestiklerinin kanıyla geri alır. Canı azaldıkça vuruşu büyür.', f5: ['Akşam Ayini', "Dalga sonunda canın ek %10'u dolar."], f15: ['Son Damla', 'Oyunda bir kez ölümcül vuruşta 1 canla ayakta kalır, 2 sn hasar almaz.'],
      kit: [
        K('borc', 'Kan Borcu', 'Pasif', 'blood', 'Canın azken saldırı bedelsizdir.', '%25/30/35/40/45 altında', 'Bedelsizken %25 hızlı saldırır.', [.25, .3, .35, .4, .45]),
        K('kadeh', 'Dolu Kadeh', 'Pasif', 'guard', 'Fazla gelen can, darbe emen kalkana dönüşür.', 'en çok %8/12/16/20/24', 'Kalkan bitince çevreye kan patlaması.', [.08, .12, .16, .2, .24]),
        K('mum', 'Mum Çemberi', 'Aktif · 15 sn', 'flame', 'Yere mumlar dizer; çemberin içinde saldırı bedelsizdir.', '4/5/6/7/8 sn', 'Çemberin içinde %25 az hasar alırsın.', [4, 5, 6, 7, 8], 15),
        K('ayin', 'Son Ayin', 'Aktif · 20 sn', 'blood', "Canın %60'ın üstündeyken yarısını verip ekrandaki herkese vurur.", '120/170/220/270/320', 'Yarısı yerine üçte biri gider.', [120, 170, 220, 270, 320], 20),
        K('taze', 'Taze Kan', 'Pasif', 'heart', 'Kan damlaları daha çok can verir.', '+%15/30/45/60/75', 'Damlalar sana uçarken değdiği canavara vurur.', [.15, .3, .45, .6, .75]),
        K('aclik', 'Açlık', 'Pasif', 'hblood', 'Eksik canın hasar artışı büyür.', '+%15/30/45/60/75', 'Vuruş alanı da eksik canla %40 büyür.', [.15, .3, .45, .6, .75]),
        K('dikit', 'Kan Dikitleri', 'Aktif · 7 sn', 'quake', 'Kalabalığın altından üç kan dikiti çıkarır.', '40/60/80/100/120', 'Dikit 3 sn kanatır.', [40, 60, 80, 100, 120], 7),
      ] },
  ];
  for (const h of HEROES) {
    const { kit, ...c } = h; c.hero = true; c.kind = 'hero';
    CHARS.push(c); SKILLS[h.id] = kit.map(k => ({ ...k, id: h.id + '_' + k.id }));
  }
  D.HEROES6 = HEROES.map(h => h.id);
  // çekiliş havuzu ve sezon yıldızı sırası: sona eklenir, ilk 10 sezonun sırası değişmez
  D.HEROES.push(...D.HEROES6);
  D.ANCIENT.push(...HEROES.map(h => ({ id: 'a_win_' + h.id, t: h.n + ' ile 15. dalgayı bitir', k: 'win_' + h.id, tiers: [1], e: [50], cards: { [h.id]: 10 } })));

  const TAU = Math.PI * 2, base = window.HEROX, MINE = new Set(D.HEROES6);
  const CARDS = ['gunes', 'kilic', 'kafa', 'ay', 'yildirim'], NEAR = { gunes: 1, kilic: 1 };
  window.HEROX = (A, ch) => {
    if (!MINE.has(ch.id)) return base(A, ch);
    const id = ch.id, S = () => A.S, P = () => A.S.p;
    const L = k => A.lv(id + '_' + k), V = k => A.sv(id + '_' + k), M = k => A.mastered(id + '_' + k);
    const cds = {}, st = { n: 0, kills: 0 };
    const cdm = () => 1 - P().cdr, dm = () => P().dmg / ch.dmg;
    const ready = (k, b, dt) => { cds[k] = (cds[k] ?? .6) - dt; if (cds[k] > 0) return false; cds[k] = b * cdm() * (1 - (A.S.tree.cd[id + '_' + k] || 0)); return true; };
    const ring = (x, y, r, col, d = .35) => S().fx.push({ k: 'ring', x, y, r, t: 0, d, col });
    const near = (x, y, r) => A.targets().filter(e => e.hp > 0 && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2);
    const area = (x, y, r, d, o = {}) => { ring(x, y, r, o.col); for (const e of near(x, y, r)) A.hurt(e, d, o); };
    const closest = (l, x, y) => { let b = null, q = 1e18; for (const e of l) { const d = (e.x - x) ** 2 + (e.y - y) ** 2; if (d < q) { q = d; b = e; } } return b; };
    const turn = (a, b, m) => { const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + Math.max(-m, Math.min(m, d)); };
    const off = (e, x, y, a) => Math.abs(Math.atan2(Math.sin(Math.atan2(e.y - y, e.x - x) - a), Math.cos(Math.atan2(e.y - y, e.x - x) - a)));
    const say = t => S().fx.push({ k: 'toast', txt: t, t: 0, d: 1 });
    const sum = { minions: [], towers: [] };

    // ===== MEZARCI =====
    const cap = () => 5 + Math.floor(S().wave / 5) + (L('ordu') ? V('ordu') : 0);
    const skels = () => sum.minions.filter(m => m.k === 'skel');
    const raise = (x, y, long) => { sum.minions.push({ k: 'skel', x, y, life: long ? 24 : 12, spd: 135, t: .3, r: 9, f: 1 }); ring(x, y, 18, '230,220,140'); };
    const mez = {
      init() { st.corpse = []; },
      onKill(e) { st.corpse.push({ x: e.x, y: e.y, t: 0 }); if (st.corpse.length > 40) st.corpse.shift(); },
      tick(dt, any) {
        const p = P();
        for (const q of st.corpse) { q.t += dt; if (q.t > .8 && !q.up && skels().length < cap()) { q.up = 1; raise(q.x, q.y); } }
        if (L('toplu') && any && st.corpse.filter(q => !q.up).length >= 3 && ready('toplu', 14, dt)) { let n = V('toplu'); for (const q of st.corpse) if (!q.up && n-- > 0) { q.up = 1; raise(q.x, q.y, M('toplu')); } }
        st.corpse = st.corpse.filter(q => !q.up && q.t < 8);
        if (L('bekci') && any && skels().length >= 5 && ready('bekci', 20, dt)) { const g = skels().slice(0, 5); sum.minions = sum.minions.filter(m => !g.includes(m)); sum.minions.push({ k: 'bekci', x: g[0].x, y: g[0].y, life: V('bekci'), spd: 110, t: .3, r: 17, f: 1 }); ring(g[0].x, g[0].y, 50, '230,220,140'); say('Mezar Bekçisi!'); }
        const lamp = L('fener') ? 1 + V('fener') : 1, f15 = S().charLv >= 15 ? 1.25 : 1;
        for (const m of sum.minions) {
          const lit = L('fener') && A.dist2(m, p) < 150 * 150;
          if (!(lit && M('fener') && m.k === 'skel')) m.life -= dt;
          m.t -= dt * (M('ordu') ? 1.25 : 1); if (m.hitA > 0) m.hitA -= dt;
          const t = closest(near(m.x, m.y, 260), m.x, m.y), g = t || p, dx = g.x - m.x, dy = g.y - m.y, q = Math.hypot(dx, dy) || 1; m.f = dx < 0 ? -1 : 1;
          if (q > (t ? m.r + t.r : 44)) { m.x += dx / q * m.spd * 1.4 * dt; m.y += dy / q * m.spd * 1.4 * dt; }
          else if (t && m.t <= 0) { m.t = m.k === 'bekci' ? .9 : .8; m.hitA = .15; const d = (m.k === 'bekci' ? 70 : 11) * dm() * f15 * (lit ? lamp : 1); A.hurt(t, d, { kb: m.k === 'bekci' ? 18 : 3, from: m }); if (m.k === 'bekci' && M('bekci')) area(m.x, m.y, 62, d * .6, { col: '230,220,140' }); }
          if (M('kemik')) for (const b of S().eproj) if ((b.x - m.x) ** 2 + (b.y + 14 - m.y) ** 2 < 18 * 18) b.life = 0;
          if (m.life <= 0 && m.k === 'skel' && L('gorev')) area(m.x, m.y, M('gorev') ? 78 : 52, V('gorev') * dm(), { col: '230,220,140' });
        }
        sum.minions = sum.minions.filter(m => m.life > 0);
      },
    };

    // ===== TAŞGÖZ =====
    const gaze = () => ({ r: P().range * (L('uzun') ? 1 + V('uzun') : 1), half: st.wide > 0 ? Math.PI : ch.atk.arc * Math.PI / 360 * (M('keskin') ? 1.5 : 1) });
    const stone = (e, v) => { if (e.isBoss || e.statue > 0) return; e.stone = (e.stone || 0) + v; if (e.stone >= e.max * .65) { e.statue = 3 + (L('bahce') ? 2 : 0); ring(e.x, e.y, 20, '196,255,61'); } };
    const shatter = (e, k = 1) => {
      if (e.hp <= 0) return; e.statue = 0; const d = 34 * dm() * (L('bahce') ? 1 + V('bahce') : 1) * k;
      S().fx.push({ k: 'boom', x: e.x, y: e.y, r: 62, t: 0, d: .35, col: '190,195,170' });
      for (const o of near(e.x, e.y, 62)) if (o !== e && !(o.statue > 0)) { A.hurt(o, d, { kb: 8, from: e }); if (S().charLv >= 15) stone(o, d * .5); }
      A.hurt(e, e.hp + 1, { raw: 1, pure: 1 });
    };
    const tas = {
      init() { st.a = 0; st.wide = 0; st.shell = 0; },
      tick(dt, any) {
        const p = P(); st.wide -= dt; st.shell -= dt;
        const live = near(p.x, p.y, gaze().r * 1.2).filter(e => !(e.statue > 0)), t = closest(live, p.x, p.y);
        if (t) { st.a = turn(st.a, Math.atan2(t.y - p.y, t.x - p.x), 3.6 * dt); p.f = Math.cos(st.a) < 0 ? -1 : 1; }
        const stat = [];
        for (const e of S().en) if (e.statue > 0) { e.statue -= dt; e.stun = Math.max(e.stun, .1); stat.push(e); }
        for (const e of stat) if (e.statue <= 0) shatter(e);
        if (M('bahce')) for (const e of stat) for (const o of near(e.x, e.y, 42)) { o.slow = .3; o.slowK = .35; }
        if (L('catlat') && stat.length >= 3 && ready('catlat', M('catlat') ? 6 : 10, dt)) for (const e of stat) if (e.statue > 0) shatter(e, 1 + V('catlat'));
        if (L('band') && any && near(p.x, p.y, 140).filter(e => !(e.statue > 0)).length >= 3 && ready('band', 18, dt)) { st.wide = V('band'); if (M('band')) p.inv = Math.max(p.inv, V('band')); say('Bandı çıkardı!'); }
        if (L('yilan') && ready('yilan', 1, dt)) { const g = gaze(); for (const e of near(p.x, p.y, 95).filter(e => !(e.statue > 0) && off(e, p.x, p.y, st.a) > g.half).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, 2)) { S().fx.push({ k: 'bolt', pts: [{ x: p.x, y: p.y - 34 }, { x: e.x, y: e.y - 12 }], t: 0, d: .15 }); A.hurt(e, V('yilan') * dm(), { kb: 6 }); if (M('yilan')) { e.bleed = 3; e.bleedD = 12 * dm(); } } }
      },
      fire() {
        const p = P(), g = gaze(); let hit = 0;
        for (const e of near(p.x, p.y, g.r)) { if (e.statue > 0 || (off(e, p.x, p.y, st.a) > g.half && A.dist2(e, p) > 22 * 22)) continue; hit = 1; e.slow = .4; e.slowK = e.isBoss ? .2 : Math.min(.65, .25 + (e.stone || 0) / e.max); A.hurt(e, p.dmg * (e.isBoss ? 2 * (M('uzun') ? 1.25 : 1) : .5), { canCrit: true, atk: 1 }); if (e.hp > 0) stone(e, p.dmg * (L('keskin') ? 1 + V('keskin') : 1)); }
        return hit;
      },
    };

    // ===== ZİNCİR =====
    const HEAVY = { zirhli: 1.5, goblin: 1.15, yarasa: .8 };
    const zin = {
      init() { st.hold = []; st.first = 0; },
      grab() {
        const p = P(), s = S(), n = M('cifte') || st.first || (L('cifte') && Math.random() < V('cifte')) ? 2 : 1;
        const l = near(p.x, p.y, p.range).filter(e => !e.isBoss && !e.held).sort((a, b) => A.dist2(b, p) - A.dist2(a, p)).slice(0, n);
        if (!l.length) { if (s.boss && A.dist2(s.boss, p) < (p.range + s.boss.r) ** 2) { s.fx.push({ k: 'bolt', pts: [{ x: p.x, y: p.y - 24 }, { x: s.boss.x, y: s.boss.y - 20 }], t: 0, d: .2 }); A.hurt(s.boss, p.dmg * 2.6, { canCrit: true, atk: 1 }); return true; } return false; }
        st.first = 0; l.forEach((e, i) => { e.held = 1; st.hold.push({ e, t: 0, a: i ? st.hold[0].a + Math.PI : Math.atan2(e.y - p.y, e.x - p.x), r: Math.sqrt(A.dist2(e, p)), hit: new Map() }); });
        return true;
      },
      tick(dt, any) {
        const p = P(), s = S(), R0 = 78 * (L('uzun') ? 1 + V('uzun') : 1), T = 2.2 + (M('uzun') ? 1 : 0);
        for (const h of st.hold) {
          const e = h.e; h.t += dt; if (e.hp <= 0) { h.end = 1; continue; }
          e.stun = Math.max(e.stun, .1); h.r += (R0 - h.r) * Math.min(1, dt * 7); h.a += dt * Math.min(7, 3 + h.t * 6) * p.atkMul;
          e.x = p.x + Math.cos(h.a) * h.r; e.y = p.y + Math.sin(h.a) * h.r * .85;
          const w = HEAVY[e.type] || 1, d = p.dmg * w * (L('agir') ? 1 + V('agir') * (w >= 1.5 ? 2 : 1) : 1);
          for (const o of near(e.x, e.y, 20)) if (!o.held && !(h.hit.get(o) > s.t - .35)) { h.hit.set(o, s.t); A.hurt(o, d, { kb: 14, canCrit: true, atk: 1 }); if (L('kizgin')) { o.burn = 3; o.burnD = V('kizgin') * dm(); } }
          // zincirin kendisi de içeride kalanlara yarım hasar verir
          for (const o of near(p.x, p.y, h.r - 14)) if (!o.held && off(o, p.x, p.y, h.a) < .3 && !(h.hit.get(o) > s.t - .35)) { h.hit.set(o, s.t); A.hurt(o, d * .5, { kb: 12, atk: 1 }); }
          if (M('tasma')) for (const b of s.eproj) if ((b.x - e.x) ** 2 + (b.y - e.y) ** 2 < 30 * 30) b.life = 0;
          if (h.t >= T) { h.end = 1; const t = A.densest(); if (t && !t.held) { const q = Math.hypot(t.x - e.x, t.y - e.y) || 1, k = Math.min(1, 190 / q); e.x += (t.x - e.x) * k; e.y += (t.y - e.y) * k; } e.held = 0; area(e.x, e.y, 58, d * 1.6, { col: '255,130,60', stun: M('agir') ? 1 : 0, kb: 12, from: { x: e.x, y: e.y } }); A.hurt(e, d * 2.4, {}); }
        }
        if (st.hold.some(h => h.end)) { st.hold = st.hold.filter(h => !h.end); if (!st.hold.length) p.atkT = ch.cd; }
        if (L('idam') && any) { const v = V('idam'), l = near(p.x, p.y, 210).filter(e => !e.isBoss && !e.held && e.hp < e.max * v), b = s.boss && A.dist2(s.boss, p) < 210 * 210 ? s.boss : null; if ((l.length || b) && ready('idam', 8, dt)) { const c = p; for (const e of (b ? [b] : []).concat(l.sort((x, y) => y.hp - x.hp).slice(0, M('idam') ? 3 : 1))) { s.fx.push({ k: 'bolt', pts: [{ x: c.x, y: c.y - 24 }, { x: e.x, y: e.y - 14 }], t: 0, d: .25 }); A.hurt(e, e.isBoss ? 120 * dm() : e.hp + 1, e.isBoss ? {} : { pure: 1 }); } } }
        if (L('ag') && near(p.x, p.y, 170).length >= 3 && ready('ag', 12, dt)) for (const e of near(p.x, p.y, 170).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, V('ag'))) { e.link = 4; if (M('ag') && !e.isBoss) e.root = 1.5; }
      },
      onHit(e, d, o) { if (e.link > 0 && !o.linked && d >= 1) for (const q of A.targets()) if (q !== e && q.link > 0 && q.hp > 0) A.hurt(q, d * .4, { linked: 1 }); },
      onKill(e) { if (e.link > 0) e.link = 0; if (e.burn > 0 && M('kizgin')) for (const o of near(e.x, e.y, 60)) if (!(o.burn > 0)) { o.burn = 3; o.burnD = e.burnD; } },
    };

    // ===== KOVAN =====
    const beeMax = 16;
    const bees = () => { let n = 0; for (const e of A.targets()) n += e.bee || 0; return n; };
    const infect = (e, from, fast) => { if (!e || e.hp <= 0) return; const m = e.isBoss ? (S().charLv >= 15 ? 5 : 3) : 1; if ((e.bee || 0) >= m || bees() >= beeMax) return; e.bee = (e.bee || 0) + 1; e.beeT = 8; e.beeF = fast ? 2 : e.beeF || 1; if (from) S().fx.push({ k: 'bolt', pts: [{ x: from.x, y: from.y - 20 }, { x: e.x, y: e.y - 14 }], t: 0, d: .2, col: '255,184,31' }); };
    const clean = (x, y, r) => near(x, y, r).filter(e => e.isBoss ? (e.bee || 0) < (S().charLv >= 15 ? 5 : 3) : !e.bee).sort((a, b) => (a.x - x) ** 2 + (a.y - y) ** 2 - (b.x - x) ** 2 - (b.y - y) ** 2);
    const kov = {
      init() { st.first = 0; st.ofk = 0; st.beeKill = 0; },
      grab() { const p = P(), l = clean(p.x, p.y, p.range); if (!l.length) return false; for (const e of l.slice(0, st.first ? 3 : 1)) infect(e, p); st.first = 0; return true; },
      tick(dt, any) {
        const p = P(), s = S(); st.ofk -= dt;
        for (const e of A.targets()) if (e.bee > 0) {
          e.beeT -= dt; if (e.beeT <= 0) { e.bee = 0; continue; }
          if (M('igne')) { e.slow = .3; e.slowK = Math.max(.25, e.slow > 0 && e.slowK || 0); }
          e.beeHit = 1; A.hurt(e, p.dmg * p.atkMul * e.bee * (e.beeF || 1) * (L('igne') ? 1 + V('igne') : 1) * (M('bal') && e.honey > 0 ? 1.4 : 1) * dt, { dot: 1 });
        }
        for (const e of A.targets()) if (e.honey > 0) e.honey -= dt;
        for (const z of s.zones) if (z.k === 'honey') for (const e of near(z.x, z.y, z.r)) { e.slow = .3; e.slowK = .45; e.honey = .2; }
        if (L('bal') && any && ready('bal', 9, dt)) { const t = A.densest(); if (t) s.zones.push({ k: 'honey', x: t.x + (p.x - t.x) * .25, y: t.y + (p.y - t.y) * .25, r: V('bal'), t: 5 }); }
        if (L('muhafiz') && ready('muh', .5 / (1 - p.cdr), dt)) for (const e of near(p.x, p.y, 52)) A.hurt(e, V('muhafiz') * .5 * dm(), { kb: M('muhafiz') ? 14 : 0 });
        if (L('ogul') && any && ready('ogul', 15, dt)) { const t = A.densest(); if (t) for (const e of clean(t.x, t.y, 130).slice(0, V('ogul'))) infect(e, p, M('ogul')); }
      },
      onKill(e) {
        if (!(e.bee > 0)) return; e.bee = 0; st.beeKill++;
        if (L('balmumu')) { A.heal(V('balmumu')); if (M('balmumu') && st.beeKill % 40 === 0) S().meat.push({ x: e.x, y: e.y, t: 0 }); }
        const n = L('kralice') && Math.random() < V('kralice') ? 3 : 2;
        for (const o of clean(e.x, e.y, M('kralice') ? 135 : 90).filter(o => o !== e).slice(0, n)) infect(o, e);
      },
    };

    // ===== FALCI =====
    const deck = () => { const d = CARDS.filter(k => k !== st.card); for (let i = d.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [d[i], d[j]] = [d[j], d[i]]; } return d; };
    const pull = () => { if (!st.deck.length) st.deck = deck(); const k = st.deck.shift(); if (!st.deck.length) st.deck = deck(); return k; };
    const big = () => L('harita') ? 1 + V('harita') : 1;
    const cardD = c => P().dmg * (L('murekkep') ? 1 + V('murekkep') * 1 : 1) * (M('murekkep') && c.t < 1 ? 2 : 1) * c.pow;
    const open = (k, pow = 1) => { st.open.push({ k, t: 0, cd: 0, pow }); };
    const fal = {
      init() { st.deck = deck(); st.card = null; st.open = []; st.ct = 0; st.nc = 0; st.shuf = 0; st.ters = 0; st.first = 0; },
      draw(pow = 1) {
        const p = P(), s = S(); st.nc++; st.ct = 4; st.open = [];
        if (L('ters') && st.ters <= 0 && p.hp < p.maxhp * .6) { st.ters = 15; A.heal(p.maxhp * V('ters')); if (M('ters')) p.inv = Math.max(p.inv, 2); say('Ters Kart!'); pull(); }
        st.card = pull(); open(st.card, pow);
        if (st.first || (L('kehanet') && Math.random() < V('kehanet'))) { st.first = 0; open(CARDS.filter(k => k !== st.card)[(Math.random() * 4) | 0], pow); if (M('kehanet') && Math.random() < .2) open(CARDS[(Math.random() * 5) | 0], pow); }
        if (M('el')) area(p.x, p.y, 95, p.dmg * .8, { col: '125,155,255', kb: 10 });
        if (L('arkana') && st.nc % (M('arkana') ? 7 : 10) === 0) { say('Büyük Arkana!'); area(p.x, p.y, 420, V('arkana') * dm(), { col: '200,215,255' }); }
      },
      tick(dt, any) {
        const p = P(), s = S(); st.ct -= dt; st.shuf -= dt; st.ters -= dt;
        if (!any) return;
        if (st.ct <= 0) this.draw();
        if (L('karistir') && st.shuf <= 0 && NEAR[st.card] && !near(p.x, p.y, 105 * big()).length && near(p.x, p.y, 230).length) { st.shuf = V('karistir'); while (NEAR[st.deck[0]]) st.deck.shift() && (st.deck.length || (st.deck = deck())); this.draw(M('karistir') ? 1.3 : 1); }
        const sp = p.atkMul * (L('el') ? 1 + V('el') : 1), O = { canCrit: true, atk: 1 };
        for (const c of st.open) {
          c.t += dt; c.cd -= dt * sp; const d = cardD(c);
          if (c.k === 'gunes' && c.cd <= 0 && near(p.x, p.y, 100 * big()).length) { c.cd = .75; area(p.x, p.y, 100 * big(), d, { ...O, col: '255,215,130', kb: 6 }); }
          else if (c.k === 'kilic') { const n = M('harita') ? 6 : 4, r = 62 * big(); for (let i = 0; i < n; i++) { const a = s.t * 4.2 + i * TAU / n, x = p.x + Math.cos(a) * r, y = p.y - 8 + Math.sin(a) * r; for (const e of near(x, y, 15)) if (!(e.kCd > s.t)) { e.kCd = s.t + .35 / sp; A.hurt(e, d * .8, { ...O, kb: 8 }); } } }
          else if (c.k === 'kafa' && c.cd <= 0) { c.cd = 2; for (const e of near(p.x, p.y, 210 * big()).sort((a, b) => (b.isBoss ? 1e9 : b.hp) - (a.isBoss ? 1e9 : a.hp)).slice(0, M('harita') ? 6 : 3)) { e.doom = .8; e.doomD = d * 3.4; } }
          else if (c.k === 'ay' && c.cd <= 0) { c.cd = .6; const r = 190 * big(); for (const e of near(p.x, p.y, r)) { e.slow = 1; e.slowK = .45; } for (const e of near(p.x, p.y, r).sort((a, b) => A.dist2(a, p) - A.dist2(b, p)).slice(0, 5)) A.hurt(e, d * .62, O); ring(p.x, p.y, r, '190,205,255', .3); }
          else if (c.k === 'yildirim' && c.cd <= 0) { const l = near(p.x, p.y, 220 * big()); if (l.length) { c.cd = .32; const e = A.pick(l); s.fx.push({ k: 'bolt', pts: [{ x: e.x + A.rnd(-20, 20), y: e.y - 150 }, { x: e.x, y: e.y - 10 }], t: 0, d: .18 }); for (const o of near(e.x, e.y, 30 * big())) A.hurt(o, d * .95, O); } }
        }
        for (const e of A.targets()) if (e.doom > 0) { e.doom -= dt; if (e.doom <= 0) A.hurt(e, e.doomD, O); }
      },
    };

    // ===== ADAK =====
    const miss = () => 1 - P().hp / P().maxhp;
    const inMum = () => S().zones.some(z => z.k === 'mum' && A.dist2(z, P()) < z.r * z.r);
    const free = () => (L('borc') && P().hp < P().maxhp * V('borc')) || inMum();
    const drop = (x, y) => { if (st.blood.length < 60) st.blood.push({ x, y, t: 0 }); };
    const adk = {
      init() { st.blood = []; st.sh = 0; st.hitN = 0; },
      fire() {
        const p = P(), m = miss(), r = p.range * (1 + (M('aclik') ? .4 : .25) * m); if (!near(p.x, p.y, r).length) return false;
        if (!free()) p.hp = Math.max(p.maxhp * .08, p.hp - p.maxhp * ch.atk.cost);
        area(p.x, p.y, r, p.dmg * (1 + (.6 + (L('aclik') ? V('aclik') : 0)) * m), { col: '255,48,72', canCrit: true, atk: 1, kb: 7 });
        if (S().boss && A.dist2(S().boss, p) < (r + S().boss.r) ** 2 && ++st.hitN % 2 === 0) drop(S().boss.x, S().boss.y);
        return true;
      },
      onKill(e) { drop(e.x, e.y); },
      heal(v) { const p = P(), o = p.hp + v - p.maxhp; A.heal(v); if (o > 0 && L('kadeh')) st.sh = Math.min(p.maxhp * V('kadeh'), st.sh + o); },
      tick(dt, any) {
        const p = P(), s = S();
        for (const b of st.blood) { b.t += dt; if (b.t < .3) continue; const dx = p.x - b.x, dy = p.y - 16 - b.y, q = Math.hypot(dx, dy) || 1; b.x += dx / q * 330 * dt; b.y += dy / q * 330 * dt; if (M('taze')) for (const e of near(b.x, b.y + 12, 8)) if (!(e.dropCd > s.t)) { e.dropCd = s.t + .4; A.hurt(e, 16 * dm()); } if (q < 16) { b.got = 1; this.heal(p.maxhp * .006 * (L('taze') ? 1 + V('taze') : 1)); } }
        st.blood = st.blood.filter(b => !b.got);
        if (L('mum') && near(p.x, p.y, 120).length >= 3 && ready('mum', 15, dt)) s.zones.push({ k: 'mum', x: p.x, y: p.y, r: 95, t: V('mum') });
        if (L('ayin') && any && p.hp > p.maxhp * .6 && (A.targets().length >= 12 || s.boss) && ready('ayin', 20, dt)) { p.hp *= M('ayin') ? .67 : .5; say('Son Ayin!'); area(p.x, p.y, 400, V('ayin') * dm(), { col: '255,48,72' }); }
        if (L('dikit') && any && ready('dikit', 7, dt)) for (let i = 0; i < 3; i++) { const t = A.densest(); if (!t) break; const x = t.x + A.rnd(-30, 30) * (i ? 1 : 0), y = t.y + A.rnd(-30, 30) * (i ? 1 : 0); s.zones.push({ k: 'dikit', x, y, r: 40, t: .5 }); for (const e of near(x, y, 40)) { A.hurt(e, V('dikit') * dm(), { kb: 5 }); if (M('dikit')) { e.bleed = 3; e.bleedD = 12 * dm(); } } }
      },
    };

    const X = { mezarci: mez, tasgoz: tas, zincir: zin, kovan: kov, falci: fal, adak: adk }[id];
    return {
      sum, st,
      init() { X.init(); },
      attack(dt) {
        const p = P(); p.atkAnim = Math.max(0, p.atkAnim - dt * 3);
        if (id === 'falci') { const t = A.nearest(p.x, p.y, 200); if (t) { p.f = t.x < p.x ? -1 : 1; if (p.atkAnim <= 0) p.atkAnim = 1; } return; }
        p.atkT -= dt * p.atkMul * (id === 'adak' && M('borc') && free() ? 1.25 : 1); if (p.atkT > 0) return;
        let done = false;
        if (id === 'mezarci') {
          const t = A.nearest(p.x, p.y - 16, p.range + 12); if (!t) return; done = true; st.n++;
          const a = Math.atan2(t.y - (p.y - 16), t.x - p.x), half = ch.atk.arc * Math.PI / 360, d = p.dmg * (L('kurek') ? 1 + V('kurek') : 1); p.f = Math.cos(a) < 0 ? -1 : 1;
          S().fx.push({ k: 'swing', x: p.x, y: p.y - 16, a, half, r: p.range, t: 0, d: .22 });
          for (const e of near(p.x, p.y - 16, p.range)) if (off(e, p.x, p.y - 16, a) <= half || A.dist2(e, p) < 22 * 22) A.hurt(e, d, { kb: ch.atk.kb, canCrit: true, atk: 1, stun: M('kurek') && st.n % 4 === 0 ? 1 : 0 });
        } else if (id === 'tasgoz' || id === 'adak') done = X.fire();
        else if (id === 'zincir') done = !st.hold.length && X.grab();
        else done = X.grab();
        if (done) { p.atkT = ch.cd; p.atkAnim = 1; }
      },
      proj() { return null; }, drawProj() { },
      dmgMul(e, o) {
        if (o.pure) return 1; let m = 1;
        if (e.statue > 0) m *= .25; // heykel dayanıklıdır, süresi dolunca kırılır
        if (id === 'zincir' && S().charLv >= 15 && e.hp < e.max * .3) m *= 1.25;
        return m;
      },
      critBonus() { return id === 'falci' && S().charLv >= 15 ? .1 : 0; },
      onHit(e, d, o) { if (X.onHit) X.onHit(e, d, o); },
      onKill(e) { st.kills++; if (X.onKill) X.onKill(e); },
      onPlayerHurt(d, src) {
        const p = P();
        if (id === 'mezarci' && L('kemik')) d *= 1 - Math.min(.3, V('kemik') * sum.minions.length);
        if (id === 'tasgoz') { if (L('kabuk')) d *= 1 - V('kabuk'); if (M('kabuk') && st.shell <= 0 && src && !src.isBoss) { st.shell = 4; stone(src, src.max); } }
        if (id === 'zincir' && L('tasma') && st.hold.length) d *= 1 - V('tasma');
        if (id === 'kovan' && L('ofke') && st.ofk <= 0) { st.ofk = M('ofke') ? 3 : 6; for (const e of clean(p.x, p.y, 150).slice(0, V('ofke'))) infect(e, p); }
        if (id === 'adak') { if (M('mum') && inMum()) d *= .75; if (st.sh > 0) { const k = Math.min(st.sh, d); st.sh -= k; d -= k; if (st.sh <= 0 && M('kadeh')) area(p.x, p.y, 105, p.dmg * 2, { col: '255,48,72', kb: 25 }); if (d <= 0) { p.inv = .35; return 0; } } }
        return d;
      },
      revive() { const p = P(); if (id !== 'adak' || S().charLv < 15 || st.rev) return false; st.rev = 1; p.hp = 1; p.inv = 2; say('Son Damla!'); return true; },
      speedMul() { return 1; },
      waveStart() { const s = S(), p = P(); if (s.charLv < 5) return; st.first = 1; if (id === 'mezarci') for (const k of [-26, 26]) raise(p.x + k, p.y + 8); if (id === 'tasgoz') st.wide = 4; if (id === 'falci') st.ct = 0; },
      waveEnd() { if (id === 'adak' && S().charLv >= 5) X.heal(P().maxhp * .1); },
      tick(dt) {
        const s = S(), any = s.en.length || s.boss;
        for (const e of A.targets()) { if (e.bleed > 0) { e.bleed -= dt; A.hurt(e, e.bleedD * dt, { dot: 1 }); } if (e.burn > 0) { e.burn -= dt; A.hurt(e, e.burnD * dt, { dot: 1 }); } if (e.link > 0) e.link -= dt; }
        X.tick(dt, any);
      },
      // ---- çizim: işaretler okunur olsun diye sade; Görsel güzelleştirebilir ----
      drawGround(c) {
        const s = S(), p = P(), t = s.t, E = window.R.ell;
        if (id === 'mezarci') { for (const q of st.corpse) { c.globalAlpha = .5; E(c, q.x, q.y + 2, 11, 4.5, '#e6dc8c'); c.globalAlpha = 1; c.strokeStyle = '#b8ae96'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(q.x - 6, q.y - 1); c.lineTo(q.x + 6, q.y + 3); c.moveTo(q.x + 6, q.y - 1); c.lineTo(q.x - 6, q.y + 3); c.stroke(); } if (L('fener')) { c.globalAlpha = .12; E(c, p.x, p.y, 150, 82, '#ffe9a0'); } }
        if (id === 'tasgoz') { const g = gaze(), q = c.createRadialGradient(p.x, p.y, 8, p.x, p.y, g.r); q.addColorStop(0, 'rgba(196,255,61,.42)'); q.addColorStop(1, 'rgba(196,255,61,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(p.x, p.y); c.arc(p.x, p.y, g.r, st.a - g.half, st.a + g.half); c.fill(); }
        for (const z of s.zones) {
          const a = Math.min(1, z.t);
          if (z.k === 'honey') { c.globalAlpha = .55 * a; E(c, z.x, z.y, z.r, z.r * .55, '#d68a10'); c.globalAlpha = .5 * a; E(c, z.x - z.r * .2, z.y - z.r * .1, z.r * .4, z.r * .16, '#ffd878'); }
          else if (z.k === 'mum') { c.globalAlpha = .18 * a; E(c, z.x, z.y, z.r, z.r * .55, '#ff3048'); c.globalAlpha = a; for (let i = 0; i < 10; i++) { const w = i * TAU / 10, x = z.x + Math.cos(w) * z.r, y = z.y + Math.sin(w) * z.r * .55; c.fillStyle = '#d8ccb0'; c.fillRect(x - 2, y - 8, 4, 8); E(c, x, y - 11, 2, 3.4 + Math.sin(t * 12 + i) * .6, '#ffc060'); } }
          else if (z.k === 'dikit') { c.globalAlpha = Math.min(1, z.t * 4); c.fillStyle = '#a01024'; for (let i = -2; i <= 2; i++) { const x = z.x + i * 13; c.beginPath(); c.moveTo(x - 6, z.y + 6); c.lineTo(x + i * 2, z.y - 34 + Math.abs(i) * 7); c.lineTo(x + 6, z.y + 6); c.fill(); } }
          c.globalAlpha = 1;
        }
      },
      drawTop(c) {
        const s = S(), p = P(), t = s.t, E = window.R.ell;
        const skull = (x, y, k, col, eye) => { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = col; c.strokeStyle = '#0c090c'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, 1); c.bezierCurveTo(-10, -13, 10, -13, 8, 1); c.lineTo(5, 3); c.lineTo(4, 8); c.lineTo(-4, 8); c.lineTo(-5, 3); c.closePath(); c.fill(); c.stroke(); for (const q of [-3.3, 3.3]) { E(c, q, -.5, 2.4, 2.4, '#0c090c'); E(c, q, -.5, 1.1, 1.1, eye); } c.restore(); };
        const chain = (x0, y0, x1, y1) => { const n = Math.max(3, Math.hypot(x1 - x0, y1 - y0) / 8 | 0), a = Math.atan2(y1 - y0, x1 - x0); for (let i = 1; i < n; i++) { c.strokeStyle = i % 2 ? '#b0a79c' : '#6e665f'; c.lineWidth = 1.9; c.beginPath(); c.ellipse(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 4.2, i % 2 ? 2.5 : 1.1, a, 0, TAU); c.stroke(); } };
        for (const m of sum.minions) { const k = m.k === 'bekci' ? 2 : 1; E(c, m.x, m.y + 1, m.r, m.r * .4, 'rgba(0,0,0,.35)'); c.strokeStyle = '#cfc496'; c.lineWidth = 2.4 * k; c.beginPath(); c.moveTo(m.x, m.y - 14 * k); c.lineTo(m.x, m.y - 6 * k); c.lineTo(m.x - 4 * k, m.y); c.moveTo(m.x, m.y - 6 * k); c.lineTo(m.x + 4 * k, m.y); c.moveTo(m.x, m.y - 12 * k); c.lineTo(m.x + (m.hitA > 0 ? 12 : 7) * k * m.f, m.y - 11 * k); c.stroke(); skull(m.x, m.y - 20 * k + Math.sin(t * 9 + m.x) * .8, k, '#efe6bc', '#fff36a'); }
        for (const e of A.targets()) {
          if (e.statue > 0) { c.globalAlpha = .72; E(c, e.x, e.y - 15, e.r + 4, 18, '#8f8e86'); c.globalAlpha = 1; c.strokeStyle = '#3a3a36'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(e.x - 5, e.y - 28); c.lineTo(e.x + 2, e.y - 18); c.lineTo(e.x - 3, e.y - 8); c.stroke(); c.fillStyle = '#6b6a63'; c.fillRect(e.x - e.r - 3, e.y - 3, e.r * 2 + 6, 6); }
          if (e.bee > 0) for (let i = 0; i < 5 + e.bee * 2; i++) { const a = t * (5 + i % 3) + i * 2.1; E(c, e.x + Math.cos(a) * (e.r + 5), e.y - 15 + Math.sin(a * 1.2) * 12, 1.9, 1.6, i % 3 ? '#ffb81f' : '#fff0c0'); }
          if (e.doom > 0) skull(e.x, e.y - 48, .8, '#cfdcff', '#2a44c8');
          if (e.link > 0) { c.globalAlpha = .7; c.strokeStyle = '#ff8a52'; c.lineWidth = 2; c.beginPath(); c.ellipse(e.x, e.y - 10, e.r + 4, 5, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; }
          if (e.burn > 0) E(c, e.x + Math.sin(t * 20) * 3, e.y - 24, 4, 7, '#ff8a2a');
        }
        if (id === 'zincir') for (const h of st.hold) chain(p.x, p.y - 22, h.e.x, h.e.y - 14);
        if (id === 'kovan') for (let i = 0; i < 9; i++) { const a = t * (3 + i % 3) + i * 2.1; E(c, p.x + Math.cos(a) * 24, p.y - 26 + Math.sin(a * 1.2) * 18, 1.9, 1.6, '#ffb81f'); }
        if (id === 'falci') {
          for (const o of st.open) if (o.k === 'kilic') { const n = M('harita') ? 6 : 4, r = 62 * big(); for (let i = 0; i < n; i++) { const a = t * 4.2 + i * TAU / n; c.save(); c.translate(p.x + Math.cos(a) * r, p.y - 16 + Math.sin(a) * r); c.rotate(a + Math.PI / 2); c.fillStyle = '#d4deff'; c.strokeStyle = '#1a2040'; c.beginPath(); c.moveTo(16, 0); c.lineTo(-8, -4); c.lineTo(-8, 4); c.closePath(); c.fill(); c.stroke(); c.restore(); } }
          const face = (k, x, y, z) => { c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#141a38'; c.strokeStyle = '#c9a24a'; c.lineWidth = 1.6; c.fillRect(-9, -13, 18, 26); c.strokeRect(-9, -13, 18, 26); c.fillStyle = c.strokeStyle = '#dfe7ff'; if (k === 'gunes') { E(c, 0, 0, 4, 4, '#ffd98a'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(Math.cos(a) * 5.5, Math.sin(a) * 5.5); c.lineTo(Math.cos(a) * 7.5, Math.sin(a) * 7.5); c.stroke(); } } else if (k === 'kilic') { c.beginPath(); c.moveTo(0, -10); c.lineTo(2, 4); c.lineTo(-2, 4); c.fill(); c.fillRect(-5, 4, 10, 2); c.fillRect(-1, 5, 2, 5); } else if (k === 'kafa') skull(0, 1, .7, '#dfe7ff', '#141a38'); else if (k === 'ay') { E(c, 0, 0, 6, 6, '#dfe7ff'); E(c, 3, -1.5, 5, 5, '#141a38'); } else { c.beginPath(); c.moveTo(3, -10); c.lineTo(-5, 1); c.lineTo(0, 1); c.lineTo(-3, 10); c.lineTo(6, -2); c.lineTo(1, -2); c.fill(); } c.restore(); };
          st.open.forEach((o, i) => face(o.k, p.x + (i - (st.open.length - 1) / 2) * 21, p.y - 112, 1)); if (st.deck.length) { c.globalAlpha = .6; face(st.deck[0], p.x + st.open.length * 10.5 + 9, p.y - 108, .6); c.globalAlpha = 1; }
        }
        if (id === 'adak') { for (const b of st.blood) { E(c, b.x, b.y, 4, 4.4, '#d01230'); E(c, b.x - 1.2, b.y - 1.4, 1.2, 1.2, '#ff9aa8'); } if (st.sh > 0) { c.globalAlpha = .25 + .4 * st.sh / (p.maxhp * V('kadeh')); c.strokeStyle = '#ff3048'; c.lineWidth = 3; c.beginPath(); c.ellipse(p.x, p.y - 20, 24, 30, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; } }
      },
      playerAlpha() { return 1; },
    };
  };
})();
