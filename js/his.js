// Savaş hissi: parçacık, vuruş ve ölüm tepkisi, sarsıntı, ayak tozu, renkli EXP taşı. Yalnız çizer, savaş kuralına dokunmaz.
// game.js kurar: S.his = HIS(). Figürlerin çizimine bağlı değildir; ölen canavarı çizmek için game.js'in verdiği fn kullanılır.
window.HIS = (() => {
  const TAU = Math.PI * 2, still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches;
  const HIZ = 1.6, CANAVAR = 1.4, YARASA = 1.55; // yürüyüş hızı çarpanları
  // EXP taşı renkleri: değer arttıkça yeşil, sarı, mavi, mor
  const TAS = [[0, '#3fe07a', '#c8ffd8', '#0c5a2c', 1.25], [2, '#ffc92e', '#fff3b8', '#7a4a00', 1.45], [3, '#38a8ff', '#d2f0ff', '#083a78', 1.7], [15, '#c04bff', '#f4d6ff', '#4a0c78', 2.5]];
  const tier = v => v >= 15 ? 3 : v >= 3 ? 2 : v >= 2 ? 1 : 0, spr = [];
  function gemSprite(i) {
    if (spr[i]) return spr[i]; const [, a, b, d, z] = TAS[i], cv = document.createElement('canvas'), R = 26, k = 3; cv.width = cv.height = R * 2 * k;
    const c = cv.getContext('2d'); c.scale(k, k); c.translate(R, R);
    const g = c.createRadialGradient(0, 0, 1, 0, 0, 9 * z); g.addColorStop(0, a + 'aa'); g.addColorStop(1, a + '00'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 9 * z, 0, TAU); c.fill(); c.scale(z, z);
    const P = (p, f) => { c.fillStyle = f; c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); c.fill(); };
    P([[0, -8.6], [6.6, 0], [0, 8], [-6.6, 0]], '#0b0710'); P([[0, -7], [5.2, 0], [0, 6.4], [-5.2, 0]], a); P([[0, 6.4], [5.2, 0], [0, 0]], d); P([[0, -7], [-5.2, 0], [0, 0]], b);
    return spr[i] = [cv, R];
  }
  const f = () => {
    const parts = [], dead = []; let sh = 0, stop = 0, foot = 0, side = 1;
    const part = (x, y, vx, vy, d, r, col, g = 0) => { if (parts.length < 170) parts.push({ x, y, vx, vy, t: 0, d, r, col, g }); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    return {
      parts, dead, get stop() { return stop; },
      shake(n) { if (!still) sh = Math.max(sh, n); }, dur(n) { if (!still) stop = Math.max(stop, n); },
      // vuruş: canavar geri yaslanır, birkaç kıvılcım çıkar
      hit(e, d, crit, a) {
        if (d < 2) return; if (!(e.hitA > .06)) e.hitA = .16;
        const n = crit ? 6 : 2; for (let i = 0; i < n; i++) { const q = a + rnd(-.8, .8), v = rnd(90, crit ? 260 : 170); part(e.x, e.y - 18, Math.cos(q) * v, Math.sin(q) * v * .7 - 30, rnd(.14, .28), crit ? 3 : 2.2, crit ? '#ffd23a' : '#fff1cf'); }
        if (crit) this.shake(1.6);
      },
      die(e, a) {
        if (dead.length < 40) dead.push({ e, x: e.x, y: e.y, vx: Math.cos(a) * 130, vy: Math.sin(a) * 90, t: 0, d: .34, s: Math.cos(a) < 0 ? -1 : 1 });
        const col = e.type === 'yarasa' ? '#8a4ad0' : e.type === 'goblin' ? '#7fb544' : '#e6dcc3', n = parts.length > 110 ? 2 : 6;
        for (let i = 0; i < n; i++) part(e.x, e.y - 16, Math.cos(a) * 70 + rnd(-110, 110), Math.sin(a) * 50 + rnd(-130, 20), rnd(.3, .5), rnd(2, 4), col, 420);
        part(e.x, e.y - 4, 0, -12, .32, 15, 'toz');
      },
      step(p, dt, spd) { // adım temposu hıza uyar
        p.wt = (p.wt || 0) + dt * (p.moving ? Math.max(.9, spd / 125) : 1); if (!p.moving) { foot = .06; return; }
        foot -= dt * spd / 125; if (foot <= 0) { foot = .24; side = -side; part(p.x - (p.mx || 0) * 6 + side * 5, p.y + 1, -(p.mx || 0) * 26, -(p.my || 0) * 18 - 8, .42, 7, 'toz'); }
      },
      tick(dt) {
        sh = Math.max(0, sh - dt * (12 + sh * 5));
        for (const q of parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += q.g * dt; } let j = 0; for (const q of parts) if (q.t < q.d) parts[j++] = q; parts.length = j;
        for (const q of dead) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 1 - 5 * dt; q.vy *= 1 - 5 * dt; } while (dead.length && dead[0].t >= dead[0].d) dead.shift();
      },
      slow(dt) { if (stop > 0) { stop -= dt; return dt * .12; } return dt; },
      off() { return sh > .1 ? [rnd(-sh, sh), rnd(-sh, sh)] : [0, 0]; },
      ground(c) { EFEKT8.tozlar(c, this); },
      bodies(c, draw) { for (const q of dead) draw(q, q.t / q.d); },
      top(c) { EFEKT8.kivilcimlar(c, this); },
      gem(c, g, t) { const i = tier(g.v), [cv, R] = gemSprite(i); if (!g.pull || i > 1) c.drawImage(cv, g.x - R, g.y - R - (i ? 2 + Math.sin(t * 4 + g.x) * 1.8 : 0), R * 2, R * 2); else c.drawImage(cv, g.x - R * .85, g.y - R * .85, R * 1.7, R * 1.7); },
    };
  };
  return Object.assign(f, { HIZ, CANAVAR, YARASA, tier, TAS });
})();
