// Haritadaki eşyaların çizimi. HARITAC.nesne(c, o, x, y, t): yerdeki eşya (x,y = ayak noktası). HARITAC.simge(c, id, r): kenar işaretinin içi, merkezde.
window.HARITAC = (() => {
  const TAU = Math.PI * 2, OL = '#07060c', RENK = { sandik: ['#ffcf6b', '255,207,107'], miknatis: ['#6fc4ff', '111,196,255'], iksir: ['#ff5a66', '255,90,102'], bomba: ['#ff9a3a', '255,154,58'] };
  const P = (c, f, fill, w = 2.5) => { c.beginPath(); f(c); if (fill) { c.fillStyle = fill; c.fill(); } if (w) { c.lineWidth = w; c.strokeStyle = OL; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } };
  const S = { // yaklaşık 32x32, merkez 0,0
    miknatis(c) { P(c, k => { k.moveTo(-13, -13); k.lineTo(-13, 1); k.arc(0, 1, 13, Math.PI, 0, true); k.lineTo(13, -13); k.lineTo(5, -13); k.lineTo(5, 1); k.arc(0, 1, 5, 0, Math.PI); k.lineTo(-5, -13); k.closePath(); }, '#c22f38'); P(c, k => { k.rect(-13, -14, 8, 7); k.rect(5, -14, 8, 7); }, '#e3e8ee', 2); c.strokeStyle = '#ff8a8a'; c.lineWidth = 2; c.beginPath(); c.arc(0, 1, 10.5, Math.PI, Math.PI * .6, true); c.stroke(); },
    iksir(c) { P(c, k => { k.moveTo(-4, -12); k.lineTo(-4, -5); k.quadraticCurveTo(-13, 0, -12, 7); k.quadraticCurveTo(-10, 14, 0, 14); k.quadraticCurveTo(10, 14, 12, 7); k.quadraticCurveTo(13, 0, 4, -5); k.lineTo(4, -12); k.closePath(); }, '#d3dbe2'); P(c, k => { k.moveTo(-10.5, 3); k.quadraticCurveTo(-4, 0, 0, 3); k.quadraticCurveTo(5, 6, 10.5, 3); k.quadraticCurveTo(12, 12, 0, 12.4); k.quadraticCurveTo(-12, 12, -10.5, 3); }, '#d5202f', 0); P(c, k => k.rect(-5, -16, 10, 5), '#8a5a30', 2); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-6, 5, 1.8, 3.6, .3, 0, TAU); c.fill(); },
    bomba(c) { P(c, k => k.arc(-1, 3, 12, 0, TAU), '#343847'); P(c, k => k.rect(3, -12, 7, 6), '#6a7082', 2); c.strokeStyle = '#d8b070'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(7, -12); c.quadraticCurveTo(9, -18, 14, -15); c.stroke(); c.fillStyle = '#ffd24a'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, r = i % 2 ? 2.2 : 5; c.lineTo(15 + Math.cos(a) * r, -15 + Math.sin(a) * r); } c.fill(); c.fillStyle = '#8b92a8'; c.beginPath(); c.ellipse(-6, -2, 3, 4.4, .6, 0, TAU); c.fill(); },
    sandik(c) { P(c, k => k.rect(-15, -1, 30, 14), '#8a5426'); P(c, k => { k.moveTo(-16, -1); k.quadraticCurveTo(-16, -14, 0, -14); k.quadraticCurveTo(16, -14, 16, -1); k.closePath(); }, '#a9692f'); c.fillStyle = '#e3b04a'; for (const x of [-12, 7]) c.fillRect(x, -11, 5, 23); P(c, k => k.rect(-4, -5, 8, 9), '#ffd566', 2); c.fillStyle = OL; c.fillRect(-1, -2, 2, 4); },
  };
  function nesne(c, o, x, y, t) {
    const [renk, rgb] = RENK[o.id], sand = o.id === 'sandik', k = sand ? (o.boss ? 1.85 : 1.5) : 1.15, n = .5 + .5 * Math.sin(t * 3 + x), yy = sand ? y - 13 * k : y - 24 + Math.sin(t * 2.6 + x) * 4;
    c.save(); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x, y + 1, sand ? 17 * k : 13, sand ? 5 * k : 5, 0, 0, TAU); c.fill();
    // yukarı uzanan ışık sütunu: kalabalıkta da seçilir
    let g = c.createLinearGradient(0, y - 120, 0, y); g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(1, `rgba(${rgb},${.3 + .15 * n})`); c.fillStyle = g; c.beginPath(); c.moveTo(x - 24, y - 120); c.lineTo(x + 24, y - 120); c.lineTo(x + 15, y); c.lineTo(x - 15, y); c.fill();
    g = c.createRadialGradient(x, yy, 0, x, yy, 34 * Math.min(1.5, k)); g.addColorStop(0, `rgba(${rgb},.5)`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - 60, yy - 60, 120, 120);
    c.translate(x, yy); c.scale(k, k); S[o.id](c); if (o.boss) P(c, q => { q.moveTo(-8, -15); q.lineTo(-10, -24); q.lineTo(-4, -19); q.lineTo(0, -26); q.lineTo(4, -19); q.lineTo(10, -24); q.lineTo(8, -15); q.closePath(); }, '#ff5a4a', 2);
    c.restore();
  }
  // ekran kenarı işareti: koyu yuvarlak, içinde eşyanın kendisi, dışında yön ucu
  function isaret(c, o, x, y, a, t) {
    const renk = RENK[o.id][0]; c.save(); c.translate(x, y); c.save(); c.rotate(a); P(c, k => { k.moveTo(23, 0); k.lineTo(13, -8); k.lineTo(13, 8); k.closePath(); }, renk, 2); c.restore();
    P(c, k => k.arc(0, 0, 14, 0, TAU), '#1b1720', 0); c.strokeStyle = renk; c.lineWidth = 2; c.stroke(); c.scale(.58, .58); S[o.id](c); c.restore();
  }
  return { nesne, isaret, simge: S, RENK };
})();
