// Yetenek ağacı simgeleri, 16×16, zeminsiz. gorsel.js'ten sonra yüklenir.
// GORSEL8.agac(ad, acik): özellik ve mühür simgeleri burada çizilir; yetenek düğümleri kartındaki resmin aynısını kullanır, zemini alınır. acik = false ise gri.
(() => {
  const A = PARCA, { buf, on, outline, put, ID, px, rect, cevir } = PX, { P, D, E, H, yer, boy } = A, S = A.R, TAU = Math.PI * 2;
  const c = (s, f, a = 0) => () => yer(8, 8, 1, a, () => boy(s, f));
  const C = {
    silah: c(.3, () => A.kilic(), 45), can: c(.34, () => A.kalp()), kalp: () => { c(.34, () => A.kalp(['f', 'e', 'R']))(); D(7, 5, 2, 6, 'w'); D(5, 7, 6, 2, 'w'); },
    hizli: () => { c(.27, () => A.kilic(), 45)(); for (const [x, y, w] of [[1, 9, 4], [0, 12, 5], [3, 14, 4]]) rect(x, y, w, 1, 'T'); }, ayak: c(.34, () => A.bot()), zirh: c(.31, () => A.kalkan('6', '5', 'w', 'g')),
    hedef: () => { H(8, 8, 6.6, .74, 'e'); E(8, 8, 2, 2, 'q'); for (const [x, y, w, h] of [[7, 0, 2, 4], [7, 12, 2, 4], [0, 7, 4, 2], [12, 7, 4, 2]]) rect(x, y, w, h, 'w'); }, yildiz: c(.36, () => A.yildiz()),
    menzil: () => { S([[2, 14], [13, 3]], 1.6, 'y', 1); P([[15, 1], [14, 7], [9, 2]], 'w'); for (const [x, y] of [[1, 9], [1, 6], [7, 14], [10, 14]]) rect(x, y, 2, 1, 'T'); rect(1, 13, 3, 2, 'e'); },
    saat: () => { E(8, 8, 7, 7, (x, y, a, b) => Math.hypot(a, b) > .78 ? (a + b < 0 ? 'q' : 'o') : 'w'); rect(7, 4, 1, 5, 'k'); rect(8, 8, 4, 1, 'e'); }, kurukafa: c(.36, () => A.kafa()), damla: c(.36, () => A.damla()), ates: c(.34, () => A.alev()), miknatis: c(.33, () => A.miknatis()), kitap: c(.33, () => A.kitap(['w', 'v', 'P'])),
    diken: c(.34, () => { E(0, 0, 11, 11, ['L', 'l', 'C']); for (let i = 0; i < 8; i++) yer(0, 0, 1, i * 45, () => P([[-3.4, -9], [0, -21], [3.4, -9]], i > 2 && i < 6 ? 'l' : 'L')); }),
grup: () => { for (const [x, y, r] of [[3.5, 5, 'gSs'], [12.5, 5, 'gSs'], [8, 7, 'wbB']]) A.K(() => { E(x, y, 2.6, 2.6, [r[0], r[1]]); P([[x - 3, y + 8], [x - 2.4, y + 3.4], [x + 2.4, y + 3.4], [x + 3, y + 8]], u => u < x ? r[1] : r[2]); }); },
    ruzgar: () => { S([[1, 6], [9, 6], [12, 4], [10, 1.6], [8, 3]], 1.6, 'w'); S([[2, 9], [13, 9], [15, 11], [13, 13.4], [11, 12]], 1.6, 'T'); S([[1, 12], [7, 12], [8, 14]], 1.4, 'u'); },
    kalkik: () => { c(.29, () => A.yumruk())(); }, catlak: () => { c(.34, () => A.kalp())(); S([[9, 2], [7, 6], [10, 8], [7, 14]], 1.8, 'k', 1); }, uzak: () => { E(8, 8, 7, 5, (x, y, a, b) => 'w'); E(8, 8, 3.4, 3.6, 'u'); E(8, 8, 1.6, 1.8, 'k'); px(7, 6, 'w'); rect(7, 0, 2, 2, 'y'); rect(7, 14, 2, 2, 'y'); },
    infaz: c(.33, () => { A.balta(); }, 20), kesinKrit: () => { c(.36, () => A.yildiz(['q', 'y', 'o'], 8, .5))(); rect(7, 4, 2, 5, 'e'); rect(7, 10, 2, 2, 'e'); }, diri: () => { D(6, 6, 4, 10, x => x < 7 ? 'q' : 'y'); D(2, 8, 12, 3, (x, y) => y < 9 ? 'q' : 'y'); H(8, 4, 4, .45, (d, t, a) => a < 0 ? 'q' : 'y'); },
    nefes: () => { c(.3, () => A.kalkan('a', '9', 'w', 'g'))(); rect(7, 4, 2, 7, 'w'); rect(5, 6, 6, 2, 'w'); }, kalkan_k: () => { H(8, 8, 7, .74, (d, t, a, b) => a + b < 0 ? 'w' : 'T'); yer(8, 8, 1, 0, () => boy(.19, () => A.kalkan())); }, atesleme: () => { c(.3, () => A.alev())(); c(.24, () => A.kilic('wwGG'), 0)(); },
    kilit: () => { H(8, 6, 4.6, .55, 'G', 180, 360); D(3.4, 6, 2, 3, 'G'); D(10.6, 6, 2, 3, 'g'); D(2, 8, 12, 7, (x, y) => x < 3 || y < 9 ? 'q' : x > 12 ? 'o' : 'y'); D(7, 10, 2, 3, 'k'); },
  };
  const gri = cevir('ndsSSggG'), DP = {};
  // yetenek resminin zeminini kenardan başlayarak siler
  const zeminsiz = b => { const o = buf(16, 16); o.d.set(b.d); const say = {}; for (let i = 0; i < 16; i++) for (const q of [i, 240 + i, i * 16, i * 16 + 15]) if (b.d[q] !== ID.k) say[b.d[q]] = (say[b.d[q]] || 0) + 1; const z = +Object.keys(say).sort((m, n) => say[n] - say[m])[0], L = []; for (let i = 0; i < 16; i++) L.push(i, 240 + i, i * 16, i * 16 + 15); while (L.length) { const q = L.pop(); if (o.d[q] !== z) continue; o.d[q] = 0; const x = q & 15; if (x) L.push(q - 1); if (x < 15) L.push(q + 1); if (q > 15) L.push(q - 16); if (q < 240) L.push(q + 16); } return o; };
  GORSEL8.agac = (ad, acik = true) => DP[ad + acik] ||= !acik ? gri(GORSEL8.agac(ad)) : C[ad] ? on(buf(16, 16), () => A.K(C[ad])) : GORSEL8.yetenekK[ad] ? zeminsiz(GORSEL8.yetenekK[ad]) : GORSEL8.agac('kilit');
  GORSEL8.agacAdlari = Object.keys(C);
})();
