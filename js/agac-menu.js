// Yetenek ağacı ekranı (Karakter > Ağaç). meta.js çağırır; hesap agac.js, çizim agac-ui.js.
// M: { st(): kayıt, char(id), open(id), portrait(id): resim adresi, pay(altın), save(), render(), toast(), fmt, GOLD }
window.AGACMENU = M => {
  const A = AGAC, $ = s => document.querySelector(s);
  const COL = { savasci: '#ff7a1a', okcu: '#8dff5a', buyucu: '#c06bff', akim: '#8fd8ff', bastion: '#ff8a2a', golge: '#6fe8ff', merhem: '#5affc8', kuyruklu: '#ffc94a', yanki: '#e0508f', gelgit: '#3fe0d0', cark: '#ffb347', boz: '#ff7a1a', kutle: '#9a8cff', mezarci: '#e6dc8c', tasgoz: '#c4ff3d', zincir: '#ff6a2a', kovan: '#ffb81f', falci: '#7d9bff', adak: '#ff3048' };
  let id = null, cur = null, sel = null, sure = false; // cur: kaydedilmemiş dağıtım
  const ch = x => M.st().chars[x], has = x => !!A.T[x], num = x => (Math.round(x * 100) / 100).toLocaleString('tr-TR');
  const val = (n, v) => (n.neg ? '−' : '+') + (n.p ? '%' + num(v * 100) : num(v));
  const free = x => has(x) && ch(x).lv >= 1 ? A.free(ch(x).tree, ch(x).lv) : 0;
  const count = () => Object.keys(A.T).filter(x => ch(x) && free(x) > 0).length;
  // bozuk ya da puanı aşan dağıtım boşalır, puanlar iade edilmiş olur
  function check() { for (const x in A.T) { const c = ch(x); if (c && c.tree && !A.valid(c.tree, c.lv)) delete c.tree; } }
  function show(x) { id = x; cur = null; sel = null; sure = false; }
  function close() { if (sel !== null) { sel = null; sure = false; M.render(); } }
  function view() {
    const kilit = ch(id).lv < 1, m = ch(id), a = cur || (cur = A.get(m.tree).slice()), sv = A.get(m.tree), c = M.char(id), n = sel === null ? null : A.node(id, sel), v = a[sel], open = n && A.open(a, sel), used = n && A.branch(a, sel / 6 | 0), wait = A.spent(a) - A.spent(sv), cost = A.resetCost(m.lv, m.treeR || 0);
    const deg = !n ? '' : n.t === 'key' ? (v ? 'Açık' : '5 puan') : v >= n.max ? val(n, v * n.v) : `${v ? val(n, v * n.v) : '0'} → ${val(n, (v + 1) * n.v)}`;
    return `<div class="chead"><button class="tile fb" data-act="back" aria-label="Geri" style="font-size:20px;padding:0 14px">‹</button><div style="flex:1;margin-left:8px;min-width:0"><div class="lo" style="font-size:22px;line-height:1.1">${c.n.toLocaleUpperCase('tr-TR')}</div><div class="sub" style="font-size:13px">Yetenek ağacı · ${kilit ? 'Kilitli' : `Sv. ${m.lv} · ${A.spent(a)} / ${A.total(m.lv)} puan verildi`}</div></div><div class="apuan"><span>boş<br>puan</span><b id="agPuan">${A.free(a, m.lv)}</b></div></div>
      <div id="agac">${AGACUI.svg(id, a, sv, m.lv, sel, COL[id] || D.CHARS.find(c => c.id === id).lc || '#ffb347', M.portrait(id))}</div>
      ${n ? `<div class="card akutu"><button class="panel-close" data-act="agacclose" aria-label="Yetenek ayrıntılarını kapat">×</button><div class="adt"><svg viewBox="0 0 46 46" aria-hidden="true">${AGACUI.ico(AGACUI.icon(n), 23, 23, 42, open ? '#eec684' : '#6d625b')}</svg><div><h3 class="lo">${n.n}</h3><p>${n.d}</p></div><span class="adeg">${deg}</span></div>
        ${kilit ? `<p class="akilit">Bu karakter kilitli. Ağacına bakabilirsin; açınca puan dağıtırsın.</p></div>` : `${open ? `<div class="asira"><button class="btn alt" data-act="agacsub" ${A.canSub(a, sv, sel) ? '' : 'disabled'}>Geri al</button><button class="btn alt" data-act="agacadd" ${A.canAdd(a, m.lv, sel) ? '' : 'disabled'}>${n.t === 'key' ? (v ? 'Açık' : 'Mührü aç') : v >= n.max ? 'Dolu' : '+1 puan'}</button><button class="btn" data-act="agacsave" ${wait ? '' : 'disabled'}>Kaydet</button></div>` : `<p class="akil">Bu kolda ${n.need} puan harcayınca açılır. ${n.need - used} puan daha gerekiyor.</p>${wait ? '<div class="asira"><button class="btn" data-act="agacsave">Kaydet</button></div>' : ''}`}</div>
      `}` : ''}
      ${kilit ? '' : `<div class="asira aalt">${!n && wait ? '<button class="btn" data-act="agacsave">Kaydet</button>' : ''}<button class="btn alt" data-act="agacauto" ${A.free(a, m.lv) > 0 ? '' : 'disabled'}>Önerilen dağıtım</button><button class="btn alt" data-act="agacreset" ${A.spent(sv) && M.st().gold >= cost ? '' : 'disabled'}>${sure ? 'Emin misin?' : cost ? `Sıfırla ${M.GOLD}${M.fmt(cost)}` : 'Sıfırla · bedava'}</button></div>`}
      <p class="sub" style="font-size:13px;margin:6px 0 0">Kaydedilen puanlar yalnız sıfırlayınca geri gelir. Her karakter seviyesi 5 puan verir.</p>`;
  }
  function act(a, ds) {
    if (a === 'agacclose') return close();
    if (a === 'agacsonra') { $('#ov').classList.add('hide'); return M.go(); }
    if (a === 'agachepsi') { for (const x in A.T) if (ch(x) && free(x) > 0) ch(x).tree = A.auto(x, ch(x).tree, ch(x).lv); M.save(); $('#ov').classList.add('hide'); M.toast('Puanlar dağıtıldı. Karakter ekranında Ağaç düğmesinden bakabilirsin.'); return M.render(); }
    const m = ch(id), was = sure; sure = false; if (!m || !cur) return;
    if (m.lv < 1 && a !== 'agacnode') return; // kilitli karakterde yalnız bakılır
    if (a === 'agacnode') sel = sel === +ds.i ? null : +ds.i;
    else if (a === 'agacadd') { if (A.canAdd(cur, m.lv, sel)) cur[sel]++; }
    else if (a === 'agacsub') { if (A.canSub(cur, A.get(m.tree), sel)) cur[sel]--; }
    else if (a === 'agacauto') cur = A.auto(id, cur, m.lv);
    else if (a === 'agacsave') { if (A.valid(cur, m.lv)) { m.tree = cur.slice(); M.save(); M.toast('Yetenek ağacı kaydedildi'); } }
    else if (a === 'agacreset') {
      const cost = A.resetCost(m.lv, m.treeR || 0); if (!A.spent(A.get(m.tree)) || M.st().gold < cost) return;
      if (!was) sure = true; else { M.pay(cost); m.treeR = (m.treeR || 0) + 1; delete m.tree; cur = null; M.save(); M.toast('Bütün puanlar geri geldi'); }
    }
    M.render();
  }
  // güncellemeden sonra bir kez
  function intro() {
    const S = M.st(); if (S.agac || !S.tut) return false; S.agac = 1; M.save(); const n = Object.keys(A.T).reduce((s, x) => s + (ch(x) ? free(x) : 0), 0); if (!n) return false;
    $('#ov').innerHTML = `<div class="modal"><h2 class="lo">YETENEK AĞACI GELDİ</h2><p>Karakterlerinin <b style="color:#ffb347">${M.fmt(n)} puanı</b> hazır. Her seviye 5 puan verir, verdiğin puanlar kalıcıdır.</p><p class="sub">Seviye başına kendiliğinden gelen artış %6'dan %5'e indi. Puanları dağıtınca karakterin eskisinden güçlü olur.</p><button class="btn" data-act="agachepsi" style="width:100%">Önerilen dağıtım</button><button class="btn alt" data-act="agacsonra" style="width:100%;margin-top:8px">Kendim dağıtırım</button></div>`;
    $('#ov').classList.remove('hide'); return true;
  }
  return { view, act, close, show, free, count, check, intro, has };
};
