// GORSEL8: resim deposu. Her resim ilk istendiğinde bir kez çizilir, sonra aynı PX tamponu döner. Canvas için PX.cv(GORSEL8.yetenek.genis).
window.GORSEL8 = (() => {
  const dep = (src, n) => { const o = {}; for (const id of Object.keys(src)) Object.defineProperty(o, id, { enumerable: true, configurable: true, get() { const b = PX.on(PX.buf(n, n), src[id]); Object.defineProperty(o, id, { value: b, enumerable: true }); return b; } }); return o; };
  const orta = src => dep(Object.fromEntries(Object.keys(src).map(i => [i, () => PARCA.boy(28 / 48, src[i])])), 28); // 28×28: aynı kurulum bu boyda yeniden çizilir, küçültme değil
  return { ekipmanO: orta(Y8.E), ozelO: orta(Y8.O), yetenek: dep(Y8.R, 48), yetenekK: dep(Y8.K, 16), ekipman: dep(Y8.E, 48), ekipmanK: dep(Y8.EK, 16), ozel: dep(Y8.O, 48), ozelK: dep(Y8.OK, 16) };
})();
