// Yetenek görselleri: her yeteneğin tek resmi, göründüğü her yerde aynı. Dosya: gorsel/yetenek/<yetenek id>.webp
// Siluetler game-icons.net (CC BY 3.0); renk, ışık ve sahne bize ait. Betik: arayuz/yetenek-kartlari/kaynak/uret.py
(() => {
  const yol = id => 'gorsel/yetenek/' + id + '.webp';
  const img = (id, cls = '') => `<img class="yg ${cls}" src="${yol(id)}" alt="" width="240" height="240" draggable="false" decoding="async">`;
  const tut = {}; // tarayıcı belleğinde kalsın, kart açılınca beklemesin
  window.YG = { img, yol, hazirla: ids => ids.forEach(id => { if (!tut[id] && !window.GORSEL8?.yetenek?.[id]) { tut[id] = new Image(); tut[id].src = yol(id); } }) };
})();
