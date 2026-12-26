// Petin savaştaki davranışı (kurallar: plan §6c, pet/PROGRAMLAMA-NOTU.md). Çizim pets.js'te, veri petdata.js'te.
// Petin canı yoktur, hedef alınmaz. Hasarı karakterin o anki hasarının yüzdesidir.
window.PETX = (A, pet) => {
  const { id, lv } = pet, I = PET.INFO[id], PS = .7, CS = PS / .53; // figür boyu (oyundaki kahraman boyuna göre)
  const at = (a, b) => a + (b - a) * (lv - 1) / 19, S = () => A.S, P = () => A.S.p, D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const q = { x: P().x - 44, y: P().y + 10, f: 1, ph: 0, r: 0, a: 0, t: 0, cd: 1, go: null, hit: 0, chain: 0, n: 0, shots: 0, carry: [], saved: false, tx: 0, ty: 0 };
  let webs = [], bolts = [], burns = [], fx = [], stone = 0;
  const num = (x, y, v, c) => S().nums.push({ x, y, v, t: 0, c });
  const dmg = (e, k, o) => A.hurt(e, k * P().dmg, { pet: 1, ...o });
  const near = (o, l, r) => { let b = null, m = r; for (const e of l) { const d = D(o, e); if (d < m) { m = d; b = e; } } return b; };
  const inWeb = (w, e) => (e.x - w.x) ** 2 + ((e.y - w.y) * 1.5) ** 2 < (w.r + e.r * .4) ** 2;
  const start = cd => { q.a = .001; q.hit = 0; q.cd = cd; };
  const cut = e => e.isBoss || e.elite; // yutulamaz, sersemlemez, itilmez

  function strike() { // vuruş anı
    const o = q.go, ok = o && o.hp > 0;
    if (id === 'tazi' && ok) {
      dmg(o, at(.5, 1.25) * (o.isBoss && lv >= 15 ? 1.5 : 1)); fx.push({ k: 'bite', x: o.x, y: o.y - 16, t: 0, d: .3 });
      if (lv >= 5 && o.hp > 0) { const b = burns.find(b => b.e === o); b ? b.t = 3 : burns.push({ e: o, t: 3 }); }
    }
    if (id === 'kuzgun' && ok) { dmg(o, at(.8, 1.7)); if (lv >= 15) o.petMark = S().t + 4; fx.push({ k: 'puf', x: o.x, y: o.y - 20, t: 0, d: .35 }); }
    if (id === 'fener') {
      const n = lv >= 10 && ++q.shots % 3 === 0 ? 3 : 1, l = A.targets().filter(e => e.hp > 0 && D(e, P()) < 340).sort((a, b) => D(a, q) - D(b, q));
      for (let i = 0; i < n && l.length; i++) bolts.push({ x: q.x + q.f * 20, y: q.y - 36, o: l[i % l.length], vx: q.f * 120, vy: (i - (n - 1) / 2) * 110, t: 0, left: lv >= 5 ? 1 : 0, seen: [] });
    }
    if (id === 'orumcek') webs.push({ x0: q.x + q.f * 18, y0: q.y - 22, x: q.tx, y: q.ty, r: 66, t: -.22, d: 3 });
  }

  function attack(dt) {
    q.a += dt / I.dur; const o = q.go, ok = o && o.hp > 0; let sp = 0;
    if (ok) q.f = o.x < q.x ? -1 : 1;
    if (id === 'tazi') {
      if (ok && !q.hit) { q.tx = o.x - q.f * 26 * CS; q.ty = o.y + 6; sp = 330; }
      if (q.hit && q.chain > 0 && q.a > .62) { // Sv 10: sıradaki canavara atlar
        q.seen.push(o); const nx = near(q, A.targets().filter(e => e.hp > 0 && !q.seen.includes(e)), 130); q.chain = nx ? q.chain - 1 : 0; if (nx) { q.go = nx; q.a = .2; q.hit = 0; }
      }
    }
    if (id === 'gargoyl' && q.a < .7) { q.tx = P().x + q.side * 26; q.ty = P().y + 12; sp = 700; q.f = q.side; }
    if (id === 'mimik') {
      if (!q.hit && q.a > .36) { q.hit = 1; q.held = []; if (ok && cut(o)) dmg(o, 5); else if (ok) q.held = [o, ...(lv >= 15 ? [near(o, S().en.filter(e => e !== o && e.hp > 0 && !cut(e) && !(e.statue > 0)), 90)] : [])].filter(Boolean).map(e => ({ e, x: e.x, y: e.y })); }
      if (q.held) {
        const k = PET.ss(.4, .53, q.a);
        for (const h of q.held) if (h.e.hp > 0) { h.e.stun = Math.max(h.e.stun, .2); h.e.x = h.x + (q.x + q.f * 8 - h.x) * k; h.e.y = h.y + (q.y + 1 - h.y) * k; h.e.petK = 1 - k * .6; }
        if (q.a > .54) {
          for (const { e } of q.held) if (e.hp > 0) {
            if (lv >= 5) e.xp *= 2; e.hp = 0; A.kill(e); A.heal(P().maxhp * .02); let t = 'Yuttu';
            if (lv >= 10 && Math.random() < .1 && (pet.gold || 0) >= 5) { pet.gold -= 5; const s = S(); s.petGold = (s.petGold || 0) + 5; s.bonusGold = (s.bonusGold || 0) + 5; t = '+5 altın'; }
            num(q.x, q.y - 60, t, '#ffd35a');
          }
          q.held = null;
        }
      }
    } else if (!q.hit && q.a > { tazi: .45, kuzgun: .45, fener: .42, orumcek: .42 }[id]) { q.hit = 1; strike(); }
    if (q.a >= 1) { q.a = 0; q.go = null; q.held = null; }
    return sp;
  }

  // hedef seç ve yanına git; varınca saldır
  function hunt(l, range, reach, sp, cd) {
    const p = P(); if (!(q.go && q.go.hp > 0 && D(q.go, p) < range + 60)) q.go = near(p, l, range);
    const o = q.go; if (!o) return 0;
    const s = o.x >= q.x ? 1 : -1; q.tx = o.x - s * reach; q.ty = o.y + 6; q.f = s;
    if (Math.hypot(q.tx - q.x, q.ty - q.y) < 12) { start(cd); if (id === 'tazi') { q.chain = lv >= 10 ? 2 : 0; q.seen = []; } }
    return sp;
  }

  function think() {
    const s = S(), p = P();
    if (id === 'tazi') return q.cd <= 0 ? hunt(A.targets(), 240, 26 * CS, 400, 1.2) : 0;
    if (id === 'mimik') return q.cd <= 0 ? hunt(s.en.filter(e => !(e.statue > 0) && e.hp > 0).concat(s.boss || []), 280, 46 * CS, 400, at(6, 3)) : 0;
    if (id === 'fener') { if (q.cd <= 0) { const o = near(q, A.targets(), 320); if (o) { q.go = o; start(1.6); } } return 0; }
    if (id === 'orumcek') {
      if (q.cd <= 0) {
        const l = A.targets().filter(e => D(e, p) < 280); let b = null, bn = 0;
        for (const e of l) { const n = l.reduce((n, o) => n + (D(o, e) < 68), 0) + (D(e, p) > 45 ? .5 : 0); if (n > bn) { bn = n; b = e; } }
        if (b) { q.go = b; q.tx = b.x; q.ty = b.y; start(at(5.5, 3.2)); }
      } return 0;
    }
    if (id === 'kuzgun') {
      const cap = lv >= 10 ? 4 : 2, far = s.gems.filter(g => { const d = D(g, p); return !g.pull && d > p.pick && d < 620; });
      if (q.carry.length >= cap || (q.carry.length && !far.length)) {
        q.tx = p.x; q.ty = p.y + 6;
        if (D(q, p) < 30) { for (const v of q.carry) s.gems.push({ x: q.x, y: q.y, v: v * 1.5, pull: true }); q.n += q.carry.length; q.carry = []; }
        return 520;
      }
      if (q.n >= 3 || (q.cd <= 0 && !far.length)) { const sp = hunt(A.targets(), 260, 26 * CS, 480, at(2.4, 1)); if (q.a > 0) q.n = 0; if (sp) return sp; }
      if ((q.cd <= 0 || q.carry.length) && far.length) {
        const g = far.includes(q.gem) ? q.gem : q.gem = near(q, far, 1e4); q.tx = g.x; q.ty = g.y + 4;
        if (D(q, g) < 14) { s.gems.splice(s.gems.indexOf(g), 1); if (!q.carry.length) q.cd = at(2.4, .8); q.carry.push(g.v); q.gem = null; }
        return 520;
      }
    }
    return 0;
  }

  function update(dt) {
    const s = S(), p = P(); q.t += dt; q.cd -= dt; if (stone > 0) stone -= dt;
    let sp = q.a > 0 ? attack(dt) : think(), follow = false;
    if (!sp && !(q.a > 0)) { follow = true; q.tx = p.x - p.f * 62; q.ty = p.y - 5; const d = Math.hypot(q.tx - q.x, q.ty - q.y); sp = Math.min(300, d * 3.2); if (d > 520) { q.x = q.tx; q.y = q.ty; } }
    let dx = 0, m = 0;
    if (sp) { dx = q.tx - q.x; const dy = q.ty - q.y, d = Math.hypot(dx, dy); m = Math.min(sp * dt, d); if (d > .5) { q.x += dx / d * m; q.y += dy / d * m; } }
    const v = m / dt; q.r += ((v > 14 ? Math.min(1, v / 70) : 0) - q.r) * Math.min(1, dt * 9); q.ph += m / (I.stride * .46 * CS);
    if (follow) { if (v > 25 && Math.abs(dx) > 8) q.f = dx < 0 ? -1 : 1; else if (q.r < .1) q.f = p.f; } else if (id === 'kuzgun' && !(q.a > 0) && Math.abs(dx) > 4) q.f = dx < 0 ? -1 : 1;
    for (const b of burns) { b.t -= dt; if (b.e.hp > 0) dmg(b.e, .1 * dt, { dot: 1 }); } if (burns.length) burns = burns.filter(b => b.t > 0 && b.e.hp > 0);
    for (const w of webs) {
      w.t += dt; if (w.t < 0 || w.wait && !A.targets().some(e => inWeb(w, e))) { if (w.wait) w.t = 0; continue; } w.wait = 0;
      for (const e of A.targets()) if (e.hp > 0 && inWeb(w, e)) { e.petWeb = s.t + .12; dmg(e, (lv >= 10 ? .7 : .4) * dt, { dot: 1 }); }
    } webs = webs.filter(w => w.t < w.d);
    for (const b of bolts) {
      b.t += dt; let o = b.o; if (!(o.hp > 0)) { o = b.o = near(b, A.targets().filter(e => e.hp > 0 && !b.seen.includes(e)), 200); if (!o) { b.t = 9; continue; } }
      const k = Math.min(1, dt * (4 + b.t * 9)), x = o.x - b.x, y = o.y - 16 - b.y, d = Math.hypot(x, y) || 1; b.vx += (x / d * 330 - b.vx) * k; b.vy += (y / d * 330 - b.vy) * k; b.x += b.vx * dt; b.y += b.vy * dt;
      if (d < o.r + 5) { b.seen.push(o); dmg(o, b.k || at(.5, 1.2)); fx.push({ k: 'pop', x: b.x, y: b.y, t: 0, d: .25 }); const nx = b.left-- > 0 && near(o, A.targets().filter(e => e.hp > 0 && !b.seen.includes(e)), 160); if (nx) { b.o = nx; b.t = .3; } else b.t = 9; }
    } bolts = bolts.filter(b => b.t < 3);
    for (const f of fx) f.t += dt; fx = fx.filter(f => f.t < f.d);
  }

  // ---------- çizim: kareler bir kez çizilir, sonra resim olarak basılır ----------
  const body = c => FG8.pet(c, id, q);
  const web = (c, x, y, r, a) => EFEKT8.petCiz.ag(EFEKT8.X(x), EFEKT8.Y(y), r * EFEKT8.K, a);
  return {
    q, update, body, get y() { return q.y - 2; }, get webs() { return webs; },
    // dalga
    waveStart() { if (id === 'orumcek' && lv >= 15) { webs = webs.filter(w => !w.wait); for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + .5; webs.push({ x: P().x + Math.cos(a) * 100, y: P().y + Math.sin(a) * 80, r: 66, t: 0, d: 3, wait: 1 }); } } },
    waveEnd() { if (id === 'fener' && lv >= 15) A.heal(P().maxhp * .05); },
    bossDead() { if (id === 'kuzgun' && lv >= 5) { const s = S(); for (const g of s.gems) g.pull = true; for (const m of s.meat) { m.x = P().x; m.y = P().y; } } },
    // alınan hasar çarpanı
    mul(e) { const t = S().t; return (id === 'orumcek' && lv >= 5 && e.petWeb > t ? 1.1 : 1) * (e.petMark > t ? 1.15 : 1); },
    speed: e => e.petWeb > S().t ? .6 : 1, // boss'ta kullanılmaz
    // Gargoyl: darbeyi keser. true dönerse oyuncu hasar almaz
    block(src, kind) {
      const s = S(), p = P(); if (stone > 0) return true;
      if (id !== 'gargoyl' || q.cd > 0 || (kind === 'proj' && lv < 10)) return false;
      const o = src || near(p, A.targets(), 400); q.side = o && o.x < p.x ? -1 : 1; q.go = null; start(at(25, 14)); q.a = .25; q.hit = 1; p.inv = Math.max(p.inv, .35);
      s.fx.push({ k: 'ring', x: p.x, y: p.y - 10, r: 95, t: 0, d: .45, col: '255,138,120' }); num(p.x, p.y - 74, 'Engellendi', '#ffb3a6');
      for (const e of s.en) { const d = D(e, p) || 1; if (d < 95 && !cut(e)) { e.x += (e.x - p.x) / d * 80; e.y += (e.y - p.y) / d * 80; if (lv >= 5) e.stun = Math.max(e.stun, 1); } }
      if (kind === 'proj' && o) bolts.push({ x: p.x, y: p.y - 24, o, vx: q.side * 200, vy: 0, t: .2, left: 0, seen: [], k: .5, red: 1 });
      return true;
    },
    save() { if (id !== 'gargoyl' || lv < 15 || q.saved) return false; q.saved = true; const p = P(); p.hp = p.maxhp * .1; stone = 2; p.inv = 2; S().fx.push({ k: 'toast', txt: 'Gargoyl seni korudu!', t: 0, d: 1.6 }); return true; },
    get stone() { return stone; },
    ground(c) {
      for (const w of webs) if (w.t < 0) { const k = 1 + w.t / .22; web(c, w.x0 + (w.x - w.x0) * k, w.y0 + (w.y - w.y0) * k - Math.sin(k * 3.1) * 30, 8 + k * 16, 1); } else web(c, w.x, w.y, w.r * Math.min(1, .5 + w.t * 5 + (w.wait ? 1 : 0)), w.wait ? .5 : Math.min(.9, (w.d - w.t) * 2.5)); },
    top(c) {
      const P8_ = EFEKT8.petCiz, t = S().t; for (const b of burns) P8_.yanik(b.e, t); for (const b of bolts) P8_.top(b, t); for (const f of fx) f.k === 'bite' ? P8_.isirik(f, f.t / f.d) : P8_.pof(f, f.t / f.d);
    },
  };
};
