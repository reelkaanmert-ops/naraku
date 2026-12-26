// Kodla çizilen grafikler: minyatür figür tarzı (üstten ışık, uzun gölge, taban halkası).
window.R = (() => {
  const TAU = Math.PI * 2;
  const shade = (hex, k) => { // k<0 koyulaştır, k>0 aç
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
  };
  const lit = (c, x, y, h, col) => { // üstten ışıklı dikey gradyan
    const g = c.createLinearGradient(x, y - h, x, y + h);
    g.addColorStop(0, shade(col, .28)); g.addColorStop(.55, col); g.addColorStop(1, shade(col, -.35)); return g;
  };
  const ell = (c, x, y, rx, ry, fill) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fillStyle = fill; c.fill(); };

  // Uzun gölge: ışık önden-yukarıdan, gölge figürün arkasına (yukarı) uzar
  function shadow(c, x, y, r, len = 2.2) {
    c.save(); c.globalAlpha = .32; c.fillStyle = '#000';
    c.beginPath(); c.ellipse(x + r * .35, y - r * len * .45, r * .8, r * len * .55, -.35, 0, TAU); c.fill();
    c.globalAlpha = .45; ell(c, x, y, r * 1.05, r * .42, '#000'); c.restore();
  }
  function ring(c, x, y, col, t) {
    c.save();
    ell(c, x, y + 1, 20, 8, '#1d1814');
    c.lineWidth = 3.2; c.strokeStyle = col; c.beginPath(); c.ellipse(x, y, 20, 8, 0, 0, TAU); c.stroke();
    c.globalAlpha = .35 + .15 * Math.sin(t * 3); c.lineWidth = 7; c.beginPath(); c.ellipse(x, y, 22, 9.5, 0, 0, TAU); c.stroke();
    c.restore();
  }
  const legs = (c, x, y, t, moving, col, sp = 4) => {
    const s = moving ? Math.sin(t * 12) * 4 : 0;
    c.fillStyle = col;
    c.fillRect(x - sp - 2, y - 12 + Math.max(0, s) * .3, 4, 12 - Math.max(0, s) * .3);
    c.fillRect(x + sp - 2, y - 12 + Math.max(0, -s) * .3, 4, 12 - Math.max(0, -s) * .3);
    ell(c, x - sp + s * .4, y, 3.4, 1.8, shade(col, -.4)); ell(c, x + sp - s * .4, y, 3.4, 1.8, shade(col, -.4));
  };
  const head = (c, x, y, r = 6.5) => { ell(c, x, y, r, r, lit(c, x, y, r, '#d9a984')); };

  // Kahramanlar. f: yön (1 sağ, -1 sol), a: saldırı anı 0..1, gold: 20. seviye görünümü
  function hero(c, id, x, y, t, f, moving, a = 0, gold = false) {
    c.save(); c.translate(x, y); c.scale(f, 1);
    const G = gold ? '#d8b040' : null;
    if (id === 'savasci') {
      // pelerin
      c.fillStyle = lit(c, 0, -20, 14, G || '#8e1f25'); c.beginPath(); c.moveTo(-9, -30); c.lineTo(-15, -4); c.lineTo(-3, -8); c.closePath(); c.fill();
      legs(c, 0, 0, t, moving, G ? shade(G, -.2) : '#5a5f66');
      c.fillStyle = lit(c, 0, -20, 12, G || '#8d949c'); c.beginPath(); c.moveTo(-10, -30); c.quadraticCurveTo(0, -35, 10, -30); c.lineTo(9, -11); c.lineTo(-9, -11); c.closePath(); c.fill();
      c.fillStyle = G || '#b3262d'; c.fillRect(-9, -15, 18, 3);
      head(c, 0, -38);
      c.fillStyle = '#7a5233'; c.beginPath(); c.moveTo(-6, -36); c.quadraticCurveTo(0, -25, 6, -36); c.lineTo(4, -33); c.quadraticCurveTo(0, -29, -4, -33); c.fill();
      c.fillStyle = lit(c, 0, -44, 5, G || '#9aa1a8'); c.beginPath(); c.arc(0, -40, 7.5, Math.PI, 0); c.fill();
      // kalkan
      c.fillStyle = lit(c, -12, -20, 9, '#6e2a20'); c.beginPath(); c.ellipse(-11, -21, 6, 9, 0, 0, TAU); c.fill();
      c.strokeStyle = G || '#cfd5da'; c.lineWidth = 1.6; c.stroke();
      // kılıç (savururken döner)
      c.save(); c.translate(10, -22); c.rotate(-1.1 + a * 2.6);
      c.fillStyle = '#6b4a2c'; c.fillRect(-1.5, -2, 3, 7); c.fillStyle = '#a77a3a'; c.fillRect(-5, -3, 10, 2.5);
      c.fillStyle = lit(c, 0, -14, 10, G || '#dfe5ea'); c.beginPath(); c.moveTo(-2, -3); c.lineTo(0, -26); c.lineTo(2, -3); c.fill();
      c.restore();
    } else if (id === 'okcu') {
      legs(c, 0, 0, t, moving, '#4d3b28', 3.5);
      c.fillStyle = '#6b4a2c'; c.fillRect(-11, -30, 5, 17); // sadak
      c.fillStyle = '#ddd'; c.fillRect(-10.5, -34, 1.2, 5); c.fillRect(-8, -34, 1.2, 5);
      c.fillStyle = lit(c, 0, -20, 11, G || '#3f7a3a'); c.beginPath(); c.moveTo(-8, -30); c.quadraticCurveTo(0, -34, 8, -30); c.lineTo(9, -10); c.lineTo(-9, -10); c.closePath(); c.fill();
      c.fillStyle = '#5c4a30'; c.fillRect(-8, -16, 16, 2.5);
      head(c, 0, -37, 6);
      c.fillStyle = lit(c, 0, -42, 8, G || '#2f5e2b'); c.beginPath(); c.moveTo(-8, -35); c.quadraticCurveTo(-1, -54, 9, -36); c.quadraticCurveTo(4, -43, -8, -35); c.fill();
      c.beginPath(); c.moveTo(-8, -35); c.lineTo(-10, -28); c.lineTo(-5, -31); c.fill();
      // yay (gerilir)
      c.save(); c.translate(11, -22);
      c.strokeStyle = G || '#8b5a2b'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -15); c.quadraticCurveTo(10, 0, 0, 15); c.stroke();
      c.strokeStyle = '#eee'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, -15); c.lineTo(-a * 7, 0); c.lineTo(0, 15); c.stroke();
      c.restore();
    } else {
      // büyücü: cübbe yere kadar
      const sw = moving ? Math.sin(t * 12) * 1.5 : 0;
      c.fillStyle = lit(c, 0, -16, 16, G || '#6a3ea1'); c.beginPath(); c.moveTo(-8, -30); c.quadraticCurveTo(0, -34, 8, -30); c.lineTo(12 + sw, 0); c.lineTo(-12 - sw, 0); c.closePath(); c.fill();
      c.fillStyle = shade('#6a3ea1', -.45); c.fillRect(-12 - sw, -2, 24 + sw * 2, 2);
      c.fillStyle = '#c9a64a'; c.fillRect(-8, -18, 16, 2);
      head(c, 0, -36, 6);
      c.fillStyle = '#eeeeee'; c.beginPath(); c.moveTo(-5, -34); c.quadraticCurveTo(0, -18, 5, -34); c.fill();
      c.fillStyle = lit(c, 0, -50, 10, G || '#5a3290'); c.beginPath(); c.moveTo(-11, -40); c.lineTo(11, -40); c.lineTo(3, -62); c.quadraticCurveTo(1, -58, -11, -40); c.fill();
      ell(c, 0, -40, 12, 3, G ? shade(G, -.3) : '#4d2c78');
      // asa
      c.strokeStyle = '#7a5233'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(12, 0); c.lineTo(13, -44); c.stroke();
      const glow = .5 + .5 * Math.sin(t * 4) + a;
      c.globalAlpha = .35 * glow; ell(c, 13, -49, 9, 9, '#9fe6ff'); c.globalAlpha = 1;
      c.fillStyle = '#bff0ff'; c.beginPath(); c.moveTo(13, -55); c.lineTo(17, -49); c.lineTo(13, -44); c.lineTo(9, -49); c.closePath(); c.fill();
    }
    c.restore();
  }

  // Canavarlar
  function enemy(c, e, t) {
    const x = e.x, y = e.y, f = e.vx < 0 ? -1 : 1, k = e.type;
    c.save(); c.translate(x, y); c.scale(f, 1);
    const fl = e.flash > 0, fz = e.frozen > 0;
    if (k === 'yarasa') {
      const w = Math.sin(t * 18 + e.seed) * 6;
      c.translate(0, -18 + Math.sin(t * 5 + e.seed) * 3);
      c.fillStyle = fl ? '#fff' : '#3b2e46';
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -8 - w, -16, -2 + w * .4); c.quadraticCurveTo(-9, 0, 0, 3); c.quadraticCurveTo(9, 0, 16, -2 + w * .4); c.quadraticCurveTo(10, -8 - w, 0, 0); c.fill();
      ell(c, 0, 0, 5, 5, fl ? '#fff' : lit(c, 0, 0, 5, '#4a3a56'));
      c.fillStyle = '#ff5a4a'; c.fillRect(1, -2, 1.6, 1.6); c.fillRect(3.4, -2, 1.6, 1.6);
    } else if (k === 'goblin') {
      legs(c, 0, 0, t + e.seed, true, '#3e5a22', 3);
      c.fillStyle = fl ? '#fff' : lit(c, 0, -14, 8, '#7a5a34'); c.beginPath(); c.ellipse(0, -14, 7, 7.5, 0, 0, TAU); c.fill();
      ell(c, 0, -25, 6.5, 6, fl ? '#fff' : lit(c, 0, -25, 6, '#6f9a3c'));
      c.fillStyle = fl ? '#fff' : '#6f9a3c'; c.beginPath(); c.moveTo(-5, -27); c.lineTo(-13, -31); c.lineTo(-5, -23); c.fill(); c.beginPath(); c.moveTo(5, -27); c.lineTo(13, -31); c.lineTo(5, -23); c.fill();
      c.fillStyle = '#ffd23a'; c.fillRect(1, -27, 2, 2); c.fillRect(4, -27, 2, 2);
      c.strokeStyle = '#8d949c'; c.lineWidth = 2; c.beginPath(); c.moveTo(7, -14); c.lineTo(13, -22); c.stroke();
    } else if (k === 'iskelet' || k === 'zirhli' || k === 'okcuIsk') {
      const big = k === 'zirhli' ? 1.3 : 1; c.scale(big, big);
      const bone = fl ? '#fff' : '#e6dcc3';
      legs(c, 0, 0, t + e.seed, true, bone, 3);
      c.fillStyle = fl ? '#fff' : lit(c, 0, -18, 8, bone);
      for (let i = 0; i < 4; i++) c.fillRect(-6, -24 + i * 3.4, 12, 2);
      c.fillRect(-1, -25, 2, 14);
      if (k === 'zirhli') { c.fillStyle = fl ? '#fff' : lit(c, 0, -18, 9, '#7d848b'); c.fillRect(-8, -25, 16, 13); }
      ell(c, 0, -31, 6.5, 6.5, fl ? '#fff' : lit(c, 0, -31, 6.5, bone));
      c.fillStyle = '#1a1410'; c.fillRect(0, -33, 2.4, 2.6); c.fillRect(3.2, -33, 2.4, 2.6);
      if (k === 'zirhli') { c.fillStyle = fl ? '#fff' : '#5c6167'; c.beginPath(); c.arc(0, -33, 7.5, Math.PI, 0); c.fill(); }
      if (k === 'okcuIsk') { c.strokeStyle = '#7a5233'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(8, -32); c.quadraticCurveTo(15, -20, 8, -8); c.stroke(); }
      else { c.strokeStyle = '#9aa1a8'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(7, -18); c.lineTo(14, -30); c.stroke(); }
    }
    if (fz) { c.globalAlpha = .45; ell(c, 0, -16, 12, 18, '#9fe6ff'); }
    c.restore();
  }

  function boss(c, b, t) {
    const x = b.x, y = b.y, f = b.vx < 0 ? -1 : 1, fl = b.flash > 0;
    c.save(); c.translate(x, y); c.scale(f, 1);
    if (b.bid === 'sovalye') {
      c.scale(1.7, 1.7);
      legs(c, 0, 0, t, true, '#2a2a30', 4.5);
      c.fillStyle = fl ? '#fff' : lit(c, 0, -20, 13, '#33343c'); c.beginPath(); c.moveTo(-11, -31); c.quadraticCurveTo(0, -36, 11, -31); c.lineTo(10, -10); c.lineTo(-10, -10); c.fill();
      c.fillStyle = '#5a0f14'; c.beginPath(); c.moveTo(-10, -31); c.lineTo(-16, -3); c.lineTo(-4, -8); c.fill();
      ell(c, 0, -39, 7.5, 8, fl ? '#fff' : lit(c, 0, -39, 8, '#2a2b31'));
      c.fillStyle = '#ff3a2a'; c.fillRect(1, -40, 6, 1.8);
      c.save(); c.translate(11, -22); c.rotate(-1 + (b.atk || 0) * 2.4);
      c.fillStyle = lit(c, 0, -18, 12, '#3a3d44'); c.beginPath(); c.moveTo(-2.5, -3); c.lineTo(0, -34); c.lineTo(2.5, -3); c.fill(); c.restore();
    } else if (b.bid === 'goblinSef') {
      c.scale(2, 2);
      legs(c, 0, 0, t, true, '#3e5a22', 5);
      c.fillStyle = fl ? '#fff' : lit(c, 0, -16, 12, '#7a5a34'); c.beginPath(); c.ellipse(0, -16, 11, 11, 0, 0, TAU); c.fill();
      ell(c, 0, -31, 8, 7.5, fl ? '#fff' : lit(c, 0, -31, 8, '#5f8a30'));
      c.fillStyle = '#e0b030'; c.beginPath(); c.moveTo(-7, -36); c.lineTo(-5, -44); c.lineTo(-2, -38); c.lineTo(0, -45); c.lineTo(2, -38); c.lineTo(5, -44); c.lineTo(7, -36); c.fill();
      c.fillStyle = '#5f8a30'; c.beginPath(); c.moveTo(-7, -32); c.lineTo(-16, -37); c.lineTo(-7, -28); c.fill(); c.beginPath(); c.moveTo(7, -32); c.lineTo(16, -37); c.lineTo(7, -28); c.fill();
      c.fillStyle = '#ffd23a'; c.fillRect(1, -33, 2.4, 2.4); c.fillRect(4.5, -33, 2.4, 2.4);
      c.strokeStyle = '#6b4a2c'; c.lineWidth = 3; c.beginPath(); c.moveTo(10, -14); c.lineTo(17, -32); c.stroke();
      ell(c, 17, -33, 5, 5, '#5a5f66');
    } else {
      // Kemik Ejderi
      c.scale(1.5, 1.5);
      const w = Math.sin(t * 3) * 6, bone = fl ? '#fff' : '#e3d8bd';
      c.fillStyle = 'rgba(227,216,189,.55)';
      c.beginPath(); c.moveTo(-4, -26); c.lineTo(-38, -50 - w); c.lineTo(-30, -30); c.lineTo(-24, -40 - w); c.lineTo(-18, -24); c.fill();
      c.beginPath(); c.moveTo(4, -26); c.lineTo(38, -50 - w); c.lineTo(30, -30); c.lineTo(24, -40 - w); c.lineTo(18, -24); c.fill();
      c.strokeStyle = bone; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(-30, 0, -36, -10); c.stroke();
      legs(c, -4, 0, t, true, bone, 7);
      c.fillStyle = lit(c, 0, -20, 14, bone);
      for (let i = 0; i < 5; i++) c.fillRect(-12 + i, -30 + i * 4, 24 - i * 2, 2.5);
      c.fillRect(-1.5, -32, 3, 22);
      c.save(); c.translate(10, -36);
      c.fillStyle = lit(c, 6, 0, 8, bone); c.beginPath(); c.moveTo(0, -6); c.lineTo(18, -2); c.lineTo(18, 3); c.lineTo(0, 6); c.fill();
      c.fillStyle = '#ff6a2a'; c.fillRect(6, -3, 3, 2.5);
      c.restore();
    }
    c.restore();
  }

  // Zindan zemini: bir kez çizilir
  function floor(W) {
    const cv = document.createElement('canvas'); cv.width = W.w; cv.height = W.h; const c = cv.getContext('2d');
    c.fillStyle = W.wall; c.fillRect(0, 0, W.w, W.h);
    const ts = 48; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < W.h; y += ts) for (let x = 0; x < W.w; x += ts) {
      const off = (y / ts) % 2 ? ts / 2 : 0, v = rnd() * .14 - .07;
      c.fillStyle = shade(W.floor, v); c.fillRect(x - off + 1, y + 1, ts - 2, ts - 2);
      c.fillStyle = 'rgba(255,240,210,.05)'; c.fillRect(x - off + 1, y + 1, ts - 2, 3);
      if (rnd() < .12) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1; c.beginPath(); const sx = x - off + rnd() * ts, sy = y + rnd() * ts; c.moveTo(sx, sy); c.lineTo(sx + rnd() * 18 - 9, sy + rnd() * 18); c.lineTo(sx + rnd() * 24 - 12, sy + rnd() * 26); c.stroke(); }
      if (rnd() < .04) { ell(c, x - off + rnd() * ts, y + rnd() * ts, 3, 2, '#d8cfb4'); }
    }
    // duvar kenarı
    const g = c.createLinearGradient(0, 0, 0, 60); g.addColorStop(0, '#120e0b'); g.addColorStop(1, 'rgba(18,14,11,0)');
    c.fillStyle = g; c.fillRect(0, 0, W.w, 60);
    c.strokeStyle = '#1a1511'; c.lineWidth = 18; c.strokeRect(9, 9, W.w - 18, W.h - 18);
    c.strokeStyle = '#5c5146'; c.lineWidth = 2; c.strokeRect(18, 18, W.w - 36, W.h - 36);
    return cv;
  }
  const TORCHES = W => { const a = []; for (let y = 120; y < W.h - 60; y += 220) { a.push([22, y], [W.w - 22, y]); } for (let x = 140; x < W.w; x += 240) a.push([x, 20]); return a; };
  function torches(c, W, t, list) {
    for (const [x, y] of list) {
      const fl = .8 + .2 * Math.sin(t * 9 + x) * Math.sin(t * 13 + y);
      const g = c.createRadialGradient(x, y, 2, x, y, 120 * fl); g.addColorStop(0, 'rgba(255,170,70,.32)'); g.addColorStop(1, 'rgba(255,140,50,0)');
      c.fillStyle = g; c.fillRect(x - 130, y - 130, 260, 260);
      c.fillStyle = '#5a3d22'; c.fillRect(x - 2, y - 2, 4, 10);
      ell(c, x, y - 5, 4 * fl, 7 * fl, '#ffb347'); ell(c, x, y - 4, 2, 4, '#fff2b0');
    }
  }

  // Menü ve kartlar için SVG ikonlar
  const ICON = {
    arc: '<path d="M8 32a17 17 0 0 1 32 0"/><path d="M24 40V10l-3 4m3-4 3 4M19 34h10"/>', shield: '<path d="M24 6l14 5v11c0 9-6 15-14 20C16 37 10 31 10 22V11z"/><path d="M24 14v20"/>',
    whirl: '<circle cx="24" cy="24" r="16" stroke-dasharray="7 5"/><path d="M24 24l13-9"/><path d="M30 8l7 7-3 3"/>', horn: '<path d="M8 20h8l14-10v28L16 28H8z"/><path d="M36 18q4 6 0 12M40 14q7 10 0 20"/>',
    skin: '<path d="M12 10h24v14c0 8-5 13-12 16-7-3-12-8-12-16z"/><path d="M12 18h24M13 26h22"/>', blood: '<path d="M24 6c8 11 12 17 12 23a12 12 0 0 1-24 0c0-6 4-12 12-23z"/><path d="M19 30a5 5 0 0 0 5 5"/>',
    quake: '<path d="M6 38h36"/><path d="M10 38l5-9 5 6 4-13 4 9 5-5 5 12"/><path d="M24 6v8M17 9l3 5M31 9l-3 5"/>', multi: '<path d="M8 40L40 8M8 40l24-28M8 40l28-24"/><path d="M34 8h6v6"/>',
    pierce: '<path d="M4 24h38m-6-6 6 6-6 6"/><circle cx="16" cy="24" r="6"/><circle cx="30" cy="24" r="6"/>', rain: '<path d="M12 6v14m4-4-4 4-4-4M24 10v14m4-4-4 4-4-4M36 6v14m4-4-4 4-4-4"/><path d="M6 36h36"/>',
    poison: '<path d="M24 6c7 10 11 15 11 21a11 11 0 0 1-22 0c0-6 4-11 11-21z"/><circle cx="20" cy="29" r="2.5"/><circle cx="28" cy="24" r="1.5"/>', draw: '<path d="M14 6q18 18 0 36"/><path d="M14 6l14 18-14 18"/><path d="M28 24h14m-5-5 5 5-5 5"/>',
    eye: '<path d="M4 24q20-18 40 0q-20 18-40 0z"/><circle cx="24" cy="24" r="6"/>', trap: '<path d="M8 36l5-14 5 14 6-18 6 18 5-14 5 14"/><path d="M5 40h38"/>',
    blast: '<circle cx="24" cy="24" r="7"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8M10 10l6 6M32 32l6 6M38 10l-6 6M16 32l-6 6"/>', bolt: '<path d="M28 4L12 27h11l-4 17 17-24H25z"/>',
    ice: '<path d="M24 4v40M7 14l34 20M41 14 7 34"/><path d="M19 8l5 4 5-4M19 40l5-4 5 4"/>', meteor: '<circle cx="30" cy="30" r="9"/><path d="M8 8l15 15M6 19l13 9M19 6l9 13"/>',
    orbs: '<circle cx="24" cy="24" r="5"/><circle cx="24" cy="24" r="16" stroke-dasharray="3 5"/><circle cx="24" cy="8" r="4"/><circle cx="38" cy="32" r="4"/>', mana: '<path d="M14 6h20M14 42h20M16 6c0 12 16 12 16 18s-16 6-16 18M32 6c0 12-16 12-16 18s16 6 16 18"/>',
    flame: '<path d="M24 4c4 8 12 12 12 22a12 12 0 0 1-24 0c0-6 3-9 6-12 0 5 2 7 4 8 0-8 2-13 2-18z"/>', power: '<path d="M24 42V8m-10 10 10-10 10 10"/><path d="M14 32h20"/>',
    heart: '<path d="M24 40S6 29 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z"/>', speed: '<path d="M18 12h24M10 24h32M18 36h24M4 12h7M4 36h7"/>',
    magnet: '<path d="M10 8v16a14 14 0 0 0 28 0V8h-9v16a5 5 0 0 1-10 0V8z"/><path d="M10 15h9M29 15h9"/>', book: '<path d="M24 12c-6-4-12-4-18-2v28c6-2 12-2 18 2 6-4 12-4 18-2V10c-6-2-12-2-18 2z"/><path d="M24 12v28"/>',
    regen: '<circle cx="24" cy="24" r="18"/><path d="M24 14v20M14 24h20"/>', coin: '<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="10"/><path d="M24 19v10"/>',
    thorns: '<path d="M24 8l12 4v10c0 8-5 13-12 17-7-4-12-9-12-17V12z"/><path d="M4 18h6M38 18h6M24 2v4M6 34l6-3M42 34l-6-3"/>', guard: '<circle cx="24" cy="24" r="18"/><path d="M24 14l8 3v6c0 5-3 8-8 10-5-2-8-5-8-10v-6z"/>',
    bomb: '<circle cx="21" cy="28" r="13"/><path d="M30 18l5-5M37 7v4M41 11h-4M35 13l3 3"/>', sword: '<path d="M34 6h8v8L20 36l-8-8z"/><path d="M10 26l12 12M8 40l6-6"/>',
    star: '<path d="M24 5l5.5 12 13 1.4-9.7 8.7 2.8 12.9L24 33.4 12.4 40l2.8-12.9-9.7-8.7 13-1.4z"/>', potion: '<path d="M19 6h10M20 6v10L11 32a8 8 0 0 0 7 12h12a8 8 0 0 0 7-12L28 16V6"/><path d="M14 30h20"/>',
    // menü
    shop: '<path d="M6 18h36l-3 24H9z"/><path d="M16 18v-4a8 8 0 0 1 16 0v4"/>', gacha: '<rect x="8" y="16" width="32" height="26" rx="3"/><path d="M8 24h32M24 16v26M24 16c-4-8-12-8-12-2s12 2 12 2c4-8 12-8 12-2s-12 2-12 2"/>',
    battle: '<path d="M10 38L34 14M34 14l4-8 4 4-8 4M38 38L14 14M14 14l-4-8-4 4 8 4"/>', quest: '<rect x="10" y="6" width="28" height="36" rx="3"/><path d="M16 16h16M16 24h16M16 32h10"/>',
    hero: '<circle cx="24" cy="15" r="8"/><path d="M8 42c2-10 8-15 16-15s14 5 16 15"/>',
    silah: '<path d="M34 6h8v8L20 36l-8-8z"/><path d="M10 26l12 12M8 40l6-6"/>', zirh: '<path d="M12 8l12-2 12 2 4 10-6 2v22H14V20l-6-2z"/>',
    yuzuk: '<circle cx="24" cy="28" r="12"/><path d="M18 14l6-8 6 8z"/>', kolye: '<path d="M8 6q16 24 32 0"/><path d="M24 30l6 6-6 8-6-8z"/>',
    pause: '<path d="M16 10v28M32 10v28"/>',
    // özel kahraman simgeleri
    hbolt: '<path d="M27 4L13 26h10l-3 18 15-24H25z"/><path d="M6 14l5 3M42 30l-5-3"/>', hhex: '<path d="M24 5l16 9.5v19L24 43 8 33.5v-19z"/><path d="M24 14l8 4.7v9.6L24 33l-8-4.7v-9.6z"/>',
    hblade: '<path d="M10 38L32 8l2 2-20 30z"/><path d="M38 38L16 8l-2 2 20 30z"/><path d="M8 34l6 6M40 34l-6 6"/>', hheal: '<rect x="8" y="8" width="32" height="32" rx="8"/><path d="M24 15v18M15 24h18"/>',
    hstar: '<path d="M30 6l3.5 8 8.5 1-6.4 5.8 1.9 8.5L30 25l-7.5 4.3 1.9-8.5L18 15l8.5-1z"/><path d="M20 28L6 42M16 24L8 30M24 32l-6 8"/>', hsound: '<path d="M8 20h7l11-9v26l-11-9H8z"/><path d="M32 18q4 6 0 12M36 13q8 11 0 22M40 8q12 16 0 32"/>',
    hwave: '<path d="M4 30q6-8 12 0t12 0 12 0 6 0"/><path d="M4 38q6-8 12 0t12 0 12 0"/><path d="M14 22q2-14 18-14-8 4-6 12"/>', hgear: '<circle cx="24" cy="24" r="7"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/><circle cx="24" cy="24" r="13"/>',
    hpaw: '<ellipse cx="24" cy="31" rx="10" ry="8"/><circle cx="12" cy="19" r="4"/><circle cx="20" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="36" cy="19" r="4"/>', horbit: '<circle cx="24" cy="24" r="7"/><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(-25 24 24)"/><circle cx="40" cy="16" r="3"/>',
  };
  const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${ICON[k] || ICON.star}</svg>`;

  // Menü için kahramanı küçük bir canvas'a çiz
  function portrait(cv, id, gold = false, ringCol) {
    const c = cv.getContext('2d'), s = cv.width / 90; c.clearRect(0, 0, cv.width, cv.height);
    c.save(); c.scale(s, s);
    const g = c.createRadialGradient(45, 70, 4, 45, 70, 55); g.addColorStop(0, 'rgba(255,190,110,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 90, 110);
    const g2 = c.createLinearGradient(0, 0, 0, 110); g2.addColorStop(0, CH.shade(CH.COLORS[id], .35)); g2.addColorStop(1, CH.shade(CH.COLORS[id], -.35)); c.fillStyle = g2; c.fillRect(0, 0, 90, 110); c.scale(.45, .44); CH.portrait(c, id, 0);
    c.restore();
  }
  return { shade, ell, shadow, ring, hero, enemy, boss, floor, torches, TORCHES, ICON, svg, portrait, lit };
})();
