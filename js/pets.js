// Pet (yoldaş) çizimleri ve hareketleri. Zindan Dalgaları, taslak (22 Ara).
// PET.draw(g, id, {x,y,s,f,t,ph,r,a,lv})
//   x,y: petin yere bastığı nokta · s: ölçek (1 ≈ 110 birim genişlik) · f: yön (1 sağ, -1 sol)
//   t: saniye · ph: adım evresi (gidilen yola bağlı) · r: 0 bekliyor … 1 koşuyor · a: saldırı anı 0..1 (0 = saldırmıyor) · lv: seviye
// ctx.filter kullanılmaz (iPhone Safari desteklemez).
window.PET = (() => {
  const TAU = Math.PI * 2, { sin, cos, PI, max, min, abs, atan2, hypot } = Math;
  const cl = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  const ss = (a, b, v) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
  const bump = (a, b, c, d, v) => ss(a, b, v) * (1 - ss(c, d, v)); // a-b arası çık, c-d arası in
  const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const shade = (h, k) => `rgb(${hx(h).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).join()})`;
  const rgba = (h, a) => `rgba(${hx(h).join()},${a})`;
  const LINE = '#07060a';
  let G, RIM = '#ffffff';
  const P = f => { const p = new Path2D; f(p); return p; };
  const ell = (x, y, a, b, r = 0) => P(p => p.ellipse(x, y, a, b, r, 0, TAU));
  const poly = (...q) => P(p => { p.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) p.lineTo(q[i], q[i + 1]); p.closePath(); });
  // boyalı parça: üstten ışık, alt-sağda yumuşak gölge, üst kenarda renkli ışık, ince kontur
  function part(p, col, [x, y, w, h], o = {}) {
    G.save(); G.clip(p);
    const g = G.createLinearGradient(x + w * .35, y, x + w * .6, y + h);
    g.addColorStop(0, shade(col, o.hi ?? .24)); g.addColorStop(.4, col); g.addColorStop(1, shade(col, -(o.lo ?? .62)));
    G.fillStyle = g; G.fillRect(x - 30, y - 30, w + 60, h + 60);
    if (o.tex) o.tex();
    const cres = (dx, dy, c) => { const q = new Path2D; q.rect(x - 80, y - 80, w + 160, h + 160); q.addPath(p, new DOMMatrix().translate(dx, dy)); G.fillStyle = c; G.fill(q, 'evenodd'); };
    const d = o.d ?? min(w, h) * .07;
    for (let i = 1; i < 4; i++) cres(-d * i * .8, -d * i, 'rgba(0,0,0,.15)');
    if (o.rim !== 0) { cres(.3, 1.6, rgba(RIM, .2 * (o.rim ?? 1))); cres(.2, .8, rgba(RIM, .38 * (o.rim ?? 1))); }
    G.restore();
    G.lineWidth = o.lw ?? 1.1; G.strokeStyle = LINE; G.lineJoin = 'round'; G.stroke(p);
  }
  function limb(x1, y1, r1, x2, y2, r2, col, o) {
    const a = atan2(y2 - y1, x2 - x1);
    part(P(p => { p.arc(x1, y1, r1, a + PI / 2, a - PI / 2); p.arc(x2, y2, r2, a - PI / 2, a + PI / 2); p.closePath(); }), col,
      [min(x1 - r1, x2 - r2), min(y1 - r1, y2 - r2), abs(x2 - x1) + r1 + r2, abs(y2 - y1) + r1 + r2], { d: 1, ...o });
  }
  // eklemleri görünmeyen tek parça uzuv: [[x,y,yarıçap],...]
  function chain(ps, col, o = {}) {
    const U = new Path2D; for (let i = 1; i < ps.length; i++) { const [x1, y1, r1] = ps[i - 1], [x2, y2, r2] = ps[i], a = atan2(y2 - y1, x2 - x1); const q = new Path2D; q.arc(x1, y1, r1, a + PI / 2, a - PI / 2 + TAU); q.arc(x2, y2, r2, a - PI / 2, a + PI / 2); q.closePath(); U.addPath(q); }
    const sh = (dx, dy) => { const q = new Path2D; q.addPath(U, new DOMMatrix().translate(dx, dy)); return q; };
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y, r] of ps) { x0 = min(x0, x - r); x1 = max(x1, x + r); y0 = min(y0, y - r); y1 = max(y1, y + r); }
    const box = c => { G.fillStyle = c; G.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8); }, d = o.d ?? 1.3;
    G.lineWidth = 2.2; G.strokeStyle = LINE; G.lineJoin = 'round'; G.stroke(U);
    G.save(); G.clip(U); box(mixc(col, RIM, .42 * (o.rim ?? 1))); G.clip(sh(.3, 1.1)); box(shade(col, -.55));
    const g = G.createLinearGradient(x0, y0, mix(x0, x1, .4), y1); g.addColorStop(0, shade(col, o.hi ?? .14)); g.addColorStop(.45, col); g.addColorStop(1, shade(col, -.4)); G.fillStyle = g; G.fill(sh(-d, -d * .7)); if (o.tex) o.tex(x0, y0, x1 - x0, y1 - y0); G.restore();
  }
  const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], k))).join()})`; };
  const glow = (x, y, r, c, a) => { const g = G.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(.4, rgba(c, a * .35)); g.addColorStop(1, rgba(c, 0)); G.fillStyle = g; G.fillRect(x - r, y - r, r * 2, r * 2); };
  const strk = (f, c, w) => { G.beginPath(); f(G); G.strokeStyle = c; G.lineWidth = w; G.lineCap = G.lineJoin = 'round'; G.stroke(); };
  const eye = (x, y, c, s = 1, tilt = 0, open = 1) => { glow(x, y, 9 * s, c, .75 * open); G.save(); G.translate(x, y); G.rotate(tilt); G.scale(1, max(.12, open)); G.fillStyle = c; G.fill(ell(0, 0, 3 * s, 1.35 * s)); G.fillStyle = '#fffbea'; G.fill(ell(.3 * s, 0, 1.4 * s, .65 * s)); G.restore(); };
  const crack = (pts, c, a) => { const f = k => { k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); }; strk(f, rgba(c, a * .35), 4); strk(f, rgba(c, a), 1.3); strk(f, `rgba(255,240,200,${a * .7})`, .5); };
  // iki kemikli bacak: eklem noktası
  function ik(x1, y1, x2, y2, l1, l2, side) { let d = hypot(x2 - x1, y2 - y1); d = cl(d, abs(l1 - l2) + .5, l1 + l2 - .3); const a = atan2(y2 - y1, x2 - x1), k = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [x1 + cos(a + k * side) * l1, y1 + sin(a + k * side) * l1]; }
  // ayak yolu: yerde geriye kayar, havada öne gelir
  function step(u, amp, lift, st = .45) { u = ((u % 1) + 1) % 1; if (u < st) return [mix(amp, -amp, u / st), 0]; const w = (u - st) / (1 - st), e = w * w * (3 - 2 * w); return [mix(-amp, amp, e), -lift * sin(PI * w)]; }
  const flame = (x, y, w, h, bend, c, a) => { const g = G.createLinearGradient(x, y, x + bend, y - h); g.addColorStop(0, rgba(c, a)); g.addColorStop(.55, rgba(c, a * .6)); g.addColorStop(1, rgba(c, 0)); G.fillStyle = g; G.beginPath(); G.moveTo(x - w, y); G.quadraticCurveTo(x - w * .9 + bend * .2, y - h * .5, x + bend, y - h); G.quadraticCurveTo(x + w * 1.1 + bend * .3, y - h * .45, x + w, y); G.closePath(); G.fill(); };

  const A = {};

  // ---------------------------------------------------------------- KÖZ TAZISI
  A.tazi = q => {
    const { t, ph, r, a } = q, C = '#322c30', D = '#1b171b', E = '#ff6a1f';
    const cr = bump(0, .16, .22, .32, a), lp = bump(.22, .4, .6, .82, a), jaw = bump(.18, .34, .44, .49, a) + r * .12 * (1 + sin(ph * TAU)) / 2;
    const w = ph * TAU, br = sin(t * 2.2) * (1 - r);
    const bx = -9 * cr + 30 * lp, by = 8 * cr - 15 * lp - r * (3 + 3 * sin(w + .6)) + br * .5, pit = .1 * cr - .16 * lp + ss(.5, .62, a) * (1 - ss(.7, .9, a)) * .2 + r * .09 * sin(w), str = 1 + r * .07 * sin(w + 1.2) + .1 * lp - .05 * cr;
    const Bp = (x, y) => { x *= str; y += 46; return [bx + x * cos(pit) - y * sin(pit), by - 46 + x * sin(pit) + y * cos(pit)]; };
    const foot = (rx, off, air) => { const [fx, fy] = step(ph + off, 25, 17); return [mix(rx + fx * r, rx + bx + air[0], lp), mix(fy * r, by + air[1], lp)]; };
    const front = (off, dx, dark) => { const c = dark ? D : C, [sx, sy] = Bp(26 + dx, -45), [fx, fy] = foot(26 + dx, off, [26, -18]); const [ex, ey] = ik(sx, sy, fx - 1, fy - 3, 22, 25, 1); chain([[sx - 1, sy - 3, 8], [mix(sx, ex, .45), mix(sy, ey, .45), 6], [ex, ey, 4.1], [mix(ex, fx, .5), mix(ey, fy, .45), 3], [fx - 1, fy - 5, 2.4], [fx + 2, fy - 2, 2.2]], c, { rim: dark ? .3 : .8 }); part(P(p => { p.moveTo(fx - 5, fy - 5); p.quadraticCurveTo(fx + 3, fy - 8, fx + 9, fy - 1); p.lineTo(fx + 8, fy + 1); p.lineTo(fx - 4, fy + 1); p.closePath(); }), c, [fx - 5, fy - 8, 14, 9], { rim: .5, d: .8 }); };
    const hind = (off, dx, dark) => { const c = dark ? D : C, [hxx, hy] = Bp(-29 + dx, -47), [fx, fy] = foot(-38 + dx, off, [-14, -4]); const kx = fx - 9 - lp * 8, ky = fy - 18; const [ex, ey] = ik(hxx, hy, kx, ky, 20, 20, -1); chain([[hxx, hy, 10.5], [mix(hxx, ex, .55), mix(hy, ey, .55), 8.6], [ex, ey, 5.6], [mix(ex, kx, .55), mix(ey, ky, .55), 4], [kx, ky, 2.9], [fx - 1, fy - 5, 2.3], [fx + 2, fy - 2, 2.2]], c, { rim: dark ? .3 : .8 }); part(P(p => { p.moveTo(fx - 5, fy - 5); p.quadraticCurveTo(fx + 3, fy - 8, fx + 9, fy - 1); p.lineTo(fx + 8, fy + 1); p.lineTo(fx - 4, fy + 1); p.closePath(); }), c, [fx - 5, fy - 8, 14, 9], { rim: .5, d: .8 }); };
    front(.62, -4, 1); hind(.14, 5, 1);
    // kuyruk
    const [tx, ty] = Bp(-38, -52), tw = sin(t * 1.7) * 5 * (1 - r) + sin(w) * 5 * r, e1 = [tx - 24, ty + mix(16, -2, max(r, lp)) + tw * .4], e2 = [tx - 40, ty + mix(20, -8, max(r, lp)) + tw];
    strk(k => { k.moveTo(tx + 4, ty + 2); k.quadraticCurveTo(...e1, ...e2); }, LINE, 6.4); strk(k => { k.moveTo(tx + 4, ty + 2); k.quadraticCurveTo(...e1, ...e2); }, '#2b2529', 4.2);
    glow(...e2, 13, E, .5); for (let i = 0; i < 3; i++) flame(e2[0] - i * 2, e2[1] + 2, 3 - i * .5, 12 + 4 * sin(t * 11 + i * 2), -5 - 7 * r + sin(t * 9 + i) * 3, i ? '#ffb347' : E, .85);
    // gövde
    G.save(); G.translate(bx, by - 46); G.rotate(pit); G.scale(str, 1 + br * .012); G.translate(0, 46);
    const heat = .55 + .25 * sin(t * 3) + .5 * max(cr, lp);
    part(P(p => { p.moveTo(-39, -49); p.bezierCurveTo(-36, -59, -20, -58, -6, -57); p.bezierCurveTo(8, -56, 20, -66, 36, -63); p.bezierCurveTo(46, -56, 45, -40, 34, -31); p.bezierCurveTo(24, -25, 12, -29, 0, -37); p.bezierCurveTo(-10, -42, -20, -39, -28, -35); p.bezierCurveTo(-40, -35, -44, -42, -39, -49); p.closePath(); }), C, [-42, -66, 88, 40], {
      tex: () => { for (let i = 0; i < 6; i++) strk(k => { k.moveTo(5 + i * 5.4, -56 - i * .7); k.quadraticCurveTo(-1 + i * 5.6, -44, 6 + i * 5.2, -31); }, 'rgba(0,0,0,.42)', 2); for (let i = 0; i < 60; i++) { const x = -40 + (i * 37 % 84), y = -62 + (i * 23 % 32); strk(k => { k.moveTo(x, y); k.lineTo(x - 5, y + 2); }, i % 3 ? 'rgba(0,0,0,.35)' : 'rgba(255,225,205,.09)', .8); } } });
    crack([-28, -54, -24, -48, -27, -43, -21, -39], E, heat); crack([-24, -48, -16, -47, -12, -43], E, heat * .8); crack([14, -58, 17, -50, 13, -44, 18, -36], E, heat); crack([17, -50, 25, -47, 28, -40], E, heat * .85);
    // boyun
    part(P(p => { p.moveTo(18, -62); p.bezierCurveTo(28, -70, 36, -82, 48, -88); p.lineTo(60, -76); p.bezierCurveTo(54, -66, 50, -50, 40, -38); p.bezierCurveTo(30, -44, 22, -52, 18, -62); p.closePath(); }), C, [18, -88, 42, 50], { rim: .8 });
    G.globalCompositeOperation = 'lighter'; glow(28, -78, 26, E, .28); for (let i = 0; i < 17; i++) { const k = i / 16, x = mix(6, 47, k), y = mix(-58, -88, k * k * .5 + k * .5); flame(x, y + 3, 3.1, (9 + 5 * sin(k * PI)) * (.75 + .35 * sin(t * 8 + i * 1.9)) + 5 * lp, -6 - 9 * max(r, lp) + 3 * sin(t * 7 + i * 1.3), i % 3 ? '#d8420c' : '#ffa33a', .7); } G.globalCompositeOperation = 'source-over';
    // baş
    const look = (1 - r) * (1 - max(cr, lp)) * (ss(.2, .5, sin(t * .7)) * .22 - .05);
    G.translate(52, -81); G.rotate(-pit * .7 + look + .12 * cr + r * .1); 
    const ear = (dx, c) => part(P(p => { p.moveTo(-9 + dx, -5); p.quadraticCurveTo(-14 + dx - 9 * max(r, lp), -19 + 6 * max(r, lp), -13 + dx - 11 * max(r, lp) + sin(t * 5.3) * (sin(t * .9) > .8 ? 1.5 : 0), -25 + 11 * max(r, lp)); p.quadraticCurveTo(-3 + dx, -20, 1 + dx, -9); p.closePath(); }), c, [-24, -26, 28, 24], { d: 1.4 });
    ear(5, D);
    if (jaw > .05) { G.save(); G.fillStyle = '#2a0905'; G.fill(poly(0, 1, 23, 1, 20, 4 + 13 * jaw, 2, 7)); G.restore(); glow(10, 4, 15, E, .8 * jaw); }
    G.save(); G.translate(0, 3); G.rotate(jaw * .62); for (let i = 0; i < 5; i++) { G.fillStyle = '#e6dac0'; G.fill(poly(8 + i * 3, 1, 9.4 + i * 3, -3 - (i > 3 ? 2 : 0), 10.8 + i * 3, 1)); }
    part(P(p => { p.moveTo(-4, -2); p.lineTo(22, 0); p.quadraticCurveTo(25, 2, 21, 4); p.quadraticCurveTo(8, 8, -5, 6); p.closePath(); }), D, [-5, -2, 30, 9], { rim: .4, d: .8 }); G.restore();
    if (jaw > .05) for (let i = 0; i < 5; i++) { G.fillStyle = '#efe4cb'; G.fill(poly(9 + i * 3.5, 1, 10.8 + i * 3.5, 5 + (i > 2 ? 3 : 0), 12.6 + i * 3.5, 1)); }
    part(P(p => { p.moveTo(-13, 1); p.bezierCurveTo(-13, -12, -3, -14, 5, -10); p.bezierCurveTo(10, -7, 18, -7, 26, -5); p.quadraticCurveTo(30, -3, 27, 1); p.quadraticCurveTo(16, 4, 6, 3); p.quadraticCurveTo(-6, 9, -13, 1); p.closePath(); }), C, [-13, -14, 42, 21]);
    G.fillStyle = '#0a080a'; G.fill(ell(26.5, -3.4, 2.4, 1.9)); strk(k => { k.moveTo(13, -4.5); k.lineTo(21, -3); }, 'rgba(0,0,0,.6)', 1.2);
    ear(0, C); eye(6, -5.4, '#ffb52e', 1.05, .25); 
    G.restore();
    front(.5, 0, 0); hind(0, 0, 0);
  };

  // ---------------------------------------------------------------- KUZGUN
  A.kuzgun = q => {
    const { t, ph, r, a } = q, C = '#2a2633', D = '#15131b', E = '#b98cff', fly = ss(.15, .6, max(r, a > 0 ? 1 : 0));
    const dv = bump(.12, .4, .5, .85, a), cry = bump(.05, .12, .2, .3, a), fl = t * 11, s = mix(sin(fl), .35, dv), hang = sin(t * 2) * 3;
    const alt = -mix(24, 62, fly) + dv * 38 + (fly ? -s * 3 * (1 - dv) + hang * fly * .6 : 0), bx = dv * 34, rot = mix(-.62, -.05, fly) + dv * .75;
    G.save(); G.translate(bx, alt); G.rotate(rot);
    const feather = (x1, y1, x2, y2, w, c) => { const an = atan2(y2 - y1, x2 - x1), nx = -sin(an) * w, ny = cos(an) * w, mx = mix(x1, x2, .62), my = mix(y1, y2, .62); const p = P(k => { k.moveTo(x1, y1); k.quadraticCurveTo(mx + nx, my + ny, x2, y2); k.quadraticCurveTo(mx - nx, my - ny, x1, y1); }); G.fillStyle = c; G.fill(p); G.lineWidth = .8; G.strokeStyle = LINE; G.stroke(p); strk(k => { k.moveTo(x1, y1); k.lineTo(mix(x1, x2, .9), mix(y1, y2, .9)); }, 'rgba(190,170,255,.13)', .6); };
    const wing = far => {
      const sp = far ? .92 : 1, S = [far ? 9 : 4, -4], W = [S[0] + 9 - dv * 16, S[1] - 27 * s * sp - dv * 6], T = [S[0] - 13 - dv * 34, S[1] - 64 * s * sp - (1 - abs(s)) * 3], B0 = [S[0] - 27 - dv * 8, S[1] + 5 - 9 * s];
      for (let i = 10; i >= 0; i--) { const k = i / 10, b = [mix(W[0], S[0] - 6, k), mix(W[1], S[1], k)], e = [mix(T[0], B0[0], k) - sin(k * PI) * 13, mix(T[1], B0[1], k) + sin(k * PI) * 5 * (s > 0 ? 1 : -1)]; feather(...b, ...e, 5.2 - k, far ? D : shade(C, -.12 - .02 * i)); }
      if (true) part(P(k => { k.moveTo(S[0] + 5, S[1] + 5); k.quadraticCurveTo(W[0] + 7, mix(S[1], W[1], .5), W[0] + 2, W[1] - 2 * (s > 0 ? 1 : -1)); k.quadraticCurveTo(mix(W[0], T[0], .3) - 2, mix(W[1], T[1], .3), mix(W[0], T[0], .45), mix(W[1], T[1], .5)); k.quadraticCurveTo(S[0] - 10, mix(S[1], W[1], .55), S[0] - 13, S[1] + 3); k.closePath(); }), far ? D : C, [S[0] - 22, min(S[1], T[1]), 40, abs(T[1] - S[1]) + 8], { d: 1.4, rim: far ? .3 : 1, tex: far ? 0 : () => { for (let i = 0; i < 26; i++) { const k = (i % 7) / 6, m = Math.floor(i / 7) / 4; const x = mix(mix(S[0], W[0], k), S[0] - 14, m), y = mix(S[1], W[1], k * .95) + m * 4; strk(z => { z.moveTo(x + 3, y); z.quadraticCurveTo(x - 1, y + 3 * s, x - 5, y - 1); }, i % 2 ? 'rgba(0,0,0,.5)' : 'rgba(180,150,255,.2)', 1); } } });
    };
    if (fly > .3) wing(1);
    // kuyruk
    for (let i = 0; i < 5; i++) feather(-16, 2, -44 - (i == 2 ? 3 : 0), 1 + (i - 2) * (3 + 3 * dv + fly * 1.5) + 2, 4.4, i % 2 ? D : '#201c28');
    // bacaklar
    if (fly < .6) { G.save(); G.rotate(-rot); for (const [x, c] of [[4, '#1a171c'], [-3, '#3a343c']]) { strk(k => { k.moveTo(x, 6); k.lineTo(x + 2, 15); k.lineTo(x, 23); }, LINE, 4); strk(k => { k.moveTo(x, 6); k.lineTo(x + 2, 15); k.lineTo(x, 23); }, c, 2.2); for (const d of [-5, 4, 8]) strk(k => { k.moveTo(x, 23); k.lineTo(x + d, 24.4); }, c, 1.8); } G.restore(); }
    else for (const x of [-8, -3]) { const ext = dv; strk(k => { k.moveTo(x, 8); k.lineTo(x + 2 + 8 * ext, 12 + 7 * ext); }, '#3a343c', 2.6); for (const d of [-3, 1, 5]) strk(k => { k.moveTo(x + 2 + 8 * ext, 12 + 7 * ext); k.lineTo(x + 2 + 8 * ext + d + 2 * ext, 15 + 10 * ext); }, '#6b6168', 1.3); }
    // gövde
    part(P(p => { p.moveTo(-22, 1); p.bezierCurveTo(-14, -11, 6, -14, 20, -9); p.bezierCurveTo(27, -4, 24, 6, 14, 10); p.bezierCurveTo(2, 14, -14, 10, -22, 1); p.closePath(); }), C, [-22, -13, 48, 25], { tex: () => { for (let i = 0; i < 34; i++) { const x = -18 + (i * 29 % 40), y = -9 + (i * 17 % 19); strk(k => { k.moveTo(x + 3, y); k.quadraticCurveTo(x, y + 3, x - 4, y + 1.5); }, i % 3 ? 'rgba(0,0,0,.4)' : 'rgba(180,150,255,.16)', .9); } } });
    // baş
    const jerk = (1 - fly) * (Math.floor(t * 1.4) % 3 - 1) * .24, bk = cry * .5 + (dv > .7 ? .25 : 0);
    G.save(); G.translate(24, -9); G.rotate(mix(.5, .05, fly) + jerk - dv * .15);
    for (let i = 0; i < 5; i++) feather(-2 + i, 6, -7 + i * 3, 15 + (i % 2) * 3, 2.6, i % 2 ? D : '#252130');
    G.save(); G.rotate(bk * .8); part(P(p => { p.moveTo(6, 2); p.lineTo(23, 4); p.quadraticCurveTo(14, 7, 5, 6); p.closePath(); }), '#4a434e', [5, 2, 18, 5], { d: .6 }); G.restore();
    part(P(p => { p.moveTo(5, -5); p.quadraticCurveTo(18, -6, 27, 5); p.quadraticCurveTo(16, 3, 6, 3.4); p.closePath(); }), '#5d5562', [5, -6, 22, 11], { d: .7, hi: .4 });
    part(P(p => { p.moveTo(-9, 7); p.bezierCurveTo(-13, -5, -5, -13, 3, -11); p.bezierCurveTo(10, -9, 12, -1, 8, 4); p.bezierCurveTo(4, 9, -4, 11, -9, 7); p.closePath(); }), C, [-11, -12, 22, 22]);
    for (let i = 0; i < 4; i++) strk(k => { k.moveTo(-7 + i * 2, -8 - i); k.lineTo(-13 + i * 2 - fly * 2, -10 - i * 1.4); }, '#1b1822', 1.7);
    eye(3.4, -3.4, E, .95, .2, sin(t * 1.3) > .985 ? .1 : 1); G.restore();
    if (fly > .3) wing(0); else { // kapalı kanat
      for (let i = 0; i < 6; i++) feather(8 - i * 3, -6 + i * 1.2, -33 + i * 5, 3 + i * 2.2, 4.4, shade(C, -.3 + i * .05));
      part(P(p => { p.moveTo(14, -7); p.bezierCurveTo(4, -13, -12, -8, -20, 0); p.bezierCurveTo(-10, 7, 6, 7, 14, -7); p.closePath(); }), C, [-20, -11, 34, 17], { d: 1.2 }); }
    // taşıdığı EXP taşı
    if (q.gem) gem(6, 20, 5);
    if (dv > .2) for (let i = 0; i < 3; i++) strk(k => { k.moveTo(-30 - i * 4, -10 + i * 9); k.lineTo(-58 - i * 6, -10 + i * 9); }, rgba(E, .3 * dv), 1.6);
    G.restore();
  };
  const gem = (x, y, s) => { glow(x, y, s * 2.4, '#58b8ff', .7); G.fillStyle = '#2f8fe6'; G.fill(poly(x, y - s * 1.3, x + s, y, x, y + s * 1.3, x - s, y)); G.fillStyle = '#bfe6ff'; G.fill(poly(x, y - s * 1.3, x + s * .2, y - s * .1, x - s, y)); };

  // ---------------------------------------------------------------- FENER RUHU
  A.fener = q => {
    const { t, r, a } = q, I = '#4b4a50', E = '#6fe8ff', ch = bump(0, .32, .4, .46, a), sh = bump(.38, .44, .5, .8, a);
    const alt = -46 + sin(t * 2.1) * 4 - ch * 4, th = sin(t * 1.6) * .09 * (1 - r) + r * (.3 + sin(t * 3.4) * .07) - ch * .22 + sh * .4, bx = -ch * 7 - sh * 10;
    G.save(); G.translate(bx, alt); glow(0, 2, 62 + 26 * ch, E, .3 + .25 * ch);
    // duman kuyruk
    const pt = []; for (let i = 0; i < 9; i++) pt.push([-i * (2 + 7.5 * r) + sin(t * 2.8 - i * .65) * i * 1.15, 17 + i * mix(5.4, 2.2, r) + r * sin(t * 6 - i * .9) * i * .7]);
    for (const [k, al, c] of [[1.35, .22, '#2a8fa6'], [1, .5, '#2c7f94'], [.5, .7, E]]) { const g = G.createLinearGradient(...pt[0], ...pt[8]); g.addColorStop(0, rgba(c, al)); g.addColorStop(1, rgba(c, 0)); G.fillStyle = g; G.beginPath(); pt.forEach(([x, y], i) => { const w = 11 * (1 - i / 8.6) * k; G.lineTo(x + w * (1 - r * .7), y - w * r); }); [...pt].reverse().forEach(([x, y], j) => { const i = 8 - j, w = 11 * (1 - i / 8.6) * k; G.lineTo(x - w * (1 - r * .7), y + w * r); }); G.closePath(); G.fill(); }
    G.rotate(th);
    // kopuk zincirler
    for (const [x, n, o] of [[-15, 5, 0], [15, 4, 1.7]]) { let cx = x, cy = 14, an = 0; for (let i = 0; i < n; i++) { an = PI / 2 - th * 1.5 + sin(t * 2.6 - i * .7 + o) * .22 + r * (.25 + i * .13); G.save(); G.translate(cx + cos(an) * 3, cy + sin(an) * 3); G.rotate(an); G.lineWidth = 3.4; G.strokeStyle = LINE; const e = ell(0, 0, 4, i % 2 ? .8 : 2.3); G.stroke(e); G.lineWidth = 1.7; G.strokeStyle = i % 2 ? '#7d7a78' : '#5c5a5c'; G.stroke(e); G.restore(); cx += cos(an) * 6; cy += sin(an) * 6; } }
    // iç
    const w = 14; G.fillStyle = '#06141a'; G.fill(poly(-w, -14, w, -14, w + 2, 14, -w - 2, 14));
    const fh = 30 + 3 * sin(t * 13) + 2 * sin(t * 21) + ch * 10, sw = 1 + ch * .25;
    glow(0, 2, 26, E, .9); for (const [k, c, al] of [[1, '#1fa6c8', .9], [.74, E, .95], [.42, '#e9fdff', .95]]) { G.fillStyle = rgba(c, al); G.beginPath(); const ww = 11 * k * sw, hh = fh * k, tp = sin(t * 7) * 3 - r * 6; G.moveTo(0, 13); G.bezierCurveTo(-ww * 1.5, 12, -ww, 13 - hh * .55, tp, 13 - hh); G.bezierCurveTo(ww * .5, 13 - hh * .6, ww * 1.6, 11, 0, 13); G.fill(); }
    // göz yarıkları ve ağız
    G.fillStyle = '#04222c'; const op = sin(t * 1.1) > .98 ? .15 : 1; for (const s of [-1, 1]) { G.save(); G.translate(1.5 + s * 5, 1 - ch * 2); G.rotate(-s * (.4 + ch * .25)); G.translate(0, s < 0 ? 0 : 0); G.fill(ell(0, 0, 3.3, 1.7 * op)); G.restore(); } if (ch + sh > .1) G.fill(ell(1.5, 8, 2.5, 3.4 * max(ch, sh)));
    // kafes
    const iron = (p, b, o) => part(p, I, b, { d: 1, hi: .35, ...o });
    for (const x of [-w, w]) iron(poly(x - 1.6, -15, x + 1.6, -15, x + (x > 0 ? 3.6 : .4), 15, x + (x > 0 ? .4 : -3.6), 15), [x - 4, -15, 8, 30]);
    const door = ch * 1.1 + sh * .8; G.save(); G.translate(w, 0); G.scale(cos(cl(door, 0, 1.45)), 1); for (const x of [-9.4, -18.8]) iron(poly(x - 1.1, -15, x + 1.1, -15, x + 1.1, 15, x - 1.1, 15), [x - 1, -15, 2, 30], { lw: .8 }); G.restore();
    iron(P(p => { p.moveTo(-20, 14); p.lineTo(20, 14); p.lineTo(17, 21); p.quadraticCurveTo(0, 26, -17, 21); p.closePath(); }), [-20, 14, 40, 11]);
    iron(P(p => { p.moveTo(-20, -14); p.quadraticCurveTo(-13, -19, -8, -29); p.lineTo(8, -29); p.quadraticCurveTo(13, -19, 20, -14); p.closePath(); }), [-20, -29, 40, 15], { tex: () => { for (const x of [-7, 0, 7]) strk(k => { k.moveTo(x * .5, -29); k.lineTo(x * 1.6, -14); }, 'rgba(0,0,0,.5)', 1.2); for (let i = 0; i < 14; i++) { G.fillStyle = 'rgba(150,80,40,.35)'; G.fillRect(-17 + (i * 13 % 34), -26 + (i * 7 % 11), 2, 1.4); } } });
    iron(P(p => { p.roundRect(-5, -34, 10, 6, 1.5); }), [-5, -34, 10, 6]);
    strk(k => k.arc(0, -40, 6, 0, TAU), LINE, 4.4); strk(k => k.arc(0, -40, 6, 0, TAU), '#77747a', 2.2);
    // dikenler
    for (const s of [-1, 1]) iron(poly(s * 18, -16, s * 27, -20, s * 20, -13), [min(s * 18, s * 27), -20, 9, 7], { lw: .9 });
    G.restore();
  };

  // ---------------------------------------------------------------- MİMİK
  A.mimik = q => {
    const { t, ph, r, a } = q, W = '#4a3322', I = '#57545a', E = '#ffc23a';
    const u = ((ph % 1) + 1) % 1, air = r * bump(.18, .3, .72, .84, u) * sin(PI * cl((u - .16) / .7)), land = r * (bump(.84, .9, .92, 1, u) + bump(0, .06, .1, .2, u));
    const op = bump(.1, .3, .52, .58, a), tg = bump(.22, .38, .42, .52, a), chew = a > .58 ? abs(sin((a - .58) * 34)) * (1 - ss(.58, 1, a)) : 0, wind = bump(0, .1, .14, .25, a);
    const peek = (1 - r) * (a ? 0 : 1) * ss(.55, .8, sin(t * .8)) * (.2 + .03 * sin(t * 9)), ang = peek + op * 1.0 + chew * .16 + air * .28 + land * .06;
    const sy = 1 - land * .16 - wind * .12 + air * .08 + chew * .04 - (a ? ss(.56, .6, a) * (1 - ss(.6, .72, a)) * .12 : 0), sx = 1 + (1 - sy) * .8;
    const lift = air * 24, bx = -wind * 5 + op * 9;
    // ayaklar
    const legs = far => { for (const [x, o] of far ? [[-17, .1], [25, .06]] : [[-24, 0], [18, 0]]) { const fx = x + bx + (air ? -r * 5 + air * 9 : 0), fy = far ? -3 : 0, y = fy - lift * .82; limb(x * sx + bx, -13 * sy - lift + fy, 6, fx, y - 5, 4.6, far ? '#2a1c12' : '#5d4128', { rim: far ? .2 : .7 }); part(P(p => { p.moveTo(fx - 6, y); p.quadraticCurveTo(fx - 5, y - 8, fx + 3, y - 7); p.quadraticCurveTo(fx + 10, y - 4, fx + 10, y); p.closePath(); }), far ? '#2a1c12' : '#5d4128', [fx - 6, y - 8, 16, 8], { d: .8 }); for (const c of [2, 6, 10]) { G.fillStyle = '#d8cba8'; G.fill(poly(fx + c - 1.6, y - 2.5, fx + c + 3, y + .8, fx + c - 2, y + .6)); } } };
    legs(1);
    G.save(); G.translate(bx, -lift - 8); G.scale(sx, sy);
    const L = -35, Rr = 35, T = -31, pw = ang; // menteşe solda
    const lid = f => { G.save(); G.translate(L, T); G.rotate(-ang); f(); G.restore(); };
    // ağız içi
    if (ang > .02) { const ex = L + cos(ang) * 70, ey = T - sin(ang) * 70; G.fillStyle = '#160407'; G.beginPath(); G.moveTo(L, T + 3); G.lineTo(Rr, T + 3); G.quadraticCurveTo(mix(Rr, ex, .5) - 14 * ang, mix(T, ey, .5), ex, ey); G.closePath(); G.fill(); const gl = cl(ang * 1.6); glow(-2, T - 6 * gl, 44, E, .75 * gl); 
      G.save(); G.translate(L + 22 + 6 * ang, T - 8 - 13 * ang); for (const s of [0, 1]) eye(s * 13, -s * 5 * ang, '#ffd94a', 1.15 * cl(ang * 4, 0, 1.1), -.35 + s * .1, cl(ang * 4)); G.restore(); }
    // dil
    if (tg > .02 || op > .3) { const tx = mix(20, 74, tg), ty = T + 2 - tg * 6 + sin(t * 16) * 2 * tg; const f = k => { k.moveTo(-8, T + 4); k.bezierCurveTo(10, T - 10, tx - 24, T + 10 - 16 * tg, tx, ty); }; strk(f, LINE, 11); strk(f, '#8c2434', 8.6); strk(f, 'rgba(255,150,150,.35)', 2.4); part(P(p => { p.moveTo(tx - 12, ty - 4); p.quadraticCurveTo(tx + 1, ty - 8, tx + 10, ty - 6); p.quadraticCurveTo(tx + 5, ty, tx + 9, ty + 6); p.quadraticCurveTo(tx, ty + 7, tx - 12, ty + 4); p.closePath(); }), '#8c2434', [tx - 5, ty - 8, 18, 16], { rim: .4, d: .8 }); }
    const tl = .45 + cl(ang * 3) * .75;
    for (let i = 0; i < 8; i++) { const x = L + 8 + i * 8.4, h = (6 + (i * 5 % 4) + (i > 5 ? 3 : 0)) * tl; const p = poly(x - 3, T + 2, x + .5, T - h, x + 3.2, T + 2); G.fillStyle = i % 3 ? '#ddd0ac' : '#c8b98f'; G.fill(p); G.lineWidth = .8; G.strokeStyle = LINE; G.stroke(p); }
    // kasa
    const planks = (y0, y1) => () => { for (const y of [y0 + (y1 - y0) / 3, y0 + (y1 - y0) * 2 / 3]) { strk(k => { k.moveTo(L, y); k.lineTo(Rr, y + .5); }, 'rgba(0,0,0,.55)', 1.5); strk(k => { k.moveTo(L, y + 1.3); k.lineTo(Rr, y + 1.8); }, 'rgba(255,220,170,.08)', .8); } for (let i = 0; i < 16; i++) { const x = L + (i * 31 % 66), y = y0 + (i * 13 % (y1 - y0)); strk(k => { k.moveTo(x, y); k.lineTo(x + 7, y + .6); }, 'rgba(0,0,0,.28)', .8); } };
    part(P(p => { p.moveTo(L, T); p.lineTo(Rr, T); p.lineTo(Rr - 3, -2); p.quadraticCurveTo(0, 1.5, L + 3, -2); p.closePath(); }), W, [L, T, 70, 32], { tex: planks(T, 0), hi: .16 });
    const band = (x, y0, y1, w = 7) => { part(poly(x, y0, x + w, y0, x + w, y1, x, y1), I, [x, y0, w, y1 - y0], { d: .9, hi: .35 }); for (const y of [y0 + 4, y1 - 5]) { G.fillStyle = '#19181b'; G.fill(ell(x + w / 2, y + .5, 1.7, 1.7)); G.fillStyle = '#9b979c'; G.fill(ell(x + w / 2 - .4, y, 1, 1)); } };
    band(L + 5, T, -1.6); band(Rr - 13, T, -1.6); part(poly(L - 1, T, Rr + 1, T, Rr + 1, T + 5, L - 1, T + 5), I, [L, T, 71, 5], { d: .8, hi: .35 });
    strk(k => { k.moveTo(-14, -16); k.lineTo(-6, -8); k.moveTo(-10, -18); k.lineTo(-3, -10); }, 'rgba(0,0,0,.5)', 1.3);
    // kapak
    lid(() => {
      for (let i = 0; i < 8; i++) { const x = 11 + i * 7.6, h = (6 + (i * 3 % 5) + (i > 5 ? 4 : 0)) * tl; const p = poly(x - 3, -2, x + .6, h, x + 3.4, -2); G.fillStyle = i % 2 ? '#e6dab8' : '#cfc097'; G.fill(p); G.lineWidth = .8; G.strokeStyle = LINE; G.stroke(p); }
      part(P(p => { p.moveTo(0, 0); p.bezierCurveTo(0, -17, 9, -23, 22, -23.5); p.lineTo(50, -23.5); p.bezierCurveTo(62, -23, 70, -17, 70, 0); p.closePath(); }), W, [0, -23, 70, 23], { tex: () => { G.save(); G.translate(35, 31); planks(T - 23, T)(); G.restore(); } });
      part(P(p => { p.moveTo(5, 0); p.bezierCurveTo(5, -13, 9, -20, 13, -22.5); p.lineTo(20, -23.5); p.bezierCurveTo(14, -19, 12, -12, 12, 0); p.closePath(); }), I, [5, -23, 14, 23], { d: .9, hi: .35 }); part(P(p => { p.moveTo(65, 0); p.bezierCurveTo(65, -13, 61, -20, 57, -22.5); p.lineTo(50, -23.5); p.bezierCurveTo(56, -19, 58, -12, 58, 0); p.closePath(); }), I, [50, -23, 15, 23], { d: .9, hi: .35 });
      part(poly(-1, -4.5, 71, -4.5, 71, .6, -1, .6), I, [0, -4, 72, 5], { d: .8, hi: .35 });
      part(P(p => { p.roundRect(30, -7, 11, 15, 2); }), '#8a6a32', [30, -7, 11, 15], { d: 1, hi: .45 }); G.fillStyle = '#0a0705'; G.fill(ell(35.5, -.5, 1.9, 1.9)); G.fill(poly(34.4, 0, 36.6, 0, 37.2, 5, 33.8, 5));
    });
    G.restore(); legs(0);
    if (land > .3) for (const s of [-1, 1]) { G.fillStyle = `rgba(150,135,115,${.22 * land})`; G.fill(ell(s * 40, -3, 10 * land, 4)); }
  };

  // ---------------------------------------------------------------- GARGOYL
  A.gargoyl = q => {
    const { t, ph, r, a } = q, C = '#5a585e', D = '#2f2e34', E = '#ff4a3a';
    const cr = bump(0, .12, .16, .26, a), gd = bump(.18, .34, .66, .9, a), w = ph * TAU, wake = max(r, a > 0 ? 1 : 0, ss(.2, .5, sin(t * .55)));
    const air = r * max(0, sin(w)), by = cr * 7 - air * 14 - gd * 9 + (1 - r) * sin(t * 1.4) * .4, bx = gd * 14 - cr * 5, pit = -r * .16 * cos(w) - gd * .32 + cr * .1, open = max(gd, r * (.09 + .09 * sin(w - .8)), .02);
    const Bp = (x, y) => { y += 34; return [bx + x * cos(pit) - y * sin(pit), by - 34 + x * sin(pit) + y * cos(pit)]; };
    const stone = (n, x0, y0, ww, hh) => () => { for (let i = 0; i < n; i++) { G.fillStyle = i % 3 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.12)'; G.fillRect(x0 + (i * 53 % 97) / 97 * ww, y0 + (i * 31 % 89) / 89 * hh, 1.6, 1.2); } };
    const grit = (x0, y0, ww, hh) => stone(26, x0, y0, ww, hh)();
    const wing = far => {
      const [sx, sy] = Bp(far ? 2 : -5, -52), k = open, c = far ? D : '#5b595f', an0 = mix(-2.35, -1.75 + (far ? .3 : 0), k), ex = sx + cos(an0) * 27, ey = sy + sin(an0) * 27;
      const F = [0, 1, 2, 3].map(i => { const an = mix(2.05 + i * .1, (far ? -1 : -1.45) - i * .82, k), l = [58, 56, 50, 40][i] * mix(.78, 1, k); const an2 = an < -3.2 ? an : an; return [ex + cos(mix(-4.2 + i * .1, an2, k)) * l, ey + sin(mix(-4.2 + i * .1, an2, k)) * l]; });
      part(P(p => { p.moveTo(sx, sy + 6); p.lineTo(ex, ey); p.lineTo(...F[0]); for (let i = 1; i < 4; i++) { const m = [(F[i - 1][0] + F[i][0]) / 2, (F[i - 1][1] + F[i][1]) / 2]; p.quadraticCurveTo(mix(m[0], ex, .28), mix(m[1], ey, .28), ...F[i]); } p.quadraticCurveTo(mix(F[3][0], sx, .5), mix(F[3][1], sy + 14, .5) - 4, sx - 3, sy + 14); p.closePath(); }), far ? '#2c2b31' : '#454349', [min(sx, ex) - 50, ey - 50, 110, 110], { d: 2, lo: .5, rim: far ? .3 : .8 });
      for (let i = 3; i >= 0; i--) limb(ex, ey, 2.4, ...F[i], .8, c, { rim: far ? .3 : .8, lw: .9 }); limb(sx, sy, 5, ex, ey, 3.4, c, { rim: far ? .3 : 1 });
      G.fillStyle = '#c9c1ae'; const cl2 = poly(ex - 2.5, ey - 1, ex + 1, ey - 10, ex + 3, ey); G.fill(cl2); G.lineWidth = .9; G.strokeStyle = LINE; G.stroke(cl2);
    };
    const clawF = (x, y, c, n = 3) => { part(P(p => { p.moveTo(x - 7, y + 1); p.quadraticCurveTo(x - 6, y - 9, x + 3, y - 8); p.quadraticCurveTo(x + 11, y - 5, x + 11, y + 1); p.closePath(); }), c, [x - 7, y - 9, 18, 10], { d: 1 }); for (let i = 0; i < n; i++) { G.fillStyle = '#1c1a1e'; G.fill(poly(x + 1 + i * 4, y - 3, x + 6 + i * 4, y + 1.2, x + i * 4, y + 1)); } };
    const arm = (dx, off, far) => { const c = far ? D : C, [sx, sy] = Bp(17 + dx, -44), [ox, oy] = step(ph + off, 17, 15, .5), fx = mix(27 + dx + ox * r, sx + 26, gd), fy = mix(oy * r, sy + (far ? -12 : 4), gd); const [ex, ey] = ik(sx, sy, fx, fy - 5, 22, 23, gd > .5 ? 1 : 1); chain([[sx, sy, 9.5], [mix(sx, ex, .5), mix(sy, ey, .5), 8], [ex, ey, 5.8], [mix(ex, fx, .4), mix(ey, fy - 5, .4), 6.4], [fx, fy - 5, 4.6]], c, { rim: far ? .2 : .6, tex: grit }); clawF(fx, fy, c); };
    const leg = (dx, off, far) => { const c = far ? D : C, [hxx, hy] = Bp(-15 + dx, -22), [ox, oy] = step(ph + off, 13, 9, .5), fx = -14 + dx + ox * r + bx * .3, fy = oy * r; const [ex, ey] = ik(hxx, hy, fx, fy - 5, 18, 17, -1); chain([[hxx, hy, 12], [mix(hxx, ex, .5), mix(hy, ey, .5), 10], [ex, ey, 6.8], [fx, fy - 5, 4.6]], c, { rim: far ? .2 : .6, tex: grit }); clawF(fx, fy, c); };
    wing(1); arm(-6, .08, 1); leg(8, .5, 1);
    // kuyruk
    const [tx, ty] = Bp(-26, -20), tz = sin(t * 1.3) * 3 * wake; strk(k => { k.moveTo(tx + 4, ty); k.bezierCurveTo(tx - 18, ty + 14, tx - 26, ty + 8 + tz, tx - 30, ty - 8 + tz - air * 8); }, LINE, 6.6); strk(k => { k.moveTo(tx + 4, ty); k.bezierCurveTo(tx - 18, ty + 14, tx - 26, ty + 8 + tz, tx - 30, ty - 8 + tz - air * 8); }, '#525056', 4.4); const kx = tx - 30, ky = ty - 8 + tz - air * 8; part(poly(kx - 1, ky - 13, kx + 6, ky - 1, kx, ky + 4, kx - 6, ky - 1), C, [kx - 6, ky - 13, 12, 17], { d: 1 });
    // gövde
    G.save(); G.translate(bx, by - 34); G.rotate(pit); G.translate(0, 34);
    part(P(p => { p.moveTo(-29, -20); p.bezierCurveTo(-33, -44, -14, -60, 8, -60); p.bezierCurveTo(25, -60, 32, -48, 27, -35); p.bezierCurveTo(20, -18, -4, -9, -20, -11); p.quadraticCurveTo(-27, -13, -29, -20); p.closePath(); }), C, [-31, -60, 62, 50], { tex: stone(60, -30, -60, 60, 50) });
    for (let i = 0; i < 5; i++) part(poly(-24 + i * 7, -42 - i * 4.2 + (i > 3 ? 2 : 0), -25 + i * 7.6, -52 - i * 3.4, -17 + i * 7, -46 - i * 3.4), '#59575d', [-26 + i * 7, -66, 10, 24], { d: .7, lw: .9 });
    const ck = k => { k.moveTo(-8, -50); k.lineTo(-3, -42); k.lineTo(-9, -35); k.lineTo(-4, -27); k.moveTo(-3, -42); k.lineTo(5, -39); }; strk(ck, 'rgba(0,0,0,.55)', 1.5); strk(ck, rgba(E, .75 * max(gd, r * .5)), .9);
    G.fillStyle = 'rgba(92,110,70,.4)'; for (const [x, y, m] of [[-20, -44, 5], [-15, -48, 4], [-24, -38, 3]]) G.fill(ell(x, y, m, m * .55, -.7));
    // baş
    G.translate(30, -58); G.rotate(-pit * .7 + (1 - r) * wake * sin(t * .55) * .12 + .08);
    const rr = gd; const horn = (dx, c) => part(P(p => { p.moveTo(-7 + dx, -8); p.bezierCurveTo(-11 + dx, -14, -19 + dx, -14, -24 + dx, -10); p.bezierCurveTo(-29 + dx, -7, -31 + dx, -14, -27 + dx, -20); p.bezierCurveTo(-27 + dx, -13, -8 + dx, -24, 0 + dx, -11); p.closePath(); }), c, [-31 + dx, -22, 32, 16], { d: 1.2 });
    horn(6, D); if (rr > .05) { G.fillStyle = '#1a0505'; G.fill(poly(-2, 3, 17, 4, 13, 7 + 9 * rr, 0, 9)); glow(8, 6, 14, E, .7 * rr); }
    G.save(); G.translate(-2, 5); G.rotate(rr * .5); part(P(p => { p.moveTo(-6, -2); p.lineTo(17, -1); p.quadraticCurveTo(19, 4, 12, 6); p.quadraticCurveTo(0, 9, -7, 5); p.closePath(); }), D, [-7, -2, 26, 10], { d: 1 }); for (const x of [10, 14]) { G.fillStyle = '#d5cdb9'; G.fill(poly(x - 1.8, 0, x, -6, x + 1.8, 0)); } G.restore();
    part(P(p => { p.moveTo(-14, 4); p.bezierCurveTo(-16, -9, -5, -14, 5, -11); p.lineTo(11, -5); p.quadraticCurveTo(20, -4, 19, 2); p.quadraticCurveTo(12, 6, 2, 5); p.quadraticCurveTo(-8, 10, -14, 4); p.closePath(); }), C, [-15, -13, 35, 21], { tex: stone(18, -14, -12, 32, 18) });
    strk(k => { k.moveTo(-1, -7.5); k.lineTo(11, -3.4); }, 'rgba(0,0,0,.65)', 2.4); G.fillStyle = '#121014'; G.fill(ell(17, -.8, 1.5, 1)); horn(-1, C);
    part(poly(-12, -2, -25, -7, -13, 5), C, [-25, -7, 13, 12], { d: 1 });
    eye(5, -3.2, E, .95, .32, max(.12, wake)); if (wake < .5) { G.fillStyle = rgba('#3b3a40', 1 - wake * 2); G.fill(ell(5, -3.2, 3.4, 1.7, .32)); }
    G.restore();
    leg(0, .42, 0); wing(0); arm(0, 0, 0);
  };

  // ---------------------------------------------------------------- MEZAR ÖRÜMCEĞİ
  A.orumcek = q => {
    const { t, ph, r, a } = q, C = '#2c2830', D = '#17141a', E = '#8dff5a', up = bump(.02, .28, .52, .8, a), sp = bump(.36, .42, .46, .56, a);
    const by = -31 - r * abs(sin(ph * TAU * 2)) * 1.6 + sin(t * 1.9) * 1.1 * (1 - r) + up * -5, bx = -up * 7 + sp * 7, pit = -up * .42 + r * sin(ph * TAU * 2) * .02;
    const Bp = (x, y) => [bx + x * cos(pit) - y * sin(pit), by + x * sin(pit) + y * cos(pit)];
    const rest = [56, 33, -18, -46], hipx = [11, 5, -1, -6];
    const leg = (i, far) => {
      const c = far ? '#1d1a21' : '#37323b', [hxx, hy] = Bp(hipx[i], 1), o = step(ph * 1 + (i % 2 ? .5 : 0) + (far ? .5 : 0) + i * .06, 13, 11, .55), tap = (1 - r) * (a ? 0 : 1) * max(0, sin(t * 1.3 + i * 2.1 + far * 3) - .93) * 90;
      let fx = rest[i] + (far ? 5 : 0) + o[0] * r, fy = (far ? -7 : 2) + o[1] * r - tap; if (i === 0) { fx = mix(fx, 58 + bx + 5 * sin(t * 14 + far * 2) * up, up); fy = mix(fy, -74 + (far ? -9 : 0), up); } if (i === 1) { fx = mix(fx, 48, up * .5); }
      const [kx, ky] = ik(hxx, hy, fx, fy, 34, 52, i < 2 ? -1 : 1), m = [mix(kx, fx, .5), mix(ky, fy, .5)], bow = i < 2 ? 2.5 : -2.5;
      chain([[hxx, hy, 3.4], [mix(hxx, kx, .5), mix(hy, ky, .5) - 1.5, 4], [kx, ky, 2.7], [m[0] + bow, m[1], 2.2], [fx, fy, .7]], c, { rim: far ? .25 : .7, d: .8 });
      if (!far) { for (let k = 1; k < 5; k++) { const x = mix(hxx, kx, k / 5), y = mix(hy, ky, k / 5); strk(g => { g.moveTo(x, y - 2.5); g.lineTo(x - 1.6, y - 6); }, '#4b4550', .8); } G.fillStyle = rgba('#b9b08e', .5); G.fill(ell(kx, ky, 2, 2)); }
    };
    for (const i of [3, 2, 1, 0]) leg(i, 1);
    for (const i of [3, 2, 1, 0]) leg(i, 0);
    G.save(); G.translate(bx, by); G.rotate(pit);
    // karın
    G.save(); G.translate(-5, -5); G.rotate(.2 + sin(t * 1.9 + .8) * .035 + up * .3 - r * .06 * sin(ph * TAU * 2)); const pl = 1 + .02 * sin(t * 2.4) - sp * .08;
    part(P(p => { p.moveTo(3, 0); p.bezierCurveTo(0, -21 * pl, -22, -25 * pl, -36, -15); p.bezierCurveTo(-47, -5, -42, 11, -28, 14); p.bezierCurveTo(-14, 16, 1, 12, 3, 0); p.closePath(); }), C, [-45, -24, 48, 39], { tex: () => { for (let i = 0; i < 70; i++) { const x = -42 + (i * 41 % 44), y = -20 + (i * 19 % 34); strk(k => { k.moveTo(x, y); k.lineTo(x - 3.5, y - 1.5); }, i % 4 ? 'rgba(0,0,0,.4)' : 'rgba(220,255,200,.1)', .8); } } });
    // sırttaki kafatası izi
    const gl = .55 + .25 * sin(t * 2.2) + .4 * up; glow(-23, -4, 17, E, .3 * gl); G.save(); G.translate(-23, -5); G.rotate(-.2); G.fillStyle = `rgba(200,205,165,.86)`; G.fill(P(p => { p.moveTo(-9, -1); p.bezierCurveTo(-10, -12, 9, -12, 9, -1); p.lineTo(5.5, 3); p.lineTo(4.5, 8); p.lineTo(-4.5, 8); p.lineTo(-5.5, 3); p.closePath(); })); G.fillStyle = '#0d120a'; for (const s of [-1, 1]) G.fill(ell(s * 3.8, -1.5, 2.5, 2.8, s * .3)); G.fill(poly(0, 1.4, 1.3, 4, -1.3, 4)); for (const x of [-2, 0, 2]) strk(k => { k.moveTo(x, 5.4); k.lineTo(x, 8); }, '#0d120a', .9); for (const s of [-1, 1]) { G.fillStyle = rgba(E, gl); G.fill(ell(s * 3.8, -1.5, 1.1, 1.3)); } G.restore();
    G.restore();
    // baş-göğüs
    part(P(p => { p.moveTo(-8, 2); p.bezierCurveTo(-8, -9, 6, -13, 17, -10); p.bezierCurveTo(27, -7, 28, 3, 22, 7); p.bezierCurveTo(12, 11, -6, 11, -8, 2); p.closePath(); }), C, [-8, -12, 35, 22], { tex: () => { for (let i = 0; i < 20; i++) { const x = -5 + (i * 11 % 28), y = -9 + (i * 7 % 16); strk(k => { k.moveTo(x, y); k.lineTo(x - 2.5, y - 1.8); }, 'rgba(0,0,0,.4)', .8); } } });
    // çeneler
    const jw = sin(t * 5) * .12 * (1 - r) + up * .5; for (const s of [1, 0]) { G.save(); G.translate(21 - s * 3, 4); G.rotate(-jw * (s ? -.6 : 1)); part(P(p => { p.moveTo(-4, -3); p.quadraticCurveTo(7, -3, 6, 5); p.quadraticCurveTo(5, 13, -1, 16); p.quadraticCurveTo(2, 8, -4, 5); p.closePath(); }), s ? D : '#4a3f3a', [-4, -3, 11, 19], { d: .8 }); G.restore(); if (up > .4 && !s) glow(22, 14, 8, E, .7 * up); }
    eye(19.5, -4, E, 1, .1); eye(14, -6.5, E, .7, .1); G.fillStyle = E; for (const [x, y, m] of [[23.6, -2.6, 1], [10, -7.6, .9], [17, -8, .8]]) G.fill(ell(x, y, m, m));
    G.restore();
  };

  const INFO = {
    tazi: { n: 'Köz Tazısı', c: '#ff7a2a', dur: .95, fly: 0, sh: 44, stride: 88 }, kuzgun: { n: 'Kuzgun', c: '#b98cff', dur: 1.05, fly: 1, sh: 26, stride: 70 }, fener: { n: 'Fener Ruhu', c: '#6fe8ff', dur: 1, fly: 1, sh: 22, stride: 70 },
    mimik: { n: 'Mimik', c: '#ffc23a', dur: 1.25, fly: 0, sh: 40, stride: 62 }, gargoyl: { n: 'Gargoyl', c: '#ff5a48', dur: 1.5, fly: 0, sh: 40, stride: 74 }, orumcek: { n: 'Mezar Örümceği', c: '#8dff5a', dur: 1.2, fly: 0, sh: 52, stride: 46 } };

  function draw(g, id, o) {
    const q = { t: 0, ph: 0, r: 0, a: 0, lv: 1, f: 1, s: 1, x: 0, y: 0, ...o }, I = INFO[id]; G = g; RIM = I.c;
    const k = q.s * (1 + min(20, q.lv) * .009), au = q.lv >= 20 ? 1 : q.lv >= 10 ? .5 : 0;
    g.save(); g.translate(q.x, q.y); g.scale(k * q.f, k);
    g.fillStyle = `rgba(0,0,0,${I.fly ? .32 : .48})`; g.beginPath(); g.ellipse(0, 1, I.sh, I.sh * .2, 0, 0, TAU); g.fill();
    if (au) { glow(0, -36, 78, I.c, .2 * au); strk(p => p.ellipse(0, 1, 50, 11, 0, 0, TAU), rgba(I.c, .4 * au), 1.6); }
    A[id](q);
    if (au) for (let i = 0; i < 6 + 8 * au; i++) { const z = (q.t * (.45 + i % 3 * .12) + i * .37) % 1; g.fillStyle = rgba(I.c, (1 - z) * .9 * au); g.fill(ell(sin(i * 2.4) * 46 + sin(q.t * 2 + i) * 5, 2 - z * 92, 1.9 * (1 - z * .6), 1.9 * (1 - z * .6))); }
    g.restore();
  }
  // ---------------------------------------------------------------- PET SANDIĞI (o: 0 kapalı … 1 açık, sh: sarsıntı)
  function crate(g, x, y, s, t, o = 0, sh = 0, c = '#ff7a2a') {
    G = g; RIM = c; g.save(); g.translate(x, y); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(0, 1, 62 * s, 12 * s, 0, 0, TAU); g.fill();
    g.scale(s, s); g.rotate(sin(t * 47) * .045 * sh); g.translate(sin(t * 61) * 1.6 * sh, 0);
    const W = '#3f2c1f', I = '#565359';
    part(poly(-46, -72, 46, -72, 50, 0, -50, 0), W, [-50, -72, 100, 72], { hi: .14, tex: () => { for (const yy of [-57, -14]) strk(k => { k.moveTo(-50, yy); k.lineTo(50, yy); }, 'rgba(0,0,0,.6)', 2); for (let i = 0; i < 26; i++) { const a = -48 + i * 37 % 92, b = -70 + i * 23 % 68; strk(k => { k.moveTo(a, b); k.lineTo(a + 9, b + .8); }, 'rgba(0,0,0,.25)', .9); } } });
    g.fillStyle = '#050406'; g.fill(poly(-31, -55, 31, -55, 33, -17, -33, -17)); g.save(); g.clip(poly(-31, -55, 31, -55, 33, -17, -33, -17)); glow(0, -34, 44 + 26 * o, c, .4 + .6 * o + .2 * sh); g.restore(); glow(0, -40, 60, c, .3 * o);
    const bl = sin(t * 1.2) > .97 ? .12 : 1; if (o < .5) { const lx = sin(t * .8) * 5; eye(-8 + lx, -36, c, 1.5, .3, bl); eye(8 + lx, -36, c, 1.5, -.3, bl); }
    for (const [i, a] of [-22, -11, 0, 11, 22].entries()) { g.save(); g.translate(a * (1 + o * 1.6), -36 - o * 26 * (1 + i % 2 * .5)); g.rotate((i - 2) * o * .8); g.globalAlpha = 1 - o * .9; part(P(p => p.roundRect(-2.2, -21, 4.4, 42, 2)), I, [-2.2, -21, 4.4, 42], { d: .8, hi: .4 }); g.restore(); }
    for (const q of [[-37, -61, 74, 7], [-37, -18, 74, 7], [-49, -72, 11, 72], [38, -72, 11, 72]]) { part(P(p => p.roundRect(...q, 1.5)), I, q, { d: 1, hi: .35 }); }
    for (const [a, b] of [[-43.5, -64], [-43.5, -8], [43.5, -64], [43.5, -8], [-43.5, -36], [43.5, -36]]) { g.fillStyle = '#19181b'; g.fill(ell(a, b + .6, 2.6, 2.6)); g.fillStyle = '#a29ea4'; g.fill(ell(a - .5, b, 1.5, 1.5)); }
    strk(k => { for (const d of [0, 7, 14]) { k.moveTo(8 + d, -13); k.lineTo(2 + d, -2); } }, 'rgba(0,0,0,.6)', 2);
    g.save(); g.translate(0, -72); g.rotate(-o * .5); g.translate(o * -14, -o * 26); part(poly(-52, -9, 52, -9, 49, 1, -49, 1), I, [-52, -9, 104, 10], { d: 1.2, hi: .35 }); for (const a of [-34, 0, 34]) part(poly(a - 4, -9, a, -18, a + 4, -9), I, [a - 4, -18, 8, 9], { d: .8 }); g.restore();
    g.restore();
  }
  function food(g, kind, x, y, s, t = 0) {
    G = g; g.save(); g.translate(x, y); g.scale(s, s);
    if (kind === 'kemik') { RIM = '#ffffff'; g.rotate(-.7); part(P(p => { p.moveTo(-13, -3); p.arc(-16, -5, 5, .3, PI * 1.4, true); p.arc(-16, 5, 5, PI * .6, -.3, true); p.lineTo(13, 3); p.arc(16, 5, 5, PI - .3, PI * .4 + PI * 2 - TAU, true); p.arc(16, -5, 5, -PI * .4, PI + .3, true); p.closePath(); }), '#cbbf9f', [-21, -10, 42, 20], { d: 1.3 }); }
    if (kind === 'et') { RIM = '#ffc0a0'; g.rotate(-.35); limb(8, 4, 3, 21, 9, 2.6, '#cfc3a4'); part(ell(22, 6.5, 3.6, 3), '#cfc3a4', [18, 3, 8, 7], { d: .8 }); part(ell(22, 11.5, 3.6, 3), '#cfc3a4', [18, 8, 8, 7], { d: .8 }); part(P(p => { p.moveTo(-20, -2); p.bezierCurveTo(-20, -15, -2, -17, 8, -8); p.bezierCurveTo(16, 0, 13, 10, 2, 12); p.bezierCurveTo(-10, 14, -20, 10, -20, -2); p.closePath(); }), '#8b2a26', [-20, -16, 35, 29], { d: 1.8, tex: () => { for (const [a, b] of [[-10, -7], [-4, 1], [-13, 4]]) strk(k => { k.moveTo(a, b); k.quadraticCurveTo(a + 6, b - 3, a + 12, b + 2); }, 'rgba(255,205,180,.45)', 1.7); } }); }
    if (kind === 'yurek') { RIM = '#ff8a6a'; const b = 1 + .06 * max(0, sin(t * 6)) ** 4; g.scale(b, b); glow(0, 0, 27, '#ff3b30', .5); for (const [a, c, d, e] of [[-3, -10, -7, -19], [4, -11, 6, -21], [9, -9, 16, -15]]) limb(a, c, 4, d, e, 2.8, '#6d1c22'); part(P(p => { p.moveTo(-1, 18); p.bezierCurveTo(-18, 8, -20, -12, -7, -13); p.bezierCurveTo(-2, -14, 1, -11, 3, -10); p.bezierCurveTo(10, -16, 20, -8, 16, 3); p.bezierCurveTo(13, 11, 6, 15, -1, 18); p.closePath(); }), '#a31d26', [-18, -15, 36, 33], { d: 2 }); crack([-9, -8, -4, -1, -7, 6, -1, 13], '#ffae3a', .8); crack([-4, -1, 5, 1, 9, -4], '#ffae3a', .7); }
    g.restore();
  }
  return { crate, food, draw, INFO, IDS: ['tazi', 'orumcek', 'kuzgun', 'fener', 'mimik', 'gargoyl'], gem: (g, x, y, s) => { G = g; gem(x, y, s); }, glow: (g, ...z) => { G = g; glow(...z); }, bump, ss };
})();
