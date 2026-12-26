// Parçalı karakter çizimi, üç tarzda: 'detay' (detaylı minyatür), 'kontur' (kalın konturlu), 'boya' (boyalı gerçekçi)
window.FIG = (() => {
  const TAU = Math.PI * 2;
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1); };
  const P = {
    detay: { head: 1, leg: 1, body: 1, line: 1.1, lc: 'rgba(20,12,6,.75)' },
    kontur: { head: 1.32, leg: .78, body: .9, line: 2.4, lc: '#1a120c' },
    boya: { head: .9, leg: 1.12, body: 1.06, line: 0, lc: null },
  };
  // bir parçayı tarzına göre boya. bb: [x,y,w,h] kabaca sınır kutusu
  let GOLD = false;
  const mix = (a, b, k) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const m = (s) => Math.round(((A >> s) & 255) * (1 - k) + ((B >> s) & 255) * k); return '#' + ((1 << 24) | (m(16) << 16) | (m(8) << 8) | m(0)).toString(16).slice(1); };
  function part(c, st, bb, col, path, o = {}) {
    if (GOLD && col !== '#d9a27c') col = mix(col, '#d8b040', .7);
    c.beginPath(); path(c);
    const [x, y, w, h] = bb; let g;
    if (st === 'kontur') {
      g = c.createLinearGradient(x, y, x + w * .9, y + h);
      g.addColorStop(0, shade(col, .22)); g.addColorStop(.28, shade(col, .22)); g.addColorStop(.28, col); g.addColorStop(.62, col); g.addColorStop(.62, shade(col, -.32)); g.addColorStop(1, shade(col, -.32));
    } else if (st === 'detay') {
      g = c.createLinearGradient(x, y, x + w * .7, y + h);
      g.addColorStop(0, shade(col, .35)); g.addColorStop(.45, col); g.addColorStop(1, shade(col, -.45));
    } else {
      g = c.createRadialGradient(x + w * .3, y + h * .2, 1, x + w * .5, y + h * .5, Math.max(w, h) * .85);
      g.addColorStop(0, shade(col, .3)); g.addColorStop(.5, col); g.addColorStop(1, shade(col, -.55));
    }
    c.fillStyle = o.flat ? col : g; c.fill(o.rule || 'nonzero');
    const L = P[st]; if (L.line && !o.noLine) { c.lineWidth = L.line * (o.lw || 1); c.strokeStyle = L.lc; c.lineJoin = 'round'; c.stroke(); }
    if (st === 'detay' && o.rim) { c.save(); c.clip(); c.strokeStyle = 'rgba(255,235,200,.5)'; c.lineWidth = 1.4; c.beginPath(); path(c); c.translate(1, 1); c.stroke(); c.restore(); }
  }
  const rr = (c, x, y, w, h, r) => { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const ellP = (x, y, rx, ry) => c => c.ellipse(x, y, rx, ry, 0, 0, TAU);

  // kol: omuzdan dönen yuvarlatılmış dikdörtgen + el
  function limb(c, st, x, y, len, wd, ang, col, end) {
    c.save(); c.translate(x, y); c.rotate(ang);
    part(c, st, [-wd / 2, 0, wd, len], col, k => rr(k, -wd / 2, -wd / 2, wd, len + wd / 2, wd / 2));
    if (end) { c.translate(0, len); end(); }
    c.restore();
  }
  function face(c, st, x, y, r, f = {}) {
    part(c, st, [x - r, y - r, 2 * r, 2 * r], f.skin || '#d9a27c', ellP(x, y, r, r * 1.05), { rim: 1 });
    // gözler (3/4 sağa bakış)
    const ex = x + r * .32, ey = y - r * .05;
    c.fillStyle = '#20160f'; c.beginPath(); c.ellipse(ex, ey, r * .1, r * .14, 0, 0, TAU); c.ellipse(ex + r * .42, ey, r * .09, r * .13, 0, 0, TAU); c.fill();
    if (st !== 'kontur') { c.strokeStyle = 'rgba(80,40,20,.6)'; c.lineWidth = .8; c.beginPath(); c.moveTo(ex - r * .15, ey - r * .25); c.lineTo(ex + r * .12, ey - r * .3); c.stroke(); }
    // burun
    c.fillStyle = shade(f.skin || '#d9a27c', -.2); c.beginPath(); c.moveTo(x + r * .62, y); c.lineTo(x + r * .85, y + r * .28); c.lineTo(x + r * .6, y + r * .3); c.fill();
  }

  function hero(c, st, id, x, y, t, moving, sc = 1, f = 1, gold = false) {
    GOLD = gold; const L = P[st];
    const sw = moving ? Math.sin(t * 11) : 0;
    c.save(); c.translate(x, y); c.scale(sc * f, sc);
    const legH = 17 * L.leg, bodyH = 20 * L.body, hr = 7.2 * L.head;
    const hip = -legH, sh = hip - bodyH, hy = sh - hr * .95;
    const legs = (pants, boot) => {
      for (const [s, ph] of [[-1, sw], [1, -sw]]) {
        limb(c, st, s * 3.6, hip, legH - 4, 5.6, ph * .45, pants, () => part(c, st, [-3, -3, 9, 6], boot, k => rr(k, -3.2, -2.5, 8.6, 5.5, 2.2)));
      }
    };
    if (id === 'savasci') {
      // pelerin (arkada)
      part(c, st, [-16, sh, 20, bodyH + 10], '#8e1f25', k => { k.moveTo(-6, sh + 1); k.quadraticCurveTo(-17 - sw * 2, sh + bodyH * .7, -14 - sw * 3, hip + 6); k.lineTo(-2, hip + 2); k.closePath(); });
      limb(c, st, -7, sh + 3, 13, 5, .25 - sw * .35, '#7d848b'); // arka kol
      legs('#6b7178', '#4a3424');
      // gövde: göğüs zırhı
      part(c, st, [-9, sh, 18, bodyH], '#a9b1b9', k => { k.moveTo(-8.5, sh + 1); k.quadraticCurveTo(0, sh - 3, 8.5, sh + 1); k.lineTo(7.5, hip + 1); k.quadraticCurveTo(0, hip + 4, -7.5, hip + 1); k.closePath(); }, { rim: 1 });
      part(c, st, [-3, sh + 2, 6, bodyH - 2], '#b3262d', k => rr(k, -2.8, sh + 3, 5.6, bodyH - 1, 1.5), { lw: .7 });
      part(c, st, [-8, hip - 4, 16, 4], '#5a3a22', k => rr(k, -8, hip - 4.5, 16, 3.6, 1), { lw: .7 });
      c.fillStyle = '#d9b04a'; c.fillRect(-1.6, hip - 4.3, 3.2, 3.2);
      // omuzluklar
      part(c, st, [-11, sh - 2, 8, 6], '#c3cad1', ellP(-7.5, sh + 1, 4.6, 3.4), { rim: 1 });
      // baş: miğfer, sakal
      face(c, st, 0, hy, hr);
      part(c, st, [-hr, hy + hr * .2, 2 * hr, hr], '#7a4a2a', k => { k.moveTo(-hr * .2, hy + hr * .25); k.quadraticCurveTo(hr * .5, hy + hr * 1.6, hr * 1, hy + hr * .35); k.quadraticCurveTo(hr * .6, hy + hr * .75, hr * .2, hy + hr * .5); k.closePath(); }, { lw: .7 });
      part(c, st, [-hr, hy - hr * 1.1, 2 * hr, hr], '#9aa3ab', k => { k.moveTo(-hr * 1.05, hy + hr * .15); k.arc(0, hy, hr * 1.06, Math.PI * 1.02, -.12); k.lineTo(hr * .55, hy - hr * .2); k.lineTo(-hr * .2, hy - hr * .15); k.lineTo(-hr * .5, hy + hr * .5); k.closePath(); }, { rim: 1 });
      c.fillStyle = '#6b737a'; c.fillRect(hr * .52, hy - hr * .25, 1.6, hr * .75);
      part(c, st, [-1, hy - hr * 1.5, 3, hr], '#b3262d', k => { k.moveTo(-hr * .3, hy - hr * 1.02); k.quadraticCurveTo(-hr * 1.3, hy - hr * 1.7, -hr * 1.5, hy - hr * .4); k.quadraticCurveTo(-hr * .9, hy - hr * .9, -hr * .1, hy - hr * .8); }, { lw: .6 });
      // ön kol + kılıç
      limb(c, st, 7, sh + 3, 12, 5, -.5 + sw * .35, '#7d848b', () => {
        c.rotate(-1.2);
        part(c, st, [-1.5, -2, 3, 8], '#5a3a22', k => rr(k, -1.4, -1, 2.8, 7, 1), { lw: .6 });
        part(c, st, [-5, -3, 10, 3], '#c9a64a', k => rr(k, -5, -2.6, 10, 2.6, 1), { lw: .6 });
        part(c, st, [-2, -26, 5, 24], '#e2e7ec', k => { k.moveTo(-2.2, -2.6); k.lineTo(-1.8, -24); k.lineTo(0, -28); k.lineTo(1.8, -24); k.lineTo(2.2, -2.6); k.closePath(); }, { rim: 1, lw: .8 });
      });
      // kalkan (önde, sol)
      part(c, st, [-15, sh - 1, 12, 20], '#8e1f25', k => { k.moveTo(-14, sh + 2); k.quadraticCurveTo(-8, sh - 1, -3, sh + 2); k.lineTo(-4, sh + 12); k.quadraticCurveTo(-8.5, sh + 20, -8.5, sh + 20); k.quadraticCurveTo(-13, sh + 15, -14, sh + 2); }, { rim: 1, lw: 1.2 });
      c.strokeStyle = '#d3d9de'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-8.6, sh + 2); c.lineTo(-8.6, sh + 17); c.moveTo(-13, sh + 7); c.lineTo(-4.2, sh + 7); c.stroke();
    } else if (id === 'okcu') {
      // sadak arkada
      part(c, st, [-12, sh - 6, 6, 22], '#6b4528', k => { k.save(); k.translate(-8, sh + 6); k.rotate(-.35); rr(k, -3, -12, 6, 20, 2); k.restore(); });
      c.strokeStyle = '#eee'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-10 + i * 2 - 4, sh - 5); c.lineTo(-11 + i * 2 - 4, sh - 10); c.stroke(); }
      part(c, st, [-14, sh - 2, 14, bodyH + 12], '#2f5e2b', k => { k.moveTo(-5, sh); k.quadraticCurveTo(-15 - sw * 2, sh + bodyH * .6, -12 - sw * 3, hip + 7); k.lineTo(-1, hip + 3); k.closePath(); });
      limb(c, st, -6, sh + 3, 12, 4.4, .2 - sw * .35, '#3f7a3a');
      legs('#4e5a33', '#5a3a22');
      part(c, st, [-8, sh, 16, bodyH], '#3f7a3a', k => { k.moveTo(-7.5, sh + 1); k.quadraticCurveTo(0, sh - 2, 7.5, sh + 1); k.lineTo(8, hip + 3); k.quadraticCurveTo(0, hip + 6, -8, hip + 3); k.closePath(); }, { rim: 1 });
      part(c, st, [-7, sh + 3, 14, bodyH - 6], '#7a5432', k => { k.moveTo(-6, sh + 4); k.lineTo(6, sh + 4); k.lineTo(5.5, hip - 1); k.lineTo(-5.5, hip - 1); k.closePath(); }, { lw: .7 });
      part(c, st, [-8, hip - 4, 16, 3], '#4a2f1a', k => rr(k, -7.5, hip - 4, 15, 3, 1), { lw: .6 });
      c.strokeStyle = '#4a2f1a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, sh + 2); c.lineTo(5, hip - 4); c.stroke();
      face(c, st, 0, hy, hr);
      // kapüşon
      part(c, st, [-hr * 1.3, hy - hr * 1.4, hr * 2.6, hr * 2.5], '#2f5e2b', k => { k.moveTo(hr * .75, hy - hr * .55); k.quadraticCurveTo(hr * .2, hy - hr * 1.55, -hr * .9, hy - hr * 1.2); k.quadraticCurveTo(-hr * 1.6, hy - hr * .2, -hr * 1.15, hy + hr * 1.15); k.lineTo(-hr * .1, hy + hr * 1.2); k.quadraticCurveTo(-hr * .5, hy, hr * .1, hy - hr * .75); k.closePath(); }, { rim: 1 });
      c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(hr * .2, hy - hr * .55, hr * .7, hr * .25, 0, 0, TAU); c.fill();
      // ön kol + yay
      limb(c, st, 6, sh + 3, 12, 4.4, -1.15, '#3f7a3a', () => {
        part(c, st, [-2, -2, 4, 5], '#7a5432', k => rr(k, -2.4, -4, 4.8, 5, 1.5), { lw: .6 });
        c.rotate(1.15);
        c.lineWidth = st === 'kontur' ? 3.6 : 2.6; c.strokeStyle = st === 'kontur' ? '#1a120c' : 'rgba(0,0,0,.4)';
        const bow = k => { k.beginPath(); k.moveTo(-1, -19); k.quadraticCurveTo(10, -10, 4, 0); k.quadraticCurveTo(10, 10, -1, 19); };
        if (st === 'kontur') { bow(c); c.stroke(); }
        c.lineWidth = 2.2; c.strokeStyle = '#8b5a2b'; bow(c); c.stroke();
        c.strokeStyle = '#efe6d0'; c.lineWidth = .7; c.beginPath(); c.moveTo(-1, -19); c.lineTo(-3 - (moving ? 0 : 2), 0); c.lineTo(-1, 19); c.stroke();
      });
    } else if (id !== 'buyucu') {
      special(c, st, id, t, sw, moving, legs, sh, hip, hy, hr, bodyH);
    } else {
      // büyücü: cübbe yere kadar
      limb(c, st, -6, sh + 3, 13, 6, .2 - sw * .3, '#5a3290');
      const r2 = sw * 1.6;
      part(c, st, [-13, sh, 26, -sh], '#6a3ea1', k => { k.moveTo(-7, sh + 1); k.quadraticCurveTo(0, sh - 3, 7, sh + 1); k.quadraticCurveTo(10, hip, 12 + r2, -1); k.quadraticCurveTo(0, 2, -12 - r2, -1); k.quadraticCurveTo(-10, hip, -7, sh + 1); k.closePath(); }, { rim: 1 });
      c.strokeStyle = '#d4b04c'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-12 - r2, -2); c.quadraticCurveTo(0, 1, 12 + r2, -2); c.moveTo(0, sh + 1); c.lineTo(0, -1); c.stroke();
      part(c, st, [-8, hip - 5, 16, 3], '#3a2050', k => rr(k, -8, hip - 6, 16, 3.2, 1), { lw: .6 });
      part(c, st, [3, hip - 4, 5, 6], '#6b4528', k => rr(k, 3, hip - 3, 5, 5.5, 1.5), { lw: .6 });
      face(c, st, 0, hy, hr);
      // sakal
      part(c, st, [-hr, hy, hr * 2, hr * 2.4], '#ecebe6', k => { k.moveTo(-hr * .4, hy + hr * .2); k.quadraticCurveTo(-hr * .2, hy + hr * 2.4, hr * .35, hy + hr * 2.6); k.quadraticCurveTo(hr * .9, hy + hr * 1.6, hr * 1, hy + hr * .35); k.quadraticCurveTo(hr * .5, hy + hr * .8, hr * .1, hy + hr * .55); k.closePath(); }, { lw: .7 });
      part(c, st, [-hr * .9, hy - hr, hr, hr], '#ecebe6', k => { k.moveTo(-hr * .2, hy - hr * .7); k.quadraticCurveTo(-hr * 1.3, hy - hr * .3, -hr * .9, hy + hr * .8); k.lineTo(-hr * .3, hy + hr * .2); k.closePath(); }, { lw: .6 });
      // şapka
      part(c, st, [-hr * 1.9, hy - hr * 1.1, hr * 3.8, hr * .8], '#4d2c78', ellP(0, hy - hr * .72, hr * 1.85, hr * .42), { rim: 1 });
      part(c, st, [-hr, hy - hr * 3.6, hr * 2.2, hr * 3], '#5a3290', k => { k.moveTo(-hr * .95, hy - hr * .8); k.quadraticCurveTo(-hr * .4, hy - hr * 2.6, hr * .3, hy - hr * 3.1); k.quadraticCurveTo(hr * 1.4, hy - hr * 3.2, hr * 1.6, hy - hr * 2.4); k.quadraticCurveTo(hr * .9, hy - hr * 2.7, hr * .6, hy - hr * 2.2); k.quadraticCurveTo(hr * .7, hy - hr * 1.4, hr * .95, hy - hr * .8); k.closePath(); }, { rim: 1 });
      c.fillStyle = '#d4b04c'; c.beginPath(); c.moveTo(-hr * .9, hy - hr * .95); c.lineTo(hr * .92, hy - hr * .95); c.lineTo(hr * .85, hy - hr * 1.3); c.lineTo(-hr * .78, hy - hr * 1.3); c.fill();
      // asa
      limb(c, st, 6, sh + 3, 12, 6, -.75 + sw * .25, '#5a3290', () => {
        c.rotate(.75);
        part(c, st, [-1.5, -34, 3, 50], '#6b4528', k => rr(k, -1.4, -32, 2.8, 50, 1.2), { lw: .7 });
        const gl = .55 + .25 * Math.sin(t * 4);
        const g = c.createRadialGradient(0, -37, 1, 0, -37, 14); g.addColorStop(0, `rgba(170,240,255,${gl})`); g.addColorStop(1, 'rgba(170,240,255,0)'); c.fillStyle = g; c.fillRect(-14, -51, 28, 28);
        part(c, st, [-4, -44, 8, 12], '#9fe6ff', k => { k.moveTo(0, -45); k.lineTo(4, -37); k.lineTo(0, -31); k.lineTo(-4, -37); k.closePath(); }, { rim: 1, lw: .8 });
        part(c, st, [-6, -36, 3, 5], '#e1c25a', k => rr(k, -1.8, -32, 3.6, 3, 1), { lw: .5 });
        part(c, st, [-5, -18, 6, 6], '#6a3ea1', k => rr(k, -3.5, -4, 7, 6, 3), { lw: .6 });
      });
    }
    c.restore(); GOLD = false;
  }
  // 10 özel kahraman: GEÇİCİ görünüm (son çizimler Görsel ve sanat'tan gelecek)
  const LOOK = {
    akim:     { body: '#2f6fc8', trim: '#f2d04a', pants: '#1d3f78', boot: '#e8eef4', hair: '#f2d04a', visor: '#9fe6ff' },
    bastion:  { body: '#c9661c', trim: '#3a3f46', pants: '#4a4f57', boot: '#2a2e33', hair: '#5a3a22', helm: '#e08a3a' },
    golge:    { body: '#4a4268', trim: '#a69ad8', pants: '#2c2840', boot: '#1c1a28', hood: '#2c2840', mask: '#1c1a28' },
    merhem:   { body: '#f0f4f2', trim: '#1f9a7a', pants: '#2b6b5a', boot: '#3a3a3a', hair: '#3a2418' },
    kuyruklu: { body: '#c58a12', trim: '#f6efe0', pants: '#7a540a', boot: '#3a2a10', helm: '#f6efe0', visor: '#3fb0ff' },
    yanki:    { body: '#b8327a', trim: '#2a1a24', pants: '#3a2232', boot: '#1d1218', hair: '#2a1a24', phones: '#f080b8' },
    gelgit:   { body: '#167f93', trim: '#bfeff8', pants: '#0f5866', boot: '#0b3a44', hair: '#e8f6f8' },
    cark:     { body: '#a8701e', trim: '#4a4f57', pants: '#5a4a3a', boot: '#3a2a1a', hair: '#c0502a', goggle: '#e0a858' },
    boz:      { body: '#7a5230', trim: '#c8965c', pants: '#4a3a22', boot: '#2a2014', fur: '#6a4628' },
    kutle:    { body: '#3e4f8f', trim: '#8a9ae0', pants: '#252f58', boot: '#151a30', hair: '#d8dcf0' },
  };
  function special(c, st, id, t, sw, moving, legs, sh, hip, hy, hr, bodyH) {
    const K = LOOK[id] || LOOK.akim;
    // arka parçalar
    if (id === 'kuyruklu') { part(c, st, [-14, sh, 7, 14], '#8a8f96', k => rr(k, -14, sh + 1, 7, 14, 2.5), { rim: 1 }); const fl = 6 + Math.sin(t * 30) * 2; part(c, st, [-13, sh + 15, 5, fl], '#ffb040', k => { k.moveTo(-13, sh + 15); k.lineTo(-10.5, sh + 15 + fl); k.lineTo(-8, sh + 15); k.closePath(); }, { noLine: 1 }); }
    if (id === 'cark') { part(c, st, [-15, sh, 9, 13], '#6b4a2a', k => rr(k, -15, sh + 1, 9, 13, 2), { rim: 1 }); gear(c, -10.5, sh + 7.5, 4.5, t * 3, '#d8b060'); }
    if (id === 'golge' || id === 'gelgit' || id === 'kutle') part(c, st, [-15, sh, 18, bodyH + 10], id === 'golge' ? '#2c2840' : id === 'gelgit' ? '#0f5866' : '#252f58', k => { k.moveTo(-5, sh + 1); k.quadraticCurveTo(-16 - sw * 2, sh + bodyH * .7, -13 - sw * 3, hip + 7); k.lineTo(-1, hip + 2); k.closePath(); });
    if (id === 'boz') part(c, st, [-17, sh - 4, 22, bodyH + 14], K.fur, k => { k.moveTo(-4, sh - 3); k.quadraticCurveTo(-19 - sw * 2, sh + bodyH * .5, -15 - sw * 3, hip + 8); k.lineTo(2, hip + 3); k.closePath(); });
    limb(c, st, -6.5, sh + 3, 12.5, 5, .22 - sw * .35, shade(K.body, -.15));
    legs(K.pants, K.boot);
    // gövde
    const bw = id === 'bastion' || id === 'boz' ? 10.5 : 8.5;
    part(c, st, [-bw, sh, bw * 2, bodyH], K.body, k => { k.moveTo(-bw, sh + 1); k.quadraticCurveTo(0, sh - 3, bw, sh + 1); k.lineTo(bw - 1, hip + 2); k.quadraticCurveTo(0, hip + 5, -bw + 1, hip + 2); k.closePath(); }, { rim: 1 });
    if (id === 'merhem') { part(c, st, [-8, sh, 16, bodyH + 6], '#f0f4f2', k => { k.moveTo(-8, sh + 1); k.lineTo(-9, hip + 7); k.lineTo(-2, hip + 7); k.lineTo(0, sh + 4); k.lineTo(2, hip + 7); k.lineTo(9, hip + 7); k.lineTo(8, sh + 1); k.closePath(); }); c.fillStyle = K.trim; c.fillRect(-6.5, sh + 5, 4, 1.4); c.fillRect(-5.2, sh + 3.7, 1.4, 4); }
    if (id === 'akim') { c.fillStyle = K.trim; c.beginPath(); c.moveTo(1, sh + 1); c.lineTo(-3, sh + 9); c.lineTo(1, sh + 9); c.lineTo(-2, hip); c.lineTo(5, sh + 7); c.lineTo(1.5, sh + 7); c.lineTo(4, sh + 1); c.closePath(); c.fill(); }
    if (id === 'kuyruklu') { c.fillStyle = K.trim; c.fillRect(-1.2, sh + 1, 2.4, bodyH); c.fillStyle = '#fff6c0'; star(c, 4, sh + 6, 2.6); }
    if (id === 'yanki') { c.strokeStyle = '#f080b8'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-1, sh + 9, 2 + i * 2.2, -1, 1); c.stroke(); } }
    if (id === 'gelgit') { c.strokeStyle = K.trim; c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i <= 8; i++) { const x = -7 + i * 1.8, y = hip - 4 + Math.sin(i * 1.4 + t * 4) * 1.2; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    if (id === 'kutle') { c.fillStyle = '#0c0a18'; c.beginPath(); c.arc(0, sh + 8, 3.5, 0, TAU); c.fill(); c.strokeStyle = K.trim; c.lineWidth = 1; c.beginPath(); c.ellipse(0, sh + 8, 6, 2, .3, 0, TAU); c.stroke(); }
    if (id === 'cark') { part(c, st, [-6, sh + 4, 12, bodyH - 4], '#5a6a7a', k => rr(k, -6, sh + 5, 12, bodyH - 6, 1.5), { lw: .7 }); c.fillStyle = '#c9a64a'; c.fillRect(-4.5, sh + 7, 2, 2); c.fillRect(2.5, sh + 7, 2, 2); }
    if (id === 'golge') { c.strokeStyle = K.trim; c.lineWidth = 1; c.beginPath(); c.moveTo(-7, sh + 2); c.lineTo(6, hip - 2); c.stroke(); }
    part(c, st, [-bw, hip - 4, bw * 2, 3.4], K.trim === '#f6efe0' ? '#7a540a' : shade(K.body, -.4), k => rr(k, -bw + .5, hip - 4.5, bw * 2 - 1, 3.4, 1), { lw: .6 });
    if (id === 'bastion') { part(c, st, [-13, sh - 3, 9, 7], K.helm, ellP(-8.5, sh + 1, 5.5, 4), { rim: 1 }); part(c, st, [4, sh - 3, 9, 7], K.helm, ellP(8.5, sh + 1, 5, 3.8), { rim: 1 }); }
    if (id === 'boz') { part(c, st, [-12, sh - 4, 24, 8], K.fur, k => { k.moveTo(-11, sh + 3); k.quadraticCurveTo(0, sh - 6, 11, sh + 3); k.quadraticCurveTo(0, sh + 1, -11, sh + 3); }); }
    // baş
    face(c, st, 0, hy, hr, { skin: id === 'kutle' ? '#c9a0a0' : id === 'gelgit' ? '#c98f6a' : id === 'yanki' ? '#b07a5a' : '#d9a27c' });
    if (K.hair && !K.helm) part(c, st, [-hr, hy - hr * 1.2, hr * 2, hr], K.hair, k => { k.moveTo(-hr * 1.05, hy + hr * .3); k.quadraticCurveTo(-hr * 1.2, hy - hr * 1.3, hr * .2, hy - hr * 1.15); k.quadraticCurveTo(hr * 1.1, hy - hr * 1.05, hr * 1.05, hy - hr * .35); k.quadraticCurveTo(hr * .3, hy - hr * .75, -hr * .2, hy - hr * .5); k.quadraticCurveTo(-hr * .5, hy, -hr * 1.05, hy + hr * .3); k.closePath(); }, { rim: 1 });
    if (id === 'akim') { part(c, st, [-hr, hy - hr * .5, hr * 2, hr * .5], K.visor, k => rr(k, hr * .05, hy - hr * .35, hr * 1.05, hr * .42, 1.5), { lw: .6 }); c.fillStyle = K.hair; c.beginPath(); c.moveTo(-hr * .6, hy - hr * 1); c.lineTo(-hr * 1.6, hy - hr * 1.5); c.lineTo(-hr * .9, hy - hr * .5); c.fill(); }
    if (id === 'bastion') { part(c, st, [-hr, hy - hr * 1.15, hr * 2, hr * 1.2], K.helm, k => { k.moveTo(-hr * 1.1, hy + hr * .2); k.arc(0, hy, hr * 1.1, Math.PI, 0); k.lineTo(hr * 1.1, hy + hr * .2); k.lineTo(hr * .3, hy - hr * .1); k.lineTo(-hr * .3, hy + hr * .2); k.closePath(); }, { rim: 1 }); c.fillStyle = '#3a3f46'; c.fillRect(hr * .1, hy - hr * .25, hr * .95, hr * .22); }
    if (id === 'golge') { part(c, st, [-hr * 1.3, hy - hr * 1.4, hr * 2.6, hr * 2.6], K.hood, k => { k.moveTo(hr * .8, hy - hr * .5); k.quadraticCurveTo(hr * .2, hy - hr * 1.6, -hr * .9, hy - hr * 1.25); k.quadraticCurveTo(-hr * 1.6, hy - hr * .2, -hr * 1.1, hy + hr * 1.15); k.lineTo(0, hy + hr * 1.2); k.quadraticCurveTo(-hr * .45, hy, hr * .1, hy - hr * .7); k.closePath(); }, { rim: 1 }); part(c, st, [0, hy, hr, hr * .7], K.mask, k => { k.moveTo(hr * .05, hy + hr * .1); k.lineTo(hr * 1.02, hy + hr * .1); k.quadraticCurveTo(hr * .9, hy + hr * 1, hr * .1, hy + hr * .95); k.closePath(); }, { lw: .6 }); }
    if (id === 'kuyruklu') { part(c, st, [-hr * 1.15, hy - hr * 1.2, hr * 2.3, hr * 2.3], K.helm, ellP(0, hy - hr * .1, hr * 1.18, hr * 1.18), { rim: 1 }); part(c, st, [0, hy - hr * .5, hr * 1.2, hr * .9], K.visor, k => { k.moveTo(-hr * .1, hy - hr * .55); k.quadraticCurveTo(hr * 1.4, hy - hr * .6, hr * 1.05, hy + hr * .3); k.lineTo(-hr * .1, hy + hr * .3); k.closePath(); }, { lw: .6 }); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(hr * .3, hy - hr * .4, hr * .3, hr * .15); }
    if (id === 'yanki') { c.strokeStyle = '#2a1a24'; c.lineWidth = 1.6; c.beginPath(); c.arc(-hr * .1, hy - hr * .1, hr * 1.12, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); part(c, st, [-hr * 1.4, hy - hr * .5, hr * .7, hr], K.phones, k => rr(k, -hr * 1.35, hy - hr * .45, hr * .65, hr * .95, 2), { rim: 1 }); }
    if (id === 'cark') { c.strokeStyle = '#3a2a1a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-hr, hy - hr * .55); c.lineTo(hr, hy - hr * .6); c.stroke(); part(c, st, [0, hy - hr * .9, hr, hr * .6], K.goggle, ellP(hr * .45, hy - hr * .6, hr * .38, hr * .3), { lw: .7 }); R2fill(c, hr * .45, hy - hr * .6, hr * .2, '#7fe0ff'); }
    if (id === 'boz') { part(c, st, [-hr * 1.3, hy - hr * 1.6, hr * 2.6, hr * 1.6], K.fur, k => { k.moveTo(-hr * 1.25, hy + hr * .2); k.quadraticCurveTo(-hr * 1.2, hy - hr * 1.5, hr * .2, hy - hr * 1.35); k.quadraticCurveTo(hr * 1.2, hy - hr * 1.2, hr * 1.1, hy - hr * .45); k.quadraticCurveTo(0, hy - hr * .8, -hr * .5, hy + hr * .5); k.closePath(); }, { rim: 1 }); part(c, st, [-hr, hy - hr * 1.8, hr * .6, hr * .6], K.fur, ellP(-hr * .55, hy - hr * 1.35, hr * .32, hr * .3)); part(c, st, [0, hy - hr * 1.8, hr * .6, hr * .6], K.fur, ellP(hr * .5, hy - hr * 1.3, hr * .3, hr * .28)); }
    if (id === 'merhem') { c.strokeStyle = '#d8dcdc'; c.lineWidth = 1.2; c.beginPath(); c.arc(hr * .3, hy - hr * .05, hr * .28, 0, TAU); c.stroke(); }
    if (id === 'kutle') { for (let i = 0; i < 3; i++) { const a = t * 2.4 + i * TAU / 3; R2fill(c, Math.cos(a) * hr * 1.7, hy - hr * .2 + Math.sin(a) * hr * .5, 1.8, '#8a9ae0'); } }
    if (id === 'gelgit') { c.fillStyle = K.trim; c.beginPath(); c.moveTo(-hr * .3, hy - hr * 1.1); c.lineTo(0, hy - hr * 1.7); c.lineTo(hr * .3, hy - hr * 1.1); c.fill(); }
    // ön kol + elde tutulan
    limb(c, st, 6.5, sh + 3, 12, 5, -.7 + sw * .3, K.body, () => {
      const g = st === 'detay' ? 1 : 1;
      if (id === 'akim') { const gl = .5 + .4 * Math.sin(t * 25); c.globalAlpha = gl; R2fill(c, 0, 2, 6, '#9fe6ff'); c.globalAlpha = 1; c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-3, 0); c.lineTo(1, 3); c.lineTo(-1, 4); c.lineTo(3, 8); c.stroke(); }
      else if (id === 'bastion') { c.rotate(.7); part(c, st, [-9, -9, 18, 18], '#e08a3a', k => hexP(k, 0, 0, 9.5), { rim: 1, lw: 1.2 }); c.strokeStyle = '#3a2410'; c.lineWidth = 1; c.beginPath(); hexP(c, 0, 0, 5.5); c.stroke(); }
      else if (id === 'golge') { c.rotate(-1.1); part(c, st, [-1.5, -16, 3, 16], '#d8dce8', k => { k.moveTo(-1.5, 0); k.lineTo(0, -16); k.lineTo(1.5, 0); k.closePath(); }, { rim: 1, lw: .6 }); c.fillStyle = '#2c2840'; c.fillRect(-2.5, 0, 5, 4); }
      else if (id === 'merhem') { const gl = .45 + .3 * Math.sin(t * 6); c.globalAlpha = gl; R2fill(c, 0, 3, 7, '#7ff0c8'); c.globalAlpha = 1; R2fill(c, 0, 3, 2.5, '#f0fff8'); }
      else if (id === 'kuyruklu') { c.globalAlpha = .5; R2fill(c, 0, 3, 6, '#ffd870'); c.globalAlpha = 1; c.fillStyle = '#fff6c0'; star(c, 0, 3, 4); }
      else if (id === 'yanki') { part(c, st, [-4, -1, 8, 8], '#2a1a24', k => rr(k, -4, -1, 8, 8, 2), { rim: 1 }); R2fill(c, 0, 3, 2.6, K.phones); }
      else if (id === 'gelgit') { c.globalAlpha = .7; R2fill(c, 0, 4, 5.5, '#5cc8dc'); c.globalAlpha = 1; R2fill(c, -1.5, 2.5, 1.8, '#e8fbff'); }
      else if (id === 'cark') { c.rotate(-1.3); part(c, st, [-2, -2, 14, 6], '#6a6f78', k => rr(k, 0, -3, 13, 5, 1.5), { rim: 1, lw: .7 }); part(c, st, [-1, 0, 4, 6], '#6b4528', k => rr(k, 0, 1, 3.5, 5, 1), { lw: .6 }); c.fillStyle = '#e0a858'; c.fillRect(12, -2.5, 2, 4); }
      else if (id === 'boz') { c.fillStyle = '#efe6d0'; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 2.2 - 1, 3); c.lineTo(i * 2.6, 8.5); c.lineTo(i * 2.2 + 1, 3); c.fill(); } R2fill(c, 0, 2, 3.2, K.fur); }
      else if (id === 'kutle') { c.globalAlpha = .4; R2fill(c, 0, 4, 7, '#6a5ad0'); c.globalAlpha = 1; R2fill(c, 0, 4, 4, '#0c0a18'); c.strokeStyle = '#b8b0ff'; c.lineWidth = 1; c.beginPath(); c.arc(0, 4, 4, 0, TAU); c.stroke(); }
      void g;
    });
  }
  const R2fill = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); }
  function hexP(k, x, y, r) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; i ? k.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : k.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } k.closePath(); }
  function gear(c, x, y, r, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 16; i++) { const q = i % 2 ? r : r * 1.3, b = i * TAU / 16; c.lineTo(Math.cos(b) * q, Math.sin(b) * q); } c.closePath(); c.fill(); c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(0, 0, r * .4, 0, TAU); c.fill(); c.restore(); }
  // gölge + halka
  function base(c, st, x, y, col, sc = 1, t = 0) {
    c.save(); c.translate(x, y); c.scale(sc, sc);
    c.globalAlpha = .3; c.fillStyle = '#000'; c.beginPath(); c.ellipse(5, -16, 10, 22, -.35, 0, TAU); c.fill();
    c.globalAlpha = .5; c.beginPath(); c.ellipse(0, 0, 14, 5.5, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    c.fillStyle = '#1d1814'; c.beginPath(); c.ellipse(0, 1, 19, 7.5, 0, 0, TAU); c.fill();
    c.lineWidth = st === 'kontur' ? 4 : 3.2; c.strokeStyle = col; c.beginPath(); c.ellipse(0, 0, 19, 7.5, 0, 0, TAU); c.stroke();
    if (st === 'kontur') { c.lineWidth = 1.5; c.strokeStyle = '#1a120c'; c.beginPath(); c.ellipse(0, 0, 21, 9.3, 0, 0, TAU); c.stroke(); }
    c.restore();
  }
  return { hero, base, shade };
})();
