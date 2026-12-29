// AKIM — approved 16-bit artwork, native pixel animation frames and electrical effects.
(() => {
 const id='v2_akim',V=D.V2, ink='#101725', navy='#182b42',blue='#294e71',mid='#40799a',cyan='#55dce9',light='#d4ffff',brass='#d6a76a',shadow='#4c5265';
 const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 function pen(a){const g=a.getContext('2d');const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
 const p=(pts,col)=>{for(let y=Math.max(0,Math.floor(Math.min(...pts.map(q=>q[1]))));y<Math.min(a.height,Math.ceil(Math.max(...pts.map(q=>q[1]))));y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [x1,y1]=pts[j],[x2,y2]=pts[i];if((y1>y+.5)!==(y2>y+.5))xs.push(x1+(x2-x1)*(y+.5-y1)/(y2-y1));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=Math.ceil(xs[i]-.5),h=Math.ceil(xs[i+1]-.5);r(l,y,h-l,1,col);}}};
 const l=(pts,col,w=1)=>{for(let i=1;i<pts.length;i++){let [x,y]=pts[i-1], [X,Y]=pts[i],dx=Math.abs(X-x),dy=-Math.abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1,e=dx+dy;while(true){r(x-Math.floor(w/2),y-Math.floor(w/2),w,w,col);if(x===X&&y===Y)break;let e2=2*e;if(e2>=dy){e+=dy;x+=sx;}if(e2<=dx){e+=dx;y+=sy;}}}};
 return {g,r,p,l};}
 // Source art is decoded once, synchronously. No network image loads or per-frame resampling.
 function decode(q){const a=cv(q.w,q.h),g=a.getContext('2d'),d=g.createImageData(q.w,q.h),pal=atob(q.p),r=atob(q.r);let pos=0;
   for(let z=0;z<r.length;z+=2){const n=r.charCodeAt(z),k=r.charCodeAt(z+1)*4;for(let j=0;j<n;j++){for(let l=0;l<4;l++)d.data[pos++]=pal.charCodeAt(k+l);}}
   if(pos!==d.data.length)throw Error('Akım art data length');g.putImageData(d,0,0);return a;
 }
 const art=decode(AKIM_ART.portrait),frames=AKIM_ART.frames.map(decode),sprites=new Map();
 // Separate menu art from the deliberately compact battle sprite. Nearest-neighbor, prepared once.
 const battle={w:56,h:50,ax:28,ay:46,handX:17,handY:23};
 const battleFrames=frames.map(src=>{const a=cv(battle.w,battle.h),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,0,0,a.width,a.height);return a;});
 const face=cv(26,26);{const g=face.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(art,8,0,35,35,0,0,26,26);}
 // Powered form adds a sharp one-pixel electrical outline to each moving/attack pose.
 function sprite(frame,form){if(!form||frame===8)return battleFrames[frame];if(sprites.has(frame))return sprites.get(frame);
   const src=battleFrames[frame],{w,h}=battle,a=cv(w,h),g=a.getContext('2d'),d=src.getContext('2d').getImageData(0,0,w,h),o=g.createImageData(w,h),stride=w*4;
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(d.data[i+3]||![i-4,i+4,i-stride,i+stride].some(j=>d.data[j+3]>0))continue;
     o.data.set([62,229,240,255],i);}
   g.putImageData(o,0,0);g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#46ddff25';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';sprites.set(frame,a);return a;
 }
 function portrait(a,h,o={}){if(h!==id)return false;const d=a.clientWidth?Math.min(2,devicePixelRatio||1):1,W=Math.round((a.clientWidth||a.width)*d),H=Math.round((a.clientHeight||a.height)*d);if(!W||!H)return true;
   if(a.width!==W)a.width=W;if(a.height!==H)a.height=H;const g=a.getContext('2d');g.imageSmoothingEnabled=false;
   g.fillStyle='#101522';g.fillRect(0,0,W,H);g.fillStyle='#192238';g.fillRect(Math.round(W*.10),Math.round(H*.05),Math.round(W*.8),Math.round(H*.9));
   const src=H<=60*d&&W<=90*d?face:art,q=Math.min((W-4)/src.width,(H-4)/src.height);
   const w=Math.round(src.width*q),ht=Math.round(src.height*q);g.drawImage(src,Math.round((W-w)/2),Math.round((H-ht)/2),w,ht);
   if(o.gold){g.strokeStyle=brass;g.lineWidth=Math.max(2,W/48);g.strokeRect(2,2,W-4,H-4);}if(o.locked){g.fillStyle='#090b1588';g.fillRect(0,0,W,H);}return true;
 }
 const oldP=MENU8.portre,oldR=R.portrait,oldV=V.portrait;MENU8.portre=(a,h,o)=>portrait(a,h,o)||oldP(a,h,o);R.portrait=(a,h,g,col)=>portrait(a,h,{gold:g})||oldR(a,h,g,col);V.portrait=(a,h,o)=>portrait(a,h,o)||oldV(a,h,o);
 function px(a){const b=PX.buf(a.width,a.height),d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let i=0;i<b.d.length;i++){if(d[4*i+3]<128)continue;b.d[i]=PX.ID[P8.renk('#'+[d[4*i],d[4*i+1],d[4*i+2]].map(x=>x.toString(16).padStart(2,'0')).join(''))];}return b;}
 const hf=cv(22,22);hf.getContext('2d').imageSmoothingEnabled=false;hf.getContext('2d').drawImage(face,0,0,22,22);FIGUR8.yuz[id]=px(hf);FIGUR8.portre[id]=px(art);
 V.akimArt={face:hf,portrait:art,frames,battleFrames,battle};
 const icon=(k)=>{const a=cv(48,48),{r,p,l}=pen(a);r(0,0,48,48,'#111b2b');p([[4,12],[12,4],[36,4],[44,12],[44,36],[36,44],[12,44],[4,36]],'#233e56');
 const zap=(pts,col=cyan)=>{l(pts,'#102a42',7);l(pts,col,4);l(pts,light,1);};
 const dot=(x,y)=>{r(x-3,y-3,7,7,blue);r(x-2,y-2,5,5,cyan);r(x-1,y-1,3,3,light);};
 if(k==='a'){dot(24,24);for(const [x,y] of [[10,12],[37,12],[24,38]]){l([[24,24],[x,y]],mid,2);dot(x,y);}}
 else if(k==='b'||k==='y1'){zap([[6,16],[17,13],[14,24],[28,18],[25,29],[41,25]]);zap([[28,18],[35,10],[40,12]]);if(k==='y1')zap([[25,29],[34,37],[42,35]]);}
 else if(k==='c'||k==='y2'){p([[6,12],[12,6],[25,7],[30,4],[42,11],[39,16],[8,16]],'#648aa1');zap([[26,9],[17,23],[25,23],[18,37],[29,32]]);if(k==='y2')zap([[37,13],[31,22],[37,25],[30,39]]);l([[8,38],[17,41],[32,41],[40,38]],mid,2);}
 else if(k==='d'){p([[24,6],[39,13],[37,30],[24,42],[11,30],[9,13]],cyan);p([[24,10],[35,16],[33,28],[24,37],[15,28],[13,16]],navy);zap([[27,15],[20,25],[27,25],[23,33]]);}
 else if(k==='e'){zap([[5,35],[16,30],[14,24],[26,23],[23,14],[39,9]]);l([[13,39],[24,34],[22,29],[34,28],[32,20],[42,17]],mid,2);}
 else if(k==='f'){for(let j=0;j<4;j++)l([[8,12+j*7],[16,12+j*7],[22,15+j*7],[30,12+j*7],[39,12+j*7]],brass,3);zap([[24,6],[20,19],[28,21],[23,40]]);}
 else if(k==='u'){for(let n=0;n<8;n++){let a=n*Math.PI/4;zap([[24,24],[Math.round(24+8*Math.cos(a+.2)),Math.round(24+8*Math.sin(a+.2))],[Math.round(24+17*Math.cos(a)),Math.round(24+17*Math.sin(a))]]);}dot(24,24);}
 else if(k==='g'){r(21,14,6,25,brass);r(23,12,2,25,light);r(12,38,24,4,blue);dot(24,10);zap([[24,10],[12,16],[15,23],[5,27]]);zap([[24,10],[36,15],[33,23],[42,25]]);}
 else if(k==='h'){p([[7,19],[11,11],[20,12],[25,7],[37,10],[41,19]],'#7b99ac');for(let j=0;j<3;j++)zap([[13+j*10,20],[10+j*10,29],[15+j*10,29],[12+j*10,39]]);}
 else if(k==='i'){dot(12,24);zap([[12,24],[23,24],[30,14],[39,12]]);zap([[23,24],[30,34],[39,36]]);dot(39,12);dot(39,36);}
 else if(k==='j'){p([[6,24],[16,12],[31,12],[42,24],[31,36],[16,36]],cyan);p([[11,24],[19,17],[29,17],[37,24],[29,31],[19,31]],ink);dot(24,24);}
 else {p([[22,7],[30,8],[32,17],[28,22],[35,28],[40,41],[29,37],[23,29],[20,39],[10,42],[15,28],[20,21],[17,15]],k==='y3'?light:cyan);zap([[7,12],[12,17],[8,26],[14,31]]);zap([[34,8],[40,16],[35,21],[43,29]]);}
 return a;};
 for(const k of ['a','b','c','d','e','f','u','g','h','i','j','k','y1','y2','y3']){const a=icon(k),m=cv(16,16),g=m.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(a,0,0,16,16);GORSEL8.yetenek[id+'_'+k]=px(a);GORSEL8.yetenekK[id+'_'+k]=px(m);}
 GORSEL8.ozel[id]=GORSEL8.ozelO[id]=GORSEL8.yetenek[id+'_f'];GORSEL8.ozelK[id]=GORSEL8.yetenekK[id+'_f'];
 const oldHero=FG8.kahraman;FG8.kahraman=(c,s,t)=>{if(s.ch.id!==id)return oldHero(c,s,t);const p=s.p,st=s.hx.st;
   const close=e=>e&&e.hp>0&&((e.x-p.x)**2+(e.y-p.y)**2)<p.range*p.range;
   let f=p.atkAnim>0?(p.atkAnim>.52?6:7):p.atkT>0&&p.atkT<.11&&(close(s.boss)||s.en.some(close))?5:p.moving?1+Math.floor(t*11)%4:0;
   if(st.ult>3.76&&st.casts>0)f=8;
   const shown=sprite(f,st.form>0);
   FG8.golge(c,p.x,p.y,10);
   if(st.form>0&&p.moving)P8.bas(c,shown,p.x-p.vx*.06,p.y-p.vy*.06,{ax:battle.ax,ay:battle.ay,flip:p.f<0,alfa:.25});
   P8.bas(c,shown,p.x,p.y,{ax:battle.ax,ay:battle.ay,flip:p.f<0,alfa:p.inv>0&&Math.floor(t*10)%2?.65:1});
   if(st.shield||p.shield||p.manaShield)FG8.halka(c,p.x,p.y-14,35,'T',0,.9);
 };
 const oldFx=V.drawFx,TAU=Math.PI*2;
 V.drawFx=(c,s,ground)=>{if(s.ch.id!==id)return oldFx(c,s,ground);const st=s.hx.st,u=1/c.getTransform().a,m=c.getTransform();c.save();c.lineCap='square';c.lineJoin='bevel';
 const vis=(x,y,r=80)=>{const X=m.a*x+m.e,Y=m.d*y+m.f;return X>-r*m.a&&Y>-r*m.d&&X<c.canvas.width+r*m.a&&Y<c.canvas.height+r*m.d;};
 const ring=(x,y,r)=>{c.beginPath();c.ellipse(x,y,r,r*.58,0,0,TAU);c.stroke();};
 const bolt=(x,y,tx,ty,seed,power=1,branch=true)=>{const dx=tx-x,dy=ty-y,len=Math.hypot(dx,dy)||1,n=Math.max(3,Math.min(11,Math.ceil(len/16))),pts=[[x,y]];for(let i=1;i<n;i++){let v=Math.sin(seed*2.7+i*17.14)*Math.min(21,len*.18);pts.push([x+dx*i/n-dy/len*v,y+dy*i/n+dx/len*v]);}pts.push([tx,ty]);c.beginPath();for(const [i,q] of pts.entries())i?c.lineTo(...q):c.moveTo(...q);c.strokeStyle='#123c61';c.lineWidth=4*u*power;c.stroke();c.strokeStyle=cyan;c.lineWidth=2*u*power;c.stroke();c.strokeStyle=light;c.lineWidth=u*power;c.stroke();if(branch&&len>45){const q=pts[Math.floor(n*.6)];bolt(q[0],q[1],q[0]+dy*.23+dx*.14,q[1]-dx*.23+dy*.14,seed+2,.7,false);}};
 if(ground){for(const z of st.zones){if(!vis(z.x,z.y,100))continue;c.globalAlpha=Math.min(.75,z.t);bolt(z.x,z.y,z.tx,z.ty,Math.floor(z.x),.8,false);}for(const q of st.pending){if(!vis(q.x,q.y,q.r))continue;c.globalAlpha=.5;c.strokeStyle=cyan;c.lineWidth=u;ring(q.x,q.y,q.r);c.globalAlpha=.18;ring(q.x,q.y,q.r*(.4+.6*q.t/q.dur));}for(const q of st.rods){if(!vis(q.x,q.y))continue;c.globalAlpha=.45;c.strokeStyle=mid;c.lineWidth=u;ring(q.x,q.y,150);c.globalAlpha=1;c.fillStyle=ink;c.fillRect(q.x-4*u,q.y-18*u,8*u,19*u);c.fillStyle=brass;c.fillRect(q.x-2*u,q.y-17*u,4*u,15*u);c.fillStyle=light;c.fillRect(q.x-3*u,q.y-19*u,6*u,4*u);}}
 else {for(const [e,q] of st.marks){if(q.n<1||!vis(e.x,e.y))continue;c.globalAlpha=.8;c.fillStyle=cyan;for(let i=0;i<Math.min(3,q.n);i++)c.fillRect(e.x+(i-1)*4*u,e.y-24-3*u,2*u,2*u);}
 for(const f of st.fx){if(!vis(f.x,f.y,240)&&!vis(f.tx,f.ty,240))continue;const q=f.t/f.d;c.globalAlpha=Math.min(1,q*2);
 if(f.k==='arc'||f.k==='super'||f.k==='rod')bolt(f.hand?s.p.x+s.p.f*battle.handX*u:f.x,f.hand?s.p.y-battle.handY*u:f.y-12,f.tx,f.ty-12,f.seed,f.k==='super'?1.4:1);
 else if(f.k==='strike'){bolt(f.x-46,f.y-220,f.x,f.y-6,f.seed,1.45);c.strokeStyle=light;c.lineWidth=u;ring(f.x,f.y,f.r*(1-q*.55));}
 else{c.strokeStyle=cyan;c.lineWidth=u;const r=f.r*(.35+.65*(1-q));ring(f.x,f.y,r);for(let i=0;i<7;i++){const a=i*TAU/7+f.seed;c.fillStyle=light;c.fillRect(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.58,2*u,2*u);}}}
 }c.restore();};
})();
