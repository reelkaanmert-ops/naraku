// Pet sekmesi: besleme, pet seçimi, pet sandığı (Pet sistemi thread'inin pet-ekran.js örneğinden). meta.js çağırır.
// M: { pets(): kayıttaki pets, gems(): elmas, pay(n), save(), render(), on(): sekme açık mı, GEM, GI }
window.PETUI = M => {
  const { R: RC, RN, L, by, FD, PRICE, PITY, LPITY, MAX, level, roll, feed, refund } = PETD, I = PET.INFO, $ = s => document.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let sel = null, t = 0, eat = 9, up = 9, atk = 0, box = null, raf = 0, last = 0;
  const cur = () => sel || (sel = M.pets().sel), slv = id => level(M.pets().own[id] || 0)[0];
  function fit(cv, W) {
    const w = cv.clientWidth, h = cv.clientHeight, d = 1 / MENU8.p; if (!w) return null; // oyun pikselinde çizilir, tarayıcı büyütür
    const a = Math.round(w * d), b = Math.round(h * d); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; }
    const g = cv.getContext('2d'), k = a / W; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, b / k); return [g, W, b / k];
  }
  // küçük resimler bir kez çizilir
  const ICO = new Map();
  function small(cv, key, W, fn) {
    const z = fit(cv, W); if (!z) return; key += cv.width + 'x' + cv.height; let k = ICO.get(key);
    if (!k) { k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; const g = k.getContext('2d'), s = cv.width / W; g.scale(s, s); fn(g, z[2]); MENU8.pikselle(g); ICO.set(key, k); }
    z[0].setTransform(1, 0, 0, 1, 0, 0); z[0].drawImage(k, 0, 0);
  }
  // 8 bit pet çizimi varsa doğrudan o basılır
  const petB = (id, n = 0) => { const L = window.FIGUR8?.pet?.[id]?.bekle; return L && L[n % L.length]; };
  function petPx(e, id) { const b = petB(id), w = Math.round(e.clientWidth / MENU8.p), h = Math.round(e.clientHeight / MENU8.p); if (!b || !w) return !!b; e.width = w; e.height = h; e.getContext('2d').drawImage(PX.cv(b), (w - b.w) >> 1, (h - b.h) >> 1); return true; }
  function pics() {
    document.querySelectorAll('[data-pi]').forEach(e => { const id = e.dataset.pi; petPx(e, id) || small(e, id, 100, g => PET.draw(g, id, { x: id === 'tazi' ? 48 : id === 'orumcek' ? 46 : 50, y: id === 'fener' ? 83 : id === 'kuzgun' ? 74 : 80, s: id === 'kuzgun' ? .82 : .6, t: .4 })); });
    document.querySelectorAll('[data-fi]').forEach(e => NESNE8.yemCiz(e, MENU8.p, e.dataset.fi));
    step(0); run();
  }
  function view() {
    const S = M.pets(), id = cur(), c = by[id], own = id in S.own, [l, x, q] = level(S.own[id] || 0), mx = l === MAX, next = c.lv.slice(1).find(z => +z[0].slice(3) > l), any = FD.some(f => S.food[f[0]]), gems = M.gems();
    return `<div class="chead pt"><span class="lo bas8">PETLER</span><span class="sub">${Object.keys(S.own).length} / ${L.length} pet</span></div>
      <div class="psahne" style="--pc:${I[id].c}"><canvas id="buyuk" role="img" aria-label="${I[id].n}"></canvas><div class="pust"><div><div class="lo">${I[id].n}</div><div class="rr" style="color:${I[id].c}">${RN[c.r]} · ${c.rol}</div></div>
        ${own ? `<button class="btn yan ${S.sel === id ? 'alt' : ''}" data-act="petyan" ${S.sel === id ? 'disabled' : ''}>${S.sel === id ? 'Yanında' : 'Yanıma al'}</button>` : ''}</div>
        <div class="palt">${own ? `<div class="row"><span>Sv. ${l}</span><span>${mx ? 'En yüksek seviye' : x + ' / ' + q + ' XP'}</span></div><div class="bar"><i style="width:${mx ? 100 : x / q * 100}%"></i></div>` : '<div class="row"><span>Pet sandığından çıkar</span></div>'}</div></div>
      <div class="petek">${L.map(p => { const o = p.id in S.own; return `<button data-act="petsec" data-p="${p.id}" class="${p.id === id ? 'on' : ''} ${o ? '' : 'yok'}" style="--rb:${RC[p.r]};--pc:${I[p.id].c}" aria-label="${I[p.id].n}" aria-pressed="${p.id === id}"><canvas data-pi="${p.id}"></canvas><span>${o ? 'Sv. ' + slv(p.id) : '?'}</span>${S.sel === p.id ? '<i></i>' : ''}</button>`; }).join('')}</div>
      <div class="card"><p class="pyaz">${own ? c.val(l) + '.' + (next ? ` <b>${next[0]}:</b> ${next[1]}` : '') : c.job}</p>
        <div class="yemler">${FD.map(f => `<button data-act="petyem" data-f="${f[0]}" ${own && !mx && S.food[f[0]] ? '' : 'disabled'} aria-label="${f[1]} yedir, ${f[2]} XP"><canvas data-fi="${f[0]}"></canvas><b>${S.food[f[0]]}</b><small>${f[2]} XP</small></button>`).join('')}<button class="btn" data-act="pethepsi" ${own && !mx && any ? '' : 'disabled'}>Hepsini yedir</button></div></div>
      <div class="card psan"><canvas id="sandik"></canvas><div><div class="row" style="justify-content:space-between"><h3 class="lo" style="margin:0">Pet sandığı</h3><button class="gerial" data-act="petoran">Şanslar</button></div><p class="sub">2 yem ve %20 pet · ${PITY - S.since} sandıkta kesin pet</p>
        <div class="row">${S.ready ? `<button class="btn" data-act="petac" data-n="${S.ready}" data-r="1">Hazır ${S.ready} sandığı aç</button>` : `<button class="btn" data-act="petac" data-n="1" ${gems < PRICE[0] ? 'disabled' : ''}>1 aç ${M.GEM}${PRICE[0]}</button><button class="btn alt" data-act="petac" data-n="10" ${gems < PRICE[1] ? 'disabled' : ''}>10 aç ${M.GEM}${PRICE[1]}</button>`}</div></div></div>
      ${own && S.own[id] ? `<button class="gerial" data-act="petgeri">${I[id].n} için verilen yemi geri al</button>` : ''}`;
  }
  function step(dt) {
    t += dt; eat += dt; up += dt; const cv = $('#buyuk'), S = M.pets(), id = cur();
    if (cv) {
      const z = fit(cv, 366); if (z) {
        const [g, W, H] = z, gy = H - 52, c = I[id].c, own = id in S.own;
        const b = g.createRadialGradient(W / 2, gy - 60, 10, W / 2, gy - 60, W * .6); b.addColorStop(0, '#3d3640'); b.addColorStop(.55, '#241f27'); b.addColorStop(1, '#100e12'); g.fillStyle = b; g.fillRect(0, 0, W, H);
        g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; for (let y = 0, j = 0; y < gy - 14; y += 28, j++) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); for (let x = (j % 2) * 30; x < W; x += 60) { g.moveTo(x, y); g.lineTo(x, Math.min(gy - 14, y + 28)); } g.stroke(); }
        g.fillStyle = '#38312c'; g.fillRect(0, gy - 14, W, H); PET.glow(g, W / 2, gy - 30, 150, c, up < 1 ? .6 - .35 * up : .24);
        atk -= dt; if (atk < -7) atk = I[id].dur; const a = eat < I[id].dur ? eat / I[id].dur : atk > 0 ? 1 - atk / I[id].dur : 0, s = Math.min(1.35, (H - 66) / 118) * (id === 'gargoyl' ? .86 : id === 'kuzgun' ? 1.2 : .9);
        const pb = petB(id, t / .45 | 0); if (pb) { const q = W / cv.width; g.imageSmoothingEnabled = false; g.drawImage(PX.cv(pb), Math.round(cv.width / 2 - (pb.ax ?? pb.w / 2)) * q, Math.round(gy / q - (pb.ay ?? pb.h)) * q, pb.w * q, pb.h * q); }
        else PET.draw(g, id, { x: W / 2 - 6, y: gy, s, t, a: own ? Math.min(.999, a) : 0, lv: own ? slv(id) : 1 }); if (!own) { g.fillStyle = 'rgba(8,6,9,.72)'; g.fillRect(0, 0, W, H); }
        MENU8.pikselle(g); if (up < 1.5) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); GOSTERGE8.yaz(g, 'Seviye ' + slv(id), cv.width / 2, 34 - up * 5, 'q', { al: 'c', b: 1 }); g.restore(); }
      }
    }
    const q = $('#sandik'); if (q) NESNE8.petSandikCiz(q, MENU8.p, t);
    const k = $('#kutu'); if (k && box) {
      box.t += dt; const op = box.t > .75 ? 1 : 0; box.o += (op - box.o) * Math.min(1, dt * 9); NESNE8.petSandikCiz(k, MENU8.p, t, box.o, box.c, op ? 0 : 1);
      if (op && !box.show) { box.show = 1; result(); }
    }
  }
  // sekme açıkken oynar; hareketi azalt seçiliyse yalnız yedirme ve sandıkta
  function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  function loop(n) { raf = 0; if (!M.on()) return; const dt = Math.min(.05, (n - last) / 1000); last = n; if (!still || box || eat < 2 || up < 2) step(dt); raf = requestAnimationFrame(loop); }
  const modal = h => { $('#ov').innerHTML = `<div class="modal">${h}</div>`; $('#ov').classList.remove('hide'); };
  const close = () => { box = null; $('#ov').classList.add('hide'); $('#ov').innerHTML = ''; M.render(); };
  function result() {
    $('#cik').innerHTML = `<div class="pcik">${box.r.map(x => x.p ? `<div style="--rb:${RC[by[x.p].r]}"><canvas data-pi="${x.p}"></canvas>${x.nw ? `<b style="color:${I[x.p].c}">Yeni pet</b><br>${I[x.p].n}` : `${I[x.p].n}<br>${x.d} yüreğe dönüştü`}</div>` : `<div><canvas data-fi="${x.f}"></canvas>${FD.find(f => f[0] === x.f)[1]}${x.c > 1 ? ' ×' + x.c : ''}</div>`).join('')}</div><button class="btn" data-act="petkapat">Tamam</button>`;
    pics();
  }
  function open(n, free) {
    const S = M.pets(); if (box) return;
    if (free) { n = S.ready; if (!n) return; S.ready = 0; } else { const c = n === 10 ? PRICE[1] : PRICE[0] * n; if (M.gems() < c) return; M.pay(c); }
    const m = new Map; for (let i = 0; i < n; i++) for (const r of roll(S)) { const k = (r.p || r.f) + (r.nw || ''), o = m.get(k); if (o) { o.c++; if (r.d) o.d += r.d; } else m.set(k, { ...r, c: 1 }); }
    const r = [...m.values()].sort((a, b) => (b.nw || 0) - (a.nw || 0) || (b.p ? 1 : 0) - (a.p ? 1 : 0)), p = r.find(x => x.p), nw = r.find(x => x.nw);
    M.save(); if (nw) sel = nw.p; M.render(); // sonuç hemen kaydedilir, pencere kapansa da kaybolmaz
    box = { r, t: still ? .8 : 0, o: 0, c: p ? I[p.p].c : '#ff7a2a' };
    modal('<canvas id="kutu"></canvas><div id="cik"></div>'); if (still) step(.2);
  }
  const give = f => { const id = cur(), a = slv(id); if (!(id in M.pets().own)) return; f(M.pets(), id); eat = 0; if (slv(id) > a) up = 0; M.save(); M.render(); };
  function act(a, d) {
    const S = M.pets(), id = cur();
    if (a === 'petsec') { sel = d.p; eat = up = 9; atk = 0; M.render(); }
    if (a === 'petyem') give((S, id) => feed(S, id, d.f));
    if (a === 'pethepsi') give((S, id) => { for (const f of [...FD].reverse()) feed(S, id, f[0], 1e5); });
    if (a === 'petyan' && id in S.own) { S.sel = id; M.save(); M.render(); }
    if (a === 'petac') open(+d.n, !!d.r);
    if (a === 'petkapat') close();
    if (a === 'petgeri') modal(`<h2 class="lo" style="font-size:21px">Yemi geri al</h2><p>${I[id].n} 1. seviyeye döner. Verdiğin yemin %80'i çantana gelir.</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn alt" data-act="petkapat">Vazgeç</button><button class="btn" data-act="petgeri2">Geri al</button></div>`);
    if (a === 'petgeri2' && S.own[id]) { refund(S, id); M.save(); close(); }
    if (a === 'petoran') modal(`<h2 class="lo" style="font-size:21px">Pet sandığı şansları</h2><p style="line-height:1.6">Her sandıkta 2 yem:<br>Kemik %60 · Çiğ et %30 · Kan yüreği %10</p><p style="line-height:1.6">Ek olarak pet:<br>Nadir %15 · Epik %4 · Efsanevi %1</p><p>Kesin pet: ${PITY - S.since} sandık sonra.<br>Kesin efsanevi: ${LPITY - S.ls} sandık sonra.</p><p>Sende olan pet çıkarsa kan yüreğine dönüşür.</p><p>Bedava sandık: her gün yendiğin ilk mini boss ve ilk son boss birer sandık verir.</p><button class="btn" data-act="petkapat">Tamam</button>`);
  }
  return { view, act, pics, reset() { sel = null; box = null; eat = up = 9; }, show() { sel = null; }, level: slv, name: id => I[id].n, color: id => RC[by[id].r] };
};
