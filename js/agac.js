// Karakter yetenek ağacı: veri ve hesap (plan §5c). index.html'de heroes.js'ten sonra, game.js'ten önce yüklenir.
// Kayıt: ST.chars[id].tree = 18 sayı (3 kol × 6 düğüm). Puan toplamı kaydedilmez, seviyeden hesaplanır:
// böylece eski kayıtlardaki karakterlerin puanı kendiliğinden gelir.
window.AGAC = (() => {
  const VER = 1, PER_LV = 5;
  // Kol: 0 kök, 1-2 dal, 3 yeni özellik, 4 kit düğümü, 5 mühür. need: o kolda önce harcanmış olması gereken puan.
  const SHAPE = [
    { max: 10, need: 0, cost: 1 }, { max: 10, need: 5, cost: 1 }, { max: 10, need: 5, cost: 1 },
    { max: 10, need: 15, cost: 1 }, { max: 5, need: 25, cost: 1 }, { max: 1, need: 35, cost: 5 },
  ];
  // Puan başına değer. p: yüzde olarak gösterilir.
  const STAT = {
    hasar: { n: 'Hasar', v: .01, p: 1, i: 'silah', t: 'Bütün hasar' },
    can: { n: 'Can', v: .01, p: 1, i: 'can', t: 'En yüksek can' },
    saldiri: { n: 'Saldırı hızı', v: .008, p: 1, i: 'hizli', t: 'Ana saldırının hızı' },
    hiz: { n: 'Hareket hızı', v: .004, p: 1, i: 'ayak', t: 'Yürüme hızı' },
    zirh: { n: 'Zırh', v: .006, p: 1, neg: 1, i: 'zirh', t: 'Alınan hasar' },
    krit: { n: 'Kritik şansı', v: .006, p: 1, i: 'hedef', t: 'Ana saldırının iki kat vurma şansı' },
    kritH: { n: 'Kritik gücü', v: .04, p: 1, i: 'yildiz', t: 'Kritik vuruşun ek hasarı' },
    menzil: { n: 'Menzil', v: .008, p: 1, i: 'menzil', t: 'Ana saldırının menzili' },
    cdr: { n: 'Bekleme', v: .006, p: 1, neg: 1, i: 'saat', t: 'Yeteneklerin bekleme süresi' },
    boss: { n: 'Boss hasarı', v: .015, p: 1, i: 'kurukafa', t: "Boss'lara verilen hasar" },
    yen: { n: 'Yenilenme', v: .3, i: 'kalp', t: 'Her 5 saniyede can' },
    kes: { n: 'Kesişte can', v: .06, i: 'damla', t: 'Kesilen her canavarda can' },
    dalgacan: { n: 'Mola', v: .005, p: 1, i: 'ates', t: 'Dalga sonunda dolan ek can' },
    topla: { n: 'Toplama', v: .04, p: 1, i: 'miknatis', t: 'Taş çekme alanı' },
    exp: { n: 'Bilgelik', v: .006, p: 1, i: 'kitap', t: 'Savaşta toplanan EXP' },
    diken: { n: 'Diken', v: .02, p: 1, i: 'diken', t: 'Sana değene geri dönen hasar' },
    kalabalik: { n: 'Kalabalık', v: .01, p: 1, i: 'grup', t: 'Yakında 4 ya da daha çok canavar varken hasar' },
    hareket: { n: 'Akış', v: .008, p: 1, i: 'ruzgar', t: 'Hareket ederken hasar' },
    tamcan: { n: 'İlk darbe', v: .015, p: 1, i: 'kalkik', t: 'Canı %70 üstündeki canavarlara hasar' },
    yarali: { n: 'Fırsatçı', v: .015, p: 1, i: 'catlak', t: 'Canı %30 altındaki canavarlara hasar' },
    uzak: { n: 'Uzak nişan', v: .01, p: 1, i: 'hedef', t: '130 adımdan uzaktaki canavarlara hasar' },
  };
  // Mühür türleri: [kısa ad, açıklama]. s: yetenek adı.
  const KEY = {
    basla: s => `Her oyuna ${s} 1. seviye ile başlarsın.`,
    usta: s => `${s} ustalığı 5 yerine 4. seviyede açılır.`,
    hizli: s => `${s} bekleme süresi %25 kısalır.`,
    infaz: () => "Canı %10 altına inen canavar anında ölür (boss hariç).",
    kesinKrit: () => 'Ana saldırının her 8. isabeti kesin kritik olur.',
    diri: () => 'Oyunda bir kez, ölmek yerine %30 canla kalkarsın.',
    nefes: () => 'Canın %30 altındayken %25 az hasar alırsın.',
    kalkan: () => 'Her dalga başında bir darbeyi emen kalkan gelir.',
    atesleme: () => 'Her dalganın ilk 8 saniyesinde saldırı hızın %30 artar.',
  };
  // kol: [ad, [4 stat], [kit yeteneği, 'g' etki +%4 | 'b' bekleme -%3], [mühür adı, tür, yetenek]]
  // def: savunma kolunun sırası (önerilen dağıtım için)
  const T = {
    savasci: { def: 1, k: [
      ['Kılıç', ['hasar', 'saldiri', 'krit', 'boss'], ['sarsinti', 'g'], ['Cellat', 'infaz']],
      ['Kalkan', ['can', 'zirh', 'yen', 'diken'], ['kalkan', 'b'], ['Yılmaz', 'nefes']],
      ['Meydan', ['kalabalik', 'hiz', 'cdr', 'kes'], ['kasirga', 'g'], ['Fırtınanın Gözü', 'basla', 'kasirga']]] },
    okcu: { def: 1, k: [
      ['Keskinlik', ['hasar', 'krit', 'kritH', 'uzak'], ['zehir', 'g'], ['Av Gözü', 'kesinKrit']],
      ['Rüzgâr', ['can', 'hiz', 'saldiri', 'hareket'], ['tuzak', 'b'], ['Rüzgâr Perdesi', 'kalkan']],
      ['Av', ['menzil', 'topla', 'tamcan', 'boss'], ['yagmur', 'g'], ['Av Başladı', 'basla', 'delici']]] },
    buyucu: { def: 2, k: [
      ['Yıkım', ['hasar', 'menzil', 'kalabalik', 'boss'], ['meteor', 'g'], ['Çifte Patlama', 'usta', 'patlama']],
      ['Zihin', ['cdr', 'exp', 'topla', 'saldiri'], ['simsek', 'b'], ['Berrak Zihin', 'basla', 'mana']],
      ['Muska', ['can', 'zirh', 'yen', 'hiz'], ['buz', 'b'], ['Ruh Kavanozu', 'diri']]] },
    akim: { def: 2, k: [
      ['Voltaj', ['hasar', 'krit', 'kalabalik', 'kritH'], ['asiriYuk', 'g'], ['Zincirleme', 'usta', 'kisaDevre']],
      ['Hız', ['saldiri', 'hiz', 'hareket', 'cdr'], ['yKosu', 'b'], ['Durmak Yok', 'basla', 'hareketli']],
      ['Yalıtım', ['can', 'zirh', 'yen', 'topla'], ['topraklama', 'g'], ['Faraday Kafesi', 'kalkan']]] },
    bastion: { def: 1, k: [
      ['Baskı', ['hasar', 'saldiri', 'boss', 'kalabalik'], ['panel', 'g'], ['Örs Darbesi', 'usta', 'sarsici']],
      ['Sur', ['can', 'zirh', 'diken', 'yen'], ['kalabalik', 'g'], ['Yeniden İnşa', 'diri']],
      ['Mühendis', ['cdr', 'hiz', 'menzil', 'kes'], ['duvar', 'b'], ['Hazır Temel', 'basla', 'duvar']]] },
    golge: { def: 1, k: [
      ['Bıçak', ['hasar', 'krit', 'kritH', 'yarali'], ['kesik', 'g'], ['Sessiz Ölüm', 'infaz']],
      ['Sis', ['can', 'hiz', 'kes', 'zirh'], ['sis', 'b'], ['Görünmez El', 'basla', 'kacinma']],
      ['İkiz', ['saldiri', 'cdr', 'tamcan', 'topla'], ['ikiz', 'g'], ['Çifte Gölge', 'hizli', 'ikiz']]] },
    merhem: { def: 1, k: [
      ['Işın', ['hasar', 'saldiri', 'menzil', 'boss'], ['defib', 'g'], ['Kırılan Işık', 'basla', 'genisIsin']],
      ['Şifa', ['can', 'yen', 'kes', 'dalgacan'], ['drone', 'g'], ['İkinci Nöbet', 'usta', 'drone']],
      ['Karantina', ['cdr', 'zirh', 'hiz', 'exp'], ['karantina', 'b'], ['Soğukkanlı', 'nefes']]] },
    kuyruklu: { def: 2, k: [
      ['Alev', ['hasar', 'krit', 'kalabalik', 'boss'], ['toz', 'g'], ['Erken Süpernova', 'usta', 'supernova']],
      ['Motor', ['saldiri', 'hiz', 'hareket', 'cdr'], ['kuyruk', 'g'], ['Tam Gaz', 'basla', 'motor']],
      ['Gövde', ['can', 'zirh', 'dalgacan', 'topla'], ['isik', 'b'], ['Ateşleme', 'atesleme']]] },
    yanki: { def: 2, k: [
      ['Tını', ['hasar', 'menzil', 'krit', 'kritH'], ['rezonans', 'g'], ['Kusursuz Ritim', 'usta', 'ritim']],
      ['Gürültü', ['kalabalik', 'saldiri', 'cdr', 'hiz'], ['bas', 'g'], ['İlk Nota', 'basla', 'bas']],
      ['Sessizlik', ['can', 'zirh', 'yen', 'boss'], ['sessiz', 'b'], ['Ses Duvarı', 'kalkan']]] },
    gelgit: { def: 1, k: [
      ['Akıntı', ['hasar', 'saldiri', 'menzil', 'kalabalik'], ['kamci', 'g'], ['Fırtına Öncesi', 'basla', 'islak']],
      ['Derinlik', ['can', 'zirh', 'yen', 'dalgacan'], ['pinar', 'g'], ['Dipten Dönüş', 'diri']],
      ['Met', ['cdr', 'hiz', 'topla', 'boss'], ['gDuvar', 'g'], ['Yükselen Sular', 'hizli', 'gDuvar']]] },
    cark: { def: 2, k: [
      ['Perçin', ['hasar', 'saldiri', 'krit', 'menzil'], ['percin', 'g'], ['Kusursuz Perçin', 'kesinKrit']],
      ['Atölye', ['cdr', 'kalabalik', 'topla', 'exp'], ['cip', 'g'], ['Seri Montaj', 'hizli', 'taret']],
      ['Kaporta', ['can', 'zirh', 'yen', 'hiz'], ['donusum', 'g'], ['Acil Plaka', 'nefes']]] },
    boz: { def: 1, k: [
      ['Pençe', ['hasar', 'saldiri', 'krit', 'yarali'], ['pence', 'g'], ['Kan Kokusu', 'usta', 'pence']],
      ['Post', ['can', 'zirh', 'kes', 'yen'], ['post', 'g'], ['Kış Postu', 'nefes']],
      ['Sürü', ['kalabalik', 'hiz', 'cdr', 'topla'], ['yerPence', 'g'], ['İçindeki Hayvan', 'hizli', 'ayi']]] },
    kutle: { def: 2, k: [
      ['Çekim', ['hasar', 'kalabalik', 'menzil', 'boss'], ['karaDelik', 'g'], ['Ufuk Çizgisi', 'hizli', 'karaDelik']],
      ['Yörünge', ['saldiri', 'cdr', 'topla', 'hiz'], ['ezici', 'g'], ['Yoğun Çekirdek', 'basla', 'yogun']],
      ['Ağırlık', ['can', 'zirh', 'diken', 'yen'], ['ters', 'g'], ['Kütle Kalkanı', 'kalkan']]] },
  };
  Object.assign(T, {
    mezarci: { def: 1, k: [
      ['Kürek', ['hasar', 'saldiri', 'krit', 'boss'], ['kurek', 'g'], ['Son Kürek', 'usta', 'kurek']],
      ['Kefen', ['can', 'zirh', 'kes', 'yen'], ['kemik', 'g'], ['Mezardan Dönüş', 'diri']],
      ['Ordu', ['kalabalik', 'cdr', 'hiz', 'topla'], ['gorev', 'g'], ['İlk Erler', 'basla', 'ordu']]] },
    tasgoz: { def: 1, k: [
      ['Bakış', ['hasar', 'menzil', 'kalabalik', 'boss'], ['yilan', 'g'], ['Kırpmayan Göz', 'usta', 'keskin']],
      ['Kabuk', ['can', 'zirh', 'yen', 'diken'], ['kabuk', 'g'], ['Taş Deri', 'kalkan']],
      ['Bahçe', ['cdr', 'hiz', 'topla', 'yarali'], ['catlat', 'b'], ['İlk Heykel', 'basla', 'bahce']]] },
    zincir: { def: 1, k: [
      ['Gürz', ['hasar', 'saldiri', 'kalabalik', 'boss'], ['kizgin', 'g'], ['Yere Çakılış', 'usta', 'agir']],
      ['Tasma', ['can', 'zirh', 'kes', 'yen'], ['tasma', 'g'], ['Dişini Sık', 'nefes']],
      ['İnfaz', ['cdr', 'hiz', 'menzil', 'yarali'], ['idam', 'b'], ['Çift Kanca', 'basla', 'cifte']]] },
    kovan: { def: 2, k: [
      ['Sürü', ['hasar', 'saldiri', 'menzil', 'boss'], ['igne', 'g'], ['Taht', 'basla', 'kralice']],
      ['Bahar', ['cdr', 'hiz', 'topla', 'kalabalik'], ['bal', 'g'], ['Erken Oğul', 'hizli', 'ogul']],
      ['Petek', ['can', 'zirh', 'yen', 'kes'], ['muhafiz', 'g'], ['Mühürlü Petek', 'kalkan']]] },
    falci: { def: 2, k: [
      ['Deste', ['hasar', 'saldiri', 'menzil', 'boss'], ['murekkep', 'g'], ['Taze Mürekkep', 'usta', 'murekkep']],
      ['Kader', ['kalabalik', 'exp', 'topla', 'tamcan'], ['arkana', 'g'], ['Açık Kehanet', 'basla', 'kehanet']],
      ['Tılsım', ['can', 'zirh', 'hiz', 'yen'], ['ters', 'g'], ['Ölüm Kartı', 'diri']]] },
    adak: { def: 1, k: [
      ['Kan', ['hasar', 'saldiri', 'yarali', 'boss'], ['dikit', 'g'], ['Doymayan', 'usta', 'aclik']],
      ['Kadeh', ['can', 'zirh', 'kes', 'dalgacan'], ['taze', 'g'], ['Kan Kabuğu', 'nefes']],
      ['Ayin', ['cdr', 'kalabalik', 'hiz', 'menzil'], ['ayin', 'b'], ['İlk Mum', 'basla', 'mum']]] },
  });
  const BASIC = ['savasci', 'okcu', 'buyucu'];
  const skId = (c, s) => s && (BASIC.includes(c) ? s : c + '_' + s);
  const skill = (c, s) => D.SKILLS[c].find(k => k.id === skId(c, s));
  const empty = () => Array(18).fill(0);
  const get = a => Array.isArray(a) && a.length === 18 ? a : empty();
  const fullCost = 3 * SHAPE.reduce((sum, n) => sum + n.max * n.cost, 0);
  const total = lv => lv < 1 ? 0 : typeof Hesap !== 'undefined' && Hesap.gm ? fullCost : lv * PER_LV;
  const branch = (a, b) => SHAPE.reduce((s, n, i) => s + a[b * 6 + i] * n.cost, 0);
  const spent = a => branch(a, 0) + branch(a, 1) + branch(a, 2);
  const free = (a, lv) => total(lv) - spent(get(a));
  const open = (a, i) => branch(a, i / 6 | 0) >= SHAPE[i % 6].need;
  const canAdd = (a, lv, i) => a[i] < SHAPE[i % 6].max && open(a, i) && free(a, lv) >= SHAPE[i % 6].cost;
  // Kayıttan gelen dağıtım geçerli mi? (puan fazlası ya da bozuk kayıt: puanlar iade edilir)
  const below = (a, i) => { let s = 0; for (let j = (i / 6 | 0) * 6; j < i; j++) s += SHAPE[j % 6].need < SHAPE[i % 6].need ? a[j] * SHAPE[j % 6].cost : 0; return s; };
  const chain = a => a.every((v, i) => !v || below(a, i) >= SHAPE[i % 6].need);
  const valid = (a, lv) => { a = get(a); return a.every((v, i) => Number.isInteger(v) && v >= 0 && v <= SHAPE[i % 6].max) && chain(a) && spent(a) <= total(lv); };
  // Kaydetmeden önce geri alma: üstteki düğümlerin şartı bozulmamalı
  const canSub = (a, saved, i) => { if (a[i] <= saved[i]) return false; const b = a.slice(); b[i]--; return chain(b); };
  function node(c, i) {
    const [name, st, kit, key] = T[c].k[i / 6 | 0], j = i % 6;
    if (j < 4) return { ...STAT[st[j]], ...SHAPE[j], t: 'stat', k: st[j], d: STAT[st[j]].t };
    if (j === 4) { const s = skill(c, kit[0]); return { t: 'kit', ...SHAPE[4], n: s.n, sid: s.id, mode: kit[1], v: kit[1] === 'g' ? .04 : .03, p: 1, neg: kit[1] === 'b', d: kit[1] === 'g' ? 'yeteneğinin etkisi' : 'yeteneğinin bekleme süresi' }; }
    const s = key[2] && skill(c, key[2]); return { t: 'key', ...SHAPE[5], n: key[0], k: key[1], sid: s && s.id, d: KEY[key[1]](s && s.n) };
  }
  // Savaşın okuduğu toplamlar: st (stat toplamları), pow / cd (yetenek çarpanları), key (açık mühürler)
  function sum(c, a) {
    a = get(a); const o = { st: {}, pow: {}, cd: {}, key: {} };
    for (const k in STAT) o.st[k] = 0;
    if (T[c]) a.forEach((v, i) => { if (!v) return; const n = node(c, i);
      if (n.t === 'stat') o.st[n.k] += v * n.v; else if (n.t === 'kit') (n.mode === 'g' ? o.pow : o.cd)[n.sid] = v * n.v; else o.key[n.k] = n.sid || 1; });
    if (o.key.hizli) o.cd[o.key.hizli] = 1 - (1 - (o.cd[o.key.hizli] || 0)) * .75;
    return o;
  }
  // Önerilen dağıtım: ana kol ile savunma kolu birlikte; eldeki dağıtımı bozmadan boş puanı harcar
  function auto(c, a, lv) {
    if (!T[c]) return get(a).slice(); // ağacı henüz olmayan karakter
    a = get(a).slice(); const m = 0, d = T[c].def * 6;
    const seq = [[m, 10], [d, 10], [m + 1, 10], [m + 2, 10], [m + 3, 5], [m + 5, 1], [d + 1, 10], [d + 2, 10], [m + 3, 10], [m + 4, 5], [d + 3, 5], [d + 5, 1], [d + 3, 10], [d + 4, 5]];
    for (const [i, n] of seq) while (a[i] < n && canAdd(a, lv, i)) a[i]++;
    for (let i = 0; i < 18; i++) while (canAdd(a, lv, i)) a[i]++;
    return a;
  }
  const resetCost = (lv, used) => used ? 100 * lv : 0; // karakter başına ilk sıfırlama bedava
  return { VER, PER_LV, SHAPE, STAT, T, node, sum, auto, get, empty, total, spent, branch, free, open, canAdd, canSub, valid, resetCost, skId };
})();
