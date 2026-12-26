// Kaydı metne çevirir ve metinden okur (Ayarlar > Kaydı kopyala / yükle). Yalnız metin ve denetim; kaydı yerine koymak meta.js'te.
// Biçim: ZD1.<özet>.<base64url>. Özet, eksik kopyalanan metni yakalar.
window.KAYIT = (() => {
  const ozet = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
  function yaz(st) {
    const b = new TextEncoder().encode(JSON.stringify(st)); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
    const k = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); return `ZD1.${ozet(k)}.${k}`;
  }
  const HATA = { bos: 'Önce kayıt metnini yapıştır.', bicim: 'Bu bir Zindan Dalgaları kaydı değil.', eksik: 'Metin eksik ya da bozuk. Hepsini kopyalayıp yeniden dene.' };
  // Metin başkasından da gelebilir: ekrana yazılan alanlara HTML giremez, sayı beklenen yerde sayı olur.
  let adet = 0;
  function temiz(o, d = 0) {
    if (++adet > 30000 || d > 8) return false;
    if (o === null || typeof o === 'boolean') return true;
    if (typeof o === 'number') return Number.isFinite(o) && Math.abs(o) < 1e15;
    if (typeof o === 'string') return o.length <= 80 && !/[<>"'`&\\]/.test(o);
    if (Array.isArray(o)) return o.every(x => temiz(x, d + 1));
    return Object.entries(o).every(([k, v]) => k.length <= 60 && !/[<>"'`&\\]/.test(k) && k !== '__proto__' && temiz(v, d + 1));
  }
  const tur = x => Array.isArray(x) ? 'dizi' : x === null ? 'yok' : typeof x, tam = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  // ornek: boş kayıt; aynı alanların türü tutmalı. Yerleri: yuva sayısı 4, tasarım 2, nadirlik 4, artı 9
  function sekil(s, ornek) {
    if (tur(s) !== 'object' || s.v !== 1 || tur(s.chars) !== 'object') return false;
    for (const k in ornek) if (k in s && tur(s[k]) !== tur(ornek[k])) return false;
    if (!['gold', 'gems', 'plv'].every(k => !(k in s) || s[k] >= 0)) return false;
    if (!Object.values(s.chars).every(c => tur(c) === 'object' && tam(c.lv, 0, 20) && c.cards >= 0)) return false;
    return (s.inv || []).every(x => tur(x) === 'object' && tam(x.u, 0, 1e9) && tam(x.s, 0, 3) && tam(x.d || 0, 0, 1) && tam(x.r, 0, 3) && tam(x.p || 0, 0, 9));
  }
  function oku(metin, ornek) {
    const m = String(metin || '').replace(/\s+/g, ''); if (!m) return { hata: HATA.bos };
    const p = m.split('.'); if (p[0] !== 'ZD1' || p.length !== 3) return { hata: m.includes('ZD1.') ? HATA.eksik : HATA.bicim };
    if (ozet(p[2]) !== p[1]) return { hata: HATA.eksik };
    try {
      const s = atob(p[2].replace(/-/g, '+').replace(/_/g, '/')), st = JSON.parse(new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0))));
      adet = 0; return temiz(st) && sekil(st, ornek) ? { st } : { hata: HATA.bicim };
    } catch { return { hata: HATA.eksik }; }
  }
  return { yaz, oku };
})();
