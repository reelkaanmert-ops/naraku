// Naraku 2.0: palette-based original pixel art, cached at native resolution.
(() => {
 const V=D.V2, TAU=Math.PI*2, ink='#10131c', cache=new Map();
 const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a;};
 function sprite(h,frame=0,gold=false){
   const key=h.id+':'+frame+':'+gold;if(cache.has(key))return cache.get(key);
   const cv=canvas(48,56),g=cv.getContext('2d'), b=h.c,l=h.lc, s=h.shape;
   const rect=(x,y,w,z,col)=>{g.fillStyle=col;g.fillRect(x,y,w,z);};
   const poly=(arr,col)=>{ // stepped scanline rasterization, no antialiased edges
     for(let y=0;y<56;y++){let xs=[];for(let i=0,j=arr.length-1;i<arr.length;j=i++){let [x1,y1]=arr[j],[x2,y2]=arr[i];if((y1>y+.5)!==(y2>y+.5))xs.push(x1+(x2-x1)*(y+.5-y1)/(y2-y1));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)rect(Math.ceil(xs[i]),y,Math.max(0,Math.floor(xs[i+1])-Math.ceil(xs[i])+1),1,col);}
   };
   const robe=['witch','raven','vampire','rune','gravity','crown','mist','spirit','mask','cosmic'].includes(s);
   const hood=['witch','raven','rune','mist','mask','gravity'].includes(s);
   const armor=['armor','tech','shield','metal','solar','cosmic','coil'].includes(s);
   const bob=frame===1?1:0, attack=frame===3;
   g.translate(0,bob);
   if(robe){poly([[12,26],[34,26],[43,50],[36,53],[10,53],[5,48]],ink);poly([[15,28],[31,28],[38,48],[28,49],[24,43],[19,50],[10,49]],b);rect(13,34,3,13,l);}
   else {rect(13,40,10,13,ink);rect(26,40,10,13,ink);rect(16,41,5,9,b);rect(28,41,5,9,b);if(frame===1){rect(11,50,10,4,ink);rect(28,47,11,4,ink);}else if(frame===2){rect(13,47,10,4,ink);rect(27,50,11,4,ink);}else{rect(12,50,12,4,l);rect(25,50,12,4,l);}}
   // broad torso with layered collar and gauntlets
   poly([[13,22],[35,22],[40,29],[36,43],[12,43],[7,29]],ink);
   poly([[15,24],[32,24],[36,29],[32,40],[15,40],[11,29]],b);
   poly([[13,25],[19,27],[23,34],[15,36],[11,31]],l);rect(17,37,15,3,ink);rect(22,37,5,3,l);
   rect(7,31,7,12,ink);rect(8,32,4,8,b);rect(35,30,7,attack?5:12,ink);rect(36,31,5,attack?4:8,l);
   if(attack){rect(39,27,8,6,l);rect(42,29,6,2,'#fff4d0');}
   if(armor){rect(9,23,9,6,l);rect(30,23,9,6,l);rect(20,28,8,7,ink);rect(22,30,4,3,l);}
   // distinctive heads, silhouettes and original accessories
   poly([[15,5],[31,5],[37,12],[35,23],[29,28],[18,28],[12,22],[11,12]],ink);
   if(hood){poly([[13,10],[24,2],[35,10],[39,24],[31,27],[29,12],[19,12],[17,28],[9,24]],b);rect(15,9,3,10,l);}
   else poly([[15,7],[30,7],[34,13],[32,24],[28,26],[19,26],[15,23],[14,13]],armor?b:'#bfa991');
   if(armor||hood||['weaver','multi','runner','ice'].includes(s)){rect(16,13,16,9,ink);rect(17,15,6,2,l);rect(26,15,5,2,l);rect(21,21,6,3,b);}
   else {rect(17,14,5,2,ink);rect(27,14,4,2,ink);rect(18,15,2,1,l);rect(27,15,2,1,l);rect(23,17,2,4,'#80695c');rect(21,23,7,1,ink);}
   switch(s){
    case 'coil':rect(11,3,4,14,l);rect(34,2,4,15,l);rect(18,4,12,3,l);poly([[23,27],[28,27],[25,31],[30,31],[20,39],[23,33],[19,33]],l);break;
    case 'armor':rect(16,7,16,3,'#bac6d1');rect(13,19,5,5,l);rect(31,19,4,5,l);rect(8,44,5,5,l);rect(35,44,5,5,l);break;
    case 'shield':poly([[5,25],[13,23],[20,28],[19,40],[12,47],[5,40],[2,32]],ink);poly([[6,27],[13,26],[17,30],[16,39],[12,43],[7,38],[5,31]],l);rect(10,29,4,11,b);rect(7,32,10,3,b);break;
    case 'weaver':for(let i=0;i<3;i++){rect(4+i*2,24+i*3,2,10,l);rect(42-i*2,24+i*3,2,10,l);}rect(21,8,5,4,l);break;
    case 'mask':poly([[12,12],[14,1],[20,9],[27,7],[35,1],[36,14]],l);rect(4,35,4,15,b);rect(39,21,4,25,l);break;
    case 'gravity':for(let i=0;i<3;i++){rect(4,10+i*11,5,4,l);rect(39,7+i*12,5,4,l);}rect(21,7,6,4,l);break;
    case 'raven':poly([[12,25],[1,18],[5,31],[1,39],[16,35]],b);poly([[33,25],[47,19],[43,34],[46,39],[32,35]],b);rect(8,29,7,2,l);rect(33,29,6,2,l);break;
    case 'vampire':poly([[12,9],[13,4],[22,2],[33,4],[37,11],[31,9],[28,14],[25,9],[15,14]],ink);rect(18,23,2,4,l);rect(29,23,2,4,l);rect(3,29,6,3,l);break;
    case 'rune':rect(18,4,12,3,l);rect(22,7,4,5,l);rect(23,29,2,12,l);rect(19,33,10,2,l);break;
    case 'flame':poly([[12,12],[14,4],[18,7],[24,0],[28,7],[34,3],[36,15],[28,11],[20,14]],l);rect(37,32,6,11,'#ef7436');rect(40,27,3,10,l);break;
    case 'bee':rect(14,5,2,6,l);rect(31,1,2,10,l);rect(12,1,5,4,l);rect(30,0,5,4,l);rect(2,25,9,10,'#d9e9e3');rect(37,25,9,10,'#d9e9e3');rect(14,32,20,3,ink);rect(14,38,20,3,l);break;
    case 'witch':poly([[9,11],[24,0],[37,11],[44,14],[5,14]],b);rect(10,12,26,2,l);rect(10,17,4,19,l);rect(33,17,4,19,l);rect(3,40,8,6,l);break;
    case 'tech':rect(20,4,8,4,l);rect(4,24,8,8,ink);rect(6,26,4,4,l);rect(36,23,10,10,ink);rect(39,26,4,4,l);break;
    case 'flask':rect(14,8,20,5,b);rect(16,12,16,8,ink);rect(18,14,5,4,l);rect(26,14,5,4,l);rect(3,27,7,18,l);rect(4,29,5,6,b);break;
    case 'root':poly([[15,10],[10,0],[18,5],[23,1],[24,10],[30,2],[37,0],[34,12]],l);rect(2,33,9,13,b);rect(4,36,5,3,l);break;
    case 'fist':rect(11,7,26,4,'#e3d4b7');rect(9,32,10,9,l);rect(30,30,13,10,l);rect(14,34,5,2,b);break;
    case 'crown':poly([[13,12],[10,3],[20,9],[24,0],[29,8],[37,3],[34,12]],l);rect(20,28,8,3,l);break;
    case 'runner':poly([[9,11],[1,6],[8,16],[10,22],[14,14]],l);poly([[34,10],[47,6],[38,16],[35,22],[32,14]],l);rect(14,42,7,4,l);rect(27,42,7,4,l);break;
    case 'claw':for(let i=0;i<3;i++){rect(2+i*3,31,2,13,l);rect(37+i*3,29,2,13,l);}rect(15,6,19,4,b);break;
    case 'twins':poly([[14,9],[10,0],[20,6],[27,6],[38,1],[33,13]],l);rect(3,29,6,12,'#d8e9eb');rect(38,28,7,12,b);break;
    case 'martial':rect(12,6,23,4,l);rect(6,8,9,2,l);rect(3,10,10,2,b);rect(12,38,25,4,l);break;
    case 'spirit':poly([[11,9],[15,1],[22,6],[28,1],[34,9],[38,15],[31,12],[16,12]],l);rect(38,20,5,26,l);rect(36,23,9,4,b);break;
    case 'ice':poly([[12,10],[16,2],[24,6],[30,1],[36,12]],l);rect(4,32,7,10,l);rect(37,28,7,12,l);break;
    case 'multi':for(let i=0;i<4;i++){rect(7+i*10,4+(i%2)*2,5,5,['#ffac82','#ffe08c','#b4ecff','#ccadff'][i]);}break;
    case 'crescent':poly([[36,15],[45,7],[46,22],[40,36],[35,42],[32,36],[37,30],[42,17]],l);rect(9,8,4,17,b);break;
    case 'mist':rect(9,10,29,4,l);rect(4,30,13,3,l);rect(31,39,14,3,l);break;
    case 'sound':rect(7,11,7,12,l);rect(34,11,7,12,l);rect(2,30,9,5,l);rect(37,30,9,5,l);break;
    case 'cosmic':for(let i=0;i<6;i++){rect(34+(i%2)*5,27+Math.floor(i/2)*5,4,4,['#ffbc72','#8bf3e7','#ff859e','#e0b0ff','#f4f28c','#a3d2ff'][i]);}break;
    case 'solar':poly([[14,24],[34,24],[46,47],[33,50],[21,42],[5,51]],b);rect(18,15,5,2,l);rect(26,15,5,2,l);rect(21,28,6,5,l);break;
    case 'metal':poly([[12,12],[16,5],[31,5],[37,12],[32,14],[29,10],[18,10],[16,14]],l);rect(1,23,6,4,l);rect(41,36,6,4,l);break;
   }
   // restrained texture at the original pixel scale, not per-frame noise
   const shade='#090e1970';rect(30,28,3,12,shade);rect(16,38,5,2,shade);rect(27,40,5,5,shade);
   if(armor){rect(11,23,6,1,'#fff3ce');rect(31,23,6,1,'#fff3ce');rect(21,33,6,1,l);}
   if(!hood&&!armor){rect(18,19,2,2,'#aa8d78');rect(28,19,2,2,'#aa8d78');}
   if(gold){rect(15,37,2,3,'#f1c673');rect(31,37,2,3,'#f1c673');rect(12,50,4,2,'#f1c673');rect(32,50,4,2,'#f1c673');}cache.set(key,cv);return cv;
 }
 const miniCache=new Map();
 function mini(h,f,gold){const key=h.id+f+gold;if(!miniCache.has(key)){const a=canvas(28,33),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(sprite(h,f,gold),0,0,28,33);miniCache.set(key,a);}return miniCache.get(key);}
 function portrait(cv,id,o={}){
   const h=V.defs[id];if(!h)return false;const W=Math.round((cv.clientWidth||cv.width)*(cv.clientWidth?Math.min(2,devicePixelRatio||1):1)),H=Math.round((cv.clientHeight||cv.height)*(cv.clientHeight?Math.min(2,devicePixelRatio||1):1));if(!W||!H)return true;
   if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
   const art=sprite(h,0,!!o.gold);g.fillStyle='#121521';g.fillRect(0,0,W,H);
   g.fillStyle=h.c;g.globalAlpha=.25;g.fillRect(W*.12,H*.13,W*.76,H*.72);g.globalAlpha=1;
   const sz=Math.min(W/48,H/56)*1.12;g.drawImage(art,(W-48*sz)/2,(H-56*sz)/2,48*sz,56*sz);
   if(o.locked){g.fillStyle='#090b1588';g.fillRect(0,0,W,H);}return true;
 }
 const oldPortrait=MENU8.portre;MENU8.portre=(cv,id,o)=>portrait(cv,id,o)||oldPortrait(cv,id,o);
 const oldR=R.portrait;R.portrait=(cv,id,gold,col)=>portrait(cv,id,{gold})||oldR(cv,id,gold,col);
 // Palette buffers for the existing HUD and icon system; the high-res original stays in canvas.
 function pxbuf(a){const b=PX.buf(a.width,a.height),data=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let i=0;i<b.d.length;i++){if(data[4*i+3]<128)continue;const hex='#'+[data[4*i],data[4*i+1],data[4*i+2]].map(x=>x.toString(16).padStart(2,'0')).join('');b.d[i]=PX.ID[P8.renk(hex)];}return b;}
 for(const h of V.roster){
   const a=canvas(22,22),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(sprite(h),8,0,32,29,0,0,22,22);FIGUR8.yuz[h.id]=pxbuf(a);
   FIGUR8.portre[h.id]=pxbuf(sprite(h));
   for(const [i,sk] of D.SKILLS[h.id].entries()){
     const a=canvas(48,48),g=a.getContext('2d');g.fillStyle='#161725';g.fillRect(0,0,48,48);g.fillStyle=h.c;g.fillRect(4,4,40,40);
     g.imageSmoothingEnabled=false;g.drawImage(sprite(h,3),4,0,40,45);g.fillStyle=h.lc;
     if(i===0){g.fillRect(3,36,35,4);g.fillRect(32,29,4,12);}else if(i===1){for(let j=0;j<3;j++)g.fillRect(6+j*13,35-j*3,8,5);}else if(i===2){g.fillRect(5,4,38,3);g.fillRect(5,41,38,3);}else if(i===3){g.fillRect(8,34,32,4);g.fillRect(12,38,24,4);}else if(i===4){for(let j=0;j<4;j++)g.fillRect(5+j*10,40-j*3,5,4);}else if(i===5){g.fillRect(4,34,24,3);g.fillRect(8,40,24,3);}else {g.fillRect(2,2,44,3);g.fillRect(2,43,44,3);g.fillRect(2,5,3,38);g.fillRect(43,5,3,38);}
     GORSEL8.yetenek[sk.id]=pxbuf(a);const m=canvas(16,16),mg=m.getContext('2d');mg.imageSmoothingEnabled=false;mg.drawImage(a,0,0,16,16);GORSEL8.yetenekK[sk.id]=pxbuf(m);
     if(i===0){GORSEL8.ozel[h.id]=GORSEL8.yetenek[sk.id];GORSEL8.ozelO[h.id]=GORSEL8.yetenek[sk.id];GORSEL8.ozelK[h.id]=GORSEL8.yetenekK[sk.id];}
     for(const path of YOLLAR.paths[h.id])if(path.icon===sk.id){GORSEL8.yetenek[path.id]=GORSEL8.yetenek[sk.id];GORSEL8.yetenekK[path.id]=GORSEL8.yetenekK[sk.id];}
   }
 }
 const oldHero=FG8.kahraman;
 FG8.kahraman=(c,s,t)=>{const h=V.defs[s.ch.id];if(!h)return oldHero(c,s,t);const p=s.p,f=p.atkAnim>0?3:p.moving?1+(Math.floor(t*10)%2):0;
   FG8.golge(c,p.x,p.y,10);FG8.halka(c,p.x,p.y,25,P8.renk(h.lc),1,.4);
   P8.bas(c,mini(h,f,s.gold20),p.x,p.y,{actor:true,flip:p.f<0,alfa:p.inv>0&&Math.floor(t*12)%2?.55:1});
   if(p.shield||p.manaShield||s.hx.st.shield>0)FG8.halka(c,p.x,p.y-14,35,'T',0,.9);
 };
 const summons=new Map();
 function summonSprite(kind,col,phase){
   const key=kind+col+phase;if(summons.has(key))return summons.get(key);
   const a=canvas(22,20),g=a.getContext('2d'),r=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h);};
   if(kind==='bee'){
     const y=phase?4:1;r(2,y,7,6,'#243745');r(3,y+1,5,4,'#d0e6e9');r(13,y,7,6,'#243745');r(14,y+1,5,4,'#d0e6e9');
     r(5,8,12,9,ink);r(7,9,8,7,'#eeb445');r(9,9,2,7,'#513627');r(13,9,2,7,'#513627');r(16,11,4,4,'#df9c32');r(18,12,1,1,'#fff2cd');r(3,11,3,2,'#a7864c');
   }else if(kind==='bird'){
     r(8,7,7,9,ink);r(10,8,4,6,'#4c415c');r(14,8,4,4,'#59435e');r(17,10,3,2,'#b6b2a3');r(16,9,1,1,col);
     for(let i=0;i<4;i++){const y=(phase?7+i:10-i);r(7-i*2,y,3,5,ink);r(15+i,y,3,4,'#3a344d');r(7-i*2,y+1,2,2,col);}
   }else if(kind==='metal'){
     r(4,5,14,12,ink);r(6,7,10,8,'#657a93');r(8,8,6,6,'#253c51');r(9,9,4,4,col);r(3,9,3,4,'#b9cadd');r(16,9,3,4,'#b9cadd');r(7,17,3,2,col);r(12,17,3,2,col);
   }else if(kind==='ice'){
     r(9,1,4,3,'#e6faff');r(7,4,8,3,'#b4ebf1');r(5,7,12,8,'#294b69');r(7,7,4,7,col);r(12,7,3,8,'#638ab0');r(9,15,5,4,'#b4ebf1');r(3,9,3,3,'#dffbfc');r(17,9,3,3,'#dffbfc');
   }else{
     r(8,2,7,3,ink);r(6,5,11,6,ink);r(8,4,7,7,col);r(9,6,2,2,ink);r(13,6,2,2,ink);r(6,11,11,5,'#415a70');r(8,11,7,5,col);r(7,16,3,3,col);r(13,16,3,phase?2:3,col);r(4,11,3,3,col);r(17,11,3,3,col);
   }
   summons.set(key,a);return a;
 }
 function drawFx(c,s,ground){
   const h=V.defs[s.ch.id];if(!h)return;const st=s.hx.st,col=h.lc; c.save();const u=1/c.getTransform().a;c.lineCap='square';c.lineJoin='bevel';c.strokeStyle=col;c.fillStyle=col;
   const ring=(x,y,r,ratio=0.65)=>{c.beginPath();c.ellipse(x,y,r,Math.max(1,r*ratio),0,0,TAU);c.stroke();};
   if(ground){for(const z of st.zones){c.globalAlpha=.16*Math.min(1,z.t);c.beginPath();c.ellipse(z.x,z.y,z.r,z.r*.65,0,0,TAU);c.fill();c.globalAlpha=.42;c.lineWidth=u;ring(z.x,z.y,z.r);}}
   else{
     if(st.clone){c.globalAlpha=.5;P8.bas(c,V.rosterArt?.[h.id]?.battle[0]||mini(h,0,false),st.clone.x,st.clone.y,{...V.rosterArt?.[h.id]?.size,actor:true});c.globalAlpha=1;}
     for(const m of st.summons){const a=summonSprite(m.kind,col,Math.floor(s.t*10)%2);P8.bas(c,a,m.x,m.y,{actor:true,ax:11,ay:19,alfa:.9});}
     for(const f of st.fx){const q=f.t/f.d,x=f.x,y=f.y-12,tx=f.tx,ty=f.ty-12;c.globalAlpha=Math.min(1,q*2);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=u*(f.k==='beam'?3:2);
       if(f.r&&f.x===f.tx&&f.y===f.ty){const r=f.r*(.3+.7*(1-q));ring(x,y,r);if(['rune','ice','root','sound','crescent'].includes(f.k)){for(let i=0;i<8;i++){const a=i*TAU/8+q;c.fillRect(x+Math.cos(a)*r-2,y+Math.sin(a)*r*.65-3,u*2,u*3);}}}
       else {c.beginPath();c.moveTo(x,y);if(f.k==='bolt'){const dx=tx-x,dy=ty-y,len=Math.hypot(dx,dy)||1;for(let i=1;i<7;i++){const d=(i%2?1:-1)*7;c.lineTo(x+dx*i/7-dy/len*d,y+dy*i/7+dx/len*d);}}else if(['disc','bird','bee','crescent','claw'].includes(f.k))c.quadraticCurveTo((x+tx)/2+14,(y+ty)/2-35,tx,ty);
         c.lineTo(tx,ty);c.stroke();if(['beam','bolt','metal'].includes(f.k)){c.strokeStyle='#fff3dd';c.lineWidth=u;c.stroke();}if(['bird','bee','disc','metal'].includes(f.k)){c.fillRect(tx-3*u,ty-2*u,6*u,4*u);}if(f.k==='web'){c.strokeStyle='#e5eee8';for(let i=1;i<4;i++){const a=i/4;c.beginPath();c.moveTo(x+(tx-x)*a-8,y+(ty-y)*a-8);c.lineTo(x+(tx-x)*a+8,y+(ty-y)*a+8);c.stroke();}}}
     }
     if(st.spin>0){c.globalAlpha=.7;const p=s.p,a=s.t*15;c.lineWidth=3*u;for(let i=0;i<2;i++){c.beginPath();c.moveTo(p.x,p.y-20);c.lineTo(p.x+Math.cos(a+i*Math.PI)*s.p.range,p.y-20+Math.sin(a+i*Math.PI)*s.p.range);c.stroke();}}
   }
   c.restore();
 }
 V.portrait=portrait;V.drawFx=drawFx;
})();
