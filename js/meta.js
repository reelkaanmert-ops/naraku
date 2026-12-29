// Menüler, ilerleme, ekonomi, görevler, battle pass ve hesaba kayıt.
{
  const { CHARS, F10, SKILLS, LV_CARDS, LV_GOLD, RAR, MERGE_COST, SELL, PLUS_U, PLUS_P, SLOTS, LOGIN, DAILY_POOL, WEEKLY, ANCIENT, bpFree, bpPrem, BP_SEASON0 } = D;
  RAR[0].c = '#8a8478'; RAR[1].c = '#5d7a96'; RAR[2].c = '#7a52b0'; RAR[3].c = '#b8862b'; // karanlık tema nadirlik
  const $ = id => document.getElementById(id);
  const fmt = n => Math.round(n).toLocaleString('tr-TR');
  const GOLD = GI.svg('coin', 'ic-g');
  const GEM = GI.svg('gem', 'ic-e');
  const CARD = GI.svg('card', 'ic-g');

  // ---------- zaman ----------
  const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const wkey = () => { const d = new Date(); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return dkey(d); };
  const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
  const seeded = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507), h = Math.imul(h ^ (h >>> 13), 3266489909), (h ^= h >>> 16) >>> 0) / 4294967296); };

  // ---------- durum ----------
  const fresh = () => ({
    v: 1, t: 0, gold: 1000, gems: 300, wild: 0, plv: 1, pxp: 0, sel: 'v2_akim', tut: false,
    chars: Object.fromEntries(CHARS.map(c => [c.id, { lv: c.hero ? 0 : 1, cards: 0 }])),
    inv: [], eq: {}, uid: 1, oz: OZEL.fresh(),
    stats: { kills: 0, games: 0, best: 0, endlessBest: 0, legendary: 0 },
    daily: {}, weekly: {}, anc: {}, login: { n: 0, last: '' }, bp: {}, market: {}, pity: { cR: 0, cL: 0, gR: 0, gE: 0 }, bossGems: { d: '', n: 0 },
    pets: { ...PETD.fresh(), mini: '', son: '', tuk: ['', 0] }, // own: petin toplam XP'si, ready: açılmamış sandık, mini/son: son bedava sandık günü, tuk: Mimik altını [gün, altın]
    kabus: { acik: 0, gecti: [], gun: '', sec: 0 }, // açık kademe, ilk ödülü alınanlar, günün sandığı verilen gün, seçili kademe
  });
  let ST = fresh();

  // GM yalnızca yerel test kaydında çalışır. Sabit sayılar JSON içinde de geçerlidir.
  function gmSetup() {
    if (!Hesap.gm) return;
    const unlimited = (obj, key) => Object.defineProperty(obj, key, {
      enumerable: true, configurable: true, get: () => 999999999, set() {}
    });
    for (const key of ['gold', 'gems', 'wild']) unlimited(ST, key);
    ST.tut = true;
    ST.agac = 1;
    ST.plv = Math.max(ST.plv, 30);
    ST.kabus.acik = D.KABUS.length - 1;
    for (const { id } of D.V2.active()) {
      const ch = ST.chars[id];
      ch.lv = 20;
      if (AGAC.T[id]) ch.tree = AGAC.empty().map((_, i) => AGAC.SHAPE[i % 6].max);
    }
    let xp = 0;
    for (let lv = 1; lv < PETD.MAX; lv++) xp += PETD.need(lv);
    for (const pet of PETD.L) ST.pets.own[pet.id] = xp;
    for (const key of Object.keys(ST.pets.food)) unlimited(ST.pets.food, key);

    // Tam seti eksiksiz tut, yeniden girişte kopya üretme veya seçili eşyayı değiştirme.
    for (let r = RAR.length - 1; r >= 0; r--) {
      SLOTS.forEach((slot, s) => slot.designs.forEach((_, d) => {
        let it = ST.inv.find(x => x.s === s && x.d === d && x.r === r);
        if (!it) it = addGear(r, s, d);
        if (r === RAR.length - 1) {
          it.p = 9;
          if (!ST.gmKit && !d) ST.eq[slot.id] = it.u;
        }
      }));
      for (const id of Object.keys(OZEL.L)) {
        const it = ST.oz.inv.find(x => x.c === id && x.r === r) || OZEL.add(ST.oz, id, r);
        if (r === RAR.length - 1) {
          it.p = 9;
          if (!ST.gmKit || !ST.oz.eq[id]) ST.oz.eq[id] = it.u;
        }
      }
    }
    ST.gmKit = true;
  }

  // ---------- kayıt ----------
  const Store = {
    db: null, path: null, ok: false, timer: 0, ready: false,
    key() { return Hesap.key('zd_save'); },
    doc() { return this.path + '/kayit'; },
    async connect() {
      try {
        if (Hesap.gm || Hesap.signedIn || !window.claude?.use) return;
        const [db, user] = await Promise.race([Promise.all([claude.use('db'), claude.use('user')]), new Promise(r => setTimeout(() => r([null, null]), 12000))]);
        if (!user) return;
        const id = db && await user.id();
        if (id) { this.path = 'data/users/' + id; this.db = db; }
      } catch { }
    },
    // kaydı oku; durum ve hedef ancak okuma bitince birlikte değişir, iki kayıt karışmaz
    async load() {
      let local = null, remote = null, ok = false; try { local = JSON.parse(localStorage.getItem(this.key()) || 'null'); } catch { }
      try {
        if (this.db) {
          const snap = await Promise.race([this.db.doc(this.doc()).get(), new Promise((_, j) => setTimeout(() => j('zaman'), 10000))]);
          if (snap.exists) remote = JSON.parse(snap.data().json);
          if (!(snap.metadata?.fromCache && !snap.exists)) ok = true;
        }
      } catch { ok = false; }
      if (this.ready) this.save(true); // geçişten önce eldeki kaydı kendi yerine yaz
      const best = [local, remote].filter(Boolean).sort((a, b) => (b.t || 0) - (a.t || 0))[0];
      this.ok = ok; this.yerles(best); this.ready = true;
    },
    // okunan kaydı oyuna koyar, eski kayıtta olmayan alanları tamamlar
    yerles(best) {
      ST = best ? Object.assign(fresh(), best) : fresh();
      if (!ST.kabus.acik && Object.keys(ST.stats).some(k => k.startsWith('win_') && ST.stats[k])) ST.kabus.acik = 1;
      for (const c of CHARS) if (!ST.chars[c.id]) ST.chars[c.id] = { lv: c.hero ? 0 : 1, cards: 0 }; // yeni karakterler eski kayda
      if (!ST.v2Migrated) {
        for (const h of D.V2.roster) {
          const old=ST.chars[D.V2.legacy[h.key]];
          if(old && !h.admin) {const dest=ST.chars[h.id];dest.lv=Math.max(dest.lv,old.lv||0);dest.cards=Math.max(dest.cards,old.cards||0);}
        }
        const mapped=D.V2.roster.find(h=>D.V2.legacy[h.key]===ST.sel);
        if(mapped&&ST.chars[mapped.id].lv>=1)ST.sel=mapped.id;
        ST.market={}; ST.v2Migrated=true;
      }
      if (!D.V2.active().some(c=>c.id===ST.sel) || !(ST.chars[ST.sel]?.lv>=1)) ST.sel='v2_akim';
      if(!Hesap.gm)ST.chars.v2_tekyumruk={lv:0,cards:0};
      gmSetup();
      AM.check(); if (!ST.uid0) ST.uid0 = Math.random().toString(36).slice(2, 8);
    },
    save(now) {
      if (!this.ready) return; // yükleme bitmeden kapanırsa boş kayıt yazma
      ST.t = Date.now();
      try { localStorage.setItem(this.key(), JSON.stringify(ST)); } catch { }
      clearTimeout(this.timer);
      const send = () => { if (this.db && this.ok) this.db.doc(this.doc()).set({ json: JSON.stringify(ST), t: ST.t }).catch(() => { }); };
      if (now) send(); else this.timer = setTimeout(send, 600);
    },
  };

  // ---------- yardımcılar ----------
  let toastT = 0;
  function toast(html) {
    document.querySelectorAll('.toast').forEach(e => e.remove());
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = html; $('app').appendChild(d);
    clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 2600);
  }
  const charById = id => CHARS.find(c => c.id === id);
  const randChar = (r = Math.random) => D.BASIC[(r() * D.BASIC.length) | 0]; // temel karakterlerden biri
  // çekiliş: %65 temel, %17,5 sezonun yıldızı, %17,5 diğer kahramanlar (epik ağırlık 2, efsanevi 1) — Karar 21 Ara
  function drawId() {
    const r = Math.random(); if (r < .65) return randChar();
    const star = starHero(); if (r < .825) return star;
    const others = D.HEROES.filter(h => h !== star), w = others.map(h => charById(h).rar === 2 ? 2 : 1), tot = w.reduce((a, b) => a + b);
    let q = Math.random() * tot, i = 0; while (q > w[i]) q -= w[i++]; return others[i];
  }
  const bpF = t => t === 12 || t === 22 ? { star: 5 } : bpFree(t); // 12 ve 22: 5 yıldız kartı
  const isOpen = id => D.V2.active().some(c=>c.id===id) && ST.chars[id]?.lv>=1;
  const starHero = () => D.HEROES[(ST.bp.s || 0) % D.HEROES.length]; // sezonun yıldız kahramanı
  function give(o, why) { // ödül ver ve özetini döndür
    const parts = [];
    if (o.g) { ST.gold += o.g; parts.push(GOLD + fmt(o.g) + ' altın'); }
    if (o.e) { ST.gems += o.e; parts.push(GEM + fmt(o.e) + ' elmas'); }
    if (o.wc) { ST.wild += o.wc; parts.push(CARD + o.wc + ' seçmeli kart'); }
    if (o.rc) { const id = o.char || randChar(); ST.chars[id].cards += o.rc; parts.push(CARD + o.rc + ' ' + charById(id).n + ' kartı'); }
    if (o.cards) for (const id in o.cards) { ST.chars[id].cards += o.cards[id]; parts.push(CARD + o.cards[id] + ' ' + charById(id).n + ' kartı'); }
    if (o.gear != null) { const it = addGear(o.gear, o.slot); parts.push(gearName(it)); }
    if (o.chest) for (let i = 0; i < o.chest; i++) { const it = rollChest(); parts.push(gearName(it)); }
    if (o.pts) addPts(o.pts);
    if (o.pxp) addPxp(o.pxp);
    return parts.join(' · ');
  }

  // ---------- ekipman ----------
  function addGear(r, slot, design) {
    const s = slot ?? (Math.random() * 4) | 0, it = { u: ST.uid++, s, d: design ?? (Math.random() * 2) | 0, r };
    ST.inv.push(it); if (r === 3) ST.stats.legendary++;
    const sid = SLOTS[s].id; if (ST.eq[sid] == null) ST.eq[sid] = it.u;
    return it;
  }
  const gearName = it => `<span style="color:${RAR[it.r].c}">${RAR[it.r].n} ${SLOTS[it.s].designs[it.d]}${it.p ? ' +' + it.p : ''}</span>`;
  const DMAP = { '#0b1d45': '#0a0809', '#3fa0ff': '#5d7a96', '#8fd6ff': '#9fb3c4', '#ffd23f': '#c9a24a', '#ffb020': '#b8762b', '#ff4a4a': '#b3262d', '#5ed12f': '#5f8a3a', '#b56cff': '#7a52b0', '#ff4fd8': '#9a3a6e', '#e8eef8': '#cfd2d6', '#ffc21a': '#c9a24a', '#ff7a1a': '#c8551e', '#ff9ae6': '#b86a8e', '#e3d3ff': '#a99ac4', '#c8ff9a': '#9fbf7a', '#3fd0ff': '#7fa6c4', '#2fd0c0': '#3f8a86', '#8fe8f0': '#8fb8b4', '#7a8cff': '#6a70a8', '#fff3d6': '#d8ccb0', '#a66bf0': '#7a52b0', '#8a4dd8': '#5a3a8a', '#1fb08a': '#2f7a62', '#ffb0a0': '#d08a7a', '#c9d3e3': '#a9adb3' };
  const DKC = {}; // karanlık tema: ICOND renkleri koyu palete (Arayüz karanlık tema notu, 22 Ara)
  const DI = k => window.ICOND ? (DKC[k] ??= ICOND.svg(k, 'dz').replace(/#[0-9a-fA-F]{6}\b/g, m => DMAP[m.toLowerCase()] || m).replace(/stroke="#fff"(?! stroke-opacity)/g, 'stroke="#cfd2d6"')) : R.svg(k);
  const SETP = { kizil: 'M10 2C13.5 7 16 9.8 16 13a6 6 0 0 1-12 0C4 9.8 6.5 7 10 2z', ay: 'M13.5 2.5A8 8 0 1 0 17.5 13.6 7 7 0 0 1 13.5 2.5z' };
  const setMark = s => s ? `<span class="setm" style="--sc:${s.c}" role="img" aria-label="${s.n}">${MENU8.img(IKON8['set_' + s.id])}</span>` : '';
  const wornAll = () => SLOTS.map((_, s) => worn(s));
  // ekipman ekranındaki set paneli
  function setPanel() {
    return '<div class="sets">' + SETS.state(wornAll()).map(x => {
      const s = x.s, eff = (k, on, v, base, txt) => `<div class="se ${on ? 'on' : ''}"><b>${k} parça</b><span>${txt(pct(on ? v : base))}</span></div>`;
      return `<div class="eset ${x.v2 ? 'on' : ''}" style="--sc:${s.c}"><div class="sh">${setMark(s)}<b>${s.n}</b><span class="pips">${SLOTS.map((sl, i) => { const w = worn(i), on = w && SETS.ofItem(w) === s; return `<i class="${on ? 'on' : ''}" title="${sl.designs[s.d]}">${GI.gear(i, s.d, on ? w.r : 0)}</i>`; }).join('')}</span><span class="cnt">${x.n}/4</span></div>
        ${eff(2, x.v2, x.v2, s.v2[0], s.t2)}${eff(4, x.v4, x.v4, s.v4[0], v => s.n4 + ': ' + s.t4(v))}</div>`; }).join('') + '<p class="sub" style="font-size:12px;margin:0">Etkinin gücünü, onu açan en zayıf parça belirler. Soluk etkiler kapalıdır ve sıradan parça değeriyle yazar.</p></div>';
  }
  // parça penceresi: takınca hangi set etkisi açılır, güçlenir ya da kaybolur
  function setDiff(it) {
    const s = SETS.ofItem(it); if (!s) return '';
    let h = `<div class="sdfs"><div class="sdl" style="--sc:${s.c}">${setMark(s)}<b>${s.n}</b> seti</div>`;
    if (isWorn(it)) return h + '</div>';
    const a = SETS.state(wornAll()), b = SETS.state(SLOTS.map((_, i) => i === it.s ? it : worn(i)));
    a.forEach((x, i) => { for (const k of [2, 4]) {
      const o = x['v' + k], n = b[i]['v' + k]; if (Math.abs(o - n) < 1e-9) continue;
      const nm = x.s.n + ' ' + k + ' parça', f = v => k === 2 ? x.s.t2(pct(v)) : x.s.n4 + ' %' + pct(v);
      h += `<div class="sdf ${n > o ? 'up' : 'dn'}">${n > o ? '▲' : '▼'} ${nm}: ${!o ? f(n) + ' açılır' : !n ? f(o) + ' kaybolur' : f(o) + ' → ' + f(n)}</div>`; } });
    return h + '</div>';
  }
  const gearIcon = (it, extra = '') => `<div class="item" style="--rc:${RAR[it.r].c}">${GI.gear(it.s, it.d || 0, it.r)}${it.p ? `<span class="plus">+${it.p}</span>` : ''}${setMark(SETS.ofItem(it))}${extra}</div>`;
  // Parçanın değeri tek yerden hesaplanır: savaş bonusu, yazılar ve karşılaştırma (+ seviyesi dahil).
  const plus = it => it.p || 0; // eski kayıtlarda alan yok: +0
  const gearVal = it => SLOTS[it.s].v * RAR[it.r].m * (1 + .05 * plus(it));
  const pct = v => (Math.round(v * 1000) / 10).toLocaleString('tr-TR');
  // + seviyeleri (plan §6b): deneme ücreti U×(p+1); L = başarılı seviyelerin liste ücreti
  const plusCost = it => PLUS_U[it.r] * (plus(it) + 1), plusL = (r, p) => PLUS_U[r] * p * (p + 1) / 2;
  const sellPrice = it => SELL[it.r] + Math.floor(plusL(it.r, plus(it)) / 2);
  // birleştirme: önce takılı, sonra en yüksek + olan üç parça; ödenmiş + ücreti yeni parçaya aktarılır, artan iade edilir
  function mergePlan(s, d, r) {
    const use = ST.inv.filter(x => x.s === s && x.d === d && x.r === r).sort((a, b) => isWorn(b) - isWorn(a) || plus(b) - plus(a)).slice(0, 3);
    if (use.length < 3 || r >= 3) return null;
    const T = use.reduce((t, x) => t + plusL(r, plus(x)), 0); let q = 0; while (q < 9 && plusL(r + 1, q + 1) <= T) q++;
    return { use, q, back: T - plusL(r + 1, q) };
  }
  const gearTxt = it => '+%' + pct(gearVal(it)) + ' ' + SLOTS[it.s].stat;
  const worn = s => ST.inv.find(x => x.u === ST.eq[SLOTS[s].id]);
  const isWorn = it => ST.eq[SLOTS[it.s].id] === it.u;
  const isBetter = it => { const w = worn(it.s); return !w || gearVal(it) > gearVal(w) + 1e-9; };
  const UPSVG = '<span class="stonk" role="img" aria-label="Takılıdan güçlü">' + MENU8.img(IKON8.artis) + '</span>';
  function gearBonus(id) {
    const g = { hasar: 0, can: 0, saldiri: 0, hiz: 0 }, map = { silah: 'hasar', zirh: 'can', yuzuk: 'saldiri', kolye: 'hiz' };
    OZEL.addTo(g, ST.oz, id);
    for (const sl of SLOTS) { const it = ST.inv.find(x => x.u === ST.eq[sl.id]); if (it) g[map[sl.id]] += gearVal(it); }
    return SETS.addTo(g, wornAll());
  }
  function rollChest() {
    const p = ST.pity; p.gR++; p.gE++;
    let r = Math.random(), rar = r < .005 ? 3 : r < .055 ? 2 : r < .30 ? 1 : 0;
    if (p.gE >= 50 && rar < 2) rar = 2; if (p.gR >= 10 && rar < 1) rar = 1;
    if (rar >= 1) p.gR = 0; if (rar >= 2) p.gE = 0;
    track('chests', 1); track('draws', 1);
    return addGear(rar);
  }
  function drawChar() {
    const p = ST.pity; p.cR++; p.cL++;
    let r = Math.random(), rar = r < .05 ? 2 : r < .30 ? 1 : 0;
    if (p.cL >= 40) rar = 2; if (p.cR >= 10 && rar < 1) rar = 1;
    if (rar >= 1) p.cR = 0; if (rar >= 2) p.cL = 0;
    const id = drawId(), n = [3, 8, 25][rar]; ST.chars[id].cards += n; track('draws', 1);
    return { id, n, rar };
  }

  // ---------- karakter ----------
  const treeSt = id => AGAC.sum(id, ST.chars[id].tree).st;
  const power = id => { const c = charById(id), L = ST.chars[id].lv, g = gearBonus(id), m = 1 + .05 * (L - 1), T = treeSt(id); return Math.round(c.hp * m * (1 + T.can) * (1 + g.can) * .6 + c.dmg * m * (1 + T.hasar) * (1 + g.hasar) * 12); };
  const maxCharLv = () => Math.max(...CHARS.map(c => ST.chars[c.id]?.lv || 0));

  // ---------- oyuncu seviyesi ----------
  const pxpNeed = n => 200 + 100 * n;
  function addPxp(v) {
    ST.pxp += v; const got = [];
    while (ST.pxp >= pxpNeed(ST.plv)) {
      ST.pxp -= pxpNeed(ST.plv); ST.plv++;
      const o = { e: 10, chest: 1 }; if (ST.plv % 5 === 0) { o.e += 50; o.wc = 10; }
      got.push('Oyuncu seviyesi ' + ST.plv + ': ' + give(o));
    }
    if (got.length) setTimeout(() => toast(got.join('<br>')), 400);
  }
  const frameCol = () => ST.plv >= 30 ? '#7fd3e8' : ST.plv >= 20 ? '#e2b33c' : ST.plv >= 10 ? '#c8ccd2' : ST.plv >= 5 ? '#cd7f32' : '#6b5640';

  // ---------- günlük / haftalık ----------
  function rollover() {
    const today = dkey(), wk = wkey();
    if (ST.daily.d !== today) {
      const r = seeded(today + ST.uid0); const pool = DAILY_POOL.filter(dailyOk); const qs = [];
      while (qs.length < 4) qs.push(pool.splice((r() * pool.length) | 0, 1)[0].id);
      ST.daily = { d: today, qs, prog: {}, got: [], bonus: false };
    }
    else { // açılmamış görev bugünkü listede kaldıysa değiştir
      const rest = DAILY_POOL.filter(q => dailyOk(q) && !ST.daily.qs.includes(q.id));
      ST.daily.qs = ST.daily.qs.map(id => dailyOk(DAILY_POOL.find(q => q.id === id)) || ST.daily.got.includes(id) || !rest.length ? id : rest.shift().id);
    }
    if (ST.weekly.w !== wk) ST.weekly = { w: wk, prog: {}, got: [], bonus: false, chars: [] };
    const season = Math.floor(daysBetween(BP_SEASON0, today) / 30);
    if (ST.bp.s !== season) ST.bp = { s: season, pts: 0, prem: false, gf: [], gp: [], extra: 0 };
    if (Hesap.gm) { ST.bp.prem = true; ST.bp.pts = Math.max(15000, ST.bp.pts); }
    if (ST.market.d !== today) newMarket(today, 0);
    if (ST.bossGems.d !== today) ST.bossGems = { d: today, n: 0 };
  }
  const dailyOk = q => q.id === 'dalga10' ? ST.stats.best >= 10 : q.id === 'mini' ? ST.stats.best >= 5 : true;
  function track(k, n) {
    ST.daily.prog = ST.daily.prog || {}; ST.weekly.prog = ST.weekly.prog || {};
    ST.daily.prog[k] = (ST.daily.prog[k] || 0) + n; ST.weekly.prog[k] = (ST.weekly.prog[k] || 0) + n;
  }
  function addPts(n) {
    const b = ST.bp; b.pts += n;
    const over = Math.max(0, b.pts - 30 * 500), paid = Math.floor(over / 500);
    if (paid > b.extra) { ST.gold += (paid - b.extra) * 100; b.extra = paid; }
  }
  const qProg = (q, P) => q.k === 'charsPlayed' ? (ST.weekly.chars || []).length : (P[q.k] || 0);
  function badgeCount() {
    let n = 0; const d = ST.daily, w = ST.weekly;
    for (const id of d.qs || []) { const q = DAILY_POOL.find(x => x.id === id); if (qProg(q, d.prog) >= q.n && !d.got.includes(id)) n++; }
    if ((d.got || []).length === 4 && !d.bonus) n++;
    for (const q of WEEKLY) if (qProg(q, w.prog) >= q.n && !w.got.includes(q.id)) n++;
    if (w.got.length === 5 && !w.bonus) n++;
    for (const a of ANCIENT) if (ancReady(a) >= 0) n++;
    const tier = Math.min(30, Math.floor(ST.bp.pts / 500));
    for (let t = 1; t <= tier; t++) { if (!ST.bp.gf.includes(t)) n++; if (ST.bp.prem && !ST.bp.gp.includes(t)) n++; }
    return n;
  }
  const ancVal = a => a.k === 'heroesOpen' ? D.HEROES.filter(isOpen).length : a.k === 'kills' ? ST.stats.kills : a.k === 'maxCharLv' ? maxCharLv() : a.k === 'endlessBest' ? ST.stats.endlessBest : a.k === 'legendary' ? ST.stats.legendary : (ST.stats[a.k] || 0);
  const ancReady = a => { const got = ST.anc[a.id] || 0; return got < a.tiers.length && ancVal(a) >= a.tiers[got] ? got : -1; };

  // ---------- market ----------
  function newMarket(d, ref) {
    const r = seeded(d + ':' + ref + ':' + ST.uid0), rc = () => D.BASIC[(r() * D.BASIC.length) | 0];
    const keep = ST.market.d === d ? ST.market.o[0] : null;
    const o = [
      keep || (r() < .5 ? { k: 'gift', t: 'Günün hediyesi', g: 100, p: 0 } : { k: 'gift', t: 'Günün hediyesi', rc: 2, char: rc(), p: 0 }),
      { k: 'rc5', t: '5 kart', rc: 5, char: rc(), p: 400 },
      { k: 'sel5', t: '5 kart, seçili karakter', p: 750 },
      { k: 'gear', t: 'Sıradan ekipman', gear: 0, slot: (r() * 4) | 0, des: (r() * 2) | 0, p: 250 },
      { k: 'gear', t: 'Nadir ekipman', gear: 1, slot: (r() * 4) | 0, des: (r() * 2) | 0, p: 1200 },
      (q => q < 1 / 3 ? { k: 'gear', t: 'Sürpriz: epik ekipman', gear: 2, slot: (r() * 4) | 0, des: (r() * 2) | 0, p: 5000 } : q < 2 / 3 ? { k: 'rc5', t: 'Sürpriz: 20 kart', rc: 20, char: rc(), p: 2500 } : { k: 'rc5', t: 'Sürpriz: günün kahramanı', rc: 5, char: D.HEROES[(r() * D.HEROES.length) | 0], p: 3000 })(r()),
    ];
    ST.market = { d, o, bought: ST.market.d === d && ST.market.bought.includes(0) ? [0] : [], ref };
  }

  // ---------- giriş ödülü ----------
  function loginPopup() {
    const today = dkey(); if (Hesap.gm || ST.login.last === today || !ST.tut) return false;
    const i = ST.login.n % 7;
    $('ov').innerHTML = `<div class="modal"><h2>Giriş ödülü</h2><p class="mute">7 günlük döngü, gün kaçırınca seri sıfırlanmaz.</p>
      <div class="lg">${LOGIN.map((l, j) => `<div class="${j === i ? 'today' : j < i ? 'past' : ''}"><b>${j + 1}. gün</b><br>${l.t}</div>`).join('')}</div>
      <button class="btn" data-act="login" style="width:100%">Al: ${LOGIN[i].t}</button></div>`;
    $('ov').classList.remove('hide'); return true;
  }

  // ---------- menü çizimi (yeni tarz, Arayüz departmanı 21 Ara) ----------
  let tab = 'savas', qtab = 'gunluk', mtab = 'teklif', charView = null, pickKey = null, cfilt = 'tum', csub = null;
  const RCOL = { 0: ['#5d7a96', '#3a4c5e'], 2: ['#6a3ea1', '#3e2460'], 3: ['#b8862b', '#6e4f18'] };
  const rcol = c => RCOL[c.hero ? c.rar : 0];
  const lockBadge = '<span class="lk" role="img" aria-label="Kilitli">' + MENU8.img(IKON8.kilit) + '</span>';
  const lockSvg = '<svg width="22" height="22" viewBox="0 0 22 22" aria-label="Kilitli" role="img"><rect x="4" y="10" width="14" height="10" rx="2" fill="#c9a24a" stroke="#0a0809" stroke-width="2"/><path d="M7 10V7a4 4 0 018 0v3" fill="none" stroke="#0a0809" stroke-width="2.5"/></svg>';
  // karakteri tuvale çiz (oyunun kendi FIG çizimi)
  const cards = new Map(); // bitmiş kart görselleri: ekran yeniden çizilince portre ve filtre baştan hesaplanmaz
  function figCv(cv, id, o = {}) {
    if (!cv) return; const c = cv.getContext('2d'), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h);
    if(D.V2.portrait(cv,id,o))return;
    if (o.card && !o.raw) {
      const key = [id, w, h, o.zoom, o.ay, o.shade, o.locked, o.gold].join(); let k = cards.get(key);
      if (!k) { k = document.createElement('canvas'); k.width = w; k.height = h; figCv(k, id, { ...o, raw: true }); if (cards.size > 80) cards.clear(); cards.set(key, k); }
      c.drawImage(k, 0, 0); return;
    }
    const P8 = window.FIGUR8?.portre?.[id];
    if (o.card && P8) { // görünmeyen tuvalde (genişliği 0) ve resim olarak istenince de 8 bit portre
      const k = Math.max(1, Math.round(w / P8.w)); c.imageSmoothingEnabled = false; c.fillStyle = '#08070a'; c.fillRect(0, 0, w, h);
      if (o.locked) c.filter = 'brightness(.42)'; c.drawImage(PX.cv(P8), Math.floor((w - P8.w * k) / 2), Math.min(0, Math.round((h - P8.h * k) * .25)), P8.w * k, P8.h * k); c.filter = 'none'; return;
    }
    if (o.card) { // kart görseli: karanlık zemin + DKR portre (Arayüz karanlık tema, 22 Ara)
      const col = (window.DKR && DKR.COLORS[id]) || '#8a6a3a', sh = window.DKR ? DKR.shade : CH.shade;
      const g = c.createRadialGradient(w / 2, h * .38, w * .05, w / 2, h * .44, Math.max(w, h) * .8); g.addColorStop(0, sh(col, -.6)); g.addColorStop(.6, '#151216'); g.addColorStop(1, '#08070a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      const s = Math.max(w / 200, h / 250) * (o.zoom || 1); c.save();
      if (o.locked) c.filter = 'brightness(.42) saturate(.75)'; else if (o.gold) c.filter = 'sepia(1) saturate(1.8) hue-rotate(-8deg) brightness(1.05)';
      c.translate((w - 200 * s) / 2, (h - 250 * s) * (o.ay ?? .5)); c.scale(s, s);
      if (window.DKR) { const k = cardK(s); DKR.cached(c, id, k); warm.add(id + k); } else CH.portrait(c, id, 0); c.restore();
      if (o.shade) { const sh2 = Math.min(h * .4, 112 * w / 208), b = c.createLinearGradient(0, h - sh2, 0, h); b.addColorStop(0, 'rgba(10,8,9,0)'); b.addColorStop(1, 'rgba(10,8,9,.92)'); c.fillStyle = b; c.fillRect(0, h - sh2, w, sh2); }
      return;
    }
    c.save(); if (o.locked) c.filter = 'brightness(.42) saturate(.75)';
    if (o.full) { const sc = (o.sc || 1) * h / 60; (o.gold && CH.heroGold ? CH.heroGold : CH.hero)(c, id, w / 2, h * (o.y || .6), 0, false, 1, sc); } // tepeden tam figür
    else { const s = (o.sc || 1) * h / 250; c.translate((w - 200 * s) / 2, h * (o.y || 1) - 250 * s); c.scale(s, s); (o.gold && CH.portraitGold ? CH.portraitGold : CH.portrait)(c, id, 0); } // kart portresi
    c.restore();
  }
  // Portrenin ilk çizimi ağırdır: menü boştayken önceden hazırlanır, hazır değilse kayma bitince sırayla çizilir.
  const warm = new Set(), cardK = s => Math.min(3, Math.ceil(s * 2) / 2 + .5);
  let late = [];
  function drawLate() { const cv = late.shift(); if (!cv) return; if (cv.isConnected) drawFig(cv); requestAnimationFrame(() => { if (!endSlide) drawLate(); }); }
  function warmUp(i = 0) {
    if (window.FIGUR8?.portre || !window.DKR || i >= CHARS.length) return; // piksel portre hazır tampondur, ısıtma gerekmez
    const idle = window.requestIdleCallback || (f => setTimeout(f, 120));
    idle(() => {
      if ($('menu').classList.contains('hide') || endSlide) return setTimeout(warmUp, 1000, i); // savaşı ve kaymayı takma
      const k = cardK(Math.max(($('app').clientWidth - 56) / 3 * 2 / 200, 292 / 250)), id = CHARS[i].id;
      if (!warm.has(id + k)) { DKR.cached(document.createElement('canvas').getContext('2d'), id, k); warm.add(id + k); }
      setTimeout(warmUp, 60, i + 1);
    });
  }
  function drawFigs(slide) {
    late = []; const end = slide ? $('view').offsetTop + $('view').offsetHeight : 0;
    document.querySelectorAll('canvas[data-fig]').forEach(cv => {
      if (slide && !window.FIGUR8?.portre && cv.dataset.card && (cv.getBoundingClientRect().top > end || !warm.has(cv.dataset.fig + cardK(Math.max(cv.clientWidth * 2 / 200, cv.clientHeight * 2 / 250) * (+cv.dataset.zoom || 1))))) late.push(cv); else drawFig(cv);
    });
  }
  function drawFig(cv) {
    const id = cv.dataset.fig, st = ST.chars[id];
    if (cv.dataset.card && MENU8.portre(cv, id, { shade: cv.dataset.card === '2', ay: cv.dataset.ay ? +cv.dataset.ay : .5, locked: st.lv < 1 && !canUp(id), gold: st.lv >= 20 })) return;
      if (cv.dataset.card) { const W = Math.round((cv.clientWidth || 104) * 2), H = Math.round((cv.clientHeight || 150) * 2); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } }
      figCv(cv, id, { card: !!cv.dataset.card, shade: cv.dataset.card === '2', zoom: +cv.dataset.zoom || 1, ay: cv.dataset.ay ? +cv.dataset.ay : .5, full: cv.dataset.full === '1', sc: +cv.dataset.sc || 1, y: +cv.dataset.y || 1, locked: st.lv < 1 && !canUp(id), gold: st.lv >= 20 });
  }
  const cvCard = (id, shade = 0, zoom = 1, ay = .5) => `<canvas data-fig="${id}" data-card="${shade ? 2 : 1}" data-zoom="${zoom}" data-ay="${ay}" class="cardcv" aria-hidden="true"></canvas>`;
  const cvFig = (id, w, h, cls = '', sc = 1, y = 1, full = 0) => `<canvas data-fig="${id}" data-full="${full}" data-sc="${sc}" data-y="${y}" width="${w * 2}" height="${h * 2}" class="${cls}" style="width:${w}px;height:${h}px" aria-hidden="true"></canvas>`;
  const fmtTop = n => Hesap.gm ? '∞' : n >= 1e6 ? (Math.floor(n / 1e4) / 100).toLocaleString('tr-TR') + ' Mn' : n >= 1e5 ? Math.floor(n / 1e3) + ' bin' : fmt(n); // üst çubukta yer dar
  function renderTop() {
    const fc = ST.plv >= 5 ? frameCol() : '#c9a24a';
    $('top').innerHTML = `<div class="pf" style="border-color:${fc}">${cvCard(ST.sel, 0, 1.55, .12)}</div>
      <div class="pinfo"><div class="row" style="gap:6px"><span class="lo" style="font-size:15px">${Hesap.gm ? 'GM' : 'Oyuncu'}</span><span class="chip">Sv. ${ST.plv}</span></div><div class="xbar"><i style="width:${Math.min(100, ST.pxp / pxpNeed(ST.plv) * 100)}%"></i></div></div>
      <div class="pill">${GOLD}<span>${fmtTop(ST.gold)}</span></div><div class="pill">${GEM}<span>${fmtTop(ST.gems)}</span></div>
      <button class="full-menu" data-fullscreen aria-label="Tam ekran" aria-pressed="false"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10V3h7M18 3h7v7M25 18v7h-7M10 25H3v-7"/></svg></button><button class="tile set" data-act="settings" aria-label="Ayarlar">${DI('gear')}</button>`;
  }
  const NAVI = { market: DI('shop'), pet: GI.svg('pet', 'dz'), savas: DI('battle'), gorevler: DI('quest'), karakter: DI('hero') };

  function renderNav() {
    const T = [['market', 'Market'], ['pet', 'Pet'], ['savas', 'Savaş'], ['gorevler', 'Görevler'], ['karakter', 'Karakter']];
    const B = ST.tut ? { gorevler: badgeCount(), pet: ST.pets.ready, karakter: AM.count() } : {};
    $('nav').innerHTML = T.map(([id, n]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}" ${!ST.tut && id !== 'savas' ? 'disabled' : ''}>${NAVI[id]}<span class="lo">${n}</span>${B[id] ? `<span class="bd">${B[id]}</span>` : ''}</button>`).join('');
  }
  // sekme geçişi: eski ekran basılan sekmenin tersine kayıp çıkar, yenisi o yönden girer
  let endSlide = null;
  function goTab(id) {
    if (endSlide) endSlide();
    const T = Object.keys(NAVI), dir = Math.sign(T.indexOf(id) - T.indexOf(tab)), old = $('view');
    tab = id; csub = null; charView = null; if (id === 'pet') PU.show();
    if (!dir || !old.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) { old.scrollTop = 0; return render(); }
    const nw = old.cloneNode(false), { offsetTop: y, offsetWidth: w, offsetHeight: h } = old;
    old.before(nw); // $('view') artık yenisi; eskisi stilini korusun diye kimliği kayma bitene kadar durur
    old.style.cssText = `position:absolute;left:0;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
    mode = 'savas'; render(true);
    const o = { duration: 260, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'both' };
    const a = [old.animate([{ transform: 'none' }, { transform: `translate3d(${-dir * 100}%,0,0)` }], o), nw.animate([{ transform: `translate3d(${dir * 100}%,0,0)` }, { transform: 'none' }], o)];
    endSlide = () => { endSlide = null; old.remove(); a.forEach(x => x.cancel()); drawLate(); };
    a[1].onfinish = () => endSlide && endSlide();
  }
  const OU = OZUI({ st: () => ST, id: () => charView || ST.sel, open: isOpen, GOLD, fmt, UPSVG, save: n => Store.save(n), render: () => render(), toast, track });
  const PU = PETUI({ GEM, pets: () => ST.pets, gems: () => ST.gems, pay: n => { ST.gems -= n; }, save: () => Store.save(true), render: () => render(), on: () => tab === 'pet' && !$('menu').classList.contains('hide') });
  const YS = YETENEKSAYFA({ st: () => ST, char: charById, portrait: id => cvCard(id), col: id => rcol(charById(id))[0], fmt, render: () => render() });
  const AM = AGACMENU({ st: () => ST, char: charById, GOLD, fmt, pay: n => { ST.gold -= n; }, save: () => Store.save(true), render: () => render(), toast, go: () => { tab = 'karakter'; csub = null; charView = ST.sel; render(); },
    portrait: id => { if (!pics[id]) { const cv = document.createElement('canvas'); cv.width = 200; cv.height = 250; figCv(cv, id, { card: true, zoom: 1, ay: .5, sc: 1, y: 1 }); pics[id] = cv.toDataURL('image/png'); } return pics[id]; } });
  const pics = {};
  const petBtn = cls => ST.tut ? `<button class="tile ${cls}" data-tab="pet" style="--rb:${PU.color(ST.pets.sel)}" aria-label="Pet: ${PU.name(ST.pets.sel)}, Sv. ${PU.level(ST.pets.sel)}"><canvas data-pi="${ST.pets.sel}"></canvas>${cls === 'epet' ? `<span>Sv. ${PU.level(ST.pets.sel)}</span>` : ''}</button>` : '';
  function render(slide) {
    rollover(); renderTop(); renderNav();
    const v = $('view'); v.dataset.tab = tab;
    if (tab === 'savas') v.innerHTML = viewHome();
    else if (tab === 'market') v.innerHTML = viewMarket();
    else if (tab === 'pet') v.innerHTML = PU.view();
    else if (tab === 'gorevler') v.innerHTML = viewQuests();
    else v.innerHTML = viewChar();
    // Panel açıldığında dokunulan kartı veya düğümü panelin üzerinde tut.
    if (tab === 'karakter') {
      const target = v.querySelector('.cc.sel,.dg.sec,.yk.on'), panel = v.querySelector('.cpanel,.akutu');
      if (target && panel) {
        const box = target.getBoundingClientRect();
        const extra = box.bottom + 8 - panel.getBoundingClientRect().top;
        if (extra > 0) v.scrollTop += extra;
      }
    }
    drawFigs(slide === true); MENU8.anaDuvar(); PU.pics();
    document.querySelectorAll('.starCv').forEach(cv => R.portrait(cv, cv.dataset.id, false, charById(cv.dataset.id).c));
  }

  // oyun modları: yeni mod buraya satır olarak eklenir, ikiden fazlası yana kaydırılır
  const MODES = [
    { id: 'savas', n: 'Savaş', i: 'zindan', open: true, sub: () => ST.stats.best ? 'Rekor: ' + ST.stats.best + '. dalga' + (ST.stats.endlessBest ? ' · Sonsuz ' + ST.stats.endlessBest : '') : '15 dalga' },
    { id: 'kabus', n: 'Kabus', i: 'hskull', get open() { return ST.kabus.acik > 0; }, sub: () => ST.kabus.acik ? D.KABUS[kbSel()].n + ' · altın ×' + String(D.KABUS[kbSel()].gold).replace('.', ',') : 'Önce 15 dalgayı bitir' },
    { id: 'ortak', n: 'Ortak', i: 'hero', open: false, sub: () => 'Yakında' },
  ];
  let biome='zindan';
  try {biome=D.V2.map(localStorage.getItem('naraku.map'))} catch {}
  function selectMap(){
    $('ov').dataset.mode='map';
    $('ov').innerHTML=`<div class="modal"><h2>Harita seç</h2>
      ${Object.keys(D.V2.maps).map(id=>`<button class="tile atlas" data-act="mapset" data-id="${id}" aria-pressed="${biome===id}"><canvas width="155" height="46" aria-hidden="true"></canvas><span>${D.V2.maps[id].n}${biome===id?' · Seçili':''}</span></button>`).join('')}
      <button class="btn alt" data-act="closeov2" style="width:100%">Geri</button></div>`;
    $('ov').classList.remove('hide');
    for(const b of $('ov').querySelectorAll('.atlas')){
      const c=b.querySelector('canvas').getContext('2d');
      c.translate(-36,-75);ZEMIN8(23,b.dataset.id).ground(c,0,0,155,46,0);
    }
  }
  let mode = 'savas'; const kbSel = () => Math.max(1, Math.min(ST.kabus.sec || ST.kabus.acik, ST.kabus.acik));
  function viewHome() {
    const c = charById(ST.sel), L = ST.chars[c.id].lv;
    return `<div class="home ${mode === 'kabus' && ST.kabus.acik ? 'kb' : ''}">
      <div class="stagebox"><div class="fwrap">
        <div class="glow"></div><span class="mes l">${GI.svg('mesale')}</span><span class="mes r">${GI.svg('mesale')}</span><div class="heroframe">${cvCard(c.id, 0, 1, .4)}${petBtn('epet')}</div>
        <button class="tile arr l" data-act="prev" aria-label="Önceki karakter">‹</button><button class="tile arr r" data-act="next" aria-label="Sonraki karakter">›</button></div>
      <div class="hname"><span class="lo" style="font-size:30px">${c.n.toLocaleUpperCase('tr-TR')}</span>
        <span class="row" style="gap:6px;font-weight:900;font-size:14px;justify-content:center">${MENU8.img(IKON8.yildiz)}Güç ${fmt(power(c.id))} · Sv. ${L}${c.admin ? ' · GM' : c.hero ? ` · <span style="color:${RAR[c.rar].c}">${RAR[c.rar].n}</span>` : ''}</span></div></div>
      <div class="modes" role="group" aria-label="Oyun modu">${MODES.map(m => `<button class="tile mode ${m.id === mode ? 'on' : ''}" data-act="mode" data-id="${m.id}" aria-pressed="${m.id === mode}" title="${m.sub()}">${YG.img('mod_' + m.id)}<span><span class="lo">${m.n}</span></span></button>`).join('')}</div>
      <div class="mbilgi">${mode === 'kabus' && ST.kabus.acik ? `<div class="kbsec" role="group" aria-label="Kabus kademesi">${[1, 2, 3, 4, 5].map(k => `<button class="tile fb ${k === kbSel() ? 'on' : ''}" data-act="kabus" data-k="${k}" ${k > ST.kabus.acik ? 'disabled' : ''} aria-label="${D.KABUS[k].n}${k > ST.kabus.acik ? ', kilitli' : ''}" aria-pressed="${k === kbSel()}">${k}${ST.kabus.gecti.includes(k) ? ' ✓' : ''}</button>`).join('')}</div><p class="kbtxt">Kesintisiz · Rekor ${Game.clock(ST.kabus.records?.[kbSel()]||0)} · Can ×${String(D.KABUS[kbSel()].hp).replace('.', ',')}, hasarı ×${String(D.KABUS[kbSel()].dmg).replace('.', ',')}${ST.kabus.gecti.includes(kbSel()) ? '' : ` · İlk geçiş ${GEM}${D.KABUS[kbSel()].ilk}`}</p>` : `<p class="kbtxt">${mode === 'savas' ? (ST.stats.best ? MODES[0].sub() : '15 dalga, 5, 10 ve 15. dalgada boss') : MODES.find(m => m.id === mode).sub()}</p>`}</div>
      <div class="launch"><button class="tile mapbtn" data-act="maps" aria-label="Harita seç"><span>Harita</span><b>${D.V2.maps[biome].short}</b></button>
      <button class="tile playbtn" data-act="play" ${MODES.find(m => m.id === mode).open ? '' : 'disabled'}><span class="lo">${!MODES.find(m => m.id === mode).open ? (mode === 'kabus' ? 'KİLİTLİ' : 'YAKINDA') : ST.tut ? 'OYNA' : 'ÖĞRETİCİ'}</span></button></div>
      ${!ST.tut ? '<p class="sub" style="max-width:300px;text-align:center">İlk oyun öğreticidir. Bitince 4 parçalık başlangıç ekipmanı ve diğer sekmeler açılır.</p>' : ''}
      ${!Store.ok && window.claude?.use ? '<p class="sub" style="font-size:13px">Hesaba bağlanılamadı; ilerleme şimdilik bu cihazda.</p>' : ''}
    </div>`;
  }
  function viewMarket() {
    const m = ST.market, sc = charById(ST.sel);
    const desc = o => o.k === 'gift' ? (o.g ? GOLD + o.g + ' altın' : CARD + o.rc + ' ' + charById(o.char).n + ' kartı') : o.k === 'rc5' ? CARD + o.rc + ' ' + charById(o.char).n + ' kartı' : o.k === 'sel5' ? CARD + '5 ' + sc.n + ' kartı' : gearName({ r: o.gear, s: o.slot, d: o.des });
    const tabs = `<div class="qtabs" style="grid-template-columns:1fr 1fr">${[['teklif', 'Teklifler'], ['cekilis', 'Çekiliş']].map(([k, n]) => `<button class="tile ${mtab === k ? 'on' : ''}" data-act="mtab" data-m="${k}"><span class="lo">${n}</span></button>`).join('')}</div>`;
    if (mtab === 'cekilis') return tabs + viewGacha();
    const icon = o => o.k === 'gear' ? gearIcon({ r: o.gear, s: o.slot, d: o.des }) : `<div class="item" style="--rc:#c9a24a">${DI(o.k === 'gift' ? 'star' : 'hero')}</div>`;
    return tabs + `<p class="sub">Teklifler her gece yarısı yenilenir, her biri bir kez alınır.</p>
      <div class="offer">${m.o.map((o, i) => { const done = m.bought.includes(i); return `<div class="of ${done ? 'done' : ''}">${icon(o)}<b class="lo" style="font-size:14px">${o.t}</b><span style="font-size:13px">${desc(o)}</span>
        <button class="btn sm" data-act="buy" data-i="${i}" ${done || ST.gold < o.p ? 'disabled' : ''}>${done ? 'Alındı' : o.p ? GOLD + fmt(o.p) : 'Bedava'}</button></div>`; }).join('')}</div>
      <div class="card row" style="margin-top:12px"><div style="flex:1"><b class="lo" style="font-size:16px">Teklifleri yenile</b><div class="sub">${Hesap.gm ? 'Sınırsız yenileme' : 'Bugün ' + (3 - m.ref) + ' hak kaldı'}</div></div><button class="btn sm alt" data-act="refresh" ${(!Hesap.gm && m.ref >= 3) || ST.gems < 20 ? 'disabled' : ''}>${GEM}20</button></div>`;
  }
  function viewGacha() {
    const p = ST.pity;
    return `<div class="card"><h3 class="lo">Karakter çekilişi</h3><p class="sub">Sıradan %70 (3 kart) · Nadir %25 (8 kart) · Efsanevi %5 (25 kart). Kartların %65'i rastgele bir temel karaktere, %17,5'i sezonun yıldızına (${charById(starHero()).n}), %17,5'i diğer kahramanlara gider. Kilitli kahramanın kartları birikir.<br>Her 10 çekilişte en az 1 nadir; 40 çekilişte 1 efsanevi garanti (efsaneviye ${40 - p.cL} kaldı).</p>
        <div class="row" style="margin-top:8px"><button class="btn" data-act="cdraw" data-n="1" ${ST.gems < 100 ? 'disabled' : ''}>1 çek ${GEM}100</button><button class="btn pur" data-act="cdraw" data-n="10" ${ST.gems < 900 ? 'disabled' : ''}>10 çek ${GEM}900</button></div></div>
      <div class="card"><h3 class="lo">Ekipman sandığı</h3><p class="sub">Sıradan %70 · Nadir %24,5 · Epik %5 · Efsanevi %0,5.<br>Her 10 sandıkta en az 1 nadir; 50 sandıkta 1 epik garanti (epiğe ${50 - p.gE} kaldı).</p>
        <div class="row" style="margin-top:8px"><button class="btn" data-act="gdraw" data-n="1" ${ST.gold < 300 ? 'disabled' : ''}>1 aç ${GOLD}300</button><button class="btn org" data-act="gdraw" data-n="10" ${ST.gold < 2700 ? 'disabled' : ''}>10 aç ${GOLD}2.700</button></div></div>`;
  }
  // görev alt sekmelerindeki bekleyen ödül sayıları
  function qBadges() {
    const d = ST.daily, w = ST.weekly, o = { gunluk: 0, haftalik: 0, kadim: 0, pass: 0, giris: 0 };
    for (const id of d.qs || []) { const q = DAILY_POOL.find(x => x.id === id); if (qProg(q, d.prog || {}) >= q.n && !d.got.includes(id)) o.gunluk++; }
    if ((d.got || []).length === 4 && !d.bonus) o.gunluk++;
    for (const q of WEEKLY) if (qProg(q, w.prog || {}) >= q.n && !w.got.includes(q.id)) o.haftalik++;
    if (w.got.length === 5 && !w.bonus) o.haftalik++;
    for (const a of ANCIENT) if (ancReady(a) >= 0) o.kadim++;
    const tier = Math.min(30, Math.floor(ST.bp.pts / 500));
    for (let t = 1; t <= tier; t++) { if (!ST.bp.gf.includes(t)) o.pass++; if (ST.bp.prem && !ST.bp.gp.includes(t)) o.pass++; }
    if (ST.login.last !== dkey()) o.giris = 1;
    return o;
  }
  const CHEST = GI.svg('gacha', 'chest');
  const tag = (t, k) => `<span class="tg ${k || ''}">${t}</span>`;
  function qcard(title, v, n, done, ready, act, id, tags) {
    const full = v >= n;
    return `<div class="qc"><div class="qt"><b>${title}</b><div class="qbar"><i style="width:${Math.min(100, v / n * 100)}%;background:${full ? '#b3262d' : '#3fa0ff'}"></i><span>${fmt(Math.min(v, n))}/${fmt(n)}</span></div><div class="row" style="gap:6px;flex-wrap:wrap">${tags}</div></div>
      ${done ? '<span class="tile qb gray"><span class="lo" style="font-size:13px">Alındı ✓</span></span>' : ready ? `<button class="tile qb" data-act="${act}" data-id="${id}"><span class="lo" style="font-size:15px">Al</span></button>` : '<span class="tile qb gray"><span class="lo" style="font-size:13px">Devam</span></span>'}</div>`;
  }
  function bonusBox(title, sub, have, need, done, act) {
    return `<div class="card bonus"><div style="flex:1;display:flex;flex-direction:column;gap:6px"><span class="lo" style="font-size:16px">${title}</span><span class="sub" style="font-size:12px">${sub}</span><div class="qbar dark"><i style="width:${have / need * 100}%;background:#b3262d"></i></div></div>
      ${have >= need && !done ? `<button class="tile chestbtn" data-act="${act}" aria-label="Bonusu al">${CHEST}</button>` : `<div style="${done ? 'opacity:.4' : ''}">${CHEST}</div>`}</div>`;
  }
  function viewQuests() {
    const d = ST.daily, w = ST.weekly, b = ST.bp, B = qBadges();
    const sub = [['gunluk', 'Günlük'], ['haftalik', 'Haftalık'], ['kadim', 'Kadim'], ['pass', 'Pass'], ['giris', 'Giriş']];
    let h = `<div class="qtabs">${sub.map(([id, n]) => `<button class="tile ${qtab === id ? 'on' : ''}" data-q="${id}"><span class="lo">${n}</span>${B[id] ? `<span class="bd">${B[id]}</span>` : ''}</button>`).join('')}</div>`;
    if (qtab === 'gunluk') {
      const now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0); const mins = Math.round((mid - now) / 6e4);
      h += bonusBox('Günlük bonus', `4 görevden ${d.got.length} tanesi bitti · yenilenmesine ${Math.floor(mins / 60)} sa ${mins % 60} dk · 20 elmas, 5 ${charById(ST.sel).n} kartı, 100 puan`, d.got.length, 4, d.bonus, 'dbonus');
      h += d.qs.map(id => { const q = DAILY_POOL.find(x => x.id === id), v = qProg(q, d.prog), got = d.got.includes(id); return qcard(q.t, v, q.n, got, v >= q.n, 'dq', id, tag('150 altın') + tag('+100 pass', 'p')); }).join('');
    } else if (qtab === 'haftalik') {
      h += bonusBox('Haftalık bonus', `5 görevden ${w.got.length} tanesi bitti · her pazartesi yenilenir · 1 nadir ekipman`, w.got.length, 5, w.bonus, 'wbonus');
      h += WEEKLY.map(q => { const v = qProg(q, w.prog), got = w.got.includes(q.id); return qcard(q.t, v, q.n, got, v >= q.n, 'wq', q.id, tag('400 altın') + tag('20 elmas') + tag('+300 pass', 'p')); }).join('');
    } else if (qtab === 'kadim') {
      h += `<p class="sub">Hiç yenilenmez, kademelidir.</p>` + ANCIENT.filter(a=>!a.k.startsWith('win_')||D.V2.defs[a.k.slice(4)]||ancReady(a)>=0).map(a => { const got = ST.anc[a.id] || 0, fin = got >= a.tiers.length, tgt = a.tiers[Math.min(got, a.tiers.length - 1)], v = fin ? tgt : Math.min(tgt, ancVal(a));
        return qcard(a.t + (a.tiers.length > 1 ? ' (' + fmt(tgt) + ')' : ''), v, tgt, fin, ancReady(a) >= 0, 'aq', a.id, fin ? tag('Tamamlandı') : tag(a.e[got] + ' elmas') + (a.cards ? tag(Object.values(a.cards)[0] + ' kart') : '') + tag('kademe ' + (got + 1) + '/' + a.tiers.length, 'p')); }).join('');
    } else if (qtab === 'pass') {
      const tier = Math.min(30, Math.floor(b.pts / 500)), left = 30 - daysBetween(BP_SEASON0, dkey()) % 30;
      const rtxt = o => [o.g && GOLD + o.g, o.e && GEM + o.e, o.wc && CARD + o.wc, o.star && '★' + o.star + ' ' + charById(starHero()).n].filter(Boolean).join(' ');
      h += `<div class="card"><div class="row"><div style="flex:1"><b class="lo" style="font-size:18px">Sezon ${b.s + 1}</b> <span class="sub">· ${left} gün kaldı</span><div class="sub">Kademe ${tier}/30 · ${fmt(b.pts)} puan (puan yalnızca görevlerden)</div><div class="qbar dark" style="margin-top:6px"><i style="width:${tier >= 30 ? 100 : (b.pts % 500) / 5}%;background:${tier >= 30 ? '#b3262d' : '#7a6a50'}"></i></div></div></div>
        ${b.prem ? '<p class="sub">Elmas yolu açık.</p>' : `<button class="btn pur" data-act="prem" style="width:100%;margin-top:10px" ${ST.gems < 500 ? 'disabled' : ''}>Elmas yolunu aç · ${GEM}500</button>`}
        <button class="btn" data-act="bpall" style="width:100%;margin-top:8px">Hazır ödüllerin hepsini al</button></div>
        <div class="card row" style="margin-top:0"><div class="tile ptile" style="--rb:${rcol(charById(starHero()))[0]};width:60px;height:74px">${cvCard(starHero())}</div><div style="flex:1"><b class="lo" style="font-size:16px">Sezonun yıldızı: <span style="color:${charById(starHero()).lc}">${charById(starHero()).n}</span></b><div class="sub">12. ve 22. kademede 5'er, 30. kademede 30 kart (elmas yolunda +20).</div></div></div>
        <div class="tier sub"><span></span><span>Ücretsiz</span><span>Elmas yolu</span></div>`;
      for (let t = 1; t <= 30; t++) {
        const f = bpF(t), pr = bpPrem(t), gf = b.gf.includes(t), gp = b.gp.includes(t), ok = t <= tier;
        h += `<div class="tier"><span class="n lo">${t}</span><button class="rw ${gf ? 'got' : ok ? 'ok' : 'lock'}" data-act="bpf" data-t="${t}" ${gf || !ok ? 'disabled' : ''}>${rtxt(f)}${t === 30 ? ' + epik + ★30 ' + charById(starHero()).n : ''}<span>${gf ? '✓' : ''}</span></button><button class="rw ${gp ? 'got' : ok && b.prem ? 'ok' : 'lock'}" data-act="bpp" data-t="${t}" ${gp || !ok || !b.prem ? 'disabled' : ''}>${rtxt(pr)}${t === 30 ? ' + efsanevi + ★20 ' + charById(starHero()).n : ''}<span>${gp ? '✓' : ''}</span></button></div>`;
      }
      h += `<p class="sub">30. kademeden sonra her 500 puan kendiliğinden 100 altın verir.</p>`;
    } else {
      const i = ST.login.n % 7, today = ST.login.last === dkey();
      h += `<div class="card"><h3 class="lo">Giriş ödülü</h3><div class="lg">${LOGIN.map((l, j) => `<div class="${j === (today ? (i + 6) % 7 : i) ? 'today' : ''}"><b>${j + 1}. gün</b><br>${l.t}</div>`).join('')}</div>${today ? '<p class="sub">Bugünkü ödül alındı. Yarın tekrar gel.</p>' : '<button class="btn" data-act="login">Bugünkünü al</button>'}</div>`;
    }
    return h;
  }
  // karakter kartı durumu
  const canUp = id => { const c = charById(id), s = ST.chars[id]; return s.lv < 1 ? s.cards >= c.unlock : s.lv < 20 && s.cards >= LV_CARDS[s.lv] && ST.gold >= LV_GOLD[s.lv]; };
  let listScroll = 0;
  function viewChar() {
    if (!D.V2.active().some(c=>c.id===charView)) charView=null;
    if (csub === 'gear') return viewGear();
    if (csub === 'tree') return AM.view();
    if (csub === 'skills') return YS.view();
    const id = charView || ST.sel, c = charById(id), st = ST.chars[id], L = st.lv, locked = L < 1;
    const list = D.V2.active().filter(x => cfilt === 'tum' || (cfilt === 'acik') === (ST.chars[x.id].lv >= 1));
    const cardT = x => { const s = ST.chars[x.id], lk = s.lv < 1, [a, b2] = rcol(x), need = lk ? x.unlock : s.lv >= 20 ? 0 : LV_CARDS[s.lv], v = need ? Math.min(s.cards, need) : 1, full = need ? s.cards >= need : true;
      return `<button class="tile cc ${x.id === charView ? 'sel' : ''}" data-cv="${x.id}" aria-expanded="${x.id === charView}" style="--rb:${rcol(x)[0]}" aria-label="${x.n}">
        ${cvCard(x.id, 1)}<span class="tl" ${lk ? `style="color:${rcol(x)[0] === '#5d7a96' ? '#9fb3c4' : RAR[x.rar].c}"` : ''}>${lk ? RAR[x.rar].n : 'Sv. ' + s.lv}</span>
        ${canUp(x.id) ? `<span class="up" aria-label="${lk ? 'Açılabilir' : 'Yükseltilebilir'}">${MENU8.img(IKON8.ok)}</span>` : lk ? lockBadge : ''}
        <span class="cb"><i style="width:${v / (need || 1) * 100}%;background:${full ? '#b3262d' : '#7a6a50'}"></i><span>${need ? fmt(s.cards) + '/' + need + '' : 'MAKS'}</span></span>
        <span class="cn lo${x.n.length >= 8 ? ' long-name' : ''}">${x.n}</span></button>`; };
    const slotT = sl => { const it = ST.inv.find(x => x.u === ST.eq[sl.id]); return `<span class="tile slot" style="border-color:${it ? RAR[it.r].c : '#3a343a'}" title="${sl.n}${it ? '' : ' boş'}">${it ? GI.gear(it.s, it.d || 0, it.r) : '+'}</span>`; };
    const [a, b2] = rcol(c), needC = LV_CARDS[L], needG = LV_GOLD[L];
    const upBtn = locked ? `<button class="tile pb green" data-act="unlock" data-id="${id}" ${st.cards < c.unlock ? 'disabled' : ''}><span class="lo">Kilidi aç ${Math.min(st.cards, c.unlock)}/${c.unlock}</span></button>`
      : L >= 20 ? `<span class="tile pb gray"><span class="lo">En yüksek</span></span>` : `<button class="tile pb green" data-act="lvup" data-id="${id}" ${st.cards < needC || ST.gold < needG ? 'disabled' : ''}><span class="lo">Yükselt · ${fmt(needG)}</span></button>`;
    return `<div class="chead"><span class="lo" style="font-size:22px">KARAKTERLER</span><div class="row" style="gap:6px">${[['tum', 'Tümü'], ['acik', 'Açık'], ['kilit', 'Kilitli']].map(([k, n]) => `<button class="tile fb ${cfilt === k ? 'on' : ''}" data-act="filt" data-f="${k}">${n}</button>`).join('')}</div></div>
      <div class="cgrid">${list.map(cardT).join('') || '<p class="sub">Burada karakter yok.</p>'}</div>
      ${charView ? `<div class="cpanel"><button class="panel-close" data-act="closechar" aria-label="Karakter ayrıntılarını kapat">×</button><button class="tile ptile" data-act="info" style="--rb:${rcol(c)[0]}" aria-label="${c.n} bilgileri">${cvCard(id)}<span class="ib">i</span></button>
        <div style="flex:1;display:flex;flex-direction:column;gap:6px;min-width:0">
          <div class="row" style="justify-content:space-between"><span class="lo" style="font-size:20px">${c.n.toLocaleUpperCase('tr-TR')}</span><span class="sub" style="font-size:12px">${locked ? 'Kilitli' : 'Güç ' + fmt(power(id))}</span></div>
          <div class="row" style="gap:6px">${SLOTS.map(slotT).join('')}${OU.mini(id)}${petBtn('slot pslot')}</div>
          <div class="row uclu"><button class="tile pb blue" data-act="gear"><span class="lo">Ekipman</span></button><button class="tile pb blue" data-act="skills"><span class="lo">Yetenekler</span></button>${AM.has(id) ? `<button class="tile pb blue" data-act="tree"><span class="lo">Ağaç</span>${AM.free(id) > 0 ? `<span class="nb" aria-label="boş puan">${AM.free(id)}</span>` : ''}</button>` : ''}</div>
          <div class="row">${upBtn}</div>
        </div></div>` : ''}`;
  }
  // karakter bilgisi penceresi
  function infoModal(id) {
    const c = charById(id), st = ST.chars[id], L = st.lv, locked = L < 1, g = gearBonus(id), m = 1 + .05 * (Math.max(1, L) - 1), T = treeSt(id);
    const needC = LV_CARDS[L], needG = LV_GOLD[L];
    let h = `<div class="modal" style="max-height:88dvh;overflow:auto;text-align:left"><div class="row"><div class="tile ptile" style="--rb:${rcol(c)[0]}">${cvCard(id)}</div><div style="flex:1">
      <h2 class="lo" style="margin:0;font-size:24px">${c.n.toLocaleUpperCase('tr-TR')}</h2>${c.hero ? `<div style="font-size:13px;color:${RAR[c.rar].c};font-weight:900">${RAR[c.rar].n} kahraman</div>` : ''}<div class="sub">${c.d}</div></div></div>
      <div class="stat" style="margin-top:8px"><span>Seviye</span><b>${locked ? 'Kilitli' : L + ' / 20'}</b><span>Can</span><b>${fmt(c.hp * m * (1 + T.can) * (1 + g.can))}</b><span>Hasar</span><b>${fmt(c.dmg * m * (1 + T.hasar) * (1 + g.hasar))}</b><span>Güç</span><b>${locked ? '-' : fmt(power(id))}</b></div>`;
    if (locked) h += `<p class="sub">Kilidi açmak için ${c.unlock} kart. Kartlar karakter çekilişinden ve battle pass yıldız ödülünden gelir. Kart ${fmt(st.cards)} / ${c.unlock}</p>`;
    else if (L < 20) h += `<div class="sub" style="margin-top:8px">Kart ${fmt(st.cards)} / ${needC} · ${GOLD}${fmt(needG)}</div><div class="qbar dark"><i style="width:${Math.min(100, st.cards / needC * 100)}%;background:${st.cards >= needC ? '#b3262d' : '#7a6a50'}"></i></div>
      ${ST.wild && st.cards < needC ? `<button class="btn alt sm" data-act="wild" data-id="${id}" style="margin-top:8px">${CARD} ${Math.min(ST.wild, needC - st.cards)} seçmeli kart kullan (${ST.wild} var)</button>` : ''}`;
    else h += '<p><b>En yüksek seviye.</b> Altın görünüm açık.</p>';
    h += `${c.pas ? `<div class="feat"><b>Özellik · ${c.pas[0]}:</b> ${c.pas[1]}</div>` : ''}
      <div style="margin-top:8px">${[[5, c.f5], [10, F10], [15, c.f15], [20, ['Altın görünüm', 'Karakter altın bir figüre dönüşür.']]].map(([n, f]) => `<div class="feat ${L < n ? 'off' : ''}"><b>Sv ${n} · ${f[0]}:</b> ${f[1]}</div>`).join('')}</div>
      <div class="sub" style="margin-top:6px">Her seviye: can ve hasar +%5, hız +%1 ve 5 yetenek puanı.</div>
      <button class="btn alt" data-act="skills" data-id="${id}" style="width:100%;margin-top:14px">Yeteneklerine bak</button>
      <button class="btn" data-act="closeov2" style="width:100%;margin-top:12px">Tamam</button></div>`;
    $('ov').innerHTML = h; $('ov').classList.remove('hide'); drawFigs();
  }
  function viewGear() {
    let h = `<div class="chead"><button class="tile fb" data-act="back" aria-label="Geri" style="font-size:20px;padding:0 14px">‹</button><span class="lo bas8" style="flex:1">EKİPMAN</span></div>${OU.slot()}
      <div class="card"><p class="sub">Ekipman hesaba aittir: hangi karakteri oynarsan onda. Aynı 3 parça (aynı tür ve nadirlik) birleşince bir üst nadirlik çıkar.</p>
      <div class="slots">${SLOTS.map(sl => { const it = ST.inv.find(x => x.u === ST.eq[sl.id]); return `<div>${it ? gearIcon(it) : `<div class="item bos" style="--rc:#3a343a">${DI(sl.id)}</div>`}<span>${sl.n}</span><span style="font-size:11px">${it ? gearTxt(it) : 'boş'}</span></div>`; }).join('')}</div>` + setPanel();
    const groups = {}; for (const it of ST.inv) { const k = it.s + ':' + it.d + ':' + it.r; (groups[k] = groups[k] || []).push(it); }
    const merges = Object.values(groups).filter(a => a.length >= 3 && a[0].r < 3);
    const mp = a => mergePlan(a[0].s, a[0].d, a[0].r);
    if (merges.length) h += merges.map(a => `<div class="row" style="margin:6px 0">${gearIcon({ ...a[0], p: 0 }, `<b>×${a.length}</b>`)}<div style="flex:1;font-size:14px">3 ${gearName({ ...a[0], p: 0 })} → <span style="color:${RAR[a[0].r + 1].c}">${RAR[a[0].r + 1].n}${mp(a).q ? ' +' + mp(a).q : ''}</span>${mp(a).back ? `<div class="sub" style="font-size:12px">${GOLD}${fmt(mp(a).back)} iade</div>` : ''}</div><button class="btn sm" data-act="merge" data-k="${a[0].s}:${a[0].d}:${a[0].r}" ${ST.gold < MERGE_COST[a[0].r] ? 'disabled' : ''}>${GOLD}${fmt(MERGE_COST[a[0].r])}</button></div>`).join('');
    const inv = ST.inv.slice().sort((a, b) => b.r - a.r || a.s - b.s || plus(b) - plus(a) || a.d - b.d);
    h += `<p class="sub" style="margin:10px 0 6px">Çanta (${inv.length}) · kullanmak ya da satmak için dokun</p><div class="inv">${inv.map(it => `<button data-act="item" data-u="${it.u}" class="${isWorn(it) ? 'eq' : ''}">${gearIcon(it, isBetter(it) ? UPSVG : '')}<span>${SLOTS[it.s].designs[it.d]}</span></button>`).join('') || '<span class="sub">Boş</span>'}</div></div>` + OU.bag();
    return h;
  }
  function itemModal(it, sure, note = '') {
    const w = worn(it.s), on = isWorn(it), better = isBetter(it), d = Math.round((gearVal(it) - (w ? gearVal(w) : 0)) * 1000) / 10, D1 = pct(Math.abs(d) / 100), p = plus(it), cost = plusCost(it);
    $('ov').innerHTML = `<div class="modal"><div class="row" style="text-align:left">${gearIcon(it, better ? UPSVG : '')}<div style="flex:1"><b style="font-size:18px">${gearName(it)}</b><div>${gearTxt(it)}</div></div></div>
      <p class="sub" style="text-align:left">${on ? 'Bu parça takılı. Satmak için önce yerine başka bir parça tak.' : (w ? 'Takılı: ' + gearName(w) + ' · ' + gearTxt(w) : SLOTS[it.s].n + ' yuvası boş') + `<br><b style="color:${d > 0 ? '#4be36a' : d < 0 ? '#e06a5a' : '#e8dcc4'}">${d > 0 ? (w ? 'Takılıdan ' + D1 + ' puan güçlü' : 'Boş yuvaya +%' + D1) : d < 0 ? 'Takılıdan ' + D1 + ' puan zayıf' : 'Takılıyla aynı güçte'}</b>`}</p>${setDiff(it)}
      ${sure ? '<p style="margin:0 0 10px"><b>Bu değerli bir parça' + (p ? ' (+' + p + ')' : '') + '. Satış geri alınamaz, emin misin?</b></p>' : ''}
      ${note}
      ${sure ? '' : p >= 9 ? '<p class="sub" style="margin:0 0 10px">En yüksek seviye: +9</p>' : `<button class="btn alt" data-act="plus" data-u="${it.u}" style="width:100%;border-color:#c9a24a;margin-bottom:4px" ${ST.gold < cost ? 'disabled' : ''}>+${p + 1} yükselt · ${GOLD}${fmt(cost)} · %${PLUS_P[p]}</button>
        <p class="sub" style="margin:0 0 12px;font-size:12px">${ST.gold < cost ? 'Altın yetmiyor. ' : ''}Başarırsa ${gearTxt({ ...it, p: p + 1 })}. Olmazsa yalnızca altın gider.</p>`}
      ${on ? '' : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px"><button class="btn alt" data-act="sell" data-u="${it.u}" ${sure ? 'data-sure="1"' : ''}>${sure ? 'Evet, sat' : 'Sat'} ${GOLD}${fmt(sellPrice(it))}</button><button class="btn" data-act="equip" data-u="${it.u}">Kullan</button></div>`}
      <button class="btn alt" data-act="closeov2" style="width:100%">Kapat</button></div>`;
    $('ov').classList.remove('hide');
  }
  function settingsModal() {
    $('ov').innerHTML = `<div class="modal"><h2 class="lo">AYARLAR</h2>
      <button class="btn alt" style="width:100%" data-act="fps" aria-pressed="${Game.showFPS}">FPS göstergesi · ${Game.showFPS?'Açık':'Kapalı'}</button>
      <button class="btn alt fulltext" data-fullscreen aria-pressed="${window.NarakuFullscreen?.active||false}" style="width:100%">${window.NarakuFullscreen?.active?'Tam ekrandan çık':'Tam ekran'}</button>
      <button class="btn" data-act="yama" style="width:100%">Yama notları · ${SURUM}</button>
      <button class="btn alt" data-act="oturum"  style="width:100%">${Hesap.gm ? 'GM modundan çık' : Hesap.signedIn ? 'Çıkış yap' : 'Hesaba giriş yap'}</button><p class="sub" style="text-align:left">${Store.ok ? 'İlerlemen hesabına kaydediliyor; başka cihazda aynı hesapla devam edebilirsin.' : 'İlerleme şimdilik bu cihazda kayıtlı.'}</p>
      <p class="sub" style="text-align:left">WASD veya oklarla hareket et ve kartlar arasında gezin. Enter veya Boşluk ile onayla. Savaşta aynı tuşlarla duraklat.</p>
      ${Hesap.gm ? '<p class="sub">GM · Sınırsız altın ve elmas. Test kaydı aktarılamaz.</p>' : `
      <p class="sub" style="text-align:left">Kaydını metin olarak kopyalayıp başka bir cihazda ya da oyunun öbür adresinde yükleyebilirsin.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px"><button class="btn alt" data-act="kkopya">Kaydı kopyala</button><button class="btn alt" data-act="kyukle">Kaydı yükle</button></div>
      ${!window.claude?.use && /iPhone|iPad/.test(navigator.userAgent) ? '<p class="sub" style="text-align:left">Safari, bir hafta açılmayan oyunun kaydını silebilir. Oyunu ana ekrana eklersen silinmez. Orada kayıt baştan başlar, bu yüzden önce kaydını kopyala.</p>' : ''}
      `}
      <button class="btn" data-act="closeov2" style="width:100%">Tamam</button>
      <p class="kunye">Sürüm ${SURUM}</p>
      <p class="kunye">İkonlar: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, değiştirilerek kullanıldı. Çizerler: Lorc, Delapouite, Skoll, sbed, DarkZaitzev, Carl Olsen, Willdabeast, Quoting, Zeromancer, PriorBlue, Cathelineau, Caro Asercion, Faithtoken.</p></div>`;
    $('ov').classList.remove('hide');
  }

  // ---------- kaydı taşıma ----------
  const kutu = (id, ek) => `<textarea id="${id}" class="kkutu" rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" ${ek}></textarea>`;
  async function kayitKopya() {
    Store.save(true); const kod = KAYIT.yaz(ST);
    $('ov').innerHTML = `<div class="modal"><h2 class="lo">KAYDI KOPYALA</h2><p class="sub" id="kdurum" style="text-align:left">Kopyalanıyor…</p>${kutu('kkod', 'readonly aria-label="Kayıt metni"')}
      <p class="sub" style="text-align:left">Öbür cihazda Ayarlar, Kaydı yükle bölümüne yapıştır. Yarım kalan savaş taşınmaz.</p><button class="btn" data-act="settings" style="width:100%">Tamam</button></div>`;
    const t = $('kkod'); t.value = kod; let ok = false; try { await navigator.clipboard.writeText(kod); ok = true; } catch { t.focus(); t.select(); try { ok = document.execCommand('copy'); } catch { } }
    if ($('kdurum')) $('kdurum').textContent = ok ? 'Kayıt metni kopyalandı.' : 'Kendiliğinden kopyalanamadı. Kutuya dokun, tümünü seçip kopyala.';
  }
  let gelen = null;
  const kayitOzet = s => `${Object.values(s.chars).filter(c => c.lv >= 1).length} karakter açık, ${GOLD}${fmt(s.gold || 0)}, ${GEM}${fmt(s.gems || 0)}${s.t ? ', ' + new Date(s.t).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : ''}`;
  function kayitYukle(hata = '', metin = '') {
    gelen = null; $('ov').innerHTML = `<div class="modal"><h2 class="lo">KAYDI YÜKLE</h2><p class="sub" style="text-align:left">Kopyaladığın kayıt metnini kutuya yapıştır.</p>${kutu('kkod', 'aria-label="Kayıt metni" placeholder="ZD1…"')}
      ${hata ? `<p role="alert" style="text-align:left;color:#ff8a6a">${hata}</p>` : ''}<button class="btn" data-act="kbak" style="width:100%;margin-bottom:10px">Devam</button><button class="btn alt" data-act="settings" style="width:100%">Vazgeç</button></div>`;
    $('kkod').value = metin; $('ov').classList.remove('hide');
  }
  function kayitBak() {
    const m = $('kkod').value, r = KAYIT.oku(m, fresh()); if (r.hata) return kayitYukle(r.hata, m);
    gelen = r.st; $('ov').innerHTML = `<div class="modal"><h2 class="lo">EMİN MİSİN?</h2><p style="text-align:left"><b>Yüklenecek kayıt:</b><br>${kayitOzet({ ...fresh(), ...gelen })}</p><p style="text-align:left"><b>Şu anki kaydın:</b><br>${kayitOzet(ST)}</p>
      <p style="text-align:left"><b>Şu anki kaydının üzerine yazılır. Bu geri alınamaz.</b></p><button class="btn alt" data-act="kyaz" style="width:100%;margin-bottom:10px">Evet, üzerine yaz</button><button class="btn" data-act="settings" style="width:100%">Vazgeç</button></div>`;
  }
  function kayitYaz() {
    if (!gelen) return; const eski = ST, yeni = gelen; gelen = null;
    try { Store.yerles(yeni); charView = null; csub = null; tab = 'savas'; PU.reset(); render(); }
    catch { ST = eski; charView = null; csub = null; render(); return kayitYukle('Bu kayıt açılamadı. Eski kaydın duruyor.'); }
    dropRun(); Store.save(true); $('ov').classList.add('hide'); toast('Kayıt yüklendi'); loginPopup() || AM.intro();
  }

  // ---------- oyun akışı ----------
  // Savaş her saniye cihaza yazılır; sayfa yenilenirse ya da kapanırsa aynı dalgadan devam edilir
  const runKey = () => Hesap.key('zd_savas');
  const keepRun = () => { try { const d = Game.dump(); if (d) localStorage.setItem(runKey(), JSON.stringify({ d, t: Date.now(), kabus: Game.state.kabus })); } catch { } };
  const dropRun = () => { try { localStorage.removeItem(runKey()); } catch { } };
  function halfRun() {
    let r = null; try { r = JSON.parse(localStorage.getItem(runKey()) || 'null'); } catch { }
    if (!r) return false; const c = charById(r.d.charId);
    if (Date.now() - r.t > 12 * 36e5 || !c || !isOpen(c.id)) { if(c&&!D.V2.defs[c.id])try{localStorage.setItem(runKey()+':v1-archive',JSON.stringify(r));}catch{} dropRun(); return false; }
    ST.sel = c.id; play(r);
    $('ov').dataset.mode = 'pause'; $('ov').innerHTML = `<div class="modal"><h2>Savaş yarım kaldı</h2><p class="mute">${c.n} · ${r.kabus?'Kabus · '+Game.clock(r.d.elapsed??r.d.wave*30):(r.d.wave+1)+'. dalganın başından sürer.'} Yeteneklerin duruyor.</p><button class="btn" data-act="resume" style="width:100%">Devam et</button><button class="btn alt" data-act="quit" style="width:100%;margin-top:8px">Oyunu bitir (kazandıkların alınır)</button></div>`;
    $('ov').classList.remove('hide'); return true;
  }
  function play(run) {
    if(!isOpen(ST.sel))return;
    $('menu').classList.add('hide'); $('stage').classList.remove('hide');
    YG.hazirla([...SKILLS[ST.sel], ...SKILLS.ortak].map(s => s.id).concat(D.FUSIONS[ST.sel]?.icon || [], 'iksir', 'altin50'));
    const L = ST.chars[ST.sel].lv;
    OU.start(run?.d); Game.start({ biome, devam: run?.d, tree: ST.chars[ST.sel].tree, charId: ST.sel, charLv: L, gold20: L >= 20, gear: gearBonus(ST.sel), oz: OZEL.worn(ST.oz, ST.sel), tutorial: !ST.tut, kabus: run ? run.kabus : mode === 'kabus' && ST.tut ? kbSel() : 0, pet: { id: ST.pets.sel, lv: PU.level(ST.pets.sel), gold: 100 - (ST.pets.tuk[0] === dkey() ? ST.pets.tuk[1] : 0) } });
  }
  function levelUp(cards, plv, title) {
    const ch = charById(ST.sel);
    const sm = Game.state.skMap, OK_ = MENU8.img(IKON8.yukari);
    const kart = (i, cls, id, kose, h3, ic) => `<button class="pick ${cls}" data-pick="${i}"><span class="res">${YG.img(id)}</span><span class="yaz"><h3>${h3}</h3>${ic}</span>${kose}</button>`;
    $('ov').innerHTML = `<h1>${title || 'Level ' + plv + '!'}</h1><p class="mute">Bir yetenek seç</p><div class="picks">${cards.map((cd, i) => {
      if(cd.swap)return kart(i,'',cd.sk.id,'<span class="kose yeni">Değiştir</span>',cd.sk.n,'<p>'+cd.swap.n+' Sv '+Game.state.p.sk[cd.swap.id]+' gider. '+cd.sk.n+' Sv '+cd.lv+' gelir.</p>');
      if (cd.fusion) { const f = cd.fusion; return kart(i, 'fus', f.icon||f.id, '<span class="kose bir">Birleşim</span>', f.n, `<p>${f.d}</p><span class="es">${YG.img(f.a)}+${YG.img(f.b)}</span>`); }
      if (cd.special) { const p = cd.special === 'potion'; return kart(i, '', p ? 'iksir' : 'altin50', '', p ? 'Can iksiri' : '50 altın', `<p>${p ? 'Canın %30\'u dolar.' : 'Oyun sonunda eklenir.'}</p>`); }
      const s = cd.sk, old = Game.state.p.sk[s.id] || 0, m = cd.lv === (Game.state.tree.key.usta === s.id ? 4 : 5), F = YOLLAR.paths[ch.id]?.find(f=>f.a===s.id||f.b===s.id)||D.FUSIONS[ch.id], mate = !Game.state.fuse?.on && F && (s.id === F.a ? F.b : s.id === F.b ? F.a : null);
      const kose = m ? '<span class="kose ust">Ustalık</span>' : old ? `<span class="kose yuk" aria-label="Geliştirme, seviye ${cd.lv}">${OK_}Sv ${cd.lv}</span>` : '<span class="kose yeni">Yeni</span>';
      const ic = (m ? `<p>${s.m}</p>` : `<p>${s.d}</p>`) + (old ? `<span class="deg">${s.v[old - 1]} <span aria-hidden="true">›</span> <b>${s.v[cd.lv - 1]}</b></span>` : '')
        + (mate ? `<span class="es">${YG.img(mate)}<span>${sm[mate].n} ile birleşir</span></span>` : '')
        + (old ? `<span class="cent" aria-hidden="true">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= old ? 'v' : n <= cd.lv ? 's' : ''}"></i>`).join('')}</span>` : '');
      return kart(i, m ? 'm' : old ? '' : 'yeni', s.id, kose, s.n, ic);
    }).join('')}</div>`;
    $('ov').classList.remove('hide'); $('ov').dataset.mode = 'cards'; $('ov').scrollTop = 0;
    const ready = performance.now() + 400;
    const take = i => { if (performance.now() < ready || $('ov').dataset.mode !== 'cards' || !cards[i]) return;
      SECIM8.choose($('ov').querySelector('[data-pick="' + i + '"]'), () => {
        $('ov').dataset.mode = ''; $('ov').classList.add('hide'); Game.choose(cards[i]);
      });
    };
    pickKey = n => take(n - 1);
    $('ov').querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => take(+b.dataset.pick)));
  }
  // dalga arası olaylar: sandık, tüccar, sunak
  function eventModal(ev, msg = '') {
    const T = { sandik: 'Kapağın altından mor bir ışık sızıyor.', tuccar: 'Bu oyunda kazandığın altınla alışveriş yap.', sunak: 'Bir şey ver, bir şey al.' };
    $('ov').dataset.mode = 'event';
    $('ov').innerHTML = `<div class="modal olay"><canvas id="olayCv" width="80" height="58" aria-hidden="true"></canvas><h2 class="lo">${ev.n}</h2><p class="sub">${ev.gezgin ? 'Bir mal seç. Altının:' : T[ev.id]}${ev.id === 'tuccar' ? ` <b style="color:#ffe3a0">${GOLD}${Hesap.gm ? '∞' : fmt(ev.kese)}</b>` : ''}</p>${msg ? `<p class="pok" role="status">${msg}</p>` : ''}
      ${ev.sec.map((x, i) => `<button class="osec" data-o="${i}" ${x.kilit ? 'disabled' : ''}><span class="on"><b>${x.n}</b>${x.fiyat ? `<span>${GOLD}${fmt(x.fiyat)}</span>` : ''}</span>${x.bedel ? `<span class="obed">${x.bedel}</span>` : ''}${x.odul ? `<span class="oodl">${x.odul}</span>` : ''}${x.kilit ? `<span class="okl">${x.kilit}</span>` : ''}</button>`).join('')}
      <button class="btn alt" data-o="-1" style="width:100%">${ev.id === 'tuccar' && ev.sec.some(x => x.alindi) ? 'Devam et' : 'Geç'}</button></div>`;
    $('ov').classList.remove('hide'); const cv = $('olayCv'), c = cv.getContext('2d', { willReadFrequently: true }), t0 = performance.now(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    (function draw(n) { if (!cv.isConnected || $('ov').dataset.mode !== 'event') return; c.setTransform(.5, 0, 0, .5, 0, 0); c.clearRect(0, 0, 160, 116); if (window.NESNE8?.olay) NESNE8.olay(c, ev.id, 80, 106, (n - t0) / 1000, 0); else { ELITC.nesne(c, ev.id, 80, 104, (n - t0) / 1000); MENU8.pikselle(c); } if (!still) requestAnimationFrame(draw); })(t0);
    const ready = t0 + (msg ? 0 : 400);
    $('ov').querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.o; if (performance.now() < ready || $('ov').dataset.mode !== 'event') return;
      SECIM8.choose(b, () => {
        if (ev.id === 'tuccar' && i >= 0) { const q = Game.eventChoose(i); return eventModal(q.ev, q.mesaj); }
        $('ov').dataset.mode = ''; $('ov').classList.add('hide'); Game.eventChoose(i);
      });
    }));
  }
  function pauseMenu(fromKey) {
    const S = Game.state; if (!S || S.over) return;
    if (fromKey === true && $('ov').dataset.mode === 'pause' && !$('ov').classList.contains('hide')) { $('ov').classList.add('hide'); $('ov').dataset.mode = ''; Game.setPaused(false); return; }
    if (!$('ov').classList.contains('hide')) return;
    $('ov').dataset.mode = 'pause'; Game.setPaused(true);
    const el = (id, n, b, c = '') => `<div class="${c}"><span class="k">${YG.img(id)}<b>${b}</b></span>${n}</div>`;
    const sk = (S.fuse?.on ? el(S.fuse.f.icon||S.fuse.f.id, S.fuse.f.n, '★', 'fus') : '') + Object.keys(S.p.sk).map(id => el(id, S.skMap[id].n, S.p.sk[id])).join('');
    $('ov').innerHTML = `<div class="modal"><h2>Duraklatıldı</h2><p class="mute">${S.kb?S.kb.n+' '+Game.clock(S.t):'Dalga '+S.wave} · ${S.kills} canavar</p>${sk ? `<div class="eldeki">${sk}</div>` : '<p class="mute">Henüz yetenek yok</p>'}
      ${Hesap.gm && S.route && !S.fuse.on ? '<p>GM · Bir yol dene</p>'+YOLLAR.paths[S.ch.id].map(f=>'<button class="btn alt" style="width:100%;margin-bottom:6px" data-act="gmroute" data-id="'+f.id+'">'+f.n+'</button>').join('') : ''}
      <button class="btn alt fulltext" data-fullscreen style="width:100%;margin-bottom:8px">${window.NarakuFullscreen?.active?'Tam ekrandan çık':'Tam ekran'}</button>
      <button class="btn" data-act="resume"  style="width:100%">Devam et</button><button class="btn alt" data-act="quit" style="width:100%;margin-top:8px">Oyunu bitir (kazandıkların alınır)</button></div>`;
    $('ov').classList.remove('hide');
  }
  function victory(res) {
    $('ov').innerHTML = `<div class="modal"><h1 style="color:#ffe1a0">Kazandın!</h1><p>Kemik Ejderi yenildi, 15 dalga tamam.</p><p class="mute">Sonsuz modda her ek dalga 25 altın, her 5 dalgada 3 elmas verir.</p>
      <button class="btn" data-act="endless" style="width:100%">Sonsuz moda devam</button><button class="btn alt" data-act="finish" style="width:100%;margin-top:8px">Bitir ve ödülleri al</button></div>`;
    $('ov').classList.remove('hide');
  }
  function endRun(res) {
    dropRun(); Game.stop(); $('stage').classList.add('hide'); $('menu').classList.remove('hide');
    const S = res, normal = Math.min(15, S.wavesDone), extra = Math.max(0, S.wavesDone - 15);
    let g = 20 * normal + 25 * extra, e = 0, bossE = 0, minis = 0;
    for (const w of S.bossesKilled) { if (w === 5 || w === 10) { g += 50; bossE += 2; minis++; } else if (w === 15) { g += 150; bossE += 10; } if (S.talihM) bossE += 1; }
    e += Math.floor(extra / 5) * 3;
    const room = Math.max(0, 30 - ST.bossGems.n), bg = Math.min(room, bossE); ST.bossGems.n += bg; e += bg;
    const KB = S.kabus ? D.KABUS[S.kabus] : null;
    if(KB){
      const records=ST.kabus.records ||= {};
      records[S.kabus]=Math.max(records[S.kabus]||0,Math.floor(S.elapsed));
    }
    g = Math.max(0, Math.round(g * (1 + S.talih) * (KB ? KB.gold : 1)) + (Game.lastBonus || 0));
    const pxp = 10 * S.wavesDone + 20 * S.bossesKilled.length;
    // istatistik ve görevler
    ST.stats.kills += S.kills; ST.stats.games++; ST.stats.best = Math.max(ST.stats.best, Math.min(15, S.wave));
    if (!KB && S.endless) ST.stats.endlessBest = Math.max(ST.stats.endlessBest, S.wave);
    track('games', 1); track('kills', S.kills); track('picks', S.picks); if (S.wave >= 10) track('wave10', 1); if (minis) track('miniboss', minis);
    const won = S.bossesKilled.includes(15); if (won) { track('wins', 1); ST.stats['win_' + S.charId] = 1; }
    if (!ST.weekly.chars.includes(S.charId)) ST.weekly.chars.push(S.charId);
    let extraTxt = '';
    const T = ST.pets, day = dkey(); let ch = 0; // günün ilk mini boss'u ve ilk son boss'u birer pet sandığı
    if (minis && T.mini !== day) { T.mini = day; ch++; } if (won && T.son !== day) { T.son = day; ch++; }
    T.ready += ch; if (ch) extraTxt += `<p><b style="color:#ffcf7a">${ch} pet sandığı kazandın.</b> Pet sekmesinden açabilirsin.</p>`;
    if (won) { // Kabus: açılma, ilk geçiş elması (günlük boss sınırına girmez), günün ilk zaferine sandık
      const kb = ST.kabus, k = S.kabus || 0, a0 = kb.acik; kb.acik = Math.max(a0, Math.min(5, k + 1));
      if (KB && !kb.gecti.includes(k)) { kb.gecti.push(k); extraTxt += `<p><b style="color:#ffcf7a">${KB.n} ilk kez geçildi:</b> ${give({ e: KB.ilk })}</p>`; }
      if (KB && kb.gun !== day) { kb.gun = day; extraTxt += `<p>Günün ilk Kabus zaferi: ${give({ chest: 1 })}</p>`; }
      if (kb.acik > a0) { kb.sec = kb.acik; extraTxt += `<p><b style="color:#ff9a7a">${D.KABUS[kb.acik].n} açıldı!</b></p>`; }
    }
    if (S.petGold) T.tuk = [day, (T.tuk[0] === day ? T.tuk[1] : 0) + S.petGold];
    if (!ST.tut) { ST.tut = true; for (let s = 0; s < 4; s++) { const it = addGear(0, s, 0); ST.eq[SLOTS[s].id] = it.u; } extraTxt += '<p>Başlangıç ekipmanı verildi: 4 sıradan parça. Bütün sekmeler açıldı!</p>'; }
    const got = give({ g, e, pxp });
    Store.save(true);
    $('ov').innerHTML = `<div class="modal"><h2>${won ? 'Zafer!' : S.dead ? 'Yenildin' : 'Oyun bitti'}</h2>
      <div class="stat" style="margin:10px 0">${KB ? `<span>${KB.n}</span><b>altın ×${String(KB.gold).replace('.', ',')}</b>` : ''}${KB?`<span>Süre</span><b>${Game.clock(S.elapsed)}</b><span>Rekor</span><b>${Game.clock(ST.kabus.records[S.kabus])}</b>`:`<span>Ulaşılan dalga</span><b>${S.wave}</b><span>Bitirilen dalga</span><b>${S.wavesDone}</b>`}<span>Kesilen canavar</span><b>${fmt(S.kills)}</b><span>Yenilen boss</span><b>${S.bossesKilled.length}</b><span>Oyuncu EXP</span><b>+${pxp}</b></div>
      <p style="font-size:18px">${got || 'Ödül yok'}</p>${bossE > bg ? '<p class="mute">Bugünkü boss elması sınırına (30) ulaşıldı.</p>' : ''}${extraTxt}${OU.result()}
      <button class="btn" data-act="closeov" style="width:100%">Tamam</button></div>`;
    $('ov').classList.remove('hide');
    tab = 'savas'; render();
  }

  // ---------- etkileşim ----------
  function act(a, el) {
    if (a === 'oturum') { Store.save(true); return Hesap.leave(); }
    const ds = el.dataset;
    if (a.startsWith('pet')) return PU.act(a, ds);
    if (a.startsWith('oz')) return OU.act(a, ds);
    if (a.startsWith('agac')) return AM.act(a, ds);
    if (!csub && ['gear', 'skills', 'tree'].includes(a)) listScroll = $('view').scrollTop;
    if (a === 'skills') { YS.show(ds.id || charView || ST.sel); tab = 'karakter'; csub = 'skills'; $('ov').classList.add('hide'); $('view').scrollTop = 0; return render(); }
    if (a === 'yclose') return YS.close();
    if (a === 'ysec' || a === 'yonceki' || a === 'ysonraki') { YS.act(a, ds); if (a !== 'ysec') $('view').scrollTop = 0; return; }
    if (a === 'tree') { AM.show(charView || ST.sel); csub = 'tree'; $('view').scrollTop = 0; return render(); }
    if (a === 'mtab') { mtab = ds.m; $('view').scrollTop = 0; return render(); }
    if (a === 'mode') { mode = ds.id; return render(); }
    if (a === 'kabus') { ST.kabus.sec = +ds.k; Store.save(); return render(); }
    if (a === 'play') return MODES.find(m => m.id === mode).open && play();
    if (a === 'prev' || a === 'next') { const open = D.V2.active().filter(c => isOpen(c.id)), i = open.findIndex(c => c.id === ST.sel); ST.sel = open[(i + (a === 'next' ? 1 : open.length - 1)) % open.length].id; Store.save(); return render(); }
    if (a === 'closechar') { charView = null; return render(); }
    if (a === 'filt') { charView = null; cfilt = ds.f; $('view').scrollTop = 0; return render(); }
    if (a === 'gear') { csub = 'gear'; $('view').scrollTop = 0; return render(); }
    if (a === 'back') {
      charView = null; csub = null; render();
      $('view').scrollTop = listScroll;
      return;
    }
    if (a === 'info') return infoModal(charView || ST.sel);
    if(a==='maps')return selectMap();
    if(a==='mapset'){
      biome=D.V2.map(ds.id);
      try{localStorage.setItem('naraku.map',biome)}catch{}
      $('ov').dataset.mode='';$('ov').classList.add('hide');render();return;
    }
    if(a==='fps'){
      Game.setFPS(!Game.showFPS);el.setAttribute('aria-pressed',String(Game.showFPS));
      el.textContent='FPS göstergesi · '+(Game.showFPS?'Açık':'Kapalı');return;
    }
    if(a==='yama')return showResult('Yama '+SURUM,YAMA);
    if (a === 'settings') { gelen = null; return settingsModal(); }
    if (Hesap.gm && ['kkopya', 'kyukle', 'kbak', 'kyaz'].includes(a)) return;
    if (a === 'kkopya') return kayitKopya(); if (a === 'kyukle') return kayitYukle(); if (a === 'kbak') return kayitBak(); if (a === 'kyaz') return kayitYaz();
    if (a === 'unlock') { const id = ds.id, st = ST.chars[id], c = charById(id); if(!D.V2.active().some(c=>c.id===id))return; if (st.lv >= 1 || st.cards < c.unlock) return; st.cards -= c.unlock; st.lv = 1; Store.save(); toast(c.n + ' açıldı! Ana ekranda seçebilirsin.'); return render(); }
    if (a === 'closeov') { $('ov').classList.add('hide'); if (!loginPopup() && !AM.intro()) render(); return; }
    if (a === 'login') { const i = ST.login.n % 7; const r = LOGIN[i]; const got = give({ ...r, gear: r.rare ? 1 : undefined }); ST.login.n++; ST.login.last = dkey(); Store.save(); $('ov').classList.add('hide'); toast('Giriş ödülü: ' + got); render(); AM.intro(); return; }
    if(a==='gmroute'){
      if(!Game.gmRoute(ds.id)){el.textContent='Yuva dolu';return}
      a='resume';
    }
    if (a === 'resume') { $('ov').classList.add('hide'); $('ov').dataset.mode = ''; Game.setPaused(false); return; }
    if (a === 'quit') { $('ov').classList.add('hide'); $('ov').dataset.mode = ''; const S = Game.state; Game.lastBonus = S.bonusGold || 0; return endRun({ ...resultOf(S), dead: false }); }
    if (a === 'endless') { $('ov').classList.add('hide'); Game.continueEndless(); return; }
    if (a === 'finish') { $('ov').classList.add('hide'); const S = Game.state; Game.lastBonus = S.bonusGold || 0; return endRun(resultOf(S)); }
    if (a === 'buy') {
      const i = +ds.i, o = ST.market.o[i]; if (ST.gold < o.p || ST.market.bought.includes(i)) return;
      ST.gold -= o.p; ST.market.bought.push(i);
      const got = o.k === 'gear' ? (addGear(o.gear, o.slot, o.des), gearName({ r: o.gear, s: o.slot, d: o.des })) : o.k === 'sel5' ? give({ rc: 5, char: ST.sel }) : give({ g: o.g, rc: o.rc, char: o.char });
      if (o.p) track('buys', 1); Store.save(); toast('Alındı: ' + got); return render();
    }
    if (a === 'refresh') { if (ST.gems < 20 || (!Hesap.gm && ST.market.ref >= 3)) return; ST.gems -= 20; newMarket(ST.market.d, ST.market.ref + 1); Store.save(); return render(); }
    if (a === 'cdraw') {
      const n = +ds.n, cost = n === 10 ? 900 : 100; if (ST.gems < cost) return; ST.gems -= cost;
      const res = Array.from({ length: n }, drawChar), sum = {}; for (const r of res) sum[r.id] = (sum[r.id] || 0) + r.n;
      const best = Math.max(...res.map(r => r.rar));
      Store.save(); render(); return showResult('Karakter çekilişi', res.map(r => `<div style="color:${['#9aa0a6', '#3b82c4', '#e0a020'][r.rar]}">${['Sıradan', 'Nadir', 'Efsanevi'][r.rar]}: ${r.n} ${charById(r.id).n} kartı</div>`).join(''), best === 2);
    }
    if (a === 'gdraw') {
      const n = +ds.n, cost = n === 10 ? 2700 : 300; if (ST.gold < cost) return; ST.gold -= cost;
      const res = Array.from({ length: n }, rollChest); Store.save(); render();
      return showResult('Ekipman sandığı', `<div class="inv" style="margin:10px 0">${res.map(it => `<div style="display:flex;flex-direction:column;align-items:center;font-size:11px">${gearIcon(it)}${SLOTS[it.s].designs[it.d]}</div>`).join('')}</div>`, res.some(r => r.r >= 2));
    }
    if (a === 'dq') { const id = ds.id; if (ST.daily.got.includes(id)) return; ST.daily.got.push(id); toast(give({ g: 150, pts: 100, pxp: 20 })); Store.save(); return render(); }
    if (a === 'dbonus') { if (ST.daily.bonus) return; ST.daily.bonus = true; toast(give({ e: 20, rc: 5, char: ST.sel, pts: 100 })); Store.save(); return render(); }
    if (a === 'wq') { const id = ds.id; if (ST.weekly.got.includes(id)) return; ST.weekly.got.push(id); toast(give({ g: 400, e: 20, pts: 300, pxp: 20 })); Store.save(); return render(); }
    if (a === 'wbonus') { if (ST.weekly.bonus) return; ST.weekly.bonus = true; toast(give({ gear: 1 })); Store.save(); return render(); }
    if (a === 'aq') { const an = ANCIENT.find(x => x.id === ds.id), i = ancReady(an); if (i < 0) return; ST.anc[an.id] = i + 1; toast(give({ e: an.e[i], cards: an.cards })); Store.save(); return render(); }
    if (a === 'prem') { if (ST.gems < 500 || ST.bp.prem) return; ST.gems -= 500; ST.bp.prem = true; Store.save(); toast('Elmas yolu açıldı. Geçmiş kademeler alınabilir.'); return render(); }
    if (a === 'bpf' || a === 'bpp' || a === 'bpall') {
      const tier = Math.min(30, Math.floor(ST.bp.pts / 500)), out = [];
      const claim = (t, prem) => { const L = prem ? ST.bp.gp : ST.bp.gf; if (L.includes(t) || t > tier || (prem && !ST.bp.prem)) return; L.push(t); const o = { ...(prem ? bpPrem(t) : bpF(t)) }; if (o.star) { o.cards = { [starHero()]: o.star }; delete o.star; } if (t === 30) { o.gear = prem ? 3 : 2; o.cards = { [starHero()]: prem ? 20 : 30 }; } out.push(give(o)); };
      if (a === 'bpall') for (let t = 1; t <= tier; t++) { claim(t, false); claim(t, true); } else claim(+ds.t, a === 'bpp');
      if (out.length) toast(out.join('<br>').slice(0, 900)); Store.save(); return render();
    }
    if (a === 'lvup') { const id = ds.id, st = ST.chars[id], L = st.lv; if (L < 1 || L >= 20 || st.cards < LV_CARDS[L] || ST.gold < LV_GOLD[L]) return; st.cards -= LV_CARDS[L]; ST.gold -= LV_GOLD[L]; st.lv++; track('upgrades', 1); Store.save(); toast(charById(id).n + ' seviye ' + st.lv + '!<br>+5 yetenek puanı' + ([5, 10, 15, 20].includes(st.lv) ? '<br>Yeni özellik açıldı.' : '')); return render(); }
    if (a === 'wild') { const id = ds.id, st = ST.chars[id]; if (st.lv < 1) return; const n = Math.min(ST.wild, LV_CARDS[st.lv] - st.cards); if (n <= 0) return; ST.wild -= n; st.cards += n; Store.save(); render(); return infoModal(id); }
    if (a === 'item') { const it = ST.inv.find(x => x.u === +ds.u); return it && itemModal(it); }
    if (a === 'plus') {
      const it = ST.inv.find(x => x.u === +ds.u); if (!it || plus(it) >= 9 || ST.gold < plusCost(it)) return;
      const p = plus(it), cost = plusCost(it), ok = Math.random() * 100 < PLUS_P[p];
      ST.gold -= cost; if (ok) it.p = p + 1;
      Store.save(true); render(); // sonuç ve altın tek kayıtta, hemen: yenileyerek geri alınamaz
      return itemModal(it, false, `<p role="status" class="${ok ? 'pok' : 'pno'}">${ok ? 'Başarılı! Artık +' + it.p : 'Olmadı. ' + fmt(cost) + ' altın gitti, parça ' + (p ? '+' + p + ' kaldı' : 'aynı kaldı')}</p>`);
    }
    if (a === 'sell') {
      const it = ST.inv.find(x => x.u === +ds.u); if (!it || isWorn(it)) return; // takılı parça satılmaz
      if ((it.r >= 2 || plus(it) > 0 || isBetter(it)) && !ds.sure) return itemModal(it, true);
      const pr = sellPrice(it); ST.inv = ST.inv.filter(x => x !== it); ST.gold += pr; Store.save(); $('ov').classList.add('hide'); toast(gearName(it) + ' satıldı: ' + GOLD + fmt(pr) + ' altın'); return render();
    }
    if (a === 'equip') { const it = ST.inv.find(x => x.u === +ds.u); if (!it) return; ST.eq[SLOTS[it.s].id] = it.u; Store.save(); $('ov').classList.add('hide'); toast(gearName(it) + ' takıldı'); return render(); }
    if (a === 'merge') {
      const [s, d, r] = ds.k.split(':').map(Number); if (ST.gold < MERGE_COST[r]) return;
      const m = mergePlan(s, d, r); if (!m) return; const same = m.use, wasEq = same.some(isWorn);
      ST.gold += m.back - MERGE_COST[r]; ST.inv = ST.inv.filter(x => !same.includes(x));
      if (wasEq) delete ST.eq[SLOTS[s].id];
      const it = addGear(r + 1, s, d); if (m.q) it.p = m.q; if (wasEq) ST.eq[SLOTS[s].id] = it.u;
      track('upgrades', 1); Store.save(); toast('Birleştirildi: ' + gearName(it) + (m.back ? '<br>' + GOLD + fmt(m.back) + ' altın iade' : '')); return render();
    }
  }
  function resultOf(S) { return { elapsed:S.t, charId: S.ch.id, wavesDone: S.wavesDone, bossesKilled: S.bossesKilled.slice(), kabus: S.kabus, kills: S.kills, picks: S.picks, talih: S.p.sk.talih ? S.skMap.talih.x[S.p.sk.talih - 1] : 0, talihM: (S.p.sk.talih || 0) >= 5, endless: S.endless, wave: S.wave, petGold: S.petGold || 0, dead: false }; }
  function showResult(title, html, big) {
    $('ov').innerHTML = `<div class="modal"><h2 style="${big ? 'color:#ffe1a0' : ''}">${title}${big ? '!' : ''}</h2><div style="max-height:50dvh;overflow:auto;text-align:left">${html}</div><button class="btn" data-act="closeov2" style="width:100%;margin-top:10px">Tamam</button></div>`;
    $('ov').classList.remove('hide');
  }

  document.addEventListener('click', e => {
    // #view da data-tab taşır. Boş alana dokunmak sekmeyi yeniden açmamalı.
    const t = e.target.closest('[data-act],button[data-tab],[data-q],[data-cv],.dg');
    if (!t) {
      if (tab === 'karakter' && $('menu').contains(e.target) &&
          !e.target.closest('.cpanel,.akutu,#ov,button,input,textarea')) {
        if (csub === 'tree') AM.close();
        else if (csub === 'skills') YS.close();
        else if (!csub && charView) act('closechar', e.target);
      }
      return;
    }
    if (t.disabled) return;
    if (t.classList.contains('dg')) return act('agacnode', t);
    if (t.dataset.tab) return goTab(t.dataset.tab);
    if (t.dataset.q) { qtab = t.dataset.q; return render(); }
    if (t.dataset.cv) { charView = charView === t.dataset.cv ? null : t.dataset.cv; return render(); }
    if (t.dataset.act === 'closeov2') { $('ov').classList.add('hide'); return; }
    act(t.dataset.act, t);
  });
  document.addEventListener('keydown', e => { const g = (e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.dg'); if (g) { e.preventDefault(); const i = g.dataset.i; act('agacnode', g); document.querySelector(`.dg[data-i="${i}"]`)?.focus({ preventScroll: true }); } });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || tab !== 'karakter' || !$('ov').classList.contains('hide') || $('menu').classList.contains('hide')) return;
    if (csub === 'tree') AM.close();
    else if (csub === 'skills') YS.close();
    else if (!csub && charView) act('closechar', e.target);
  });
  $('pauseBtn').addEventListener('click', () => pauseMenu());
  addEventListener('pagehide', () => { keepRun(); Store.save(true); }); setInterval(keepRun, 1000);

  // ---------- başlat ----------
  (async () => {
    await Hesap.enter();
    if (Hesap.gm) document.title = 'GM · Naraku';
    Game.init($('cv'), {
      onLevelUp: levelUp, onEvent: ev => eventModal(ev), onPause: pauseMenu, onVictory: victory, onBoss: w => OU.boss(w, Game.state.kabus || 0), onKey: n => { if ($('ov').dataset.mode === 'cards' && pickKey) pickKey(n); },
      onEnd: res => { Game.lastBonus = Game.state?.bonusGold || 0; endRun(res); },
    });
    await Store.connect();
    await Store.load();
    rollover();
    if (Hesap.gm) Store.save(true);
    $('load').classList.add('hide'); $('menu').classList.remove('hide');
    render(); if (!halfRun() && !loginPopup()) AM.intro(); setTimeout(warmUp, 400);
  })();
}
