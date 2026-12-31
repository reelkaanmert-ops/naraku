// Naraku v2.2: original character-specific 16-bit art, compact combat frames.
(() => {
 const V=D.V2,cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const decode=q=>{const a=cv(q.w,q.h),g=a.getContext('2d'),d=g.createImageData(q.w,q.h),p=atob(q.p),r=atob(q.r);let n=0;
   for(let i=0;i<r.length;i+=2){const count=r.charCodeAt(i),k=4*r.charCodeAt(i+1);for(let j=0;j<count;j++)for(let z=0;z<4;z++)d.data[n++]=p.charCodeAt(k+z);}
   if(n!==d.data.length)throw Error('Naraku art data length');g.putImageData(d,0,0);return a;};
 const px=a=>{const b=PX.buf(a.width,a.height),d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let i=0;i<b.d.length;i++){if(d[4*i+3]<128)continue;const hex='#'+[d[4*i],d[4*i+1],d[4*i+2]].map(x=>x.toString(16).padStart(2,'0')).join('');b.d[i]=PX.ID[P8.renk(hex)];}return b;};
 const all=V.rosterArt={},size={w:44,h:48,ax:22,ay:46},P=NARAKU_PIXEL;
 function resize(src,w,h,sx=0,sy=0,sw=src.width,sh=src.height,dx=0,dy=0,dw=w,dh=h){const a=cv(w,h),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,sx,sy,sw,sh,dx,dy,dw,dh);return a;}
 for(const h of V.roster){const q=window.NARAKU_ROSTER_ART?.[h.id];if(!q||h.id==='v2_akim')continue;
   const full=q.frames.map(decode),menu=P.menu(full[0]),face=resize(menu,22,22,11,0,18,18);
   const motion=P.roster(full),idle=P.upscale(motion.idle),walk=motion.walk.map(p=>P.upscale(p)),attack=motion.attack.map(p=>P.upscale(p)),ready=P.upscale(motion.ready);
   const battle=[idle,walk[1],attack[0]];
   all[h.id]={portrait:full[0],menu,frames:full,battle,face,size,logical:motion,walk,attack,ready};
   FIGUR8.portre[h.id]=px(menu);FIGUR8.yuz[h.id]=px(face);
 }
 function portrait(a,id,o={}){const q=all[id],h=V.defs[id];if(!q)return false;const d=a.clientWidth?Math.min(2,devicePixelRatio||1):1,W=Math.round((a.clientWidth||a.width)*d),H=Math.round((a.clientHeight||a.height)*d);if(!W||!H)return true;
   if(a.width!==W)a.width=W;if(a.height!==H)a.height=H;const g=a.getContext('2d');g.imageSmoothingEnabled=false;
   g.fillStyle='#101522';g.fillRect(0,0,W,H);g.fillStyle=h.c;g.globalAlpha=.24;g.fillRect(Math.round(W*.1),Math.round(H*.05),Math.round(W*.8),Math.round(H*.9));g.globalAlpha=1;
   const src=H<=60*d&&W<=90*d?q.face:q.menu,scale=Math.min((W-4)/src.width,(H-4)/src.height),w=Math.round(src.width*scale),ht=Math.round(src.height*scale);
   g.drawImage(src,Math.round((W-w)/2),Math.round((H-ht)/2),w,ht);
   if(o.gold){g.strokeStyle='#d6a76a';g.lineWidth=Math.max(2,W/48);g.strokeRect(2,2,W-4,H-4);}if(o.locked){g.fillStyle='#090b1588';g.fillRect(0,0,W,H);}return true;
 }
 const oldP=MENU8.portre,oldR=R.portrait,oldV=V.portrait;
 MENU8.portre=(a,id,o)=>portrait(a,id,o)||oldP(a,id,o);R.portrait=(a,id,g,col)=>portrait(a,id,{gold:g})||oldR(a,id,g,col);V.portrait=(a,id,o)=>portrait(a,id,o)||oldV(a,id,o);
 const oldHero=FG8.kahraman;FG8.kahraman=(c,s,t)=>{const q=all[s.ch.id];if(!q)return oldHero(c,s,t);const p=s.p,h=s.ch,st=s.hx.st;
   const moving=p.moving,step=Math.floor(t*9)%4;
   // No torso/face swapping in the walk cycle. Attack finishes with a short recovery and returns to the same idle stance.
   const shown=p.atkAnim>.52?q.attack[0]:p.atkAnim>.12?q.attack[1]:moving?q.walk[step]:q.battle[0];
   FG8.golge(c,p.x,p.y,10);
   P8.bas(c,shown,p.x,p.y,{actor:true,ax:size.ax,ay:size.ay,flip:p.f<0,alfa:p.inv>0&&Math.floor(t*10)%2?.65:1});
   if(p.shield||p.manaShield||st.shield>0)FG8.halka(c,p.x,p.y-14,35,'T',0,.9);
 };
 // Skill cards are now ability symbols rather than repeating the hero image.
 function icon(h,i){const a=cv(48,48),g=a.getContext('2d'),C=h.lc,B=h.c,K='#131b2b',L='#f5f1db';
   const r=(x,y,w,z,c)=>{g.fillStyle=c;g.fillRect(x,y,w,z);};
   const line=(pts,col,w=2)=>{for(let k=1;k<pts.length;k++){let [x,y]=pts[k-1], [X,Y]=pts[k],dx=Math.abs(X-x),dy=-Math.abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1,e=dx+dy;while(true){r(x-(w>>1),y-(w>>1),w,w,col);if(x===X&&y===Y)break;const q=e*2;if(q>=dy){e+=dy;x+=sx;}if(q<=dx){e+=dx;y+=sy;}}}};
   const ring=(x,y,rad,col,w=2)=>{const p=[];for(let n=0;n<=16;n++){const k=n*Math.PI/8;p.push([Math.round(x+Math.cos(k)*rad),Math.round(y+Math.sin(k)*rad)]);}line(p,col,w);};
   const bolt=pts=>{line(pts,K,7);line(pts,C,4);line(pts,L,1);};
   const diamond=(x,y,rad=5)=>{line([[x,y-rad],[x+rad,y],[x,y+rad],[x-rad,y],[x,y-rad]],C,3);r(x-1,y-1,3,3,L);};
   const theme=h.style;
   const motif=(x,y)=>{const t=(pts)=>pts.map(([a,b])=>[x+a,y+b]);
      if(['beam','metal','split'].includes(theme)){bolt(t([[-13,9],[-6,2],[5,-3],[14,-9]]));diamond(x-8,y+5,4);r(x+11,y-12,4,4,L);}
      else if(theme==='bounce'){ring(x,y,12,C,4);line(t([[-10,7],[8,-9],[12,1]]),L,3);}
      else if(theme==='web'){for(let j=0;j<8;j++){const z=j*Math.PI/4;line(t([[0,0],[Math.round(13*Math.cos(z)),Math.round(13*Math.sin(z))]]),C,1);}ring(x,y,7,L);ring(x,y,13,C);}
      else if(['clone','blackfire','chaos','mark','emotion','cosmic'].includes(theme)){diamond(x,y,12);diamond(x-12,y-9,4);diamond(x+12,y+9,4);}
      else if(['pull','root','mist','poison','sound','ice'].includes(theme)){ring(x,y,13,C,2);ring(x,y,8,L,2);for(let j=0;j<4;j++){const a=j*Math.PI/2;diamond(x+Math.round(10*Math.cos(a)),y+Math.round(10*Math.sin(a)),3);}}
      else if(theme==='swarm'||theme==='summon'||theme==='twins'){for(const [a,b] of [[0,-9],[-10,8],[10,8]]){diamond(x+a,y+b,5);line(t([[a-7,b-4],[a,b],[a+7,b-4]]),C,2);}}
      else if(theme==='fire'){bolt(t([[-10,12],[-13,2],[-4,-8],[-2,2],[6,-13],[12,-4],[10,10],[0,14]]));}
      else if(['combo','lash','god','crescent'].includes(theme)){for(let j=-1;j<=1;j++)bolt(t([[-12+j*4,10],[0+j*5,-2],[9+j*4,-12]]));}
      else bolt(t([[-12,10],[-4,-1],[2,3],[12,-10]]));
   };
   r(0,0,48,48,K);r(4,4,40,40,B);r(7,7,34,34,K);
   if(i===0)motif(24,24);
   else if(i===1){motif(24,24);diamond(7,9,3);diamond(41,38,3);}
   else if(i===2){ring(24,24,18,C,2);motif(24,24);}
   else if(i===3){line([[24,7],[39,14],[36,32],[24,41],[12,32],[9,14],[24,7]],C,4);diamond(24,23,7);}
   else if(i===4){bolt([[6,37],[14,32],[17,23],[26,29],[33,19],[42,12]]);r(8,15,4,4,C);r(22,10,4,4,L);}
   else if(i===5){for(let j=0;j<3;j++)bolt([[8,13+j*11],[18,13+j*11],[24,8+j*11],[37,8+j*11]]);}
   else {ring(24,24,18,C,3);motif(24,24);for(const [x,y] of [[7,7],[41,7],[7,41],[41,41]])diamond(x,y,3);}
   return a;
 }
 for(const h of V.roster){if(!all[h.id])continue;for(const [i,sk] of D.SKILLS[h.id].entries()){
   const a=icon(h,i),m=resize(a,16,16);GORSEL8.yetenek[sk.id]=px(a);GORSEL8.yetenekK[sk.id]=px(m);
   if(i===0){GORSEL8.ozel[h.id]=GORSEL8.ozelO[h.id]=GORSEL8.yetenek[sk.id];GORSEL8.ozelK[h.id]=GORSEL8.yetenekK[sk.id];}
   for(const path of YOLLAR.paths[h.id]||[])if(path.icon===sk.id){GORSEL8.yetenek[path.id]=GORSEL8.yetenek[sk.id];GORSEL8.yetenekK[path.id]=GORSEL8.yetenekK[sk.id];}
 }}
})();
