// Ninja esintili sekiz karakterin savaş görüntüsü, 8 bit. efekt8b.js ve heroes3.js'ten SONRA, game.js'ten ÖNCE yüklenir.
// Yalnız çizer: heroes3.js'in st listelerini (mühür, buz yolu, balık, toz...) ve 'n3' savaş kayıtlarını okur. Renkler karakterin dört güç tonu: ad + 0..3.
(() => {
  const E = EFEKT8, A = PARCA, { ID, buf, on, outline, map } = PX, { X, Y, bas, don, tek, isik, elips, cember, cizgi, cok, pix, kap, simsek, cak, rn, out, kare, sik, puruz, TEMEL } = E, TAU = Math.PI * 2, { sin, cos, floor: F, round: R, abs: ab, max: mx, min: mn, hypot, atan2, PI } = Math;
  const k_ = v => v * E.K, IDS = new Set(D.HEROES8); let G = '';
  const g = i => G + i, T = i => ID[G + i];

  /* ---- resimler ---- */
  const BALIK = (() => { let b; return () => b || (b = (() => {
    const { poly, rect, ell, line, put, px } = PX, t = i => 'tomar' + i, govde = on(buf(62, 40), () => { poly([[4, 40], [3, 27], [9, 14], [21, 5], [35, 3], [48, 9], [57, 20], [58, 27], [47, 29], [38, 25], [30, 27], [25, 40]], (x, y) => { const d = y - 3 - ((x - 34) / 9) ** 2; return x + y > 74 || (x > 36 && y > 20) ? 'b' : d < 4 ? t(2) : d < 11 ? t(1) : t(0); }); poly([[24, 6], [18, 0], [32, 1], [36, 5]], t(2)); poly([[17, 22], [8, 24], [12, 31], [20, 29]], t(1)); for (const [x, y] of [[14, 16], [20, 11], [26, 9], [18, 19], [12, 24], [24, 15]]) px(x, y, t(0)); });
    return on(buf(68, 46), () => { put(outline(govde), 0, 4); poly([[40, 28], [59, 25], [56, 33], [46, 36], [38, 33]], 'k'); for (let i = 0; i < 5; i++) poly([[40 + i * 4, 28 - (i >> 1)], [43 + i * 4, 28 - (i >> 1)], [42 + i * 4, 32 - (i >> 1)]], 'w'); ell(44, 17, 2.6, 2.6, 'y'); rect(44, 16, 2, 2, 'k'); line(54, 23, 62, 18, t(2)); line(62, 18, 64, 11, t(2)); line(52, 34, 60, 39, t(1)); line(60, 39, 65, 37, t(1)); });
  })()); })();
  const yuz = () => tek('n3yuz', () => outline(on(buf(11, 6), () => { PX.poly([[0, 6], [2, 3], [5, 0], [6, 0], [7, 3], [10, 6]], (x, y) => x < 5 ? 'tomar2' : x < 7 ? 'tomar1' : 'tomar0'); })));
  const parca = (ad, w, h, f) => tek('n3' + ad, () => outline(on(buf(w, h), f)));
  const kagit = () => parca('kagit', 5, 8, () => { PX.rect(0, 0, 5, 8, 'w'); PX.rect(4, 0, 1, 8, 'b'); PX.rect(2, 1, 1, 6, 'muhur1'); PX.rect(1, 3, 3, 1, 'muhur1'); });
  const yum = () => parca('yum', 7, 6, () => { PX.poly([[1, 0], [6, 0], [7, 3], [6, 6], [1, 6], [0, 3]], (x, y) => y < 2 ? 'sekizkol3' : y < 4 ? 'sekizkol2' : 'sekizkol1'); PX.rect(5, 2, 1, 1, 'sekizkol0'); PX.rect(5, 4, 1, 1, 'sekizkol0'); });
  const sark = () => parca('sark', 7, 17, () => PX.poly([[0, 0], [7, 0], [4, 17], [3, 17]], (x, y) => x < 2.5 ? 'kiragi3' : x < 4.5 ? 'kiragi2' : 'kiragi1'));
  const dev = () => tek('n3dev', () => outline(on(buf(44, 50), () => { A.yer(22, 23, 1.05, 180, () => A.el(['sekizkol3', 'sekizkol2', 'sekizkol1'])); })));
  const yildiz = (a, k) => { const b = mn(9, R(k * 5)), i = ((F(a / (TAU / 4) * 8) % 8) + 8) % 8; return tek('n3y' + b + i, () => { const r = 9 * b / 5, w = R(r) * 2 + 3, o = outline(on(buf(w, w), () => { for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const u = x - w / 2 + .5, v = y - w / 2 + .5, q = hypot(u, v); if (q > r) continue; let z = atan2(v, u) - i * TAU / 32 + q * .05; z = ((z % (TAU / 4)) + TAU / 4) % (TAU / 4); const t = q / r, e = 1.2 * (1 - t) + .1; if (q < r * .28 || z < e) PX.px(x, y, q < r * .13 ? 'k' : q < r * .28 ? 'firdondu2' : z < e * .4 ? 'w' : z < e * .75 ? 'G' : 'g'); } })); o.ax = o.ay = o.w >> 1; return o; }); };
  const baskafa = () => parca('ejd', 17, 14, () => { PX.poly([[0, 13], [1, 5], [5, 2], [10, 2], [17, 6], [17, 9], [11, 9], [9, 12], [5, 14]], (x, y) => y < 5 ? 'nefes3' : y < 8 ? 'nefes2' : 'nefes1'); PX.poly([[3, 3], [0, 0], [6, 2]], 'nefes3'); PX.rect(9, 5, 2, 1, 'k'); PX.rect(12, 9, 1, 2, 'w'); PX.rect(15, 9, 1, 2, 'w'); });
  // sureti renk numarasıyla boya: figürün tonlarını dumana çevirir
  const HAY = new Map(), hayalet = (b, i, ad) => { let m = HAY.get(b); if (!m) HAY.set(b, m = {}); return m[ad + i] || (m[ad + i] = Object.assign(PX.cevir([[ad + 0, ad + 0, ad + 1, ad + 1, ad + 2, ad + 3], [ad + 0, ad + 0, ad + 0, ad + 1, ad + 1, ad + 2]][i])(b), { ax: b.ax, ay: b.ay })); };
  const fig = (b, x, y, f, q = 1) => bas(b, x, y, { f: f < 0, q, ax: b.ax, ay: b.ay });
  const halk = (x, y, r, w, c, k = 0, q = 1) => { if (r > 1) cember(x, y, r, r * .7, w, c, k > .5 ? a => ((a * 7 + 9 * sin(a * 3)) % 2 + 2) % 2 > (k - .5) * 3.4 : 0, q); };
  const sac = (x, y, k, n, r, c, up = 8) => { for (let i = 0; i < n; i++) { const a = (i + rn(i + x)) / n * TAU, q = r * out(k) * (.55 + .45 * rn(i * 3 + y)); if (k > .65 + .35 * rn(i)) continue; const X_ = R(x + cos(a) * q), Y_ = R(y + sin(a) * q * .7 - sin(k * PI) * up * (.5 + rn(i * 7))); pix(X_, Y_, ID[c[i % c.length]]); if (k < .4) pix(X_ + 1, Y_, ID[c[i % c.length]]); } };
  const kesikCizgi = (a, b, c, t, dolu) => { const n = hypot(b[0] - a[0], b[1] - a[1]) | 0; for (let i = 0; i <= n; i++) if (dolu ? (i + F(t * 20)) % 6 < 5 : (i + F(t * 10)) % 6 < 2) { const x = R(a[0] + (b[0] - a[0]) * i / (n || 1)), y = R(a[1] + (b[1] - a[1]) * i / (n || 1)); pix(x, y, ID[c]); } };

  /* ---- anlık efektler: f savaş kaydı, k 0..1, ekran pikseli ---- */
  const FX = {
    damga(f, k, x, y) { halk(x, y, 4 + 5 * out(k), 2, g(2), k); if (k < .7) { halk(x, y, 3, 1, g(3)); cizgi(x - 2, y - 1, x + 2, y + 1, 1, g(3)); } sac(x, y, k, 5, 9, [g(2), g(1)], 4); },
    patla(f, k, x, y) { const r = k_(f.r); if (k < .15) elips(x, y - 3, r * .6, r * .5, 'w'); isik(x, y, r, r * .7, g(1), 1 - k); elips(x, y, r * out(k), r * .7 * out(k), (dx, dy, v) => { const D_ = Math.sqrt(v), n = .86 + .14 * puruz(atan2(dy, dx), f.x); return D_ > n || D_ < k * 1.1 - .1 ? 0 : D_ > n - .16 ? g(1) : D_ > k * .8 + .2 ? g(2) : g(3); }, 1.7 * (1 - k)); sac(x, y, k, 9, r * 1.15, [g(3), g(2), 'y'], 9); },
    dalga(f, k, x, y) { const r = k_(f.r) * out(k); halk(x, y, r, 2, g(2), k); halk(x, y, r, 1, g(3), k); halk(x, y, r * .75, 1, g(1), k); },
    alev(f, k, x, y, player) {
      // Ağız hareketi sadece kaynağı taşır. Uç her zaman saldırının ilk hedefinde kalır.
      const L=k_(f.r), ca=cos(f.a), sa=sin(f.a), side=f.dragon || 0;
      const mouthX=X(player.x)+(side?side*13:0)+(ca<0?-1:1)*(side?6:5);
      const mouthY=Y(player.y)-(side?21:25);
      const head=out(sik(k/.38)), tail=sik((k-.45)/.55), heat=1-tail;
      const width=sin(mn(f.half,1.3))*L, phase=k*15;
      const lanes=5+2*mn(3,f.kd);
      // Eksen boyunca uzayan, sonra kaynaktan kopup dağılan alev dilleri.
      for(let layer=0;layer<3;layer++) {
        for(let i=0;i<lanes;i++) {
          const v=2*i/(lanes-1)-1, edge=ab(v);
          if(layer===2 && edge>.52) continue;
          const angle=f.a+v*f.half*.88, reach=L*(.89+.11*sin(phase*(.62+rn(i)*.4)+i*4));
          const dx=x+cos(angle)*reach-mouthX, dy=y+sin(angle)*reach-9-mouthY;
          const end=head*(1-.06*layer-.09*edge+.045*sin(phase*.73+i*3));
          const begin=tail*(1+.13*layer)+.015*edge;
          const color=layer===0?(edge>.85?'nefes0':'nefes1'):layer===1?'nefes2':edge<.15?'q':'nefes3';
          for(let u=begin;u<end;u+=.036) {
            const flutter=u*((2+f.kd*.6)*sin(12*u-phase+i*.77)+2*sin(19*u-phase*1.4+i*3));
            const tip=sik((end-u)*6), neck=1.45+width*u/lanes*1.58;
            const radius=neck*tip*(1-layer*.27)*(.84+.17*sin(19*u-phase+i))*heat;
            const cx=mouthX+dx*u-sa*flutter;
            const cy=mouthY+dy*u+ca*flutter-4*u*u-6*tail;
            elips(cx,cy,radius,radius*.9,color,layer===0 ? .78 : 1);
          }
        }
      }
      // Parlayan kıvılcımlar ana akış dağıldıktan sonra da yükselir.
      for(let j=0;j<12+4*f.kd;j++) {
        const age=(k-rn(j+51)*.35)/.65;
        if(age<0 || age>1) continue;
        const a=f.a+(rn(j+17)-.5)*2*f.half, r=L*(.25+rn(j+4)*.75)*out(age);
        const sx=x+cos(a)*r, sy=y-17+sin(a)*r-age*age*10;
        cizgi(sx,sy,sx+ca*2*(1-age),sy+sa*2*(1-age)-age,1,age<.45?'q':age<.8?'nefes2':'nefes1');
      }
    },
    top(f, k, x, y) { const x2 = X(f.x2), y2 = Y(f.y2), px = x + (x2 - x) * k, py = y + (y2 - y) * k - (y2 > y + 40 ? 0 : sin(k * PI) * 14), a = atan2(y2 - y, x2 - x); for (let i = 5; i >= 0; i--) elips(px - cos(a) * i * 2.4, py - sin(a) * i * 2.4, 4.6 - i * .6, 4.2 - i * .6, i < 1 ? 'nefes3' : i < 3 ? 'nefes2' : 'nefes1'); elips(px, py, 2, 2, 'w'); },
    kesik(f, k, x, y) { const r = k_(f.r), q = .22 + .78 * out(k); E.savur(x, y - 6, r, f.a, 1.25, k, f.s ? [g(3), g(2), g(1), g(0)] : ['w', g(3), g(2), g(1)], .5); },
    yara(f, k, x, y) { for (const s of [-1, 1]) cizgi(x - 6 * out(k), y - 7 - 5 * s * out(k), x + 6 * out(k), y - 7 + 5 * s * out(k), k < .5 ? 2 : 1, k < .4 ? 'w' : g(2)); },
    duman(f, k, x, y) { const r = k_(f.r); for (let i = 0; i < 9; i++) { const a = i * 2.4 + f.x, d = r * out(k) * (.35 + .6 * rn(i)), b = (2 + r * .28) * (1 - k * .7); elips(x + cos(a) * d, y - 5 + sin(a) * d * .7 - k * 7 * rn(i + 2), b, b * .85, (dx, dy) => dx + dy < -b * .5 ? g(2) : dx + dy < b * .4 ? g(1) : g(0), 1.6 * (1 - k)); } },
    yakala(f, k, x, y) { halk(x, y - 5, 4 + k_(f.r) * (1 - k), 1, g(3), 0); halk(x, y, 4 + k_(f.r) * out(k), 2, g(2), k); sac(x, y - 6, k, 6, 13, ['w', g(3)], 9); },
    ruzgar(f, k, x, y) { const r = k_(f.r); for (let q = 0; q < 3; q++) for (let i = 0; i < 26; i++) { const a = q * TAU / 3 + i * .09 + k * 5, d = r * out(k) * (.55 + i * .017); kap(R(x + cos(a) * d), R(y - 3 + sin(a) * d * .7), i > 18 ? T(3) : i > 9 ? T(2) : T(1), 1.7 * (1 - k)); kap(R(x + cos(a) * d), R(y - 2 + sin(a) * d * .7), T(1), 1.4 * (1 - k)); } },
    dustu(f, k, x, y) { sac(x, y, k, 7, 9, ['G', 'g', '3'], 5); },
    serit(f, k, x, y) { const x2 = X(f.x2), y2 = Y(f.y2), L = hypot(x2 - x, y2 - y), a = atan2(y2 - y, x2 - x), u1 = L * out(sik(k * 2.2)), u0 = L * sik((k - .5) * 2), P = u => { const o = sin(u * .22 - f.t * 26) * 2.6 * sik(u / 12); return [x + cos(a) * u - sin(a) * o, y - 7 + sin(a) * u * .97 + cos(a) * o]; }; for (let u = u0; u < u1; u += .7) { const [p, q] = P(u); for (let j = -3; j <= 3; j++) pix(R(p - sin(a) * j), R(q + cos(a) * j), ID[ab(j) === 3 ? 'k' : ab(j) === 2 ? 'b' : j === 0 && (u | 0) % 7 < 4 ? 'tomar1' : 'w']); } },
    sicra(f, k, x, y) { const r = k_(f.r); halk(x, y, r * out(k), 2, g(2), k); halk(x, y, r * .8 * out(k), 1, g(1), k); sac(x, y, k, 18, r * 1.1, [g(2), g(1), g(3), 'k'], 17); },
    dalis(f, k, x, y) { halk(x, y - 6, 3 + 7 * out(k), 1, g(3), k); sac(x, y - 6, k, 6, 10, [g(3), g(2)], 6); },
    isir(f, k, x, y) { cak(x, y - 6, 6, [g(3), g(2)], k); },
    toz(f, k, x, y) { const r = k_(f.r); isik(x, y, r, r * .7, g(1), .9 * (1 - k)); halk(x, y, r * out(k), 2, g(2), k); sac(x, y, k, 16, r, [g(3), g(2), g(1)], 7); },
    cirp(f, k, x, y) { const r = k_(f.r) * out(k); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) for (let i = -10; i <= 10; i++) { const a = (s > 0 ? 0 : PI) + i * .1, d = r * (1 - q * .16) * (1 - ab(i) * .012); kap(R(x + cos(a) * d), R(y - 4 + sin(a) * d * .75), T(3 - q), 1.7 * (1 - k)); } sac(x, y, k, 14, r, [g(3), g(2)], 6); },
    yumruk(f, k, x, y) { const x2 = X(f.x2), y2 = Y(f.y2), q = k < .4 ? out(k / .4) : 1 - (k - .4) * .5, sx = x + (rn(f.x2) - .5) * 14, sy = y + (rn(f.y2) - .5) * 9, px = sx + (x2 - sx) * q, py = sy + (y2 - sy) * q; cizgi(sx, sy, px, py, 4.4, 'k'); cizgi(sx, sy, px, py, 2.6, g(1)); cizgi(sx, sy - 1, px, py - 1, 1, g(3)); bas(yum(), px, py + 3, { f: x2 < sx }); if (k > .3) cak(x2, y2, 6, ['w', g(2)], (k - .3) / .7); },
    sarsinti(f, k, x, y) { const r = k_(f.r); isik(x, y, r, r * .7, g(1), 1 - k); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + rn(i) * .4, d = r * out(sik(k * 1.8)), u = a + .16; for (const [w, c] of [[3, 'k'], [1, k < .4 ? g(3) : g(1)]]) { cizgi(x + cos(a) * 5, y + sin(a) * 4, x + cos(u) * d * .55, y + sin(u) * d * .4, w, c, 1.8 * (1 - k)); cizgi(x + cos(u) * d * .55, y + sin(u) * d * .4, x + cos(a) * d, y + sin(a) * d * .7, w, c, 1.8 * (1 - k)); } } halk(x, y, r * out(k), 3, g(2), k); halk(x, y, r * out(k), 1, 'w', k); sac(x, y, k, 16, r, ['3', '2', g(3)], 13); },
    yon(f, k, x, y) { const r = k_(f.r); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, d = r * out(sik(k * 1.6)) * .88, u = x + cos(a) * d, v = y - 6 + sin(a) * d * .75; cizgi(x + cos(a) * d * .35, y - 6 + sin(a) * d * .26, u, v, 3.6, 'k', 1.8 * (1 - k)); cizgi(x + cos(a) * d * .35, y - 6 + sin(a) * d * .26, u, v, 2, g(1), 1.8 * (1 - k)); if (k < .75) bas(yum(), u, v + 3, { f: cos(a) < 0 }); } },
    devel(f, k, x, y) { const r = k_(f.r), v = .55 / .95; if (k < v) { const q = k / v; halk(x, y, r * (1.25 - q * .25), 1, g(2)); elips(x, y, r * q * .8, r * q * .55, 'k', .5); bas(dev(), x, y + 6 - (1 - q ** 3) * 120, { ay: 50 }); } else { const q = (k - v) / (1 - v); halk(x, y, r * (.5 + .6 * out(q)), 3, g(2), q); halk(x, y, r * (.5 + .6 * out(q)), 1, 'w', q); sac(x, y, q, 16, r * 1.2, ['3', g(2), g(3)], 12); bas(dev(), x, y + 6, { ay: 50, q: q < .35 ? 1 : 1.5 * (1 - q) }); } },
    gokyum(f, k, x, y) { const q = sik(k * 2.1); if (k < .75) { const h = (1 - q) * 62; for (let j = 3; j < 14; j++) kap(x, R(y - 6 - h - j), T(j < 7 ? 2 : 1), 1 - j / 18); bas(yum(), x, y - h); } if (q >= 1) { halk(x, y, 3 + 11 * out((k - .47) / .53), 1, g(3), k); sac(x, y, (k - .47) / .53, 6, 13, [g(3), g(2)], 5); } },
    kirik(f, k, x, y) { const r = f.r ? k_(f.r) : 10; if (k < .2) cak(x, y - 5, 8, ['w', g(3)], k); sac(x, y - 3, k, f.r ? 14 : 9, r, ['w', g(3), g(2), g(1)], 9); if (f.r) halk(x, y, r * out(k), 1, g(3), k); },
    halka(f, k, x, y) { const r = k_(f.r); elips(x, y, r, r * .7, g(2), .8 * (1 - k)); halk(x, y, r * (1 + .15 * k), 2, 'w', k); },
    sarkit(f, k, x, y) { const v = .6; if (k < v) { const q = k / v; halk(x, y, 11 * (1.3 - q * .3), 1, g(2)); bas(sark(), x, y - (1 - q * q) * 90); } else { const q = (k - v) / (1 - v); halk(x, y, 4 + 10 * out(q), 1, 'w', q); sac(x, y, q, 9, 14, ['w', g(3), g(2)], 9); } },
  };

  /* ---- sürekli çizimler: alt = figürlerin altı, ust = üstü ---- */
  const muhurIsaret = (x, y, t, yas) => { const q = yas < .25 ? 1 + (1 - yas / .25) * .8 : 1; isik(x, y, 11, 8, g(1), .5); halk(x, y, 8 * q, 1, g(2)); cember(x, y, 6 * q, 4.2 * q, 1, g(1), a => ((a * 5 + t * 3) % 2 + 2) % 2 < 1.2); const P = [0, 1, 2].map(i => [x + cos(i * TAU / 3 - TAU / 4) * 4.4, y + sin(i * TAU / 3 - TAU / 4) * 3.2]); for (let i = 0; i < 3; i++) cizgi(...P[i], ...P[(i + 1) % 3], 1, g(3)); };
  const iceri = (P, x, y) => { let a = 0, b = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], s = (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); if (s >= 0) a++; if (s <= 0) b++; } return a === P.length || b === P.length; };
  const CIZ = {
    muhur: {
      alt(c, s, st, t, H) {
        const p = s.p, M = st.M.map(m => [X(m.x), Y(m.y)]); for (let i = 0; i + 1 < M.length; i++) kesikCizgi(M[i], M[i + 1], g(H.M('genis') ? 3 : 2), t, 1); if (M.length) kesikCizgi(M[M.length - 1], [X(p.x), Y(p.y)], g(1), t);
        if (M.length && M.length === (H.L('dort') ? 3 : 2)) kesikCizgi(M[0], [X(p.x), Y(p.y)], g(1), t);
        st.M.forEach((m, i) => { if (m.t > 1.5 || kare(t, 2, 8)) muhurIsaret(...M[i], t + i, m.y0); });
        for (const q of st.yak) { const P = q.M.map(m => [X(m.x), Y(m.y)]), v = q.t < q.g, k = v ? q.t / q.g : (q.t - q.g) / .4, x0 = mx(0, mn(...P.map(a => a[0]))), x1 = mn(c.gen - 1, mx(...P.map(a => a[0]))), y0 = mx(0, mn(...P.map(a => a[1]))), y1 = mn(c.yuk - 1, mx(...P.map(a => a[1])));
          const co = v ? T(1) : k < .25 ? ID.w : k < .5 ? T(3) : T(2), qu = v ? .15 + .4 * k : 1.3 * (1 - k); for (let y = y0; y <= y1; y++) { let a = -1, b = -1; for (let x = x0; x <= x1; x++) if (iceri(P, x, y)) { if (a < 0) a = x; b = x; } else if (a >= 0) break; if (a >= 0) for (let x = a; x <= b; x++) kap(x, y, co, qu); }
          P.forEach((a, i) => kesikCizgi(a, P[(i + 1) % P.length], v ? g(3) : g(2), t, 1)); if (v) P.forEach((a, i) => muhurIsaret(...a, t * 3 + i, 1)); }
      },
      ust(c, s, st, t, H) {
        for (const q of st.yak) if (q.t >= q.g) { const k = (q.t - q.g) / .4, h = R(20 * (1 - k)), P = q.M.map(m => [X(m.x), Y(m.y)]); P.forEach((a, i) => { const b = P[(i + 1) % P.length], n = mx(ab(a[0] - b[0]), ab(a[1] - b[1])) | 0; for (let j = 0; j <= n; j += 1) { const x = R(a[0] + (b[0] - a[0]) * j / (n || 1)), y = R(a[1] + (b[1] - a[1]) * j / (n || 1)); for (let z = 0; z < h; z++) kap(x, y - z, z < h * .3 ? T(3) : T(2), 1 - z / h); } }); }
        for (const e of H.A.targets()) { const x = X(e.x), y = Y(e.y); if (e.kagit) { bas(kagit(), x + 2, y - 4 + (e.isBoss ? -12 : 0)); if (kare(t, 2, 10)) pix(x + 5, y - 13, ID.y); } if (e.kilit > 0) { const r = mx(6, k_(e.r + 6)); cember(x, y - 3, r, r * .5, 1, g(3), a => ((a * 4 - t * 5) % 2 + 2) % 2 < 1.3); } }
        if (st.muska > 0) for (let i = 0; i < st.muska; i++) { const a = t * 1.6 + i * TAU / st.muska; bas(kagit(), X(s.p.x) + cos(a) * 13, Y(s.p.y) - 8 + sin(a) * 6); }
      },
    },
    nefes: {
      alt(c, s, st, t) {
        for (const z of st.kor) { const q = sik(z.t), r = k_(z.r), x = X(z.x), y = Y(z.y); elips(x, y, r, r * .7, (dx, dy, v) => v > .8 + .2 * sin(atan2(dy, dx) * 5 + z.x) ? 0 : (R(dx * 1.3 + dy * 2.1 + z.x) % 7 + 7) % 7 < 2 ? g(2) : g(0), .5 * q); if (rn(F(t * 5) + z.x) > .5) bas(E.B.al[kare(t + z.x, 3, 9)], x + (rn(z.y) - .5) * r, y + 1, { q }); }
        if (st.dol > 0 && !s.p.moving) { const x = X(s.p.x), y = Y(s.p.y), r = 10 + st.dol * 3; isik(x, y, r * 1.5, r, g(1), .3 + .12 * st.dol); halk(x, y, r, 1, g(2), 0); }
      },
      ust(c, s, st, t, H) {
        const p = s.p, n = H.L('derin') ? 4 : 3, d = F(st.dol), x0 = X(p.x) - F(n * 5 / 2), y0 = Y(p.y) - 34;
        if (st.dol > 0) { for (let i = 0; i < n; i++) { const x = x0 + i * 5; for (let a = -1; a < 4; a++) for (let b = -1; b < 4; b++) { const ic = a >= 0 && a < 3 && b >= 0 && b < 3; pix(x + a, y0 + b, ic ? i < d ? (a + b ? T(2) : T(3)) : i === d && b >= 3 - (st.dol - d) * 3 ? T(1) : ID.s : ID.k); } }
          for (let i = 0; i < 9; i++) { const a = i * 2.1 + t * 3, r = 15 * (1 - ((t * 1.6 + i * .17) % 1)); pix(R(X(p.x) + p.f * 3 + cos(a) * r), R(Y(p.y) - 25 + sin(a) * r), T(i & 1 ? 2 : 3)); } }
        if (st.bas_ > 0) for (let i = 0; i < (H.M('ejder') ? 2 : 1); i++) { const a = st.basA ? st.basA[i] : 0, x = X(p.x) + (i ? 13 : -13), y = Y(p.y) - 15 + R(sin(t * 5 + i) * 1.4); isik(x, y - 6, 12, 10, g(1), .8); for (let j = 0; j < 5; j++) bas(E.B.al[kare(t + j * .2, 3, 11)], x + (X(p.x) - x) * j / 6, y + 2 + j); bas(baskafa(), x, y, { f: cos(a) < 0 }); }
      },
    },
    suret: {
      alt(c, s, st, t) { for (const z of st.duman) { const q = sik(z.t), r = k_(58); elips(X(z.x), Y(z.y), r, r * .7, (dx, dy, v) => v > .75 + .25 * sin(atan2(dy, dx) * 4 + t) ? 0 : (dx + dy) % 5 < 2 ? g(1) : g(0), .5 * q); } },
      // figürlerle aynı sıraya girmesi gerekmez: suretler yarı saydam, savaşçının arkasında kalır
      suretler(c, s, st, t) { const Q = FIGUR8.kahraman.suret, ciz = (q, i) => { const L = q.at > 0 ? Q.saldir : Q.yuru, b = q.at > 0 ? L[mn(L.length-1, F((1-q.at)*L.length))] : q.yur === false ? Q.bekle[0] : L[kare(t + i * .3, L.length, 9)]; const x = X(q.x), y = Y(q.y); elips(x, y, 8, 2.6, 'k', .55); fig(hayalet(b, i > 0 ? 1 : 0, 'suret'), x, y, q.f, i > 1 ? .8 : 1); for (let j = 0; j < 4; j++) { const v = (t * 1.3 + j * .27 + i) % 1; pix(R(x + sin(j * 5 + i) * 6), R(y - 4 - v * 20), T(j & 1 ? 1 : 2)); } }; const C = st.C.map((q, i) => [q, i]).filter(([q]) => q.var).sort((a, b) => a[0].y - b[0].y); for (const [q, i] of C) ciz(q, i); if (st.gecit) for (const q of st.gecit.K) if (q.var) ciz(q, 0); },
      ust(c, s, st, t) { if (st.perde > 0) { const x = X(s.p.x), y = Y(s.p.y); for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + t * .8, r = 13 + 3 * sin(t * 3 + i); elips(x + cos(a) * r, y - 6 + sin(a) * r * .75, 4.5, 3.6, (dx, dy) => dx + dy < -1 ? g(2) : g(1), .7); } } },
    },
    firdondu: {
      alt(c, s, st, t, H) {
        for (const z of st.iz) { const x = X(z.x), y = Y(z.y), a = z.a; for (let i = 0; i < 7; i++) kap(R(x + cos(a + i * .3) * 5), R(y + sin(a + i * .3) * 3.6), T(i > 3 ? 2 : 1), z.t * 1.1); }
        for (const q of st.Y) { elips(X(q.x), Y(q.y + 14), 7 * H.X.boy(q), 3, 'k', .7); if (q.don && !q.yan && !q.geri) { const x = X(q.hx), y = Y(q.hy), r = k_(46 * (H.L('avuc') ? 1 + H.V('avuc') : 1)); isik(x, y, r, r * .7, g(1), .55); cember(x, y, r, r * .7, 1, g(3), a => ((a * 5 + t * 4) % 2 + 2) % 2 < 1.1); cember(x, y, 3 + 2 * kare(t, 2, 6), 2 + kare(t, 2, 6), 1, 'w'); } }
        if (st.bir) for (let i = 0; i < 5; i++) { const x = X(s.p.x) - 10 + i * 5, y = Y(s.p.y) + 5; for (let a = -1; a < 3; a++) for (let b = -1; b < 3; b++) pix(x + a, y + b, a >= 0 && a < 2 && b >= 0 && b < 2 ? i < st.bir ? T(a + b ? 2 : 3) : ID.s : ID.k); }
      },
      ust(c, s, st, t, H) { for (const q of st.Y) { const x = X(q.x), y = Y(q.y) - 2, b = H.X.boy(q); if (q.hor > 0) { const r = k_(130); for (let j = 0; j < 3; j++) for (let i = 0; i < 40; i++) { const v = i / 40, a = v * 5 + t * 9 + j * TAU / 3, d = r * v; kap(R(x + cos(a) * d), R(y + 6 + sin(a) * d * .7), T(v < .4 ? 3 : v < .7 ? 2 : 1), 1.2 - v * .5); } } for (let i = 0; i < 9; i++) { const a = st.a * .6 + i * .5, r = 12 * b; pix(R(x + cos(a) * r), R(y + sin(a) * r), T(i > 5 ? 3 : 2)); } bas(yildiz(st.a, b * (q.yan ? .85 : 1)), x, y); } },
    },
    tomar: {
      alt(c, s, st, t) {
        for (const z of st.leke) { const r = k_(z.r), q = sik(z.t); elips(X(z.x), Y(z.y), r, r * .7, (dx, dy, v) => { const D_ = Math.sqrt(v), n = .82 + .18 * puruz(atan2(dy, dx), z.x); return D_ > n ? 0 : D_ > n - .1 ? g(1) : (R(dx * .7 + dy + t * 2) % 9 + 9) % 9 < 1 ? g(1) : g(0); }, q); }
        if (st.yem) { const y = st.yem, x = X(y.x), v = Y(y.y), r = k_(y.r); halk(x, v, r * (1 - (t * .9) % 1), 1, g(2), 0, .6); cember(x, v, r, r * .7, 1, g(1), a => ((a * 8) % 2 + 2) % 2 < 1); bas(E.B.KURU, x, v - 1); elips(x, v - 4 + sin(t * 8), 3, 2.4, g(3)); }
        for (const b of st.B) { const x = X(b.x), y = Y(b.y), a = b.s > 0; elips(x, y, a ? 21 : 11, a ? 10 : 5.5, (dx, dy, v) => v > .7 ? g(0) : 'k', 1); halk(x, y, (a ? 22 : 12) + 2 * sin(t * 6), 1, g(2), 0, .8); if (b.cd < .5 && !a) halk(x, y, 26 * sik(b.cd * 2) + 9, 1, g(3)); }
        if (st.dev) { const G_ = st.dev, x = X(G_.x), y = Y(G_.y); for (let i = 0; i < 14; i++) { const u = x - G_.y0 * i * 10, w = 13 - i * .6; elips(u, y + 4, 9, w * .6, i & 1 ? 'k' : g(0), 1 - i / 16); } }
      },
      ust(c, s, st, t, H) {
        const K = BALIK(); for (const b of st.B) { const x = X(b.x), y = Y(b.y); if (b.s > 0) { const u = 1 - ab(b.s - .35) / .35, h = R(46 * mn(1, u * 1.5)); balikKes(K, x, y + 5, h, b.f < 0); } else if (b.yuz) bas(yuz(), x, y, { f: b.f > 0 }); }
        if (st.dev) { const G_ = st.dev, x = X(G_.x), y = Y(G_.y), o = R(sin(G_.t * 9) * 4); buyuk(K, x, y + 14 + o, G_.y0 < 0); }
      },
    },
    pervane: {
      alt(c, s, st, t) { const z = st.isik; if (z) { const x = X(z.x), y = Y(z.y), r = k_(z.r); isik(x, y, r, r * .7, g(1), .7); halk(x, y, r * (1 - (t * .7) % 1), 1, g(2), 0, .7); } },
      ust(c, s, st, t) {
        for (const z of st.T) { const k = mn(1, z.t / .3), x = X(z.x0 + (z.x - z.x0) * k), y = Y(z.y0 + (z.y - 8 - z.y0) * k), r = k < 1 ? 4 : k_(z.r), q = z.t < .8 ? .85 : (1.2 - z.t) * 2; const n = k < 1 ? 14 : 70; if (k >= 1) isik(x, y + 3, r, r * .7, g(1), .5 * q); for (let i = 0; i < n; i++) { const a = i * 2.399 + t * .9, d = Math.sqrt((i + .5) / n) * r; if (rn(i) < q) pix(R(x + cos(a) * d), R(y + sin(a) * d * .75 + z.t * 3), T(i % 4 ? i & 1 ? 2 : 1 : 3)); } }
        const z = st.isik; if (z) { const x = X(z.x), y = Y(z.y) - 12 - R(sin(t * 4)); isik(x, y, 13, 13, g(2), .9); elips(x, y, 4, 4, g(3)); elips(x, y, 2, 2, 'w'); for (let i = 0; i < 4; i++) { const a = t * 3 + i * TAU / 4; pix(R(x + cos(a) * 8), R(y + sin(a) * 6), T(3)); } }
        for (const e of s.en) if (e.ruya > 0) { const x = X(e.x), y = Y(e.y), v = y - 21 - kare(t + e.seed, 2, 4), son = e.ruya < .7 && kare(t, 2, 10); if (son) continue; const f = kare(t + e.seed, 2, 7); for (const q of [-1, 1]) { pix(x + q, v, T(3)); pix(x + q * 2, v - 1 + f, T(2)); pix(x + q * 3, v - 1 + f, T(2)); pix(x + q * 2, v + f, T(1)); pix(x + q * 3, v - 2 + f * 2, T(3)); } pix(x, v, ID.k); pix(x, v + 1, ID.k); if (kare(t + e.seed, 3, 5) === 0) pix(x + R(sin(t * 3 + e.seed) * 6), y - 14, T(2)); }
        if (st.kz > 0) { const x = X(s.p.x), y = Y(s.p.y) - 11; elips(x, y, 10, 15, (dx, dy, v) => v > .86 ? 'k' : (R(dy + dx * .5) % 5 + 5) % 5 < 2 ? g(2) : dx < -3 ? g(3) : g(1), st.kz > .4 ? .92 : .5); }
      },
    },
    sekizkol: {
      alt(c, s, st, t, H) { const n = H.X.kol(); if (n > 3) isik(X(s.p.x), Y(s.p.y), 9 + n * 1.6, 6 + n, g(1), .25 + n * .06); },
      // ruh kolları savaşçının arkasında yelpaze gibi açılır
      suretler(c, s, st, t, H) { const p = s.p, n = H.X.kol(), x = X(p.x) - p.f, y = Y(p.y) - 14; for (let i = 0; i < n - 2; i++) { const u = (i - (n - 3) / 2) / 3, a = -TAU / 4 + u * 1.15 * (1 + .06 * sin(t * 5 + i)), l = 15 + sin(t * 6 + i * 1.7) * 1.4, mx_ = x + cos(a) * l * .55, my = y + sin(a) * l * .55 + 2, ex = x + cos(a) * l, ey = y + sin(a) * l; for (const [w, q] of [[4.2, 'k'], [2.4, g(1)]]) { cizgi(x, y, mx_, my, w, q); cizgi(mx_, my, ex, ey, w, q); } cizgi(mx_, my - 1, ex, ey - 1, 1, g(2)); bas(yum(), ex, ey + 2, { f: ex < x }); } },
      ust(c, s, st, t, H) { const p = s.p, n = H.X.kol(), x0 = X(p.x) - 20, y0 = Y(p.y) + 5; if (st.seri || st.art > 0) for (let i = 0; i < 8; i++) for (let a = -1; a < 5; a++) for (let b = -1; b < 3; b++) { const ic = a >= 0 && a < 4 && b >= 0 && b < 2; pix(x0 + i * 5 + a, y0 + b, ic ? i < n ? T(b ? 1 : i === n - 1 ? 3 : 2) : ID.s : ID.k); } },
    },
    kiragi: {
      alt(c, s, st, t) {
        if (st.zemin > 0) { const q = sik(st.zemin) * .5, W = c.gen, H_ = c.yuk, ox = X(0), oy = Y(0), t1 = T(1), t2 = T(2); for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) { const u = ((x - ox) % 34 + 34) % 34, v = ((y - oy) % 26 + 26) % 26; if (u === (v * 3) % 34 || (u + v) % 23 === 0 && v < 9) kap(x, y, t2, q * 1.3); else kap(x, y, t1, q * .7); } }
        // Buz izleri üst üste biner: her piksel bir kez boyanır (yeniden eskiye), sonra açıkta kalan kenar koyulanır.
        const B = st.B, W = c.gen, H_ = c.yuk, ox = R(X(0)), oy = R(Y(0)), renk = [T(0), T(1), T(2), T(3), ID.w];
        if (!st.dolu || st.dolu.length !== W * H_) st.dolu = new Uint8Array(W * H_); else st.dolu.fill(0);
        const dolu = st.dolu, tara = kenar => { for (let i = B.length - 1; i >= 0; i--) { const b = B[i], r0 = k_(b.r) * mn(1, b.y0 * 7 + .2) * sik(b.t * 1.6 + .15); if (r0 <= 1) continue; const r = r0 + kenar, h = r0 * .7 + kenar, x = R(X(b.x)), y = R(Y(b.y)), q = b.t < 1 ? .4 + .6 * b.t : 1;
          for (let v = mx(0, Math.ceil(y - h)), son = mn(H_ - 1, F(y + h)); v <= son; v++) { const g_ = r * Math.sqrt(1 - ((v - y) / h) ** 2); for (let u = mx(0, Math.ceil(x - g_)), us = mn(W - 1, F(x + g_)); u <= us; u++) { const o = v * W + u; if (dolu[o]) continue; dolu[o] = 1; if (kenar) { kap(u, v, renk[0], q); continue; }
            const a = u - ox, e = v - oy, w = ((a - e * 2) % 47 + 47) % 47; kap(u, v, renk[((a * 3 + e * 5) % 41 + 41) % 41 === 0 ? 4 : w < 2 ? 3 : w < 5 || v - y < -r * .5 ? 2 : 1], q); } } } };
        if (B.length) { tara(0); tara(1); }
        if (st.tipi > 0) { const r = k_(125), x = X(s.p.x), y = Y(s.p.y); isik(x, y, r, r * .7, g(1), .8); }
      },
      ust(c, s, st, t) {
        for (const e of s.en) if (e.kay > 0) { const x = X(e.x), y = Y(e.y), a = atan2(e.kvy, e.kvx); for (let i = 0; i < 3; i++) cizgi(x - cos(a) * (6 + i * 3), y - 4 - sin(a) * 6 + i * 3 - 3, x - cos(a) * (12 + i * 3), y - 4 - sin(a) * 12 + i * 3 - 3, 1, i === 1 ? 'w' : g(2)); }
        if (st.tipi > 0) { const r = k_(125), x = X(s.p.x), y = Y(s.p.y) - 4; for (let i = 0; i < 90; i++) { const v = (rn(i) + t * (.5 + .5 * rn(i + 9))) % 1, a = i * 2.4 + t * (3 + 2 * rn(i + 3)), d = r * (.25 + .75 * rn(i + 5)); const u = R(x + cos(a) * d), w = R(y + sin(a) * d * .7 - v * 9); pix(u, w, ID[i % 3 ? 'w' : 'kiragi2']); if (i % 5 === 0) { pix(u - R(-sin(a) * 2), w - R(cos(a) * 1.4), T(3)); } } }
      },
    },
  };
  // balığın yalnız yerden çıkan üst kısmı
  const balikKes = (b, x, y, h, f) => { h = mn(h, b.h); for (let j = 0; j < h; j++) for (let i = 0; i < b.w; i++) { const v = b.d[j * b.w + (f ? b.w - 1 - i : i)]; if (v) pix(x - (b.w >> 1) + i, y - h + j, v); } };
  // dev balık: aynı çizim, her piksel 2x2 blok değil; gövde uzatılır (baş + üç boğum)
  const buyuk = (b, x, y, f) => { const d = f ? -1 : 1; for (let i = 4; i >= 1; i--) { const u = x - d * i * 17, w = 17 - i * 2.6, o = R(sin(i * 1.3 + x * .04) * 3); elips(u, y - 14 + o, 13, w, 'k'); elips(u, y - 14 + o, 12, w - 1, (dx, dy) => dy < -w * .45 ? g(2) : dy < w * .2 ? g(1) : g(0)); } balikKes(b, x, y + 4, 44, f); };

  // birleşik yetenek çizimleri: çoğu hx üzerinden çizilir, yalnız Fırtına Çarkı ve Yanardağ kendi izini taşır
  const BIR = {
    firdondu(Fz, p) { if (!Fz.yil) return; const t = Fz.t; for (const h of Fz.yil) { const x = X(h.x), y = Y(h.y); elips(x, y + 7, 12, 4, 'k', .6); const a0 = atan2(h.y - p.y, h.x - p.x); for (let i = 1; i < 16; i++) { const a = a0 - i * .09, r = k_(108); kap(R(X(p.x) + cos(a) * r), R(Y(p.y - 8) + sin(a) * r * .85), T(i < 5 ? 3 : i < 10 ? 2 : 1), 1.2 - i / 18); } bas(yildiz(t * 13, 1.5), x, y - 2); } },
    nefes(Fz, p) { if (!(Fz.lav > 0)) return; const x = X(p.x), y = Y(p.y), t = Fz.t, r = 16; elips(x, y, r, r * .7, (dx, dy, v) => v > .85 ? 'k' : (R(dx + dy * 2 + t * 9) % 6 + 6) % 6 < 2 ? g(3) : g(2), sik(Fz.lav * 2)); for (let i = 0; i < 16; i++) { const k = (t * 1.4 + rn(i)) % 1, a = rn(i * 3) * TAU; pix(R(x + cos(a) * 26 * k), R(y - 6 + sin(a) * 10 * k - sin(k * PI) * 34), T(i & 1 ? 3 : 2)); } },
  };

  const base = window.HEROX;
  window.HEROX = (S_, ch) => {
    const h = base(S_, ch), id = ch.id; if (!h || !IDS.has(id)) return h;
    const C = CIZ[id], H = { A: S_, X: h.X, L: k => S_.lv(id + '_' + k), V: k => S_.sv(id + '_' + k), M: k => S_.mastered(id + '_' + k) };
    h.drawProj = (c, b) => E.mermi(c, b, S_.S.t);
    h.drawGround = c => { const s = S_.S; G = id; for (const z of s.zones) if (!TEMEL.has(z.k)) E.yer(c, z, s.t); C.alt(c, s, h.st, s.t, H); if (C.suretler) C.suretler(c, s, h.st, s.t, H); };
    h.drawTop = c => { const s = S_.S; G = id; C.ust(c, s, h.st, s.t, H); for (const e of S_.targets()) if (e.bleed > 0) for (let i = 0; i < 2; i++) { const k = (s.t * 1.6 + i * .5 + e.x) % 1; if (k < .75) pix(X(e.x) + (i ? 3 : -3), R(Y(e.y) - 6 + k * 6), ID.e); } let n = 0; for (const f of s.fx) if (f.k === 'n3' && FX[f.ad] && n++ < 40) FX[f.ad](f, sik(f.t / f.d), X(f.x), Y(f.y), s.p); };
    return h;
  };
  const birlesim = window.FUSE;
  window.FUSE = (a, ch) => { const f = birlesim(a, ch); if (f && IDS.has(ch.id)) f.draw = () => { if (f.on && BIR[ch.id]) { G = ch.id; BIR[ch.id](f, a.S.p); } }; return f; };
})();
