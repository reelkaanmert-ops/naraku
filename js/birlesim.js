// Birleşik yetenekler (plan §4d). heroes2.js'ten SONRA, game.js'ten ÖNCE yüklenir. Bağlantı noktaları: NOTLAR.md
// D.FUSIONS[karakter] = { id, n, a, b, d, i, cd? }: a ve b 5. seviyeyken kart olarak gelir.
(() => {
  const TAU = Math.PI * 2;
  D.FUSIONS = {
    savasci: { n: 'Deprem Fırtınası', a: 'kasirga', b: 'sarsinti', i: 'whirl', d: 'Her 9 sn’de 4 sn boyunca döner; her dönüş yeri sarsıp canavarları içine çeker.' },
    okcu: { n: 'Ok Fırtınası', a: 'coklu', b: 'yagmur', i: 'rain', d: 'Gökten hiç durmadan ok yağar, her ok düştüğü yerdeki canavarlara vurur.' },
    buyucu: { n: 'Kıyamet Kışı', a: 'meteor', b: 'buz', i: 'ice', d: 'Her 10 sn’de dev bir buz meteoru düşer, sağ kalanlar 2 sn donar.' },
    akim: { n: 'Fırtına Gözü', a: 'statik', b: 'paratoner', i: 'hbolt', d: 'Üç çubuk çevrende döner, aralarına gerilen şimşek ağından geçen çarpılır.' },
    bastion: { n: 'Kale Kapanı', a: 'duvar', b: 'dikkat', i: 'hhex', d: 'Her 10 sn’de canavarları çevrene çekip 3 sn hapseder, sonra kapan patlar.' },
    golge: { n: 'Bin Gölge', a: 'ikiz', b: 'bicak', i: 'hblade', d: 'Her 8 sn’de on gölge aynı anda on canavara saplanır.' },
    merhem: { n: 'Hayat Alanı', a: 'drone', b: 'karantina', i: 'hheal', d: 'Karantina alanı seninle yürür: içindekiler erir, sen iyileşirsin.' },
    kuyruklu: { n: 'Yıldız Düşüşü', a: 'dalis', b: 'supernova', i: 'hstar', d: 'Her 12 sn’de kalabalığın üstüne arka arkaya beş yıldız düşer.' },
    yanki: { n: 'Çöküş Frekansı', a: 'bas', b: 'rezonans', i: 'hsound', d: 'Her 7 sn’de üç halka yayılır, her halka öncekinden sert vurur.' },
    gelgit: { n: 'Derin Akıntı', a: 'girdap', b: 'gDuvar', i: 'hwave', d: 'Her 11 sn’de kalabalığın ortasında dev bir girdap açılır, kapanırken patlar.' },
    cark: { n: 'Yürüyen Kale', a: 'robot', b: 'taret', i: 'hgear', d: 'Üç taret robotların sırtına biner, seninle yürüyüp hiç durmadan ateş eder.' },
    boz: { n: 'Sürü Lideri', a: 'ayi', b: 'suru', i: 'hpaw', d: 'Üç büyük ruh kurdu kalıcı olarak yanında savaşır.' },
    kutle: { n: 'Kıyamet', a: 'karaDelik', b: 'goktasi', i: 'horbit', d: 'Her 13 sn’de kara delik göktaşlarını yutar, kapanırken tek büyük patlama olur.' },
    mezarci: { n: 'Ölüler Kralı', a: 'toplu', b: 'bekci', i: 'hskull', d: 'Taçlı bir bekçi kalıcı olarak yanında savaşır ve her 8 sn’de 2 iskelet kaldırır.' },
    tasgoz: { n: 'Taş Kıyamet', a: 'bahce', b: 'catlat', i: 'hgaze', d: 'Her 13 sn’de yakındaki bütün canavarlar taşa döner ve zincirleme patlar.' },
    zincir: { n: 'Zincir Fırtınası', a: 'cifte', b: 'uzun', i: 'hhook', d: 'Üç kanca çevrende hiç durmadan döner.' },
    kovan: { n: 'Kara Bulut', a: 'kralice', b: 'ogul', i: 'hbee', d: 'Dev bir arı bulutu kalabalıktan kalabalığa kendi başına dolaşır.' },
    falci: { n: 'Kaderin Sonu', a: 'kehanet', b: 'arkana', i: 'hcard', d: 'Her 14 sn’de Dünya kartı açılır: ekrandaki herkese vurur ve 1 sn durdurur.' },
    adak: { n: 'Kan Denizi', a: 'ayin', b: 'dikit', i: 'hblood', d: 'Her 11 sn’de 5 sn süren bir kan gölü seninle yürür, canavarları eritir ve seni iyileştirir.' },
    muhur: { n: 'Büyük Mühür', a: 'genis', b: 'kapi', d: 'Her 12 sn’de çevreni kaplayan dev bir mühür açılır; içindekiler 1 sn kilitlenir, sonra patlar.' },
    nefes: { n: 'Yanardağ', a: 'kor', b: 'ejder', d: 'Her 11 sn’de ayağının altından lav fışkırır, 4 sn boyunca çevrene ateş yağar.' },
    suret: { n: 'Geçit Töreni', a: 'cogal', b: 'maske', d: 'Her 10 sn’de altı suret son yolunu arka arkaya baştan koşar.' },
    firdondu: { n: 'Fırtına Çarkı', a: 'ikiz', b: 'hortum', d: 'İki dev yıldız hiç durmadan çevrende döner, yaklaşan canavarları içeri çeker.' },
    tomar: { n: 'Derinlerin Efendisi', a: 'kabar', b: 'ikinci', d: 'Her 12 sn’de zemin yarılır, dev balık önüne geleni yutarak ekranı boydan boya geçer.' },
    pervane: { n: 'Sonsuz Uyku', a: 'bulas', b: 'uyanis', d: 'Her 12 sn’de ekrandaki bütün canavarlar 3 sn rüyaya dalar, uyanırken patlar.' },
    sekizkol: { n: 'Bin Yumruk', a: 'yon', b: 'dev', d: 'Her 10 sn’de 3 sn boyunca çevrene gökten durmadan ruh yumruğu yağar.' },
    kiragi: { n: 'Beyaz Ölüm', a: 'kis', b: 'sarkit', d: 'Her 12 sn’de bütün zemin 4 sn buz tutar, tavandan durmadan sarkıt düşer.' },
  };
  for (const k in D.FUSIONS) { const f = D.FUSIONS[k], hero = !['savasci', 'okcu', 'buyucu'].includes(k); f.id = 'bir_' + k; if (hero) { f.a = k + '_' + f.a; f.b = k + '_' + f.b; } }

  window.FUSE = (A, ch) => {
    const f = D.FUSIONS[ch.id], id = ch.id, S = () => A.S, P = () => A.S.p, cd = {};
    const dm = () => P().dmg / ch.dmg, cdm = () => 1 - P().cdr;
    const every = (k, b, dt) => { cd[k] = (cd[k] ?? .5) - dt; if (cd[k] > 0) return false; cd[k] = b; return true; };
    const near = (x, y, r) => A.targets().filter(e => e.hp > 0 && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2);
    const ring = (x, y, r, col, d = .4) => S().fx.push({ k: 'ring', x, y, r, t: 0, d, col });
    const boom = (x, y, r, d, col, o = {}) => { S().fx.push({ k: 'boom', x, y, r, t: 0, d: .4, col }); for (const e of near(x, y, r)) A.hurt(e, d * dm(), { kb: 10, from: { x, y }, ...o }); };
    const suck = (l, x, y, v, dt) => { for (const e of l) if (!e.isBoss) { const q = Math.hypot(x - e.x, y - e.y) || 1; if (q > 24) { e.x += (x - e.x) / q * v * dt; e.y += (y - e.y) / q * v * dt; } } };
    const F = { f, on: false, t: 0, pool: null, later: [], pets: [], cloud: null };
    const wait = (t, fn) => F.later.push({ t, fn });
    const pets = (n, mk) => { while (F.pets.length < n) F.pets.push({ x: P().x + A.rnd(-30, 30), y: P().y + A.rnd(-20, 20), t: 0, f: 1, ...mk }); };
    const petTick = (m, dt, d, rate, slam) => { const p = P(), t = near(m.x, m.y, 240).sort((a, b) => A.dist2(a, m) - A.dist2(b, m))[0], g = t || p, dx = g.x - m.x, dy = g.y - m.y, q = Math.hypot(dx, dy) || 1; m.f = dx < 0 ? -1 : 1; m.t -= dt; if (m.hit > 0) m.hit -= dt; if (q > (t ? m.r + t.r : 50)) { m.x += dx / q * m.spd * dt; m.y += dy / q * m.spd * dt; } else if (t && m.t <= 0) { m.t = rate; m.hit = .15; if (slam) boom(m.x, m.y, slam, d, '230,220,140'); else A.hurt(t, d * dm(), { kb: 6, from: m }); } };
    const pool = (x, y, r, t, dps, o = {}) => { F.pool = { x, y, r, t, dps, ...o }; };
    const E = {
      savasci(dt, any) { if (any && near(P().x, P().y, 130).length && every('a', 9 * cdm(), dt)) F.spin = 4; if (F.spin > 0) { F.spin -= dt; P().spin = Math.max(P().spin, .05); suck(near(P().x, P().y, 150), P().x, P().y, 45, dt); if (every('b', .5, dt)) { ring(P().x, P().y, 130, '255,170,90'); for (const e of near(P().x, P().y, 130)) A.hurt(e, 30 * dm()); } } },
      okcu(dt, any) { if (any && every('a', .4, dt)) { const l = near(P().x, P().y, 260); if (l.length) { const e = A.pick(l), x = e.x, y = e.y; S().fx.push({ k: 'bolt', pts: [{ x: x + 16, y: y - 130 }, { x, y }], t: 0, d: .15 }); for (const o of near(x, y, 38)) A.hurt(o, 32 * dm(), { canCrit: true }); } } },
      buyucu(dt, any) { if (any && every('a', 10 * cdm(), dt)) { const t = A.densest(); if (t) { const x = t.x, y = t.y; S().zones.push({ k: 'meteor', x, y, r: 145, t: .9, d: .9, dmg: 200 * dm() }); wait(.95, () => { ring(x, y, 145, '160,230,255'); for (const e of near(x, y, 145)) e.frozen = Math.max(e.frozen, e.isBoss ? .6 : 2); }); } } },
      akim(dt) { const r = 105, p = P(); F.rods = [0, 1, 2].map(i => ({ x: p.x + Math.cos(F.t * 1.6 + i * TAU / 3) * r, y: p.y + Math.sin(F.t * 1.6 + i * TAU / 3) * r * .8 })); if (every('a', .35, dt)) { const hit = new Set(); F.rods.forEach((a, i) => { const b = F.rods[(i + 1) % 3], vx = b.x - a.x, vy = b.y - a.y, L = vx * vx + vy * vy; for (const e of A.targets()) { const k = Math.max(0, Math.min(1, ((e.x - a.x) * vx + (e.y - a.y) * vy) / L)); if (!hit.has(e) && (e.x - a.x - vx * k) ** 2 + (e.y - a.y - vy * k) ** 2 < (e.r + 9) ** 2) { hit.add(e); A.hurt(e, 24 * dm(), { stun: .12 }); } } }); } },
      bastion(dt, any) { const p = P(); if (any && near(p.x, p.y, 150).length >= 3 && every('a', 10 * cdm(), dt)) { pool(p.x, p.y, 150, 3, 26, { pull: 110, col: '240,160,96' }); const q = F.pool; wait(3, () => boom(q.x, q.y, 150, 95, '255,180,110', { kb: 35 })); } },
      golge(dt, any) { const p = P(); if (any && A.nearest(p.x, p.y, 230) && every('a', 8 * cdm(), dt)) for (const e of near(p.x, p.y, 260).sort((a, b) => (b.isBoss ? 1e9 : b.hp) - (a.isBoss ? 1e9 : a.hp)).slice(0, 10)) { S().fx.push({ k: 'dash', x: e.x - 30, y: e.y - 18, a: 0, t: 0, d: .3 }); A.hurt(e, 85 * dm(), { canCrit: true, stun: .4 }); } },
      merhem(dt) { const p = P(); pool(p.x, p.y, 105, .2, 24, { col: '60,224,160', slow: .3 }); A.heal(2 * dt); },
      kuyruklu(dt, any) { if (any && every('a', 12 * cdm(), dt)) for (let i = 0; i < 5; i++) wait(i * .3, () => { const t = A.densest(); if (t) S().zones.push({ k: 'meteor', x: t.x, y: t.y, r: 78, t: .5, d: .5, dmg: 85 * dm() }); }); },
      yanki(dt, any) { const p = P(); if (any && near(p.x, p.y, 160).length && every('a', 7 * cdm(), dt)) for (let i = 0; i < 3; i++) wait(i * .4, () => { const r = 90 + i * 40; ring(P().x, P().y, r, '240,120,190'); for (const e of near(P().x, P().y, r)) A.hurt(e, 40 * (1 + i * .5) * dm(), { kb: 12, stun: .3 }); }); },
      gelgit(dt, any) { if (any && every('a', 11 * cdm(), dt)) { const t = A.densest(); if (t) { pool(t.x, t.y, 150, 4, 26, { pull: 105, col: '60,184,208' }); const q = F.pool; wait(4, () => boom(q.x, q.y, 150, 110, '150,230,255')); } } },
      cark(dt) { pets(3, { r: 11, spd: 180, k: 'fort' }); const p = P(); F.pets.forEach((m, i) => { const a = i * TAU / 3 + F.t * .5, tx = p.x + Math.cos(a) * 46, ty = p.y + Math.sin(a) * 34, q = Math.hypot(tx - m.x, ty - m.y) || 1; if (q > 4) { m.x += (tx - m.x) / q * Math.min(170, q * 6) * dt; m.y += (ty - m.y) / q * Math.min(170, q * 6) * dt; } m.t -= dt; if (m.t <= 0) { const t = A.nearest(m.x, m.y, 210); if (t) { m.t = .55; m.f = t.x < m.x ? -1 : 1; S().fx.push({ k: 'beam', x: m.x, y: m.y - 24, x2: t.x, y2: t.y - 14, t: 0, d: .1 }); A.hurt(t, 24 * dm(), { kb: 3 }); } } }); },
      boz(dt) { pets(3, { r: 13, spd: 290, k: 'wolf' }); for (const m of F.pets) petTick(m, dt, 30, .65); },
      kutle(dt, any) { if (any && every('a', 13 * cdm(), dt)) { const t = A.densest(); if (t) { pool(t.x, t.y, 155, 2.6, 14, { pull: 140, col: '120,100,230' }); const q = F.pool; wait(2.6, () => boom(q.x, q.y, 165, 210, '255,170,120')); } } },
      mezarci(dt, any) { pets(1, { r: 18, spd: 160, k: 'king' }); petTick(F.pets[0], dt, 52, .9, 60); const hx = S().hx; if (any && hx && every('a', 8 * cdm(), dt)) for (const k of [-22, 22]) hx.sum.minions.push({ k: 'skel', x: F.pets[0].x + k, y: F.pets[0].y + 6, life: 12, spd: 135, t: .3, r: 9, f: 1 }); },
      tasgoz(dt, any) { const p = P(); if (any && near(p.x, p.y, 170).length >= 4 && every('a', 13 * cdm(), dt)) { ring(p.x, p.y, 180, '196,255,61', .6); let i = 0; for (const e of near(p.x, p.y, 180)) { if (e.isBoss) A.hurt(e, 150 * dm()); else if (!(e.statue > 0)) e.statue = .7 + .06 * i++; } } },
      zincir(dt) { const p = P(), r = 112; F.rods = [0, 1, 2].map(i => ({ x: p.x + Math.cos(F.t * 4.5 + i * TAU / 3) * r, y: p.y + Math.sin(F.t * 4.5 + i * TAU / 3) * r * .85 })); for (const h of F.rods) for (const e of near(h.x, h.y, 14)) if (!e.held && !(e.fCd > F.t)) { e.fCd = F.t + .35; A.hurt(e, 26 * dm(), { kb: 12 }); } },
      kovan(dt, any) { const p = P(), q = F.cloud ||= { x: p.x, y: p.y, k: 0 }; q.k -= dt; if (any && (q.k <= 0 || !q.g || q.g.hp <= 0)) { q.g = A.densest(); q.k = 2; } const g = q.g && q.g.hp > 0 ? q.g : p, l = Math.hypot(g.x - q.x, g.y - q.y) || 1; if (l > 6) { q.x += (g.x - q.x) / l * 120 * dt; q.y += (g.y - q.y) / l * 120 * dt; } for (const e of near(q.x, q.y, 68)) A.hurt(e, 34 * dm() * dt); },
      falci(dt, any) { const p = P(); if (any && every('a', 14 * cdm(), dt)) { S().fx.push({ k: 'toast', txt: 'Dünya', t: 0, d: 1 }); ring(p.x, p.y, 400, '255,226,150', .7); for (const e of near(p.x, p.y, 420)) A.hurt(e, 125 * dm(), { stun: 1 }); } },
      adak(dt, any) { const p = P(); if (any && near(p.x, p.y, 140).length && every('a', 11 * cdm(), dt)) F.sea = 5; if (F.sea > 0) { F.sea -= dt; pool(p.x, p.y, 125, .2, 32, { col: '190,20,46' }); A.heal(3 * dt); } },
      // ninja esintili sekiz karakter: mekanikleri heroes3.js'te (hx.X), çizimleri js/8/efekt8c.js'te
      muhur(dt, any) { const p = P(), hx = S().hx; if (any && near(p.x, p.y, 200).length >= 4 && every('a', 12 * cdm(), dt)) hx.X.kapat([0, 1, 2, 3, 4, 5].map(i => ({ x: p.x + Math.cos(i * TAU / 6) * 235, y: p.y + Math.sin(i * TAU / 6) * 235 })), 1, { d: 170, kilit: 1, g: 1 }); },
      nefes(dt, any) { const p = P(), hx = S().hx; if (any && near(p.x, p.y, 180).length && every('a', 11 * cdm(), dt)) { F.lav = 4; hx.area('patla', p.x, p.y, 110, 70 * dm(), { kb: 25 }, .5); } if (F.lav > 0) { F.lav -= dt; if (every('b', .16, dt)) { const l = near(p.x, p.y, 200); if (l.length) { const e = A.pick(l), x = e.x, y = e.y; hx.fx('top', x + 10, y - 170, .3, { x2: x, y2: y }); wait(.3, () => hx.area('patla', x, y, 46, 40 * dm(), { kb: 5 }, .35)); } } } },
      suret(dt, any) { if (any && near(P().x, P().y, 240).length >= 3 && every('a', 10 * cdm(), dt)) S().hx.X.gecit(); },
      firdondu(dt) { const p = P(), r = 108; F.yil = [0, 1].map(i => ({ x: p.x + Math.cos(F.t * 3.4 + i * Math.PI) * r, y: p.y - 8 + Math.sin(F.t * 3.4 + i * Math.PI) * r * .85 })); for (const h of F.yil) for (const e of near(h.x, h.y, 32)) if (!(e.fCd > F.t)) { e.fCd = F.t + .4; A.hurt(e, 34 * dm()); } suck(near(p.x, p.y, 185).filter(e => A.dist2(e, p) > 100 * 100), p.x, p.y, 40, dt); },
      tomar(dt, any) { if (any && every('a', 12 * cdm(), dt)) S().hx.X.devGel(); },
      pervane(dt, any) { if (any && near(P().x, P().y, 300).length >= 4 && every('a', 12 * cdm(), dt)) { S().hx.fx('cirp', P().x, P().y, .7, { r: 300 }); S().hx.X.hepsi(); } },
      sekizkol(dt, any) { const p = P(), hx = S().hx; if (any && near(p.x, p.y, 160).length >= 2 && every('a', 10 * cdm(), dt)) F.yag = 3; if (F.yag > 0) { F.yag -= dt; if (every('b', .13, dt)) { const l = near(p.x, p.y, 200); if (l.length) { const e = A.pick(l), x = e.x, y = e.y; hx.fx('gokyum', x, y, .34); wait(.16, () => { for (const o of near(x, y, 38)) A.hurt(o, 38 * dm(), { kb: 4, from: { x, y } }); }); } } } },
      kiragi(dt, any) { const hx = S().hx; if (any && every('a', 12 * cdm(), dt)) hx.st.zemin = 4; if (hx.st.zemin > 0 && every('b', .2, dt)) hx.X.sarkit(0); },
    }[id];
    F.tick = dt => {
      if (!F.on) return; F.t += dt; const s = S(), any = s.en.length || s.boss;
      for (const w of F.later) { w.t -= dt; if (w.t <= 0) w.fn(); } F.later = F.later.filter(w => w.t > 0);
      E(dt, any);
      const z = F.pool; if (z) { z.t -= dt; const l = near(z.x, z.y, z.r); if (z.pull) suck(l, z.x, z.y, z.pull, dt); for (const e of l) { A.hurt(e, z.dps * dm() * dt); if (z.slow) { e.slow = .3; e.slowK = z.slow; } } if (z.t <= 0) F.pool = null; }
    };
    F.draw = c => { // figürlerin altına ve üstüne ayrı ayrı gerek yok; sade işaretler
      if (!F.on) return; const R2 = window.R, z = F.pool, p = P();
      if (z) { c.save(); c.translate(z.x, z.y); c.scale(1, .6); c.globalAlpha = .3; c.fillStyle = `rgb(${z.col})`; c.beginPath(); c.arc(0, 0, z.r, 0, TAU); c.fill(); c.globalAlpha = .8; c.strokeStyle = `rgb(${z.col})`; c.lineWidth = 3; for (let i = 0; i < (z.pull ? 3 : 1); i++) { c.beginPath(); c.arc(0, 0, z.r * (1 - i * .28), F.t * 4 + i * 2, F.t * 4 + i * 2 + (z.pull ? 4 : TAU)); c.stroke(); } c.restore(); }
      if (F.rods) { c.save(); c.lineJoin = 'round'; if (id === 'akim') { c.strokeStyle = 'rgba(150,215,255,.9)'; c.lineWidth = 2.5; c.beginPath(); F.rods.forEach((a, i) => { const b = F.rods[(i + 1) % 3]; c.moveTo(a.x, a.y - 34); for (let k = 1; k < 7; k++) c.lineTo(a.x + (b.x - a.x) * k / 7 + Math.sin(F.t * 40 + k * 9 + i) * 6, a.y - 34 + (b.y - a.y) * k / 7 + Math.cos(F.t * 37 + k * 7) * 6); c.lineTo(b.x, b.y - 34); }); c.stroke(); for (const a of F.rods) { c.fillStyle = '#b87333'; c.fillRect(a.x - 1.5, a.y - 34, 3, 34); R2.ell(c, a.x, a.y - 35, 4, 4, '#ffe080'); } } else for (const a of F.rods) { c.strokeStyle = '#8d857c'; c.lineWidth = 2.4; c.setLineDash([5, 3]); c.beginPath(); c.moveTo(p.x, p.y - 20); c.lineTo(a.x, a.y - 14); c.stroke(); c.setLineDash([]); c.strokeStyle = '#d8d0c6'; c.lineWidth = 3.5; c.beginPath(); c.arc(a.x, a.y - 14, 8, F.t * 6, F.t * 6 + 4); c.stroke(); } c.restore(); }
      for (const m of F.pets) FG8.yardimci(c, { wolf: 'kurt', fort: 'devRobot' }[m.k] || 'bekci', m.x, m.y, m.f, F.t, m.hitA > 0);
      if (F.cloud) for (let i = 0; i < 46; i++) { const a = F.t * (2 + i % 4) + i * 2.4, r = 12 + (i * 37 % 56); R2.ell(c, F.cloud.x + Math.cos(a) * r, F.cloud.y - 14 + Math.sin(a * 1.1) * r * .7, 2.1, 1.7, i % 4 ? '#ffb81f' : '#201408'); }
    };
    return F;
  };
})();
