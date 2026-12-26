// 8 bit menü simgeleri ve mod resimleri. PX tamponları; px.js'ten sonra yüklenir. İlk satırdakiler onaylanan örnekten (sanat/8bit/art.js).
window.IKON8 = (() => {
  const { map, outline, buf, on, rect, px, poly, bay } = PX, O = s => outline(map(s)), A = {};
  A.mesale = [0, 1, 2].map(i => O([`
.....y......
....yy......
..f.yqy.....
...yqqyf....
..fyqwqyf...
..fyqwqyf...
...fyqqyf...`, `
......y.....
.....yy..f..
....yqy.....
...fyqqy....
..fyqwqyf...
..fyqwqqyf..
...fyqqyf...`, `
....f.......
.....y......
....yyy.f...
...yyqqy....
..fyqqwqf...
..fyqwqyf...
...fyqqyf...`][i] + `
..YyyyyyyY..
..MYYYYYYM..
...mMoMMm...
....MoMm....
....MoMm....
....MoMm....
....MoMm....
....YyYY....
....MoMm....
....MoMm....
.....Mm.....
.....mm.....`));

  /* ---- menü simgeleri 16x16 ---- */
  A.sMarket = O(`
.wRRwwRRwwRRww..
wwRRwwRRwwRRwwb.
wwRRwwRRwwRRwwb.
bbrrbbrrbbrrbbB.
.k.kk.kk.kk.k...
.M............M.
.M..yy..TT....M.
.M.yqyy.TwT.e.M.
.MooooooooooooM.
.MMMMMMMMMMMMMM.
.Mm.M.mM.m.MmmM.
.MmmMmmMmmmMmmM.
.MmmMmmMmmmMmmM.
.MMMMMMMMMMMMMM.`);
  A.sPet = O(`
.G...........G..
.GG.........GG..
.GSG..ggg..GSG..
.GSSGggggggSSG..
.gGGggggggggGg..
..gggSgggSggg...
..ggySgggSygg...
..Sggy.g.yggS...
...SggGwGggS....
....SGwwwGS.....
....GwkkkwG.....
.....wwkww......
.....GwRwG......
......GGG.......`);
  A.sSavas = O(`
wG............Gw
wGG..........GGw
.GwG........GwG.
..GwG......GwG..
...GwG....GwG...
....GwG..GwG....
.....GwGGwG.....
......GwwG......
.....GwGGwG.....
.y..GwG..GwG..y.
.YyGwG....GwGyY.
..YyG......GyY..
..oYy......yYo..
.oM.Yy....yY.Mo.
oM............Mo
M..............M`);
  A.sGorev = O(`
..wwwwwwwwww....
.wbBwwwwwwwwb...
.wBBwwwwwwwwb...
..bbwBBBBBwwb...
...bwwwwwwwwb...
...bwBBBBBwwb...
...bwwwwwwwwb...
...bwBBBwwwwb...
...bwwwwwwwwb...
...bwwwwwRRwb...
...bwwwwReeRwww.
...bwwwwReRRbBBw
...wwwwwwRRbbBBw
....bbbbbbbbbbb.`);
  A.sKarakter = O(`
......GGgg......
....GwwGgggS....
...GwGGGggggS...
..GwGGGGgggggS..
..GwGGGGggggSS..
..GGGGGGgggggS..
..SkkkkkkkkkkS..
..SkkffkkffkkS..
..SSSkkkkkkSSS..
..GGgSSkkSSggS..
..GGgSkSSkSggS..
...GgSkSSkSgS...
...GgSkSSkSgS...
....GgSSSSgS....
.....GggggS.....`);
  A.sAltin = O(`
..yyyyy..
.yqqyyyY.
yqyyyyyoY
yqyYYyyoY
yyyYYyyoY
yyyYYyyoY
yyyyyyyoY
.yooooYY.
..YYYYY..`);
  A.sElmas = O(`
..eeeee..
.eqeeeRR.
eqeeeeRRr
eeeeeeRRr
.eeeeRRr.
..eeeRr..
...eRr...
....r....`);
  A.sAyar = O(`
.....GG.....
.GG.GwgG.GG.
.GwGGggGGgS.
..GwggggSS..
.GGgSkkSgGG.
GwggkkkkggSS
GgggkkkkgSSS
.GGgSkkSgSS.
..GgggggSS..
.GwgSggSSgS.
.GS.GgSS.SS.
.....SS.....`);
  A.yukari = O(`
...L...
..LLL..
.LLLLL.
LLLLLLL
..LLL..
..LLL..
..lll..`);
  A.yildiz = O(`
...y...
...q...
.yyqyy.
..yyy..
.yy.yy.
.y...y.`);

  /* ---- menüye özel küçük çizimler ---- */
  A.sandik = O(`
....yyyyyyyy....
..yyooooooooyy..
.yYoooooooooMYy.
.yMooooooooooMy.
.yoooooooooooMy.
yyyyyyyyyyyyyyyy
yYYYYYkkkkYYYYYY
kkkkkkkyykkkkkkk
yMMMMMyqyYMMMMMY
yMooooyykYooooMY
yMooooyYYYooooMY
yMMMMMMYYMMMMMMY
yMooooooooooooMY
yMMMMMMMMMMMMMMY
YYYYYYYYYYYYYYYY`);
  A.kilit = O(`
..yyy..
.y...Y.
.y...Y.
yyyyyyY
yoookoY
yookkoY
yoookoY
YYYYYYY`);
  A.kart = O(`
yyyyyyy
yoooooY
yooqooY
yoqqqoY
yooqooY
yoqoqoY
yoooooY
yYYYYYY`);
  A.artis = O(`
...LLLL
....LLL
.L.LLLL
LLLLL.L
.LLL...
..L....`);
  A.ok = O(`
...q...
..qyq..
.qyyyq.
qyyyyyq
..yyy..
..yyy..`);
  A.onay = O(`
......L
.....LL
L...LL.
LL.LL..
.LLL...
..L....`);
  A.ara = O(`
ww..ww
ww..ww
ww..ww
ww..ww
ww..ww
ww..ww
bb..bb
bb..bb`);
  A.solOk = map(`
...y
..yy
.yyy
yyyy
.YYY
..YY
...Y`);
  A.sagOk = map(`
y...
yy..
yyy.
yyyy
YYY.
YY..
Y...`);
  A.yildizB = O(`
......q......
......q......
.....qqy.....
.....qyy.....
....qqyyy....
qqqqqyyyyyyyo
.qqyyyyyyyyo.
..qyyyyyyyo..
...yyyyyyo...
...yyyyyyo...
..qyyyoyyyo..
..yyyo.oyyo..
.yyo.....oyo.
.yo.......oo.`);
  A.modSavas = on(buf(50, 38), () => {
    rect(0, 0, 50, 38, 'n'); for (let y = 0; y < 38; y++) for (let x = 0; x < 50; x++) if (Math.hypot(x - 25, (y - 22)) + bay(x, y) * 5 < 17) px(x, y, y > 24 ? 'f' : 'e');
    katman2(50, 38, () => { for (let a = 0; a < 7; a++) { const t = Math.PI + a * Math.PI / 6, x = 25 + Math.cos(t) * 19, y = 21 + Math.sin(t) * 16; rect(x - 4, y - 3, 8, 7, 'S'); rect(x - 4, y - 3, 8, 1, 'G'); rect(x - 4, y - 2, 1, 6, 'g'); } for (const x of [2, 40]) for (const y of [23, 31]) { rect(x, y, 8, 7, 'S'); rect(x, y, 8, 1, 'G'); rect(x, y + 1, 1, 6, 'g'); } });
    PX.put(A.sSavas, 16, 14);
  });
  A.modKabus = on(buf(50, 38), () => {
    rect(0, 0, 50, 38, 'k'); for (let y = 0; y < 38; y++) for (let x = 0; x < 50; x++) if (Math.hypot(x - 25, (y - 20) * 1.2) + bay(x, y) * 5 < 20) px(x, y, 'r');
    katman2(50, 38, () => { for (const s of [0, 1]) { const X = x => s ? 49 - x : x; poly([[17, 18], [9, 16], [5, 9], [7, 1], [10, 7], [15, 11], [20, 12]].map(([a, b]) => [X(a) + (s ? 1 : 0), b]), (x, y) => y < 8 ? 'w' : y < 13 ? 'b' : 'B'); }
      poly([[17, 12], [33, 12], [36, 20], [33, 27], [30, 29], [30, 35], [20, 35], [20, 29], [17, 27], [14, 20]], (x, y) => x > 31 ? 'B' : x > 27 && y > 14 ? 'b' : 'w');
      poly([[16, 19], [23, 22], [22, 26], [18, 25]], 'k'); poly([[34, 19], [27, 22], [28, 26], [32, 25]], 'k'); rect(19, 22, 2, 2, 'e'); rect(29, 22, 2, 2, 'e'); poly([[25, 25], [27, 29], [23, 29]], 'k'); for (const x of [21, 23, 25, 27]) rect(x + 1, 31, 1, 4, 'k'); });
  });
  A.modOrtak = on(buf(50, 38), () => {
    rect(0, 0, 50, 38, 'n'); for (let y = 0; y < 38; y++) for (let x = 0; x < 50; x++) if (Math.hypot(x - 25, y - 20) + bay(x, y) * 5 < 19) px(x, y, 'd');
    katman2(50, 38, () => { poly([[14, 4], [22, 12], [23, 26], [27, 38], [1, 38], [5, 26], [6, 12]], (x) => x > 18 ? 'c' : x < 9 ? 'l' : 'C'); poly([[14, 11], [19, 17], [18, 25], [14, 28], [10, 25], [9, 17]], 'k'); rect(11, 19, 2, 1, 'L'); rect(16, 19, 2, 1, 'L'); });
    katman2(50, 38, () => { poly([[27, 38], [27, 30], [34, 28], [42, 28], [49, 31], [49, 38]], (x, y) => y < 31 ? 'g' : 'S'); PX.put(map(`
......GGgg......
....GwwGgggS....
...GwGGGggggS...
..GwGGGGgggggS..
..GwGGGGggggSS..
..GGGGGGgggggS..
..SkkkkkkkkkkS..
..SkkffkkffkkS..
..SSSkkkkkkSSS..
..GGgSSkkSSggS..
..GGgSkSSkSggS..
...GgSkSSkSgS...
...GgSkSSkSgS...
....GgSSSSgS....
.....GggggS.....`), 30, 12); });
  });
  function katman2(w, h, f) { PX.put(outline(on(buf(w, h), f)), -1, -1); }
  // set işaretleri, 8×8
  const kucuk = (R, L) => PX.on(PX.buf(8, 8), () => R.forEach((r, y) => [...r].forEach((k, x) => k !== '.' && PX.px(x, y, L[k] || k))));
  A.set_kizil = kucuk(['...e....', '...ee...', '..eee...', '..eeRe..', '.eqeRRe.', '.eeeRRe.', '.eeRRRe.', '..eeee..'], {});
  A.set_ay = kucuk(['..TTT...', '.Tww....', 'TwT.....', 'TwT.....', 'TTw.....', 'uTTw..T.', '.uTTTTu.', '..uuu...'], {});
  return A;
})();
