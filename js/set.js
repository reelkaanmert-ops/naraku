// Ekipman setleri: veri ve hesap (plan §6d). index.html'de data.js'ten sonra, meta.js'ten önce yüklenir.
// Parçanın seti tasarımından gelir (it.d), kayıtta yeni alan yoktur; eski parçalar kendiliğinden sete girer.
window.SETS = (() => {
  // v2 / v4: sıradan, nadir, epik, efsanevi değerleri. Her değer bir öncekinin en az 1,45 katıdır:
  // +0 üst nadirlik, +9 alt nadirlikten hiçbir zaman zayıf olmaz.
  const LIST = [
    { id: 'kizil', n: 'Kızıl Yemin', c: '#d2473f', d: 0,
      v2: [.015, .025, .04, .06], k2: 'hasar', t2: v => `+%${v} hasar`,
      v4: [.05, .08, .12, .18], k4: 'patla', n4: 'Kan Patlaması', t4: v => `Kesilen canavar %${v} şansla patlar, çevresindekilere hasarının yarısını verir` },
    { id: 'ay', n: 'Ay Muhafızı', c: '#7fb0d8', d: 1,
      v2: [.02, .03, .05, .08], k2: 'can', t2: v => `+%${v} can`,
      v4: [.05, .08, .12, .18], k4: 'ay', n4: 'Ay Işığı', t4: v => `Dalgada bir kez, can %30 altına inince %${v} can dolar ve yakındaki canavarlar itilir` },
  ];
  const plus = it => it.p || 0;
  const ofItem = it => LIST.find(s => s.d === (it.d || 0));
  const val = (tab, it) => tab[it.r] * (1 + .05 * plus(it));
  // worn: takılı parçalar (en çok 4). Etkinin gücünü, onu açan en zayıf parça belirler:
  // 2 parça etkisi setin en güçlü ikinci parçasına, 4 parça etkisi en zayıf parçasına bakar.
  function state(worn) {
    return LIST.map(s => {
      const its = worn.filter(it => it && ofItem(it) === s).sort((a, b) => b.r - a.r || plus(b) - plus(a));
      return { s, n: its.length, by2: its[1], by4: its[3], v2: its[1] ? val(s.v2, its[1]) : 0, v4: its[3] ? val(s.v4, its[3]) : 0 };
    });
  }
  // gearBonus() sonucuna eklenir: hasar ve can doğrudan, 4 parça etkileri g.patla / g.ay olarak.
  function addTo(g, worn) {
    for (const x of state(worn)) { if (x.v2) g[x.s.k2] += x.v2; if (x.v4) g[x.s.k4] = x.v4; }
    return g;
  }
  return { LIST, ofItem, state, addTo };
})();
