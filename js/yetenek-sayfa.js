// Yetenekler sayfası (Karakter > Yetenekler): kit, birleşim ve ortak havuz; kilitli karakterlerde de açılır. Salt okunur.
// data, heroes, heroes2, birlesim (ve varsa donen) sonrasında, meta.js öncesinde yüklenir. M: { st(), char(id), portrait(id): html, col(id), fmt, render() }
window.YETENEKSAYFA = M => {
  let id = null, sec = null;
  const kit = c => D.SKILLS[c] || [], uyar = (s, c) => !(s.yok && s.yok.includes(c));
  const adi = (s, c) => (s.id === 'donen' && D.DONEN?.[c]?.n) || s.n; // dönen silah karakterin kendi silahının adını taşır
  const ortak = c => D.SKILLS.ortak.filter(s => uyar(s, c)).map(s => ({ ...s, n: adi(s, c) }));
  function show(c) { id = c; sec = null; }
  function close() { if (sec !== null) { sec = null; M.render(); } }
  function detay(c) {
    const paths=YOLLAR.paths[id], F = paths?.find(f=>[f.id,f.a,f.b].includes(sec))||D.FUSIONS[id], hepsi = [...kit(id), ...ortak(id)], bul = q => hepsi.find(s => s.id === q);
    if (F && sec === F.id) return `<div class="ydu">${YG.img(F.icon||F.id)}<div><h3 class="lo">${F.n}</h3><p>${F.d}</p></div></div>
      <div class="ybir">${[F.a, F.b].map((q, i) => `${i ? '<b aria-hidden="true">+</b>' : ''}<button data-act="ysec" data-i="${q}">${YG.img(q)}<span>${bul(q).n}<br>${paths?"Sv 2+":"Sv 5"}</span></button>`).join('')}</div>
      <p class="yna">${paths?'İkisi de en az 2, toplam en az 6 seviye olunca kart çıkabilir. Maçta bir birleşim seçebilirsin.':'İkisi de 5. seviyeye gelince level kartlarında çıkar.'}</p>`;
    const s = bul(sec) || kit(id)[0], es = F && (s.id === F.a ? F.b : s.id === F.b ? F.a : null);
    return `<div class="ydu">${YG.img(s.icon||s.id)}<div><h3 class="lo">${s.n}</h3><span class="ytur">${s.t}</span><p>${s.d}</p></div></div>
      <div class="ysv">${s.v.map((v, i) => `<span><i>Sv ${i + 1}</i>${v}</span>`).join('')}</div>
      <p class="yus"><b>5. seviyede ustalık:</b> ${s.m}</p>
      ${es ? `<div class="ybir tek"><button data-act="ysec" data-i="${es}">${YG.img(es)}<span>${bul(es).n} ile birleşir</span></button><b aria-hidden="true">=</b><button data-act="ysec" data-i="${F.id}">${YG.img(F.icon||F.id)}<span>${F.n}</span></button></div>` : ''}`;
  }
  function view() {
    const c = M.char(id), st = M.st().chars[id], F = D.FUSIONS[id], kilit = st.lv < 1;
    const kutu = (s, cls = '') => `<button class="yk ${cls} ${s.id === sec ? 'on' : ''}" data-act="ysec" data-i="${s.id}" aria-pressed="${s.id === sec}">${YG.img(s.icon||s.id)}<span>${s.n}</span></button>`;
    return `<div class="chead"><button class="tile fb" data-act="back" aria-label="Geri" style="font-size:20px;padding:0 14px">‹</button><span class="lo bas8" style="flex:1">YETENEKLER</span></div>
      <div class="ykar"><button class="tile fb" data-act="yonceki" aria-label="Önceki karakter">‹</button><div class="tile ptile" style="--rb:${M.col(id)}">${M.portrait(id)}</div><div class="ykn"><b class="lo">${c.n.toLocaleUpperCase('tr-TR')}</b><span class="sub">${kilit ? `Kilitli · kart ${M.fmt(Math.min(st.cards, c.unlock))}/${c.unlock}` : 'Sv. ' + st.lv}</span></div><button class="tile fb" data-act="ysonraki" aria-label="Sonraki karakter">›</button></div>
      ${id==='v2_akim'?'<p class="sub yac"><b>Kapasitör:</b> İsabet ve hareket ile yük biriktir. 100 yükte otomatik deşarj; en az 4 sn arayla. Birleşim seçimin deşarjı değiştirir.</p>':''}
      <h3 class="lo yb">Kendi yetenekleri</h3><p class="sub yac">${kilit ? 'Karakteri açınca savaşta' : 'Savaşta'} level atladıkça kart olarak çıkar.</p>
      <div class="yiz">${kit(id).map(s => kutu(s)).join('')}${F ? (YOLLAR.paths[id]||[F]).map(f=>kutu(f,'bir')).join('') : ''}</div>
      <h3 class="lo yb">Ortak yetenekler</h3><p class="sub yac">Bütün karakterlerde çıkabilir.</p>
      <div class="yiz">${ortak(id).map(s => kutu(s)).join('')}</div>
      ${sec === null ? '' : `<div class="cpanel ydet" aria-live="polite">
        <button class="panel-close" data-act="yclose" aria-label="Yetenek ayrıntılarını kapat">×</button>
        <div class="y-scroll">${detay(c)}</div>
      </div>`}`;
  }
  function act(a, ds) {
    if (a === 'ysec') sec = sec === ds.i ? null : ds.i;
    else { const L = D.V2.active().map(c => c.id), n = L.length; show(L[(L.indexOf(id) + (a === 'ysonraki' ? 1 : n - 1)) % n]); }
    M.render();
  }
  return { show, view, act, close, cur: () => id };
};
