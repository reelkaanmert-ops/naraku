// Karaktere özel eşyaların menüsü: özel yuva, çanta bölümü, eşya ve güçlendirme pencereleri. meta.js çağırır (kancalar-meta.js).
// M: { st(): ST, id(): Ekipman ekranındaki karakter, open(id), GOLD, fmt, UPSVG, save(now), render(), toast(html), track(k, n) }
window.OZUI = M => {
  const { RAR, MERGE_COST, PLUS_P } = D, O = OZEL, $ = id => document.getElementById(id), ch = id => D.CHARS.find(c => c.id === id), o = () => M.st().oz, by = u => o().inv.find(x => x.u === +u);
  let sec = []; // güçlendirme penceresinde seçili malzemeler (u)
  const name = it => `<span style="color:${RAR[it.r].c}">${RAR[it.r].n} ${O.L[it.c].n}${it.p ? ' +' + it.p : ''}</span>`;
  const icon = (it, extra = '', cls = '') => `<div class="item oz ${cls}" style="--rc:${RAR[it.r].c};--cc:${ch(it.c).lc}">${OZELI.svg(it.c)}${it.p ? `<span class="plus">+${it.p}</span>` : ''}<span class="ozc">${OZELI.yuz(it.c)}</span>${extra}</div>`;
  // Ekipman ekranının üstü: gösterilen karakterin özel yuvası
  function slot() {
    const id = M.id(), c = ch(id), it = O.worn(o(), id), any = o().inv.find(x => x.c === id), L = O.L[id]; if (!L) return '';
    const b = it ? `<b>${name(it)}</b><span class="ozs">${O.statTxt(it)}</span><p>${O.effTxt(it)}</p>`
      : `<b>${L.n}</b><p>${any ? 'Çantanda duruyor, takmak için dokun.' : `Henüz düşmedi. Boss'lardan düşer; ${c.n} oynarken düşen ilk özel eşya kesin bu olur.`}</p>`;
    return `<button class="ozy" style="--rc:${it ? RAR[it.r].c : '#4a4038'};--cc:${c.lc}" data-act="ozbak" ${it || any ? `data-u="${(it || any).u}"` : 'disabled'}>${it ? icon(it) : `<div class="item oz bos" style="--rc:#4a4038;--cc:${c.lc}">${OZELI.svg(id)}<span class="ozc">${OZELI.yuz(id)}</span></div>`}<span class="ozt"><small>Yalnız ${c.n} kullanır</small>${b}</span></button>`;
  }
  // Karakter ekranındaki küçük yuva
  function mini(id) { const it = O.worn(o(), id); return O.L[id] ? `<span class="tile slot ozm" style="border-color:${it ? RAR[it.r].c : '#3a343a'};--cc:${ch(id).lc}" title="${O.L[id].n}${it ? '' : ', boş'}">${it ? OZELI.svg(id) : `<i>${OZELI.svg(id)}</i>`}</span>` : ''; }
  function bag() {
    const id = M.id(), L = o().inv.slice().sort((a, b) => (b.c === id) - (a.c === id) || b.r - a.r || O.isWorn(o(), b) - O.isWorn(o(), a) || a.c.localeCompare(b.c) || O.plus(b) - O.plus(a));
    return `<div class="card"><h3 class="lo" style="margin:0">Özel eşyalar (${L.length})</h3><p class="sub" style="margin:4px 0 12px">Köşedeki yüz kimin eşyası olduğunu gösterir. Kullanmadıkların, sevdiğin eşyayı güçlendirmeye yarar.</p>
      <div class="inv">${L.map(it => `<button data-act="ozbak" data-u="${it.u}" class="${O.isWorn(o(), it) ? 'eq' : ''}">${icon(it, O.better(o(), it) ? M.UPSVG : '')}<span>${ch(it.c).n}</span></button>`).join('') || '<span class="sub" style="grid-column:1/-1">Henüz yok. Bir sonraki boss kesin bir tane düşürür.</span>'}</div></div>`;
  }
  const show = h => { $('ov').dataset.mode = ''; $('ov').innerHTML = `<div class="modal ozmo">${h}</div>`; $('ov').classList.remove('hide'); };
  const head = it => `<div class="row" style="text-align:left;align-items:flex-start;gap:14px">${icon(it, '', 'buy')}<div style="flex:1"><b style="font-size:18px;line-height:1.15;display:block">${name(it)}</b><div class="ozk">Yalnız ${ch(it.c).n} kullanır</div><div class="ozs">${O.statTxt(it)}</div></div></div><p class="oze">${O.effTxt(it)}</p>`;
  function modal(it, sure, note = '') {
    const w = O.worn(o(), it.c), on = w === it, p = O.plus(it), cost = O.plusCost(it), c = ch(it.c), G = M.st().gold, d = O.val(it) - (w ? O.val(w) : 0), n = O.mats(o(), it).length;
    show(`${head(it)}
      <p class="sub" style="text-align:left">${on ? `${c.n} şu an bunu takıyor.` : w ? `${c.n} şu an: ${name(w)}<br><b style="color:${d > 1e-9 ? '#4be36a' : d < -1e-9 ? '#e06a5a' : '#e8dcc4'}">${Math.abs(d) < 1e-9 ? 'Takılıyla aynı güçte' : `Takılıdan ${O.pc(Math.abs(d))} puan ${d > 0 ? 'güçlü' : 'zayıf'}`}</b>` : `${c.n} için özel yuva boş.`}</p>
      ${sure ? '<p style="margin:0 0 10px"><b>Bu değerli bir eşya. Satış geri alınamaz, emin misin?</b></p>' : ''}${note}
      ${sure ? '' : `<div class="ozb">${it.r < 3 ? `<button class="btn alt" data-act="ozguc" data-u="${it.u}" style="border-color:${RAR[it.r + 1].c}">${RAR[it.r + 1].n} yap<small>${n < 2 ? `${2 - n} ${RAR[it.r].n.toLocaleLowerCase('tr')} özel eşya daha gerek` : '2 özel eşya harcar'}</small></button>` : ''}
        ${p < 9 ? `<button class="btn alt" data-act="ozplus" data-u="${it.u}" style="border-color:#c9a24a" ${G < cost ? 'disabled' : ''}>+${p + 1} yükselt<small>${M.GOLD}${M.fmt(cost)} · %${PLUS_P[p]} şans</small></button>` : '<p class="sub">En yüksek seviye: +9</p>'}</div>`}
      <div class="ozb">${on ? `<button class="btn alt" data-act="ozcik" data-u="${it.u}">Çıkar</button>` : `<button class="btn alt" data-act="ozsat" data-u="${it.u}" ${sure ? 'data-sure="1"' : ''}>${sure ? 'Evet, sat' : 'Sat'} ${M.GOLD}${M.fmt(O.sell(it))}</button>${sure ? '' : `<button class="btn" data-act="oztak" data-u="${it.u}">Kullan</button>`}`}</div>
      <button class="btn alt" data-act="closeov2" style="width:100%">Kapat</button>`);
  }
  function up(it) {
    const L = O.mats(o(), it), m = sec.map(by).filter(Boolean), ok = m.length === 2, q = O.upPlan(it, ok ? m : []), nx = { ...it, r: q.r, p: ok ? q.p : 0 }, cost = O.upCost(it), G = M.st().gold, wr = m.filter(x => O.isWorn(o(), x));
    show(`<div class="ozup">${icon(it, '', 'buy')}<span class="ozok">+</span>${[0, 1].map(i => m[i] ? icon(m[i]) : '<div class="item oz bos" style="--rc:#4a4038"></div>').join('')}<span class="ozok">›</span>${icon(nx, '', 'buy')}</div>
      <p style="margin:12px 0 4px"><b>${name(nx)}</b></p><p class="ozs" style="margin:0">${O.statTxt(it)} › ${O.statTxt(nx)}</p><p class="oze">${O.effTxt(nx)}</p>
      <p class="sub" style="text-align:left">Harcanacak 2 ${RAR[it.r].n.toLocaleLowerCase('tr')} özel eşya. Kimin olduğu fark etmez:</p>
      <div class="inv ozsec">${L.map(x => `<button data-act="ozsec" data-u="${x.u}" data-b="${it.u}" class="${sec.includes(x.u) ? 'eq' : ''}" aria-pressed="${sec.includes(x.u)}">${icon(x)}<span>${O.isWorn(o(), x) ? 'takılı' : ch(x.c).n}</span></button>`).join('') || '<span class="sub" style="grid-column:1/-1">Bu nadirlikte başka özel eşyan yok.</span>'}</div>
      ${wr.length ? `<p class="pno">${wr.map(x => ch(x.c).n).join(' ve ')} takılı eşyasını kaybeder.</p>` : ''}${ok && q.back ? `<p class="sub">Artan + ücreti geri gelir: ${M.GOLD}${M.fmt(q.back)}</p>` : ''}
      <button class="btn" data-act="ozyap" data-u="${it.u}" style="width:100%;margin-bottom:10px" ${ok && G >= cost ? '' : 'disabled'}>${G < cost ? 'Altın yetmiyor' : 'Güçlendir'} ${M.GOLD}${M.fmt(cost)}</button><button class="btn alt" data-act="ozbak" data-u="${it.u}" style="width:100%">Geri</button>`);
  }
  const close = () => $('ov').classList.add('hide');
  function act(a, ds) {
    const it = by(ds.u), S = M.st(); if (!it) return;
    if (a === 'ozbak') return modal(it);
    if (a === 'ozguc') { sec = O.auto(o(), it).map(x => x.u); return up(it); }
    if (a === 'ozsec') { const u = it.u; sec = sec.includes(u) ? sec.filter(x => x !== u) : [...sec.slice(-1), u]; return up(by(ds.b)); }
    if (a === 'ozyap') { const m = sec.map(by).filter(Boolean), c = O.upCost(it); if (m.length !== 2 || S.gold < c || it.r > 2 || m.some(x => x === it || x.r !== it.r)) return; const q = O.up(o(), it, m); S.gold += q.back - c; if (it.r === 3) S.stats.legendary++; sec = []; M.track('upgrades', 1); M.save(true); M.render(); return modal(it, false, `<p role="status" class="pok">${name(it)} oldu!</p>`); }
    if (a === 'ozplus') { const p = O.plus(it), c = O.plusCost(it); if (p >= 9 || S.gold < c) return; const ok = Math.random() * 100 < PLUS_P[p]; S.gold -= c; if (ok) it.p = p + 1; M.save(true); M.render(); return modal(it, false, `<p role="status" class="${ok ? 'pok' : 'pno'}">${ok ? 'Başarılı! Artık +' + it.p : `Olmadı. ${M.fmt(c)} altın gitti, eşya ${p ? '+' + p + ' kaldı' : 'aynı kaldı'}`}</p>`); }
    if (a === 'ozsat') { if (O.isWorn(o(), it)) return; if ((it.r >= 2 || O.plus(it) || O.better(o(), it)) && !ds.sure) return modal(it, true); const p = O.sell(it); o().inv = o().inv.filter(x => x !== it); S.gold += p; M.save(true); close(); M.toast(`${name(it)} satıldı: ${M.GOLD}${M.fmt(p)} altın`); return M.render(); }
    if (a === 'oztak') { o().eq[it.c] = it.u; M.save(); close(); M.toast(`${ch(it.c).n} taktı: ${name(it)}`); return M.render(); }
    if (a === 'ozcik') { delete o().eq[it.c]; M.save(); M.render(); return modal(it); }
  }
  // savaş: boss kesilince. Düşen eşya hemen kaydedilir, oyun yarıda kalsa da kaybolmaz.
  // o().run: bu savaşta eşya için bakılan son boss dalgası ve düşenler. Kayıtta durur ki yarım kalan savaşta aynı boss ikinci kez düşürmesin.
  const start = devam => { if (!devam || !o().run) o().run = { w: 0, l: [] }; M.save(true); };
  function boss(wave, kabus) { const run = o().run ||= { w: 0, l: [] }; if (wave <= run.w) return null; run.w = wave; const it = O.roll(o(), { wave, c: M.st().sel, open: D.CHARS.map(c => c.id).filter(M.open), kabus }); if (it) run.l.push(it.u); M.save(true); if (!it) return null; if (it.r === 3) M.st().stats.legendary++; M.toast(`<span class="ozd">${icon(it)}<span>${name(it)}<br><small>${ch(it.c).n} için düştü</small></span></span>`); return it; }
  const result = () => { const l = (o().run?.l || []).map(by).filter(Boolean); return l.length ? `<div class="ozr">${l.map(it => `<div>${icon(it)}<span><b>${name(it)}</b><br><small>${O.isWorn(o(), it) ? ch(it.c).n + ' taktı' : ch(it.c).n + ' için, çantanda'}</small></span></div>`).join('')}</div>` : ''; };
  return { slot, mini, bag, act, start, boss, result, icon, name, modal };
};
