// Elit ve olay çizimleri: referans (Dünya ve içerik). CH (chibi.js) gerekir.
// ELITC.elit(c, tur, x, y, t, o)  : x,y = ayak noktası; o: { f, sc, flash, can, kalkan, fitil } (0..1)
// ELITC.nesne(c, id, x, y, t, a)  : 'sandik' | 'tuccar' | 'sunak'; a = açılma 0..1
window.ELITC = (() => {
  const TAU = Math.PI * 2, OL = '#07060c';
  const T = { kalkanli: ['iskelet', '#6fb7ff', '111,183,255'], bolunen: ['goblin', '#8dff5a', '141,255,90'], patlayan: ['yarasa', '#ff7a1a', '255,122,26'] };
  const isik = (c, x, y, r, rgb, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const yol = (c, p, fill, w = 2) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (w) { c.lineWidth = w; c.strokeStyle = OL; c.lineJoin = 'round'; c.stroke(); } };
  // bütün elitlerin ortak işareti: başın üstünde türün renginde boynuzlu taç
  function tac(c, x, y, renk) { yol(c, [[x - 11, y - 8], [x - 5, y - 2], [x, y - 11], [x + 5, y - 2], [x + 11, y - 8], [x + 8, y + 5], [x - 8, y + 5]], renk, 2.5); }
  function elit(c, tur, x, y, t, o = {}) {
    const [taban, renk, rgb] = T[tur], sc = 1.55 * (o.sc || 1.6), f = o.f || 1, ust = y - 34 * (o.sc || 1.6) - 12;
    const hiz = tur === 'patlayan' ? (o.fitil > 0 ? 26 : 6) : 3, n = .5 + .5 * Math.sin(t * hiz);
    c.save();
    isik(c, x, y - 24, 52 + n * 6, rgb, .34 + .16 * n);
    CH.enemy(c, taban, x, y - 13 * sc, t, f, sc, Math.max(o.flash || 0, o.fitil > 0 ? n * .8 : 0));
    if (tur === 'bolunen') { c.strokeStyle = renk; c.lineWidth = 2.5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - 2, y - 40); c.lineTo(x + 4, y - 30); c.lineTo(x - 3, y - 20); c.lineTo(x + 3, y - 8); c.stroke(); }
    if (tur === 'patlayan') for (let i = 0; i < 5; i++) { const k = (t * .9 + i / 5) % 1; c.globalAlpha = 1 - k; c.fillStyle = i % 2 ? '#ffd060' : renk; c.beginPath(); c.arc(x + Math.sin(i * 9 + t * 3) * 14, y - 26 - k * 30, 2.6 * (1 - k) + .8, 0, TAU); c.fill(); } c.globalAlpha = 1;
    if (o.kalkan > 0) { // kalkan kubbesi: azaldıkça çatlar
      c.globalAlpha = .16 + .12 * o.kalkan; c.fillStyle = renk; c.beginPath(); c.ellipse(x, y - 25, 34, 40, 0, 0, TAU); c.fill();
      c.globalAlpha = .9; c.strokeStyle = renk; c.lineWidth = 3; c.stroke();
      if (o.kalkan < .7) { c.lineWidth = 1.8; c.strokeStyle = '#e6f4ff'; c.beginPath(); c.moveTo(x + f * 30, y - 42); c.lineTo(x + f * 16, y - 34); c.lineTo(x + f * 20, y - 24); if (o.kalkan < .35) { c.lineTo(x + f * 4, y - 18); c.moveTo(x + f * 16, y - 34); c.lineTo(x + f * 6, y - 46); } c.stroke(); }
      c.globalAlpha = 1;
    }
    tac(c, x, ust, renk);
    if (o.can != null) { // elit can çubuğu hep görünür; kalkan üstünde ayrı şerit
      const w = 52, yy = y + 6; c.fillStyle = OL; c.fillRect(x - w / 2 - 2, yy - 2, w + 4, 9); c.fillStyle = '#b3262d'; c.fillRect(x - w / 2, yy, w * Math.max(0, o.can), 5);
      if (o.kalkan > 0) { c.fillStyle = OL; c.fillRect(x - w / 2 - 2, yy - 7, w + 4, 6); c.fillStyle = renk; c.fillRect(x - w / 2, yy - 5, w * o.kalkan, 3); }
    }
    c.restore();
  }
  function nesne(c, id, x, y, t, a = 0) {
    c.save(); c.translate(x, y); const n = .5 + .5 * Math.sin(t * 2.4);
    c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(0, 3, 46, 13, 0, 0, TAU); c.fill();
    if (id === 'sandik') {
      isik(c, 0, -26, 80, '176,80,255', .32 + .2 * n + .3 * a);
      yol(c, [[-38, 0], [-41, -30], [41, -30], [38, 0]], '#3c2a22', 3); yol(c, [[4, 0], [4, -30], [41, -30], [38, 0]], '#2a1c18', 0);
      if (a > 0) yol(c, [[-38, -30], [-30, -38], [30, -38], [38, -30]], '#d9a8ff', 0);
      c.save(); c.translate(0, -30 - a * 12); c.scale(1, 1 - a * .45); c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-42, -30, 0, -31); c.quadraticCurveTo(42, -30, 42, 0); c.closePath(); c.fillStyle = '#4d362a'; c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke();
      c.fillStyle = '#7d828c'; for (const q of [-28, 20]) c.fillRect(q, -27, 8, 27); c.restore();
      c.fillStyle = '#5d626c'; for (const q of [-28, 20]) c.fillRect(q, -29, 8, 28);
      if (a < .5) { c.strokeStyle = '#8d939e'; c.lineWidth = 5; c.beginPath(); c.moveTo(-42, -44); c.lineTo(42, -8); c.moveTo(42, -44); c.lineTo(-42, -8); c.stroke(); c.strokeStyle = OL; c.lineWidth = 1.4; c.setLineDash([5, 5]); c.stroke(); c.setLineDash([]); }
      c.beginPath(); c.arc(0, -26, 10, 0, TAU); c.fillStyle = '#c9a24a'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = OL; c.stroke(); c.fillStyle = '#b050ff'; c.beginPath(); c.ellipse(0, -26, 5.5, 3 + n, 0, 0, TAU); c.fill(); c.fillStyle = OL; c.fillRect(-1, -29, 2, 6);
    } else if (id === 'tuccar') {
      isik(c, 34, -50, 62, '255,170,70', .4 + .15 * n); const b = Math.sin(t * 1.8);
      yol(c, [[-46, -4], [-50, -52], [-34, -68], [-14, -56], [-10, -4]], '#5a4028', 3); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-48, -34); c.lineTo(-12, -34); c.stroke();
      c.beginPath(); c.moveTo(-26, 2); c.quadraticCurveTo(-30, -48, -4, -68 + b); c.quadraticCurveTo(24, -46, 24, 2); c.closePath(); c.fillStyle = '#2c3a3c'; c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke();
      c.beginPath(); c.moveTo(4, 1); c.quadraticCurveTo(14, -30, 4, -58); c.quadraticCurveTo(22, -40, 23, 1); c.closePath(); c.fillStyle = '#1d282a'; c.fill();
      c.beginPath(); c.moveTo(-20, -52 + b); c.quadraticCurveTo(-18, -86 + b, 4, -92 + b); c.quadraticCurveTo(22, -80 + b, 18, -52 + b); c.quadraticCurveTo(0, -42 + b, -20, -52 + b); c.fillStyle = '#3c4f52'; c.fill(); c.stroke();
      c.beginPath(); c.ellipse(2, -61 + b, 12, 12, 0, 0, TAU); c.fillStyle = '#0a0809'; c.fill(); c.fillStyle = '#ffd060'; for (const q of [-3, 7]) { c.beginPath(); c.ellipse(q, -62 + b, 3.2, 1.8, q < 0 ? .25 : -.25, 0, TAU); c.fill(); }
      c.strokeStyle = '#6b4a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(18, -36); c.lineTo(36, -66); c.stroke(); c.strokeStyle = OL; c.lineWidth = 2; c.beginPath(); c.moveTo(36, -66); c.lineTo(36, -58); c.stroke();
      yol(c, [[29, -58], [43, -58], [45, -38], [27, -38]], '#ffb347', 2.5); c.fillStyle = '#fff0b0'; c.beginPath(); c.ellipse(36, -46, 3, 6 + n, 0, 0, TAU); c.fill();
    } else {
      isik(c, 0, -46, 84, '220,40,50', .34 + .22 * n);
      yol(c, [[-46, 2], [-40, -10], [40, -10], [46, 2]], '#4a454d', 3); yol(c, [[-26, -10], [-22, -34], [22, -34], [26, -10]], '#3a353d', 3); yol(c, [[4, -10], [4, -34], [22, -34], [26, -10]], '#2a262d', 0);
      yol(c, [[-38, -34], [-34, -46], [34, -46], [38, -34]], '#5b555f', 3); c.beginPath(); c.ellipse(0, -46, 25, 6, 0, 0, TAU); c.fillStyle = '#8e1b1b'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = OL; c.stroke();
      c.fillStyle = '#8e1b1b'; c.beginPath(); c.roundRect(-14, -42, 5, 20 + n * 4, 3); c.roundRect(9, -42, 4, 13, 2); c.fill();
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 36, -44); c.quadraticCurveTo(s * 58, -62, s * 44, -88); c.quadraticCurveTo(s * 44, -64, s * 26, -46); c.closePath(); c.fillStyle = '#cfc3a8'; c.fill(); c.lineWidth = 2.5; c.stroke(); }
      c.beginPath(); c.moveTo(0, -94 - n * 5); c.bezierCurveTo(17, -72, 13, -58, 0, -55); c.bezierCurveTo(-13, -58, -15, -72, 0, -94 - n * 5); c.fillStyle = '#d42a36'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -78); c.bezierCurveTo(8, -68, 6, -61, 0, -59); c.bezierCurveTo(-6, -61, -7, -68, 0, -78); c.fillStyle = '#ffb0a0'; c.fill();
    }
    c.restore();
  }
  return { elit, nesne, tac, T };
})();
