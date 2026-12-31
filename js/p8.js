// 8 bit savaş ızgarası: savaş küçük bir tampona çizilir, tam sayı katıyla büyütülür. Görseller 1:1 basılır, asla büyütülmez.
window.P8 = (() => {
  const EN = 178; // telefonda ekran genişliği en az bu kadar oyun pikseli
  // ekran ölçüsü (gerçek piksel) -> kat ve tampon boyu
  function izgara(w, h) { const k = Math.max(1, Math.min(Math.floor(w / EN), Math.floor(h / 300) || 1)); return { k, w: Math.ceil(w / k), h: Math.ceil(h / k) }; }
  // PX tamponu -> hazır tuval (bir kez üretilir, sonra her karede drawImage)
  function tuval(b) { if (!b.cv) { b.cv = document.createElement('canvas'); b.cv.width = b.w; b.cv.height = b.h; PX.blit(b, b.cv.getContext('2d')); } return b.cv; }
  // Savaş aktörlerinin yarım çözünürlüklü masaüstü kareleri yalnız bir kez üretilir.
  let actorScale=1;
  const smallActors=new WeakMap();
  function actorCanvas(cv) {
    if(actorScale===1)return cv;
    let a=smallActors.get(cv);
    if(!a){a=document.createElement('canvas');a.width=Math.max(1,Math.round(cv.width*.5));a.height=Math.max(1,Math.round(cv.height*.5));const g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,a.width,a.height);smallActors.set(cv,a);}
    return a;
  }
  // b görselini dünya noktasına (x, y) basar; ax, ay görselin o noktaya oturan pikseli (yoksa alt orta)
  function bas(c, b, x, y, o = {}) {
    const m=c.getTransform(), source=b.getContext?b:tuval(b), q=o.actor?actorScale:1, cv=o.actor?actorCanvas(source):source;
    const ax=Math.round((o.ax??(source.width>>1))*q), ay=Math.round((o.ay??source.height)*q), X=Math.round(m.a*x+m.c*y+m.e), Y=Math.round(m.b*x+m.d*y+m.f);
    const left=o.flip?X+ax-cv.width:X-ax;
    if(left>=c.canvas.width||left+cv.width<=0||Y-ay>=c.canvas.height||Y-ay+cv.height<=0)return;
    c.save(); c.setTransform(o.flip ? -1 : 1, 0, 0, 1, X, Y); if (o.alfa !== undefined) c.globalAlpha *= o.alfa; c.drawImage(cv, -ax, -ay); c.restore();
  }
  // göstergeler: birim = oyun pikseli, sol üst 0,0
  function duz(c, fn) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); fn(c, c.canvas.width, c.canvas.height); c.restore(); }
  // serbest renk -> paletteki en yakın harf
  const RK = {}; function renk(s) { if (RK[s]) return RK[s]; const t = document.createElement('canvas').getContext('2d'); t.fillStyle = s; const h = t.fillStyle, q = i => parseInt(h.slice(i, i + 2), 16); let b = 'w', e = 1e9; for (const k in PX.PAL) { const n = parseInt(PX.PAL[k].slice(1), 16), d = 2 * ((n >> 16) - q(1)) ** 2 + 4 * ((n >> 8 & 255) - q(3)) ** 2 + 3 * ((n & 255) - q(5)) ** 2; if (d < e) { e = d; b = k; } } return RK[s] = b; }
  return { renk, izgara, tuval, bas, duz, actorCanvas, get actorScale(){return actorScale;}, setActorScale(desktop){actorScale=desktop?.5:1;} };
})();
