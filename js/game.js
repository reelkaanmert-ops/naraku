// Savaş: dalgalar, canavarlar, yetenekler, boss'lar.
window.Game = (() => {
  const { CHARS, SKILLS, ENEMIES, BOSSES } = D;
  const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[(Math.random() * a.length) | 0];
  const dist2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  let cv, c, S = null, raf = 0, last = 0, VW = 400, VH = 700, scale = 1, WW = 535, WH = 1158, ws = 1, dpr = 1, pk = 1, cb = {};
  const keys = {}; const joy = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };

  let baseWs=1, viewW=400, viewH=700, cameraZoom=1, desktopBattle=false;
  const GORUS = 620000; // ekranda görünen alan (birim²): 390×844 telefonda 535 × 1158
  let showFPS=false, fpsStart=0, frames=0;
  try {showFPS=localStorage.getItem('naraku.fps')==='1'} catch {}
  function setFPS(value){
    showFPS=!!value;fpsStart=frames=0;
    try {localStorage.setItem('naraku.fps',showFPS?'1':'0')} catch {}
    const out=document.getElementById('fps');
    out.hidden=!showFPS;out.textContent='— FPS';
  }
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  function init(canvas, callbacks) {
    cv = canvas; c = cv.getContext('2d'); cb = callbacks;
    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      const r = cv.parentElement.getBoundingClientRect(); if (!r.width||!r.height) return;
      const iz = P8.izgara(r.width * dpr, r.height * dpr); pk = iz.k / dpr; // pk: bir oyun pikselinin CSS boyu
      frozenFrame = null;
      cv.width = iz.w; cv.height = iz.h; cv.style.width = iz.w * pk + 'px'; cv.style.height = iz.h * pk + 'px'; c.imageSmoothingEnabled = false;
      scale = Math.min(r.width / 340, r.height / 600); VW = r.width / scale; VH = r.height / scale; // VW, VH, scale: göstergeler
      viewW=r.width;viewH=r.height;
      // Desktop gets a wider world, not a portrait area enlarged and clipped.
      baseWs=Math.sqrt(viewW*viewH/GORUS);
      desktopBattle=viewW>=800&&viewW/viewH>=1.25;
      if(desktopBattle)baseWs=Math.min(baseWs,viewH/1400);
      else if(viewW/viewH>=1.2)baseWs=Math.min(baseWs,viewH/900);
      P8.setActorScale(desktopBattle);
      cameraDimensions();
    };
    new ResizeObserver(resize).observe(cv.parentElement); resize();
    addEventListener('keydown', e => { keys[e.key.toLowerCase()] = 1; if (e.key === 'Escape' && S && !S.over) cb.onPause(true); if (/^[1-4]$/.test(e.key) && cb.onKey) cb.onKey(+e.key); });
    addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
    addEventListener('blur', () => { for (const k in keys) keys[k] = 0; joy.on=false;joy.id=null;joy.dx=joy.dy=0; });
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale]; };
    cv.addEventListener('pointerdown', e => {
      if (!S || S.paused || S.over || joy.on) return; const [x, y] = pos(e);
      if (y < VH * .35) return; // joystick ekranın alt kısmında
      joy.on = true; joy.id = e.pointerId; joy.ox = x; joy.oy = y; joy.dx = joy.dy = 0; cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', e => {
      if (!joy.on || e.pointerId !== joy.id) return; const [x, y] = pos(e);
      let dx = x - joy.ox, dy = y - joy.oy; const l = Math.hypot(dx, dy), m = 46;
      if (l > m) { joy.ox += dx * (1 - m / l); joy.oy += dy * (1 - m / l); dx = x - joy.ox; dy = y - joy.oy; }
      joy.dx = dx / m; joy.dy = dy / m;
    });
    const up = e => { if (e.pointerId === joy.id) { joy.on = false; joy.dx = joy.dy = 0; } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture',up);
    document.addEventListener('visibilitychange', () => { if (document.hidden && S && !S.paused && !S.over) cb.onPause(); });
  }

  function cameraDimensions(){ws=baseWs*cameraZoom;WW=viewW/ws;WH=viewH/ws;}
  function cameraStep(dt,moving){
    // Ease out while moving; actor raster is stable within each device layout.
    const goal=moving?.76:1, speed=moving?2.8:1.65;
    cameraZoom+=(goal-cameraZoom)*(1-Math.exp(-dt*speed));
    if(Math.abs(cameraZoom-goal)<.001)cameraZoom=goal;
    cameraDimensions();
  }
  function primaryTarget(){
    if(!S||S.over)return null;
    const p=S.p;
    return S.hx?.primaryTarget?S.hx.primaryTarget():nearest(p.x,p.y-16,S.ch.kind==='melee'?p.range+10:p.range);
  }
  // ---------- oyuncu istatistikleri ----------
  function recalc() {
    const p = S.p, ch = S.ch, L = S.charLv, g = S.gear, sk = p.sk;
    const lvm = 1 + 0.05 * (L - 1), T = S.tree.st;
    p.baseMax = ch.hp * lvm * (1 + T.can) * (1 + g.can) * (1 + (p.hpBuff || 0)) * S.ol.m.can;
    const day = lv('day'); const newMax = p.baseMax * (1 + (day ? sv('day') : 0));
    if (p.maxhp) p.hp *= newMax / p.maxhp; p.maxhp = newMax; if (!p.hp) p.hp = p.maxhp;
    p.dmg = ch.dmg * lvm * (1 + T.hasar) * (1 + g.hasar) * (1 + (lv('guc') ? sv('guc') : 0)) * S.ol.m.hasar;
    p.spd = ch.spd * (1 + .01 * (L - 1)) * (1 + T.hiz) * (1 + g.hiz) * (1 + (lv('cevik') ? sv('cevik') : 0));
    p.atkMul = S.ol.m.hiz * (1 + T.saldiri) * (p.atesT > 0 ? 1.3 : 1) * (1 + g.saldiri) * (1 + (lv('germe') ? sv('germe') : 0));
    p.cdr = 1 - (1 - (lv('mana') ? sv('mana') : 0)) * (1 - T.cdr);
    p.pick = 60 * (1 + T.topla) * (1 + (lv('miknatis') ? sv('miknatis') : 0));
    p.xpMul = (1 + T.exp) * (1 + (lv('bilgi') ? sv('bilgi') : 0));
    p.red = 1 - (1 - (lv('demir') ? sv('demir') : 0)) * (1 - T.zirh);
    p.ls = lv('kan') ? sv('kan') : 0;
    p.crit = T.krit + (lv('kartal') ? sv('kartal') : 0) + (S.hx ? S.hx.critBonus() : 0);
    p.range = ch.range * (1 + T.menzil) * (1 + (lv('kartal') ? .05 * lv('kartal') : 0));
    p.arc = lv('genis') ? sv('genis') : (ch.arc || 0);
    p.aoe = (ch.aoe || 0) * (1 + (lv('patlama') ? sv('patlama') : 0)) * (S.charLv >= 15 && ch.id === 'buyucu' ? 1.25 : 1);
    p.thorn = T.diken + (lv('diken') ? sv('diken') : 0);
  }
  const lv = id => S.p.sk[id] || 0;
  const sv = id => { const s = S.skMap[id]; const v = s.x[lv(id) - 1], k = S.tree.pow[id]; return k && typeof v === 'number' ? v * (1 + k) : v; };
  const mastered = id => lv(id) >= (S.tree.key.usta === id ? 4 : 5);
  const API = { get S() { return S; }, gorus: () => [WW, WH], hurt: (e, a, o) => hurt(e, a, o), kill: e => kill(e), heal: v => heal(v), targets: () => targets(), nearest: (x, y, r) => nearest(x, y, r), densest: () => densest(), shock: (...a) => shock(...a), explode: (...a) => explode(...a), lv, sv, mastered, dist2, rnd, pick, hitPlayer: (...a) => hitPlayer(...a), toast: t => toast(t), recalc: () => recalc(), hpMul: w => hpMul(w), spawnEnemy: (t, at) => spawnEnemy(t, at), grant: (id, n) => grant(id, n), avail: k => avail(k), gainXp: (v, sus) => gainXp(v, sus) };

  // ---------- başlat ----------
  function start(o) {
    const ch = CHARS.find(x => x.id === o.charId);
    if (!ch || (ch.admin && !(typeof Hesap!=='undefined'&&Hesap.gm))) return false;
    const biome=D.V2.map(o.devam ? o.devam.biome : o.biome);
    const skMap = {}; for (const k of [ch.id,'ortak']) for (const s of SKILLS[k]) skMap[s.id] = { ...s, ...(s.id === 'donen' && D.DONEN[ch.id].n ? { n: D.DONEN[ch.id].n } : {}), pool: k === 'ortak' ? 'ortak' : 'kit' };
    S = {
      ch, tree: AGAC.sum(ch.id, o.tree), kabus: o.kabus || 0, kb: D.KABUS[o.kabus || 0], charLv: o.charLv, gear: o.gear, gold20: o.gold20, skMap, kit: SKILLS[ch.id], t: 0, over: false, paused: false,
      biome, zemin: window.ZEMIN8 && ZEMIN8((Math.random() * 1e6) | 0,biome), farXp: 0,
      p: { x: 120, y: 120, vx: 0, vy: 0, f: 1, hp: 0, maxhp: 0, lv: 1, xp: 0, need: 15, sk: {}, atkT: .5, atkAnim: 0, inv: 0, hitT: 0, moving: false, swings: 0, shots: 0, kills100: 0, rage: 0, boost: 0, boostCd: 0, shield: 0, shieldT: 0, lastStand: o.charLv >= 5 && ch.id === 'savasci', demirUsed: false, manaShield: false, regenT: 0, manaT: 0, spin: 0, bonus4: false },
      cds: {}, en: [], gems: [], meat: [], proj: [], eproj: [], fx: [], zones: [], nums: [], orbA: 0,
      wave: 0, waveT: 0, waveLen: 30, spawnT: 0, betweenT: 2.2, boss: null, bossesKilled: [], kills: 0, picks: 0, wavesDone: 0,
      pendingLv: 0, endless: false, tutorial: o.tutorial, banner: { t: 0, txt: '' }, raged: 0,
    };
    S.his = HIS(); S.hr = HARITA(API); S.ol = OLAY(API, o.tutorial || o.olayKapali); S.hx = window.HEROX ? HEROX(API, ch) : null; if (S.hx) S.hx.init(); S.fuse = window.FUSE && D.FUSIONS[ch.id] ? FUSE(API, ch) : null;
    S.pet = o.pet && window.PETX ? PETX(API, o.pet) : null; S.oz = o.oz ? OZELX(API, o.oz) : null; // {id, lv, gold: bugün kalan mimik altını}
    recalc(); S.p.hp = S.p.maxhp;
    YOLLAR.init(S,o.devam?.route);
    if (o.devam) resume(o.devam);
    else {
      if (S.tree.key.basla) S.p.sk[S.tree.key.basla] = 1;
      if (o.charLv >= 10) { const s = pick(S.kit.filter(k => !S.p.sk[k.id])); S.p.sk[s.id] = 1; toast('Hazırlık: ' + s.n); }
      recalc();
    }
    if(S.kb){
      S.t=o.devam?.elapsed ?? (o.devam?.wave||0)*30;
      S.wave=1+Math.floor(S.t/30); S.betweenT=0;
      S.nextBoss=o.devam?.nextBoss ?? 120*(S.bossesKilled.length+1);
      if(!o.devam) waveBonuses(S);
      S.banner={t:1.7,txt:S.kb.n};
    }
    cameraZoom=1;cameraDimensions();joy.on=false;joy.id=null;joy.dx=joy.dy=0;setFPS(showFPS);
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  // Yarım kalan savaş: sayfa yenilenirse aynı dalganın başından sürer (düz veri, meta.js cihazda saklar)
  const KEEP = ['kills', 'picks', 'wavesDone', 'bossesKilled', 'bonusGold', 'petGold', 'endless', 'endlessWaves', 'farXp', 'scroll'], KEEPP = ['lv', 'xp', 'need', 'sk', 'hpBuff', 'bonus4', 'lastStand', 'kills100', 'diriUsed', 'balikUsed'];
  function dump() {
    const s = S; if (!s || s.over || !s.wave || s.tutorial) return null;
    const d = { version:2, heroState:s.hx?.save?.(), biome:s.biome, elapsed:s.kb?s.t:undefined, nextBoss:s.nextBoss, route:s.route, charId: s.ch.id, wave: s.betweenT > 0 ? s.wave : s.wave - 1, hp: s.p.hp / s.p.maxhp, fuse: !!(s.fuse && s.fuse.on), pend: s.pendingLv + (s.offering ? 1 : 0), ol: s.ol.yedek(), hr: s.hr.yedek(), yer: [s.p.x, s.p.y], petSaved: !!(s.pet && s.pet.q.saved), s: {}, p: {} };
    for (const k of KEEP) d.s[k] = s[k]; for (const k of KEEPP) d.p[k] = s.p[k]; return d;
  }
  function resume(d) {
    const s = S; for (const k of KEEP) if (d.s[k] != null) s[k] = d.s[k]; for (const k of KEEPP) if (d.p[k] != null) s.p[k] = d.p[k];
    s.wave = d.wave; s.pendingLv = d.pend || 0; s.ol.geri(d.ol); s.hr.geri(d.hr); if (d.yer) { [s.p.x, s.p.y] = d.yer; if (s.pet) { s.pet.q.x = s.p.x - 44; s.pet.q.y = s.p.y + 10; } } if (s.fuse) s.fuse.on = d.fuse; if (s.pet) s.pet.q.saved = d.petSaved;
    s.hx?.load?.(d.heroState); recalc(); s.p.hp = Math.max(1, s.p.maxhp * d.hp); s.p.inv = 2; s.paused = true;
  }
  function stop() { cancelAnimationFrame(raf); S = frozenFrame = null; }
  function setPaused(v) { if (S) { S.paused = v; if (!v) last = performance.now(); } }
  function toast(t) { S.fx.push({ k: 'toast', txt: t, t: 0, d: 1.8 }); }

  // ---------- dalgalar ----------
  function nextWave() {
    const s = S; s.wave++; s.waveT = 0; s.spawnT = 0;
    s.waveLen = Math.min(40, 30 + s.wave); s.banner = { t: 2, txt: 'Dalga ' + s.wave + (s.wave <= 15 ? ' / 15' : '') };
    waveBonuses(s);
    if (s.wave % 5 === 0) spawnBoss();
  }
  function waveBonuses(s){
    s.p.demirUsed = false; s.p.ayUsed = false; if (s.hx) s.hx.waveStart(); if (s.pet) s.pet.waveStart();
    if (s.tree.key.kalkan) s.p.manaShield = true; if (s.tree.key.atesleme) { s.p.atesT = 8; recalc(); }
    if (s.ch.id === 'buyucu' && s.charLv >= 5) s.p.manaShield = true;
    s.ol.dalgaBasi();
  }
  function waveDone() {
    const s = S; s.wavesDone = s.wave; s.betweenT = 3; heal(s.p.maxhp * ((s.kb ? s.kb.heal : .1) + s.tree.st.dalgacan)); if (s.hx) s.hx.waveEnd(); if (s.pet) s.pet.waveEnd();
    if (mastered('yenilen')) heal(s.p.maxhp * .2);
    if (mastered('miknatis')) for (const g of s.gems) g.pull = true;
    if(s.route && (s.wave===5||s.wave===10))s.route.swap=true;
    s.ol.dalgaSonu(); if (s.wave === 15 && !s.endless) { s.paused = true; cb.onVictory(result()); return; }
    if (s.endless) s.endlessWaves = (s.endlessWaves || 0) + 1;
  }
  const hpMul = w => (S.kb ? S.kb.hp : 1) * (1 + .12 * (w - 1) + .10 * Math.max(0, Math.min(w, 15) - 6) + .15 * Math.max(0, Math.min(w, 15) - 5)) * (w > 15 ? 1.1 ** (w - 15) : 1);
  // Masaüstünde görüş büyüse bile karşılaşma mesafesi gereksiz uzamasın.
  function ringPos() {
    const p = S.p, hw = (desktopBattle?Math.min(WW,1450):WW) / 2 + 45, hh = (desktopBattle?Math.min(WH,950):WH) * .55 + 50, a = p.moving && Math.random() < .6 ? Math.atan2(p.my, p.mx) + rnd(-.9, .9) : rnd(0, TAU);
    const cx = Math.cos(a), sy = Math.sin(a), k = Math.max(290, Math.min(hw / Math.max(.001, Math.abs(cx)), hh / Math.max(.001, Math.abs(sy))));
    return { x: p.x + cx * k, y: p.y + sy * k };
  }
  const farAway = () => Math.hypot(WW, WH) * .55 + 170; // bundan uzakta kalan canavar öne taşınır
  function spawnEnemy(type, at) {
    const s = S; type=D.V2.enemy(s.biome,type); const E=ENEMIES[type], w=Math.max(1,s.wave);
    const o = at ? { x: at.x + rnd(-40, 40), y: at.y + rnd(-40, 40) } : ringPos(), x = o.x, y = o.y;
    const hp = E.hp * hpMul(w);
    s.en.push({ type, x, y, vx: 0, vy: 0, hp, max: hp, dmg: E.dmg * (s.kb ? s.kb.dmg : 1) * (1 + .05 * (w - 1) + .04 * Math.max(0, Math.min(w, 15) - 5)) * s.ol.canavarHasar(), spd: s.ol.canavarHiz() * E.spd * (s.kb ? s.kb.spd : 1) * rnd(.9, 1.1) * (1 + Math.min(.25, .015 * w)), r: E.r, xp: E.xp, fly: E.fly, ranged: E.ranged, seed: Math.random() * 9, hitCd: 0, flash: 0, frozen: 0, stun: 0, slow: 0, root: 0, poison: 0, pdps: 0, fear: 0, shootT: rnd(1, 2.5), orbCd: 0 }); return s.en[s.en.length - 1];
  }
  function spawnBoss(rank=S.wave) {
    const s = S, key = ((rank - 1) % 15) + 1, B = D.V2.boss(s.biome,rank,BOSSES[key] || BOSSES[5]);
    const m = (1 + .0375 * Math.max(0, Math.min(s.wave, 15) - 5)) * (s.wave > 15 ? 1 + (s.wave - 15) / 5 * .9 : 1) * (s.kb ? s.kb.hp : 1);
    s.boss = { rank, bid: B.id, n: B.n, skin:B.skin, x: s.p.x, y: s.p.y - Math.max(300, (desktopBattle?Math.min(WH,950):WH) * .55 + 30), vx: 0, vy: 0, hp: B.hp * m, max: B.hp * m, dmg: B.dmg * (s.kb ? s.kb.dmg : 1) * (s.wave > 15 ? 1 + (s.wave - 15) * .04 : 1), spd: B.spd, r: B.r, age: 0, t1: 3, t2: 4, state: 'walk', st: 0, flash: 0, frozen: 0, stun: 0, slow: 0, root: 0, poison: 0, pdps: 0, fear: 0, hitCd: 0, isBoss: true, atk: 0 };
    s.banner = { t: 2.4, txt: B.n + '!' };
  }
  function spawnTick(dt) {
    const s = S, w = s.wave; if (s.en.length >= (s.kb?120:140)) return;
    s.spawnT -= dt; if (s.spawnT > 0) return;
    const bossW = !!s.boss && !(s.kb && s.kb.rush);
    const rate = s.kb ? Math.max(.22,.65/(1+.14*w)) : (bossW ? 2.4 : 1.15) / (1 + .14 * w) * (s.tutorial ? 1.3 : 1);
    s.spawnT = rate;
    const pool = ['iskelet', 'iskelet', 'yarasa'];
    if (w >= 3) pool.push('goblin', 'goblin'); if (w >= 7) pool.push('okcuIsk'); if (w >= 9) pool.push('zirhli');
    const n = (s.kb?2:1) + (w >= 5 ? 1 : 0) + (w >= 10 ? 1 : 0) + (w > 15 ? 1 : 0);
    const t = pick(pool);
    if (t === 'yarasa') { const at = ringPos(); for (let i = 0; i < (s.kb?Math.min(9,3+(w>>2)):3+(w>>2)); i++) spawnEnemy('yarasa', at); }
    else for (let i = 0; i < n; i++) spawnEnemy(pick(pool));
  }

  // ---------- hasar ----------
  function hurt(e, amt, o = {}) {
    if (e.hp <= 0) return;
    const s = S, p = s.p;
    let d = amt * (o.raw ? 1 : 1) * (p.buffT > 0 ? 1 + p.buff : 1) * (p.rage > 0 ? 1.3 : 1);
    if (e.frozen > 0 && mastered('buz')) d *= 1.5;
    if (e.isBoss && mastered('guc')) d *= 1.15;
    const T = s.tree.st;
    if (e.isBoss) d *= 1 + T.boss;
    if (T.kalabalik && p.crowd >= 4) d *= 1 + T.kalabalik;
    if (T.hareket && p.moving) d *= 1 + T.hareket;
    if (T.tamcan && e.hp > e.max * .7) d *= 1 + T.tamcan;
    if (T.yarali && e.hp < e.max * .3) d *= 1 + T.yarali;
    if (T.uzak && dist2(e, p) > 130 * 130) d *= 1 + T.uzak;
    if (s.ch.id === 'savasci' && (e.isBoss || e.type === 'zirhli')) d *= 1.3; // Dev Avcısı
    if (e.isBoss && e.age > 45) d *= 1 + .5 * Math.floor((e.age - 45) / 15 + 1); // boss yorgunluğu
    if (s.hx) d *= s.hx.dmgMul(e, o);
    if (s.pet) d *= s.pet.mul(e);
    if (s.oz) d *= s.oz.mul(e, o);
    let crit = false;
    if (o.canCrit && ((s.tree.key.kesinKrit && (p.hitN = (p.hitN || 0) + 1) % 8 === 0) || Math.random() < p.crit+(o.critBonus||0))) { crit = true; o.onCrit?.(); d *= (mastered('kartal') ? 3 : 2) + T.kritH; }
    if (e.elite) { d = s.ol.elitHasar(e, d); if (o.kb) o = { ...o, kb: o.kb * .4 }; }
    const va = Math.atan2(e.y - (o.from ? o.from.y : p.y), e.x - (o.from ? o.from.x : p.x)); if (!o.dot) s.his.hit(e, d, crit, va); e.va = va;
    e.hp -= d; e.flash = .08; if (s.oz && !o.oz) s.oz.hit(e, d);
    if (s.tree.key.infaz && !e.isBoss && e.hp > 0 && e.hp < e.max * .1) e.hp = 0;
    if (p.ls && !o.pet) kanCek(Math.min(d, d + e.hp) * p.ls);
    if (o.kb) { const a = Math.atan2(e.y - (o.from ? o.from.y : p.y), e.x - (o.from ? o.from.x : p.x)), k = e.isBoss ? o.kb * .15 : o.kb; e.x += Math.cos(a) * k; e.y += Math.sin(a) * k; }
    if (o.stun) e.stun = Math.max(e.stun, e.isBoss ? o.stun * .3 : o.stun);
    let sh = d; // sürekli hasar (dot) her karede değil, yarım saniyede bir toplu yazılır
    if (o.dot) { e.dotN = (e.dotN || 0) + d; if (s.t < (e.dotT || 0)) sh = 0; else { sh = e.dotN; e.dotN = 0; e.dotT = s.t + .5; } }
    if (sh >= 1 && s.nums.length < 60) s.nums.push({ x: e.x + rnd(-6, 6), y: e.y - 30, v: Math.round(sh), t: 0, crit });
    if (s.hx && e.hp > 0 && !o.pet) s.hx.onHit(e, d, o);
    if (e.hp <= 0) kill(e);
  }
  function kill(e) {
    const s = S, p = s.p; if (e.dead) return; e.dead = 1;
    if (e.isBoss) {
      s.bossesKilled.push(e.rank); s.boss = null; s.hr.bossDustu(e); s.his.shake(11); s.his.dur(.35); for (let i = 0; i < 5; i++) s.his.die({ x: e.x, y: e.y - 20, type: 'iskelet', yok: 1 }, i * TAU / 5); s.fx.push({ k: 'boom', x: e.x, y: e.y, r: 110, t: 0, d: .7, col: '255,200,120' });
      s.gems.push({ x: e.x, y: e.y, v: 75, pull: true }); // tek büyük mor taş
      if (s.pet) s.pet.bossDead();
      const oz = cb.onBoss && cb.onBoss(e.rank); if (oz) s.fx.push({ k: 'ozel', t2: 'dusen', c: oz.c, col: D.RAR[oz.r].c, x: e.x, y: e.y, t: 0, d: 3.2 });
      if(s.kb){
        s.nextBoss=Math.max(s.nextBoss+120,s.t+30);
        if(s.route && (e.rank===5||e.rank===10))s.route.swap=true;
        if(e.rank===15){s.endless=true;toast('Kabus aşıldı! Hayatta kal.')}
      }else waveDone();
      return;
    }
    s.his.die(e, e.va ?? 0); if (e.elite) { s.his.shake(5); s.his.dur(.07); }
    s.kills++; if (s.tree.st.kes) heal(s.tree.st.kes); if (s.hx) s.hx.onKill(e); if (s.oz) s.oz.kill(e); if (e.elite) s.ol.elitOldu(e);
    const ex = Math.min(s.farXp, 4); s.farXp -= ex; // geride bırakılan EXP yeni taşlara eklenir
    s.gems.push({ x: e.x, y: e.y, v: e.xp + ex, pull: false });
    if (Math.random() < .02) s.meat.push({ x: e.x, y: e.y, t: 0 });
    if (s.gear.patla && !s.patliyor && Math.random() < s.gear.patla) { s.patliyor = true; s.fx.push({ k: 'boom', x: e.x, y: e.y, r: 70, t: 0, d: .35, col: '220,60,50' }); for (const q of targets()) if ((q.x - e.x) ** 2 + (q.y - e.y) ** 2 < 70 * 70) hurt(q, p.dmg * .5, { kb: 8, from: e }); s.patliyor = false; }
    if (mastered('kan')) kanCek(1);
    if (e.poison > 0 && mastered('zehir')) s.zones.push({ k: 'poison', x: e.x, y: e.y, r: 45, t: 2, dps: sv('zehir') });
    if (s.ch.id === 'savasci' && s.charLv >= 15) { p.kills100++; if (p.kills100 >= 100) { p.kills100 = 0; p.rage = 5; toast('Öfke!'); } }
  }
  const kanSinir = () => S.p.maxhp * (.005 + .005 * lv('kan'));
  function kanCek(v) { const p = S.p; v = Math.max(0, Math.min(v, p.kanHak ?? kanSinir())); p.kanHak = (p.kanHak ?? kanSinir()) - v; heal(v); }
  function heal(v) { const p = S.p; v *= S.ol.iyilesme();
    if(S.route?.active==='kandalgasi' && p.hp+v>p.maxhp)S.fuse.bank=Math.min(p.dmg*3,(S.fuse.bank||0)+6*(p.hp+v-p.maxhp));
    p.hp = Math.min(p.maxhp, p.hp + v); }
  function hitPlayer(d, src, kind) {
    const s = S, p = s.p;
    if (p.inv > 0 || (p.spin > .06 && mastered('kasirga'))) return;
    if (s.pet && s.pet.block(src, kind)) return;
    if (s.hx) { d = s.hx.onPlayerHurt(d, src, kind); if (!(d > 0)) return; }
    if (p.manaShield) { p.manaShield = false; s.fx.push({ k: 'ring', x: p.x, y: p.y - 20, r: 30, t: 0, d: .4, col: '160,120,255' }); return; }
    if (lv('koruyucu') && p.shield) {
      p.shield = 0; p.shieldT = sv('koruyucu');
      if (mastered('koruyucu')) { shock(p.x, p.y, 110, p.dmg * 2); }
      s.fx.push({ k: 'ring', x: p.x, y: p.y - 20, r: 34, t: 0, d: .4, col: '120,200,255' }); return;
    }
    if (s.oz) d = s.oz.hurt(d); d *= (1 - p.red) * s.ol.m.gelen; if (s.tree.key.nefes && p.hp < p.maxhp * .3) d *= .75; if (s.wave > 15 && !s.z) d *= 1.05 ** (s.wave - 15); if (s.boss && s.boss.age > 120 && !s.z) d *= 1.1 ** ((s.boss.age - 120) / 15); if(s.route?.active==='misilleme')s.fuse.bank=Math.min(p.dmg*6,(s.fuse.bank||0)+d*3);
    p.hp -= d; p.inv = .35; s.his.shake(3.2);
    s.nums.push({ x: p.x, y: p.y - 46, v: Math.round(d), t: 0, hurt: true });
    if (src && p.thorn) { hurt(src, d * p.thorn * 3, { kb: mastered('diken') ? 30 : 0 }); }
    if (s.ch.id === 'okcu' && s.charLv >= 5 && p.boostCd <= 0) { p.boost = 1; p.boostCd = 5; }
    if (s.gear.ay && !p.ayUsed && p.hp > 0 && p.hp < p.maxhp * .3) { p.ayUsed = true; heal(p.maxhp * s.gear.ay); s.fx.push({ k: 'ring', x: p.x, y: p.y - 20, r: 130, t: 0, d: .5, col: '150,200,240' }); for (const q of targets()) if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 130 * 130) hurt(q, p.dmg * .5, { kb: 60 }); toast('Ay Işığı!'); }
    if (p.hp < p.maxhp * .2 && p.lastStand) { p.lastStand = false; p.inv = 3; toast('Son Direniş!'); }
    if (p.hp < p.maxhp * .25 && mastered('demir') && !p.demirUsed) { p.demirUsed = true; p.inv = 3; toast('Demir Deri!'); }
    if (p.hp <= 0) { if (s.hx && s.hx.revive()) return;
      if (s.tree.key.diri && !p.diriUsed) { p.diriUsed = true; p.hp = p.maxhp * .3; p.inv = 2; toast('Yeniden ayağa!'); return; } if (s.ol.dirilis()) return; if (s.pet && s.pet.save()) return; p.hp = 0; die(); }
  }
  function die() { const s = S; s.over = true; s.dead = true; setTimeout(() => cb.onEnd(result()), 900); }
  function result() { const s = S; return { elapsed:s.t, charId: s.ch.id, wavesDone: s.wavesDone, bossesKilled: s.bossesKilled.slice(), kabus: s.kabus, birlesim: !!(s.fuse && s.fuse.on), kills: s.kills, picks: s.picks, talih: lv('talih') ? sv('talih') : 0, talihM: mastered('talih'), endless: s.endless, wave: s.wave, petGold: s.petGold || 0, dead: !!s.dead }; }
  function shock(x, y, r, d) { S.fx.push({ k: 'ring', x, y, r, t: 0, d: .35, col: '255,220,150' }); for (const e of targets()) if ((e.x - x) ** 2 + (e.y - y) ** 2 < r * r) hurt(e, d, { kb: 20 }); }
  function* targetsGen() { yield* S.en; if (S.boss) yield S.boss; }
  const targets = () => S.boss ? S.en.concat([S.boss]) : S.en;
  function nearest(x, y, maxR) { let b = null, bd = maxR * maxR; for (const e of targetsGen()) { if(e.hp<=0)continue; const d = (e.x - x) ** 2 + (e.y - y) ** 2; if (d < bd) { bd = d; b = e; } } return b; }
  function densest() { let b = null, bc = -1; const T = targets(); for (let i = 0; i < Math.min(T.length, 40); i++) { const e = T[(Math.random() * T.length) | 0]; let n = 0; for (const o of T) if ((o.x - e.x) ** 2 + (o.y - e.y) ** 2 < 80 * 80) n++; if (n > bc) { bc = n; b = e; } } return b; }

  // ---------- saldırılar ----------
  function attack(dt) {
    const s = S, p = s.p, ch = s.ch;
    p.atkT -= dt * p.atkMul; p.atkAnim = Math.max(0, p.atkAnim - dt * 3);
    if (p.atkT > 0) return;
    const t = primaryTarget(); if (!t) return;
    p.atkT = ch.cd; p.atkAnim = 1; p.f = t.x < p.x ? -1 : 1;
    const ang = Math.atan2(t.y - (p.y - 16), t.x - p.x);
    if (ch.kind === 'melee') {
      const half = p.arc * Math.PI / 360, d = p.dmg * (1 + .1 * lv('genis'));
      s.fx.push({ k: 'swing', x: p.x, y: p.y - 16, a: ang, half, r: p.range, t: 0, d: .2 });
      for (const e of targets()) {
        const dx = e.x - p.x, dy = e.y - (p.y - 16), dd = Math.hypot(dx, dy);
        if (dd > p.range + e.r) continue;
        let da = Math.abs(((Math.atan2(dy, dx) - ang) % TAU + TAU * 1.5) % TAU - Math.PI);
        if (da <= half || dd < 18) hurt(e, d, { kb: 8 });
        else if (mastered('genis') && da > Math.PI - .6 && dd < p.range * .6) hurt(e, d * .5, { kb: 6 });
      }
      if(s.route?.active==='kandalgasi' && s.fuse.bank){
        const dmg=s.fuse.bank;s.fuse.bank=0;
        const x=p.x+Math.cos(ang)*110,y=p.y+Math.sin(ang)*110;
        s.fx.push({k:'ring',x,y,r:85,t:0,d:.3,col:'255,40,70'});
        for(const e of targets())if((e.x-x)**2+(e.y-y)**2<85**2)hurt(e,dmg,{kb:12});
      }
      p.swings++;
      if (lv('sarsinti') && p.swings % (mastered('sarsinti') ? 2 : 3) === 0) shock(p.x, p.y, 105, sv('sarsinti') * p.dmg / ch.dmg);
    } else if (ch.kind === 'arrow') {
      const n = lv('coklu') ? sv('coklu') : 1, sp = .16;
      for (let i = 0; i < n; i++) {
        p.shots++;
        const a = ang + (i - (n - 1) / 2) * sp;
        let d = p.dmg * (lv('coklu') >= 3 ? 1.1 : 1), pierce = lv('delici') ? sv('delici') : 0;
        if (mastered('delici')) pierce = 999;
        if (mastered('germe') && p.shots % 10 === 0) d *= 2;
        if (s.charLv >= 15 && p.shots % 5 === 0) { d *= 2; pierce += 3; }
        s.proj.push({ k: 'arrow', x: p.x + 10 * p.f, y: p.y - 22, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, d, pierce, life: p.range / 480, hit: new Set(), home: mastered('coklu') ? t : null });
      }
    } else {
      const d = p.dmg * (1 + (lv('patlama') ? sv('patlama') : 0));
      s.proj.push({ k: 'orb', x: p.x + 13 * p.f, y: p.y - 48, tx: t.x, ty: t.y - 10, vx: 0, vy: 0, sp: 300, d, life: 2 });
    }
  }
  function explode(x, y, r, d, second) {
    const s = S; s.fx.push({ k: 'boom', x, y, r, t: 0, d: .35, col: '190,140,255' });
    for (const e of targets()) if ((e.x - x) ** 2 + (e.y - (y)) ** 2 < (r + e.r) ** 2) hurt(e, d, { kb: 6 });
    if (lv('alev') && !second) s.zones.push({ k: 'fire', x, y, r: r * .8, t: mastered('alev') ? 4 : 2, dps: sv('alev') * S.p.dmg / S.ch.dmg });
    if (mastered('patlama') && !second) s.fx.push({ k: 'delay', t: 0, d: .35, fn: () => explode(x + rnd(-15, 15), y + rnd(-15, 15), r * .6, d * .5, true) });
  }

  // aktif yetenekler: hazır olunca kendiliğinden
  function actives(dt) {
    const s = S, p = s.p, cdm = 1 - p.cdr;
    const ready = (id, base) => { s.cds[id] = (s.cds[id] ?? .5) - dt; if (s.cds[id] > 0) return false; s.cds[id] = base * cdm * (1 - (s.tree.cd[id] || 0)); return true; };
    const any = s.en.length || s.boss;
    if (mastered('mana')) { p.manaT += dt; if (p.manaT >= 20) { p.manaT = 0; let best = null; for (const k in s.cds) if (!best || s.cds[k] > s.cds[best]) best = k; if (best) s.cds[best] = 0; } }
    if (lv('kalkan') && any && nearest(p.x, p.y, 140) && ready('kalkan', mastered('kalkan') ? 4 : 6)) {
      const t = nearest(p.x, p.y, 140), a = Math.atan2(t.y - p.y, t.x - p.x); p.dash = { a, t: .22 };
      if(s.route?.active==='misilleme' && s.fuse.bank){shock(p.x,p.y,145,s.fuse.bank);s.fuse.bank=0}
      for (const e of targets()) { const dx = e.x - p.x, dy = e.y - p.y; const along = dx * Math.cos(a) + dy * Math.sin(a), side = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (along > -10 && along < 110 && side < 34) hurt(e, sv('kalkan') * p.dmg / s.ch.dmg, { kb: 45, stun: 1 }); }
      s.fx.push({ k: 'dash', x: p.x, y: p.y - 18, a, t: 0, d: .25 });
    }
    if (lv('kasirga') && any && nearest(p.x, p.y, 90) && ready('kasirga', 8)) { p.spin = sv('kasirga'); p.spinHit = 0; }
    if (p.spin > 0) { p.spin -= dt; p.spinHit -= dt; if (p.spinHit <= 0) { p.spinHit = 1 / 3; for (const e of targets()) if (dist2(e, p) < 80 * 80) hurt(e, p.dmg * .55, { kb: 4 }); } }
    if (lv('nara') && any && nearest(p.x, p.y, 150) && ready('nara', 12)) {
      p.buff = sv('nara'); p.buffT = 4; s.fx.push({ k: 'ring', x: p.x, y: p.y - 20, r: 160, t: 0, d: .5, col: '255,120,90' });
      for (const e of targets()) if (dist2(e, p) < 160 * 160) { e.slow = 4; if (mastered('nara')) e.fear = 1; }
    }
    if (lv('yagmur') && any && ready('yagmur', 7)) { for (let i = 0; i < (mastered('yagmur') ? 2 : 1); i++) { const t = densest(); if (t) s.zones.push({ k: 'rain', x: t.x, y: t.y, r: 72, t: 1, dps: 0, burst: sv('yagmur') * p.dmg / s.ch.dmg, tick: 0 }); } }
    if (lv('tuzak') && ready('tuzak', 6)) { const [n, rt] = sv('tuzak'); for (let i = 0; i < n; i++) s.zones.push({ k: 'trap', x: p.x + rnd(-30, 30), y: p.y + rnd(-20, 20), r: 22, t: 10, root: rt, armed: .4 }); }
    if (lv('simsek') && any && nearest(p.x, p.y, 260) && ready('simsek', 5)) {
      let cur = nearest(p.x, p.y, 260), from = { x: p.x + 13 * p.f, y: p.y - 50 }; const hit = new Set(), pts = [from];
      for (let i = 0; i < sv('simsek') && cur; i++) { hit.add(cur); pts.push({ x: cur.x, y: cur.y - 16 }); hurt(cur, 35 * p.dmg / s.ch.dmg, { stun: mastered('simsek') ? .5 : 0 }); let nx = null, nd = 140 * 140; for (const e of targets()) if (!hit.has(e)) { const d = dist2(e, cur); if (d < nd) { nd = d; nx = e; } } cur = nx; }
      s.fx.push({ k: 'bolt', pts, t: 0, d: .25 });
    }
    if (lv('buz') && any && nearest(p.x, p.y, 120) && ready('buz', 10)) {
      const r = lv('buz') >= 3 ? 150 : 120; s.fx.push({ k: 'ring', x: p.x, y: p.y - 10, r, t: 0, d: .5, col: '160,230,255' });
      for (const e of targets()) if (dist2(e, p) < r * r) { e.frozen = e.isBoss ? sv('buz') * .3 : sv('buz'); hurt(e, 10 * p.dmg / s.ch.dmg); }
    }
    if (lv('meteor') && any && ready('meteor', 12)) { const t = densest(); if (t) { s.zones.push({ k: 'meteor', x: t.x, y: t.y, r: 90, t: .9, d: .9, dmg: sv('meteor') * p.dmg / s.ch.dmg }); if (mastered('meteor')) for (let i = 0; i < 3; i++) s.zones.push({ k: 'meteor', x: t.x + rnd(-110, 110), y: t.y + rnd(-110, 110), r: 50, t: 1.3 + i * .25, d: 1.3 + i * .25, dmg: sv('meteor') * .35 * p.dmg / s.ch.dmg }); } }
    if (lv('bomba') && any && nearest(p.x, p.y, 220) && ready('bomba', 8)) { for (let i = 0; i < (mastered('bomba') ? 2 : 1); i++) { const T = targets().filter(e => dist2(e, p) < 220 * 220); const t = pick(T); if (t) s.proj.push({ k: 'bomb', x: p.x, y: p.y - 20, sx: p.x, sy: p.y - 20, tx: t.x, ty: t.y, t: 0, d: .6, dmg: sv('bomba') * p.dmg / s.ch.dmg }); } }
    if (lv('koruyucu') && !p.shield) { p.shieldT -= dt; if (p.shieldT <= 0) p.shield = 1; }
    if (lv('donen')) {
      const [n, dg] = sv('donen'), keser = mastered('donen'); s.orbA += dt * 2.6;
      for (let i = 0; i < n; i++) {
        const a = s.orbA + i * TAU / n, ox = p.x + Math.cos(a) * 62, oy = p.y - 18 + Math.sin(a) * 57;
        for (const e of targets()) if (e.orbCd <= 0 && (e.x - ox) ** 2 + (e.y - 16 - oy) ** 2 < (e.r + 11) ** 2) { e.orbCd = .5; hurt(e, dg * p.dmg / s.ch.dmg, { from: { x: ox, y: oy } }); }
        if (keser && s.eproj.length) s.eproj = s.eproj.filter(b => (b.x - ox) ** 2 + (b.y - oy) ** 2 > 18 * 18);
      }
    }
    if (lv('kure')) {
      const n = sv('kure'), sp = lv('kure') >= 3 ? 3.6 : 2.4; s.orbA += dt * sp;
      for (let i = 0; i < n; i++) { const a = s.orbA + i * TAU / n, ox = p.x + Math.cos(a) * 62, oy = p.y - 18 + Math.sin(a) * 62;
        for (const e of targets()) if (e.orbCd <= 0 && (e.x - ox) ** 2 + (e.y - 16 - oy) ** 2 < (e.r + 9) ** 2) { e.orbCd = .5; hurt(e, 14 * p.dmg / s.ch.dmg, { kb: mastered('kure') ? 22 : 0, from: { x: ox, y: oy } }); } }
    }
    if (p.ls) p.kanHak = Math.min(kanSinir(), (p.kanHak ?? 1e9) + kanSinir() * dt);
    if (lv('yenilen')) { p.regenT += dt; if (p.regenT >= 5) { p.regenT = 0; heal(sv('yenilen')); } }
  }

  // ---------- güncelleme ----------
  function update(dt) {
    const s = S, p = s.p; s.t += dt;
    if (s.banner.t > 0) s.banner.t -= dt;
    // dalga akışı
    if (s.wave) s.hr.guncelle(dt); if (s.paused || s.over) return;
    { const ev = s.ol.gezgin(dt); if (ev) { s.paused = true; cb.onEvent(ev); return; } }
    if (s.betweenT <= 0) s.ol.tik(dt); else if (s.ol.acilsinMi()) { s.paused = true; cb.onEvent(s.ol.ac()); return; }
    if(s.kb){
      // Süre ilerlerken savaş alanını temizleme veya üretimi durdurma.
      const tier=1+Math.floor(s.t/30);
      if(tier!==s.wave){
        s.wave=tier;s.wavesDone=tier-1;
        if(s.hx)s.hx.waveEnd();
        if(s.pet)s.pet.waveEnd();
        waveBonuses(s);
      }
      if(!s.boss && s.t>=s.nextBoss)spawnBoss(5*(1+s.bossesKilled.length));
      spawnTick(dt);
    }else if (s.betweenT > 0) { s.betweenT -= dt; if (s.betweenT <= 0) nextWave(); }
    else if (!s.boss) { s.waveT += dt; spawnTick(dt); if (s.waveT >= s.waveLen && s.wave % 5 !== 0) waveDone(); }
    else spawnTick(dt);
    // hareket
    let mx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), my = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    if (joy.on) { mx = joy.dx; my = joy.dy; }
    let ml = Math.hypot(mx, my); if (ml > .1) { const k = Math.min(1, ml / .4) / ml; mx *= k; my *= k; } // kolu az itmek yeter
    let spd = p.spd * HIS.HIZ * (p.boost > 0 ? 1.4 : 1);
    if (!mastered('cevik') && !s.hx?.ignoreCrowd?.() && nearest(p.x, p.y, 26)) spd *= .85;
    if (s.hx) spd *= s.hx.speedMul();
    if (p.dash && p.dash.t > 0) { p.dash.t -= dt; p.x += Math.cos(p.dash.a) * 480 * dt; p.y += Math.sin(p.dash.a) * 480 * dt; }
    else { p.x += mx * spd * dt; p.y += my * spd * dt; }
    p.moving = ml > .1; cameraStep(dt,p.moving||!!(p.dash&&p.dash.t>0)); s.his.step(p, dt, spd); s.his.tick(dt); if (Math.abs(mx) > .1) p.f = mx < 0 ? -1 : 1;
    if (p.moving) { p.mx = mx; p.my = my; }
    for (const k of ['inv', 'boost', 'boostCd', 'buffT', 'rage']) if (p[k] > 0) p[k] -= dt;
    if (s.hx) s.hx.attack(dt); else attack(dt);
    actives(dt); if (s.hx) s.hx.tick(dt);
    if (s.tree.st.yen) { p.agacT = (p.agacT || 0) + dt; if (p.agacT >= 5) { p.agacT = 0; heal(s.tree.st.yen); } }
    if (s.tree.st.kalabalik) { p.crowdT = (p.crowdT || 0) - dt; if (p.crowdT <= 0) { p.crowdT = .25; p.crowd = 0; for (const e of s.en) if (dist2(e, p) < 130 * 130) p.crowd++; } }
    if (p.atesT > 0) { p.atesT -= dt; if (p.atesT <= 0) recalc(); } if (s.fuse) {
      if (s.route?.active && s.route.active !== D.FUSIONS[s.ch.id].id) YOLLAR.tick(s,dt,API);
      else s.fuse.tick(dt);
    } if (s.pet) s.pet.update(dt); if (s.oz) s.oz.tick(dt);
    // canavarlar
    const grid = new Map(), cell = 40, key = (x, y) => Math.floor(x / cell) * 100003 + Math.floor(y / cell), far2 = farAway() ** 2;
    for (const e of s.en) { if (dist2(e, p) > far2) { const o = ringPos(); e.x = o.x; e.y = o.y; } const k = key(e.x, e.y); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(e); }
    for (const e of s.en) {
      for (const k of ['flash', 'hitA', 'frozen', 'stun', 'slow', 'root', 'fear', 'hitCd', 'orbCd']) if (e[k] > 0) e[k] -= dt;
      if (e.poison > 0) { e.poison -= dt; hurt(e, e.pdps * dt); if (e.hp <= 0) continue; }
      if (e.frozen > 0 || e.stun > 0 || e.root > 0) continue;
      let dx = p.x - e.x, dy = p.y - e.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      if (s.hx && s.hx.yonet && s.hx.yonet(e, dt, d)) continue; // rüya, kayma, çekilme (heroes3.js)
      if (e.elite && s.ol.elitTik(e, dt, d)) continue;
      if (e.fear > 0) { dx = -dx; dy = -dy; }
      let sp = e.spd * ((ENEMIES[e.type]?.base||e.type) === 'yarasa' ? HIS.YARASA : HIS.CANAVAR) * (e.slow > 0 ? 1 - (e.slowK || .3) : 1) * (s.pet ? s.pet.speed(e) : 1) * (d > 300 ? 2 : 1); // görüş geniş: uzaktan koşarak gelir
      if (e.ranged && d < 150 && e.fear <= 0) { sp = 0; e.shootT -= dt; if (e.shootT <= 0) { e.shootT = 2.2; s.eproj.push({ x: e.x, y: e.y - 20, vx: dx * 170, vy: dy * 170, d: e.dmg, life: 2.5, r: 5 }); } }
      e.vx = dx * sp; e.vy = dy * sp;
      // ayrışma
      const gx = Math.floor(e.x / cell), gy = Math.floor(e.y / cell); let sx = 0, sy = 0;
      for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) { const a = grid.get((gx + ix) * 100003 + gy + iy); if (!a) continue; for (const o of a) { if (o === e || o.hp<=0) continue; const ox = e.x - o.x, oy = e.y - o.y, rr = e.r + o.r; const q = ox * ox + oy * oy; if (q < rr * rr && q > .01) { const l = Math.sqrt(q); sx += ox / l * (rr - l); sy += oy / l * (rr - l); } } }
      e.x += e.vx * dt + sx * .5; e.y += e.vy * dt + sy * .5;
      if (d < e.r + 14 && e.hitCd <= 0 && !(p.invis > 0)) { e.hitCd = .7; hitPlayer(e.dmg, e); }
    }
    s.en = s.en.filter(e => e.hp > 0);
    if (s.boss) bossAI(s.boss, dt);
    // düşman mermileri
    for (const b of s.eproj) { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; if (!b.back && (b.x - p.x) ** 2 + (b.y - (p.y - 18)) ** 2 < (b.r + 12) ** 2) { b.life = 0; hitPlayer(b.d, null, 'proj'); } }
    s.eproj = s.eproj.filter(b => b.life > 0);
    // oyuncu mermileri
    for (const b of s.proj) {
      if (b.k === 'arrow') {
        if (b.home && b.home.hp > 0) { const a = Math.atan2(b.home.y - 16 - b.y, b.home.x - b.x), cur = Math.atan2(b.vy, b.vx); let da = ((a - cur + Math.PI * 3) % TAU) - Math.PI; const na = cur + Math.max(-4 * dt, Math.min(4 * dt, da)); b.vx = Math.cos(na) * 520; b.vy = Math.sin(na) * 520; }
        b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
        for (const e of targetsGen()) { if (b.hit.has(e) || e.hp <= 0) continue; if ((e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 5) ** 2) { b.hit.add(e); hurt(e, b.d, { canCrit: true, kb: 3 }); if (lv('zehir')) { e.poison = 3; e.pdps = sv('zehir'); } if (b.pierce-- <= 0) { b.life = 0; break; } } }
      } else if (b.k === 'orb') {
        const dx = b.tx - b.x, dy = b.ty - b.y, d = Math.hypot(dx, dy);
        if (d < 8) { b.life = 0; explode(b.x, b.y + 10, S.p.aoe, b.d); continue; }
        b.x += dx / d * b.sp * dt; b.y += dy / d * b.sp * dt; b.life -= dt;
        for (const e of targetsGen()) if ((e.x - b.x) ** 2 + (e.y - 16 - b.y) ** 2 < (e.r + 6) ** 2) { b.life = 0; explode(b.x, b.y + 10, S.p.aoe, b.d); break; }
        if (b.life <= 0 && d >= 8) explode(b.x, b.y + 10, S.p.aoe, b.d);
      } else if (b.k === 'bomb') {
        b.t += dt; const k = Math.min(1, b.t / b.d); b.x = b.sx + (b.tx - b.sx) * k; b.y = b.sy + (b.ty - b.sy) * k - Math.sin(k * Math.PI) * 60;
        if (k >= 1) { b.life = 0; s.fx.push({ k: 'boom', x: b.tx, y: b.ty, r: 58, t: 0, d: .35, col: '255,170,80' }); for (const e of targets()) if ((e.x - b.tx) ** 2 + (e.y - b.ty) ** 2 < 60 * 60) hurt(e, b.dmg, { kb: 14 }); }
        else b.life = 1;
      } else if (s.hx) { const k = s.hx.proj(b, dt); if (k === false) b.life = 0; else if (k === true && !(b.life > 0)) b.life = .001; }
    }
    s.proj = s.proj.filter(b => b.life > 0);
    // yer etkileri
    for (const z of s.zones) {
      z.t -= dt;
      if (z.k === 'fire' || z.k === 'poison') { for (const e of targets()) if ((e.x - z.x) ** 2 + (e.y - z.y) ** 2 < z.r * z.r) { hurt(e, z.dps * dt); if (z.k === 'fire' && mastered('alev')) e.slow = .3; } }
      else if (z.k === 'rain') { z.tick -= dt; if (z.tick <= 0) { z.tick = .25; for (const e of targets()) if ((e.x - z.x) ** 2 + (e.y - z.y) ** 2 < z.r * z.r) hurt(e, z.burst / 4); } }
      else if (z.k === 'trap') { z.armed -= dt; if (z.armed <= 0) for (const e of s.en) if (!e.fly && (e.x - z.x) ** 2 + (e.y - z.y) ** 2 < (z.r + e.r) ** 2) { e.root = z.root; hurt(e, 30 * p.dmg / s.ch.dmg); z.t = 0; if (mastered('tuzak')) shock(z.x, z.y, 70, 40 * p.dmg / s.ch.dmg); break; } }
      else if (z.k === 'meteor' && z.t <= 0) { s.fx.push({ k: 'boom', x: z.x, y: z.y, r: z.r, t: 0, d: .45, col: '255,140,60' }); for (const e of targets()) if ((e.x - z.x) ** 2 + (e.y - z.y) ** 2 < (z.r + e.r) ** 2) hurt(e, z.dmg, { kb: 20 }); }
      else if (z.k === 'tele' && z.t <= 0) z.fn();
    }
    s.zones = s.zones.filter(z => z.t > 0);
    // EXP taşları
    for (const g of s.gems) {
      // Süresi dolan EXP bir sonraki taşlara veya harita mıknatısına aktarılır.
      g.born ??= s.t;
      const d2 = dist2(g, p);
      if (!g.pull && (d2 > 900 * 900 || (s.t-g.born >= 20 && d2 >= p.pick*p.pick))) { s.farXp += g.v; g.v = 0; continue; }
      if (g.pull || d2 < p.pick * p.pick) { g.pull = true; const d = Math.sqrt(d2) || 1; const sp = 420; g.x += (p.x - g.x) / d * sp * dt; g.y += (p.y - 10 - g.y) / d * sp * dt; }
      if (d2 < 20 * 20) { g.v = -g.v; gainXp(-g.v); }
    }
    let live=0;
    for(const g of s.gems)if(g.v>0)s.gems[live++]=g;
    s.gems.length=live;
    for (const m of s.meat) { m.t += dt; if (dist2(m, p) < 26 * 26) { m.t = 99; heal(p.maxhp * .15); s.fx.push({ k: 'toast', txt: '+%15 can', t: 0, d: 1 }); } }
    s.meat = s.meat.filter(m => m.t < 40);
    if (s.gems.length > 300) for (const g of s.gems.splice(0, s.gems.length - 300)) s.farXp += g.v;
    for (const f of s.fx) { if (!f.t && f.k === 'boom' && f.r >= 60) s.his.shake(2.2); f.t += dt; if (f.k === 'delay' && f.t >= f.d && !f.done) { f.done = 1; f.fn(); } }
    s.fx = s.fx.filter(f => f.t < f.d);
    for (const n of s.nums) n.t += dt; s.nums = s.nums.filter(n => n.t < .7);
  }

  function bossAI(b, dt) {
    const s = S, p = s.p; b.age += dt;
    for (const k of ['flash', 'frozen', 'stun', 'slow', 'fear', 'hitCd', 'orbCd']) if (b[k] > 0) b[k] -= dt;
    if (b.poison > 0) { b.poison -= dt; hurt(b, b.pdps * dt); if (!s.boss) return; }
    b.atk = Math.max(0, b.atk - dt * 2);
    if (b.frozen > 0 || b.stun > 0) return;
    let dx = p.x - b.x, dy = p.y - b.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    if (d > farAway() + 60) { const o = ringPos(); b.x = o.x; b.y = o.y; b.state = 'walk'; s.fx.push({ k: 'ring', x: b.x, y: b.y - 30, r: 120, t: 0, d: .5, col: '224,32,32' }); return; } // kaçılan boss önünü keser
    const sp = b.spd * HIS.CANAVAR * (b.slow > 0 ? 1 - (b.slowK || .3) : 1) * (d > 300 ? 2.2 : 1); // uzaktaysa koşar
    b.t1 -= dt; b.t2 -= dt;
    if (b.state === 'charge') {
      b.st -= dt; if (b.st > 0) { b.x += b.ca.x * 380 * dt; b.y += b.ca.y * 380 * dt; } else b.state = 'walk';
    } else if (b.state === 'tele') { b.st -= dt; if (b.st <= 0) { b.state = 'charge'; b.st = .9; } }
    else { b.vx = dx * sp; b.vy = dy * sp; b.x += b.vx * dt; b.y += b.vy * dt; }
    if (d < b.r + 16 && b.hitCd <= 0 && !(p.invis > 0)) { b.hitCd = .8; b.atk = 1; hitPlayer(b.dmg, b); }
    // Haritaya özgü ek saldırı: önceden görünen alanlar, saldırı önce okunabilir.
    b.biomeT=(b.biomeT??7)-dt;
    if(b.biomeT<=0&&b.state==='walk'){
      const spec={zindan:[7,45,'180,150,240'],col:[6,46,'255,198,94'],buzul:[8,70,'120,214,255'],volkan:[5.5,52,'255,112,68'],orman:[7,60,'160,216,115']}[s.biome];
      const [cool,r,col]=spec; b.biomeT=cool;
      const a=Math.atan2(dy,dx), spots=s.biome==='col'?[[p.x,p.y],[p.x+Math.cos(a)*70,p.y+Math.sin(a)*70]]:
        s.biome==='volkan'?[[p.x-65,p.y],[p.x+65,p.y],[p.x,p.y+65]]:
        s.biome==='orman'?[[p.x,p.y-55],[p.x,p.y+55]]:
        s.biome==='buzul'?[[p.x,p.y]]:[[b.x,b.y],[p.x,p.y]];
      for(const [x,y] of spots){const t=s.biome==='buzul'?1.25:1;
        s.zones.push({k:'tele',shape:'circle',x,y,r,t,d:t,fn:()=>{
          if(S.boss!==b)return;S.fx.push({k:'boom',x,y,r,t:0,d:.4,col});
          if((S.p.x-x)**2+(S.p.y-y)**2<r*r)hitPlayer(b.dmg*.85,b);
        }});
      }
    }
    if (b.bid === 'sovalye') {
      if (b.t1 <= 0 && b.state === 'walk') { b.t1 = 4.2; b.state = 'tele'; b.st = .7; b.ca = { x: dx, y: dy }; s.zones.push({ k: 'tele', shape: 'line', x: b.x, y: b.y, a: Math.atan2(dy, dx), len: 340, w: 46, t: .7, d: .7, fn: () => { } }); }
    } else if (b.bid === 'goblinSef') {
      if (b.t1 <= 0) { b.t1 = 6; for (let i = 0; i < 4 + (s.wave >> 3); i++) spawnEnemy('goblin', b); }
      if (b.t2 <= 0) { b.t2 = 3; for (let i = 0; i < 3; i++) { const tx = p.x + rnd(-60, 60), ty = p.y + rnd(-60, 60); s.zones.push({ k: 'tele', shape: 'circle', x: tx, y: ty, r: 50, t: 1.1, d: 1.1, fn: () => { S.fx.push({ k: 'boom', x: tx, y: ty, r: 52, t: 0, d: .35, col: '255,150,60' }); if ((S.p.x - tx) ** 2 + (S.p.y - ty) ** 2 < 52 * 52) hitPlayer(b.dmg * .9); } }); } }
    } else {
      if (b.t1 <= 0) { b.t1 = 5.5; const a = Math.atan2(dy, dx), bx = b.x, by = b.y; s.zones.push({ k: 'tele', shape: 'cone', x: bx, y: by, a, r: 190, half: .55, t: .9, d: .9, fn: () => { S.fx.push({ k: 'cone', x: bx, y: by, a, r: 190, half: .55, t: 0, d: .5 }); const pa = Math.atan2(S.p.y - by, S.p.x - bx), pd = Math.hypot(S.p.x - bx, S.p.y - by); let da = Math.abs(((pa - a) % TAU + TAU * 1.5) % TAU - Math.PI); if (pd < 190 && da < .55) hitPlayer(b.dmg * 1.3); } }); }
      if (b.t2 <= 0) { b.t2 = 3.2; const o = Math.random() * TAU; for (let i = 0; i < 10; i++) { const a = o + i * TAU / 10; s.eproj.push({ x: b.x, y: b.y - 40, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150, d: b.dmg * .6, life: 4, r: 7, bone: 1 }); } }
    }
  }

  // ---------- level ve kartlar ----------
  function grant(id, n) { for (; n > 0 && (S.p.sk[id] || 0) < 5; n--) { const l = S.p.sk[id] = (S.p.sk[id] || 0) + 1; recalc(); ustalik(id, l); } }
  function ustalik(id, l) { const p = S.p; if (id === 'day' && l === 5) p.hp = p.maxhp; if (id === 'bilgi' && l === 5 && !p.bonus4) p.bonus4 = 'ready'; if (id === 'koruyucu' && l === 1) p.shield = 1; }
  function avail(pool) { const p = S.p, full = Object.keys(p.sk).length - (S.fuse && S.fuse.on ? 1 : 0) >= 6; return (pool === 'kit' ? S.kit : SKILLS.ortak).filter(x => (p.sk[x.id] || 0) < 5 && (!full || p.sk[x.id]) && !(x.yok && x.yok.includes(S.ch.id))).map(x => S.skMap[x.id]); }
  function gainXp(v, sus) {
    const p = S.p; p.xp += v * p.xpMul;
    while (p.xp >= p.need) { p.xp -= p.need; p.lv++; p.need = Math.round(8 + p.lv * 7); S.pendingLv++; }
    if (S.pendingLv && !S.paused && !S.over && !sus) offerCards();
  }
  function offerCards() {
    const s = S, p = s.p; s.paused = true; s.offering = true; s.pendingLv--;
    const opt = s.offerOpt || {}; s.offerOpt = null;
    const n = p.bonus4 === 'ready' ? 4 : 3; if (p.bonus4 === 'ready') p.bonus4 = 'used';
    const cards = [], used = new Set(), fu = s.fuse, FD = fu && !fu.on && fu.f;
    if (s.route && !opt.pool) YOLLAR.offer(s,cards,used,avail('kit'));
    else if (FD && p.sk[FD.a] >= 5 && p.sk[FD.b] >= 5 && !opt.pool) cards.push({ fusion: FD });
    const mate = id => !s.route && FD && ((id === FD.a && p.sk[FD.b] >= 5) || (id === FD.b && p.sk[FD.a] >= 5)); // eşi ustalaştıysa iki kat sık gelir
    for (let i = cards.length; i < n; i++) {
      let pool = opt.pool || (Math.random() < .6 ? 'kit' : 'ortak');
      let list = avail(pool).filter(x => !used.has(x.id));
      if (!list.length && opt.pool) break;
      if (!list.length) { pool = pool === 'kit' ? 'ortak' : 'kit'; list = avail(pool).filter(x => !used.has(x.id)); }
      if (!list.length) break;
      const w = list.map(x => (p.sk[x.id] ? 1.5 : 1) * (mate(x.id) ? 2 : 1)), tot = w.reduce((a, b) => a + b); let r = Math.random() * tot, k = 0; while (r > w[k]) r -= w[k++];
      const sk = list[k]; used.add(sk.id); cards.push({ sk, pool, lv: Math.min(5, (p.sk[sk.id] || 0) + (opt.arti || 1)) });
    }
    if (s.route?.swap && !opt.pool && cards.length<4) {
      const old=s.kit.filter(k=>p.sk[k.id] && !(fu.on && [fu.f.a,fu.f.b].includes(k.id)));
      const fresh=s.kit.filter(k=>!p.sk[k.id]);
      if(old.length && fresh.length && Object.keys(p.sk).length>=6+(fu.on?1:0)){
        const from=pick(old), to=pick(fresh);
        s.swapShown=true;cards.push({swap:from,sk:to,lv:Math.min(3,p.sk[from.id])});
      }
    }
    if (!cards.length) cards.push({ special: 'potion' }, { special: 'gold' });
    const baslik = opt.baslik || (s.scroll > s.pendingLv ? 'Yetenek parşömeni' : ''); if (baslik && !opt.baslik) s.scroll--; cb.onLevelUp(cards, p.lv, baslik);
  }
  function choose(card) {
    const s = S, p = s.p; s.picks++; s.offering = false;
    if(s.route && s.swapShown)s.route.swap=false;
    s.swapShown=false;
    if(card.swap){delete p.sk[card.swap.id];grant(card.sk.id,card.lv);}
    else if (card.fusion) { s.fuse.on = true; s.fuse.f=card.fusion; if(s.route)s.route.active=card.fusion.id; toast('Birleşim: ' + card.fusion.n + '!'); }
    else if (card.special === 'potion') heal(p.maxhp * .3);
    else if (card.special === 'gold') s.bonusGold = (s.bonusGold || 0) + 50;
    else {
      grant(card.sk.id, card.lv - (p.sk[card.sk.id] || 0));
    }
    s.paused = false; last = performance.now();
    if (s.pendingLv) offerCards();
  }
  function eventChoose(i) { const q = S.ol.sec(i); if (q.bitti) { S.paused = false; last = performance.now(); if (q.mesaj) toast(q.mesaj); if (S.pendingLv) offerCards(); } return q; }
  function continueEndless() { S.endless = true; S.paused = false; S.endlessWaves = 0; last = performance.now(); }

  // ---------- çizim ----------
  function render() {
    const s = S, p = s.p, t = s.t;
    c.setTransform(scale / pk, 0, 0, scale / pk, 0, 0);
    const up = pk / ws, camX = Math.round((p.x - WW / 2) / up) * up, camY = Math.round((p.y - WH * .55) / up) * up; // kamera tam oyun pikseline oturur
    c.fillStyle = '#120e0b'; c.fillRect(0, 0, VW, VH);
    c.save(); c.scale(ws / scale, ws / scale); const [ox_, oy_] = s.paused ? [0, 0] : s.his.off(); c.translate(ox_ - camX, oy_ - camY);
    s.zemin.ground(c, camX, camY, WW, WH, t); if (p.moving) s.zemin.ahead(camX, camY, WW, WH, p.mx, p.my);
    // yer etkileri
    const E8 = EFEKT8.ac(c); s.his.ground(E8); for (const z of s.zones) EFEKT8.TEMEL.has(z.k) && EFEKT8.yer(E8, z, t);
    if (s.pet) s.pet.ground(E8);
    if (s.hx) s.hx.drawGround(E8); if (s.fuse && !s.fuse.f.icon) s.fuse.draw(E8); EFEKT8.etler(E8, s.meat, t); EFEKT8.taslar(E8, s.gems, t); EFEKT8.kapat(c); D.V2.drawFx(c,s,true);
    // et
        // taşlar
    s.his.bodies(c, (q, k) => FG8.olen(c, q.e, q.x, q.y - Math.sin(k * Math.PI) * 16, k));
    // gölgeler, sonra y sıralı figürler
    // Ekran dışındaki düşmanların simülasyonu sürer. Büyük figürler için kenar payı bırak.
    const margin = 64 * up;
    const ents = s.en.filter(e => e.x >= camX - margin && e.x <= camX + WW + margin &&
      e.y >= camY - margin && e.y <= camY + WH + margin);
    if (s.boss && s.boss.x>=camX-180&&s.boss.x<=camX+WW+180&&s.boss.y>=camY-180&&s.boss.y<=camY+WH+180) ents.push(s.boss); if (s.ol.tuccar) ents.push(s.ol.tuccar); ents.push(...s.hr.gorunen(camX, camY, WW, WH)); ents.push(p); if (s.pet) ents.push(s.pet); ents.push(...s.zemin.props(camX, camY, WW, WH, t));
    ents.sort((a, b) => a.y - b.y);
    for (const e of ents) {
      if (e.gezgin) { TUCCAR8.ciz(c, e, t); continue; }
      if (e.harita) { NESNE8.harita(c, e, e.x, e.y, t); continue; }
      if (e === s.pet || e.prop) { e.body(c); continue; }
      if (e === p) {
        const dn = lv('donen') ? sv('donen')[0] : lv('kure') ? sv('kure') : 0, ari = lv('kovan_muhafiz');
        const h = D.DONEN[s.ch.id].h; // ters dönen çizimlerde (h < 0) zaman eksiye düşmesin
        if (dn) EFEKT8.donen(c, s.ch.id, p.x, p.y - 18, (s.orbA - (h < 0 ? 1e4 * TAU : 0)) / h, 1.3, dn, 62 / 1.3);
        else if (ari) EFEKT8.donen(c, 'kovan', p.x, p.y - 18, t, 1.3, 2 + ari, 52 / 1.3); // Muhafız Arılar: sayılar aynı, artık görünür
        FG8.kahraman(c, s, t);
      } else if (e.isBoss) FG8.boss(c, e, t);
      else FG8.canavar(c, e, t);
      if (e.poison > 0 && e !== p) NESNE8.bas(c, NESNE8.ZEHIR, e.x, e.y, 0, -(e.isBoss ? 42 : 16) - ((t * 4 + e.x) & 1));
    }
    EFEKT8.ac(c); if (p.spin > 0) EFEKT8.kasirga(E8, p, t); s.his.top(E8); if (s.hx) s.hx.drawTop(E8); if (s.pet) s.pet.top(E8);
    for (const b of s.proj) s.hx ? s.hx.drawProj(E8, b) : EFEKT8.mermi(E8, b, t); for (const b of s.eproj) EFEKT8.mermiD(E8, b, t);
    for (const f of s.fx) EFEKT8.fx(E8, f); EFEKT8.kapat(c); D.V2.drawFx(c,s,false);
    // hasar sayıları: piksel yazı, büyümez, yalnız yükselir
    { const m = c.getTransform(); P8.duz(c, () => { for (const n of s.nums) { if (n.t < .12 && ((n.t * 40) | 0) % 2) continue; const y = n.y - 30 * (1 - (1 - n.t / .7) ** 3); const X=m.a*n.x+m.e,Y=m.d*y+m.f;if(X<-30||Y<-20||X>cv.width+30||Y>cv.height+20)continue; GOSTERGE8.yaz(c, typeof n.v === 'number' ? Math.round(n.v) : n.v, Math.round(m.a * n.x + m.e), Math.round(m.d * y + m.f), n.c ? P8.renk(n.c) : n.hurt ? 'e' : n.crit ? 'y' : 'w', { al: 'c', b: n.crit }); } }); }
    c.globalAlpha = 1;
    // Main attack target: crisp corner brackets, fixed pixel width, independent of camera zoom.
    const target=primaryTarget();
    if(target && !(target.petK&&target.petK<.55))drawTarget(c,target);
    c.restore();
    // kenar karartma
    // V2: no obscuring vignette on any map.
    haritaOk(camX, camY); offscreen(camX, camY);
    hud();
    if (joy.on) EFEKT8.kol(c, joy.ox, joy.oy, joy.dx, joy.dy);
  }
  function drawTarget(c,e){
    const m=c.getTransform(),x=Math.round(m.a*e.x+m.c*e.y+m.e),y=Math.round(m.b*e.x+m.d*e.y+m.f);
    const w=Math.round((e.isBoss?64:e.elite?48:32)*P8.actorScale),h=w, pad=3;
    const L=x-(w>>1)-pad,R=x+(w>>1)+pad,T=y-h-pad,B=y+pad;
    if(R<0||L>cv.width||B<0||T>cv.height)return;
    const len=Math.max(5,Math.round((e.isBoss?13:8)*P8.actorScale));
    P8.duz(c,()=>{for(const [X,Y,dx,dy] of [[L,T,1,1],[R,T,-1,1],[L,B,1,-1],[R,B,-1,-1]]){
      c.fillStyle='#260c13';c.fillRect(Math.min(X,X+dx*len)-1,Y-2,len+3,5);c.fillRect(X-2,Math.min(Y,Y+dy*len)-1,5,len+3);
      c.fillStyle='#ff4848';c.fillRect(Math.min(X,X+dx*len),Y-1,len+1,3);c.fillRect(X-1,Math.min(Y,Y+dy*len),3,len+1);
      c.fillStyle='#ffd3c7';c.fillRect(X,Y,1,1);
    }});
  }
  // ekran dışındaki en yakın sandık ve güçler: kenarda simge ve yön ucu
  function haritaOk(camX, camY) {
    const l = 26, r = VW - 26, u = 146, d = VH - 60, cx = VW / 2, cy = VH / 2, dolu = []; let n = 0;
    for (const o of S.ol.tuccar ? [S.ol.tuccar, ...S.hr.isaretler()] : S.hr.isaretler()) { // tüccar önce gelir, eşya sınırına sayılmaz
      const q = ws / scale, sx = (o.x - camX) * q, sy = (o.y - 20 - camY) * q; if (sx > 6 && sx < VW - 6 && sy > 60 && sy < VH - 6) continue;
      const a = Math.atan2(sy - cy, sx - cx), ca = Math.cos(a), sa = Math.sin(a), k = Math.min((ca > 0 ? r - cx : cx - l) / Math.max(.001, Math.abs(ca)), (sa > 0 ? d - cy : cy - u) / Math.max(.001, Math.abs(sa))), x = cx + ca * k, y = cy + sa * k;
      if (dolu.some(z => Math.hypot(z[0] - x, z[1] - y) < 40)) continue;
      dolu.push([x, y]); if (o.gezgin) { TUCCAR8.isaret(c, o, x, y, a); continue; } NESNE8.isaret(c, o, x, y, a, S.t); if (++n >= HARITA.VERI.enCokIsaret) break;
    }
  }
  // ekran dışındaki boss için kenarda yön oku
  function offscreen(camX, camY) {
    const b = S.boss; if (!b) return;
    const q = ws / scale, sx = (b.x - camX) * q, sy = (b.y - 30 - camY) * q, m = 26;
    if (sx > m && sx < VW - m && sy > 110 && sy < VH - 50) return;
    const cx = VW / 2, cy = VH / 2, a = Math.atan2(sy - cy, sx - cx);
    const k = Math.min(Math.abs((VW / 2 - m) / Math.cos(a)), Math.abs((VH / 2 - 70) / Math.sin(a)));
    const x = cx + Math.cos(a) * k, y = cy + Math.sin(a) * k;
    if ((S.t * 4 | 0) % 4) P8.duz(c, () => GOSTERGE8.ok(c, x * scale / pk, y * scale / pk, a)); // yanıp söner
  }
  function hud() {
    if (window.GOSTERGE8) { const k = Math.max(1, Math.round(cv.width * MENU8.p / (cv.clientWidth || cv.width))); c.save(); c.setTransform(k, 0, 0, k, 0, 0); GOSTERGE8.ciz(c, S, Math.ceil(cv.width / k), Math.ceil(cv.height / k), { usta: mastered }); c.restore(); return; }
    const s = S, p = s.p;
    // sol üst: portre, ad, level, can, EXP
    c.save();
    R.ell(c, 34, 36, 24, 24, '#1d1814'); c.lineWidth = 3; c.strokeStyle = s.ch.c; c.beginPath(); c.arc(34, 36, 24, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.arc(34, 36, 22, 0, TAU); c.clip(); c.fillStyle = s.ch.c; c.fillRect(10, 12, 48, 48); c.translate(34 - 29, 36 - 34); c.scale(.29, .29); (s.gold20 && CH.portraitGold ? CH.portraitGold : CH.portrait)(c, s.ch.id, 0); c.restore();
    c.textAlign = 'left'; c.fillStyle = '#f1e9dc'; c.font = '700 14px "Source Sans 3",sans-serif'; c.fillText(s.ch.n + '  Lv ' + p.lv, 64, 25);
    c.fillStyle = '#2a0f0f'; c.fillRect(64, 31, 120, 12); c.fillStyle = '#d93a3a'; c.fillRect(64, 31, 120 * p.hp / p.maxhp, 12);
    c.fillStyle = '#fff'; c.font = '700 11.5px "Source Sans 3",sans-serif'; c.fillText(Math.ceil(p.hp) + ' / ' + Math.ceil(p.maxhp), 68, 41);
    c.fillStyle = '#0f2230'; c.fillRect(64, 46, 120, 6); c.fillStyle = '#6ad0ff'; c.fillRect(64, 46, 120 * p.xp / p.need, 6);
    // yetenek ikonları
    let i = 0; for (const id in p.sk) { const x = 64 + i * 21, y = 57, sk = s.skMap[id]; c.fillStyle = sk.pool === 'ortak' ? '#3d5f80' : s.ch.c; c.beginPath(); c.arc(x + 8, y + 8, 9, 0, TAU); c.fill(); c.fillStyle = mastered(id) ? '#ffd23a' : '#fff'; c.font = '700 12px "Source Sans 3",sans-serif'; c.textAlign = 'center'; c.fillText(p.sk[id] >= 5 ? '★' : p.sk[id], x + 8, y + 12); c.textAlign = 'left'; i++; }
    // üst orta: dalga
    c.textAlign = 'center'; c.fillStyle = '#f1e9dc'; c.font = '700 18px Cinzel,serif';
    c.fillText(s.kb ? s.kb.n+' '+clock(s.t) : 'Dalga ' + Math.max(1, s.wave) + (s.endless ? '' : ' / 15'), VW / 2, 92);
    if (!s.kb && !s.boss && s.wave && s.betweenT <= 0 && s.wave % 5) { c.fillStyle = '#3a3027'; c.fillRect(VW / 2 - 50, 98, 100, 4); c.fillStyle = '#e8913a'; c.fillRect(VW / 2 - 50, 98, 100 * Math.min(1, s.waveT / s.waveLen), 4); }
    // 5 elitte bir parşömen sayacı ve süren lanet
    if (s.ol.kesilen) for (let i = 0; i < 5; i++) { const x = VW / 2 - 28 + i * 14, y = 113, on = i < s.ol.kesilen % 5; c.globalAlpha = on ? 1 : .35; c.fillStyle = on ? '#ffd23a' : '#8a8478'; c.beginPath(); c.moveTo(x - 5, y - 4); c.lineTo(x - 2, y - 1); c.lineTo(x, y - 6); c.lineTo(x + 2, y - 1); c.lineTo(x + 5, y - 4); c.lineTo(x + 4, y + 3); c.lineTo(x - 4, y + 3); c.fill(); c.globalAlpha = 1; }
    const curse = s.ol.lanet ? 'Lanet: ' + s.ol.lanet.n : s.ol.av ? 'Av çağrısı' : ''; if (curse) { c.fillStyle = s.ol.lanet ? '#d9a8ff' : '#ff9a7a'; c.font = '700 13px "Source Sans 3",sans-serif'; c.fillText(curse, VW / 2, s.ol.kesilen ? 133 : 118); }
    if (s.boss) { const b = s.boss; c.fillStyle = '#1d1814'; c.fillRect(30, VH - 34, VW - 60, 12); c.fillStyle = '#b02a2a'; c.fillRect(30, VH - 34, (VW - 60) * b.hp / b.max, 12); c.fillStyle = '#f1e9dc'; c.font = '700 13px Cinzel,serif'; c.fillText(b.n, VW / 2, VH - 40); if (b.age > 45) { c.fillStyle = '#ffd23a'; c.font = '700 13px "Source Sans 3",sans-serif'; c.textAlign = 'right'; c.fillText('Yorgun ×' + (1 + .5 * Math.floor((b.age - 45) / 15 + 1)).toFixed(1).replace('.', ','), VW - 30, VH - 40); c.textAlign = 'center'; } }
    if (s.banner.t > 0) { c.globalAlpha = Math.min(1, s.banner.t); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, VH * .3 - 30, VW, 46); c.fillStyle = '#ffe1a0'; c.font = '700 28px Cinzel,serif'; c.fillText(s.banner.txt, VW / 2, VH * .3 + 2); c.globalAlpha = 1; }
    for (const f of s.fx) if (f.k === 'toast') { c.globalAlpha = 1 - f.t / f.d; c.fillStyle = '#ffd23a'; c.font = '700 16px "Source Sans 3",sans-serif'; c.fillText(f.txt, VW / 2, VH * .42 - f.t * 20); c.globalAlpha = 1; }
    if (s.tutorial && s.wave <= 1 && s.t < 9) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(20, VH - 120, VW - 40, 54); c.fillStyle = '#f1e9dc'; c.font = '600 14px "Source Sans 3",sans-serif'; c.fillText('Ekranın altına dokunup sürükle (PC: WASD / oklar).', VW / 2, VH - 98); c.fillText('Saldırı kendiliğinden olur. EXP taşlarını topla!', VW / 2, VH - 78); }
    c.restore();
  }

  let frozenFrame = null;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!S) return;
    const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now;
    if(!S.paused&&!S.over&&showFPS&&!document.hidden){
      if(!fpsStart){fpsStart=now;frames=0}
      else frames++;
      if(now-fpsStart>=500){
        document.getElementById('fps').textContent=Math.round(frames*1000/(now-fpsStart))+' FPS';
        fpsStart=now;frames=0;
      }
    }else fpsStart=0;
    if (!S.paused && !S.over) { const n=Math.max(1,Math.ceil(dt/(1/30))); for(let i=0;i<n&&S&&!S.paused&&!S.over;i++)update(S.his.slow(dt/n)); }
    if (!S) return;
    if (S.paused || S.over) {
      if (frozenFrame === S) return;
      frozenFrame = S;
    } else frozenFrame = null;
    render();
  }
  function gmRoute(id){
    if(!Hesap.gm||!S?.route||!S.paused||S.offering||S.fuse.on)return;
    const f=YOLLAR.paths[S.ch.id].find(x=>x.id===id);if(!f)return;
    if(Object.keys(S.p.sk).length+[f.a,f.b].filter(k=>!S.p.sk[k]).length>7)return;
    for(const k of [f.a,f.b])grant(k,Math.max(0,3-lv(k)));
    S.fuse.f=f;S.fuse.on=true;S.route.active=f.id;toast(f.n);return true;
  }
  return { gmRoute, clock, primaryTarget, get camera(){return {zoom:cameraZoom,width:WW,height:WH,base:baseWs,actorScale:P8.actorScale,desktop:desktopBattle};}, setFPS, get showFPS(){return showFPS}, _step: dt => { if (S && !S.paused && !S.over) update(dt); }, init, start, stop, dump, choose, eventChoose, setPaused, continueEndless, get state() { return S; } };
})();
