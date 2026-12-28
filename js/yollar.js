// Üç karakterlik deneme. İlk yol her zaman eski kayıtların birleşimidir.
window.YOLLAR = (() => {
  const paths = {};
  function add(hero,id,n,a,b,d) {
    const key = s => hero==='savasci' ? s : hero+'_'+s;
    (paths[hero] ||= [D.FUSIONS[hero]]).push({id,n,a:key(a),b:key(b),d,icon:key(a)});
  }
  add('kuyruklu','yorunge','Yörünge','motor','parca','Iskalayan en fazla 6 kıvılcım birikir. Sonraki yıldızla hedefe geri döner.');
  add('kuyruklu','cember','Ateş Çemberi','kuyruk','isik','Ateş izini kapat. İçeridekilere 4 kat hasar ver. Bekleme 3 sn.');
  add('savasci','misilleme','Misilleme','kalkan','demir','Aldığın hasarın üç katını biriktir. Kalkan hücumunda çevreye geri ver.');
  add('savasci','kandalgasi','Kan Dalgası','kan','genis','Fazla şifa birikir. Sonraki savuruşta ileriye doğru bir kan dalgası yayılır.');
  add('nefes','sutun','Alev Sütunu','derin','agiz','Tam dolu nefes iki kat uzağa ulaşır. Alev daralır, hasarı %60 artar.');
  add('nefes','salvo','Köz Salvosu','soluk','top','Hareket ederken kısa üflemelerin ayrıca patlayan bir ateş topu fırlatır.');
  function init(s,save) {
    const list=paths[s.ch.id];
    if(!list)return;
    const order=list.map(f=>f.id);
    if(!save) order.splice(Math.floor(Math.random()*3),1);
    s.route=save || {order,turn:0,wait:0,skip:{},active:null};
    const f=list.find(f=>f.id===s.route.active);
    if(f)s.fuse.f=f;
  }
  function eligible(s,f){
    const a=s.p.sk[f.a]||0,b=s.p.sk[f.b]||0;
    return a>=2&&b>=2&&a+b>=6;
  }
  function offer(s,cards,used,available) {
    const r=s.route, list=paths[s.ch.id];
    r.turn++;
    if(s.fuse.on)return;
    const ready=list.filter(f=>eligible(s,f)&&(r.skip[f.id]||0)<r.turn);
    if(ready.length){
      if(Math.random() < [.2,.35,.5,1][Math.min(r.wait,3)]){
        const f=ready[Math.floor(Math.random()*ready.length)];
        cards.push({fusion:f});r.wait=0;r.skip[f.id]=r.turn+2;
      }else r.wait++;
    }
    if(r.turn<=2){
      const path=list.find(f=>f.id===r.order[r.turn-1]);
      const pool=available.filter(k=>k.id===path.a||k.id===path.b);
      const sk=pool[Math.floor(Math.random()*pool.length)];
      if(sk){cards.push({sk,pool:'kit',lv:(s.p.sk[sk.id]||0)+1});used.add(sk.id)}
    }
  }
  // Son dört saniyede yürünmüş kapalı yolun içinde kalan hedefler.
  function trail(s,dt,A){
    const p=s.p, f=s.fuse, pts=f.trace ||= [];
    f.clock=(f.clock||0)+dt;
    if(f.clock<.07)return;
    f.clock=0;
    while(pts.length&&s.t-pts[0].t>4)pts.shift();
    if(!p.moving||s.t<(f.cool||0))return;
    if(pts.length&&A.dist2(p,pts[pts.length-1])>90*90)pts.length=0;
    pts.push({x:p.x,y:p.y,t:s.t});
    for(let j=0;j<pts.length-2;j++){
      if(s.t-pts[j].t<1||A.dist2(p,pts[j])>28*28)continue;
      const poly=pts.slice(j);
      let area=0;
      for(let i=0,a=p;i<poly.length;a=poly[i++])area+=a.x*poly[i].y-a.y*poly[i].x;
      if(Math.abs(area)<2000)continue;
      for(const e of A.targets()){
        let inside=false;
        for(let i=0,a=p;i<poly.length;a=poly[i++]){
          const b=poly[i];
          if((a.y>e.y)!==(b.y>e.y)&&e.x<(b.x-a.x)*(e.y-a.y)/(b.y-a.y)+a.x)inside=!inside;
        }
        if(inside)A.hurt(e,p.dmg*4,{kb:16});
      }
      for(let i=0;i<poly.length;i+=3)s.fx.push({k:'ring',x:poly[i].x,y:poly[i].y,r:25,t:0,d:.32,col:'255,120,40'});
      f.cool=s.t+3;pts.length=0;break;
    }
  }
  function tick(s,dt,A){
    if(s.route.active==='cember')trail(s,dt,A);
    if(s.route.active==='yorunge'){
      const f=s.fuse;
      for(let i=0;i<(f.stock||0);i++){
        const a=s.t*3+i*Math.PI/3;
        if((f.sparkT||0)<=0)s.fx.push({k:'ring',x:s.p.x+Math.cos(a)*28,y:s.p.y-16+Math.sin(a)*16,r:6,t:0,d:.12,col:'255,215,80'});
      }
      f.sparkT=(f.sparkT||0)-dt;if(f.sparkT<=-dt)f.sparkT=.08;
    }
  }
  return {paths,init,offer,tick};
})();
