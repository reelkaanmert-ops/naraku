// AKIM — bespoke pixel portrait, animated full-body poses and electrical effects.
(() => {
 const id='v2_akim',V=D.V2, ink='#101725', navy='#182b42',blue='#294e71',mid='#40799a',cyan='#55dce9',light='#d4ffff',brass='#d6a76a',shadow='#4c5265';
 const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 function pen(a){const g=a.getContext('2d');const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
 const p=(pts,col)=>{for(let y=Math.max(0,Math.floor(Math.min(...pts.map(q=>q[1]))));y<Math.min(a.height,Math.ceil(Math.max(...pts.map(q=>q[1]))));y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [x1,y1]=pts[j],[x2,y2]=pts[i];if((y1>y+.5)!==(y2>y+.5))xs.push(x1+(x2-x1)*(y+.5-y1)/(y2-y1));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const l=Math.ceil(xs[i]-.5),h=Math.ceil(xs[i+1]-.5);r(l,y,h-l,1,col);}}};
 const l=(pts,col,w=1)=>{for(let i=1;i<pts.length;i++){let [x,y]=pts[i-1], [X,Y]=pts[i],dx=Math.abs(X-x),dy=-Math.abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1,e=dx+dy;while(true){r(x-Math.floor(w/2),y-Math.floor(w/2),w,w,col);if(x===X&&y===Y)break;let e2=2*e;if(e2>=dy){e+=dy;x+=sx;}if(e2<=dx){e+=dx;y+=sy;}}}};
 return {g,r,p,l};}
 const art=cv(96,112);
 {const {r,p,l}=pen(art);
 r(0,0,96,112,'#101c2d');p([[5,97],[29,8],[67,0],[94,29],[87,102]],'#182f46');p([[14,95],[34,18],[64,11],[83,34],[75,102]],'#203f57');
 for(let i=0;i<16;i++)r((i*37+9)%92,(i*53+7)%108,1+(i%3===0),1,'#3c7891');
 const bg=[[2,26],[16,17],[11,34],[22,46],[10,62],[6,79]];l(bg,'#397da0',2);l([[86,6],[80,26],[91,38],[77,58],[90,73]],'#4eb3cb',1);
 // Long asymmetrical collar and sculpted coat
 p([[4,112],[8,87],[19,70],[32,59],[39,50],[61,52],[73,67],[90,82],[96,112]],ink);
 p([[6,112],[13,85],[32,70],[43,80],[54,71],[71,68],[88,85],[92,112]],navy);
 p([[13,85],[29,73],[37,77],[24,92],[20,112],[8,112]],blue);
 p([[67,72],[87,86],[91,112],[76,112],[75,92],[58,86]],blue);
 p([[20,74],[30,58],[31,48],[40,63],[48,78],[34,87],[26,84]],ink);
 p([[24,74],[31,55],[35,66],[44,78],[34,82]],mid);
 p([[62,49],[73,64],[73,77],[58,86],[52,77]],ink);
 p([[63,55],[68,65],[67,76],[57,79],[57,72]],blue);l([[63,56],[68,65],[67,74]],brass,2);
 p([[44,75],[52,76],[57,92],[53,112],[41,112],[45,94]],'#102134');l([[44,80],[49,91],[47,108]],'#7798a2',2);l([[54,85],[59,96],[58,112]],brass,2);
 p([[15,90],[25,85],[31,87],[23,95],[19,106],[11,106]],'#5b819a');l([[15,91],[26,87],[30,89]],brass,2);r(20,92,3,2,light);
 // human face, 3/4 view; windswept silver hair, visible cheek and neck
 p([[28,22],[42,12],[62,13],[74,25],[73,43],[69,56],[61,67],[49,70],[35,59],[29,48],[24,35]],ink);
 p([[35,29],[47,21],[63,24],[69,32],[67,49],[61,60],[52,65],[42,59],[35,48],[31,35]],'#a88070');
 p([[38,31],[48,24],[61,28],[65,37],[64,48],[58,56],[52,60],[45,53],[40,44]],'#e2b89b');
 p([[44,31],[57,28],[62,36],[59,41],[61,45],[58,49],[54,48],[53,57],[47,55],[42,47]],'#f3d7b6');
 p([[33,41],[37,39],[38,49],[34,50],[31,46]],'#c49b83');r(35,45,2,3,'#78596b');
 p([[42,40],[49,38],[52,40],[51,43],[44,43]],'#273140');r(45,40,5,2,light);r(48,40,2,2,cyan);
 p([[58,39],[64,37],[65,39],[64,42],[58,42]],ink);r(59,39,4,2,light);
 l([[54,39],[53,47],[57,48]],'#a77d70',1);l([[50,53],[55,54],[59,52]],'#775364',1);
 p([[42,55],[50,63],[58,62],[56,74],[48,77],[40,68]],'#a88070');p([[47,64],[53,67],[53,73],[48,74]],'#d5ad91');
 // unmistakable swept, uneven white crest with blue shadow layers
 p([[24,36],[20,22],[29,15],[26,8],[39,10],[47,2],[51,9],[66,3],[61,11],[77,10],[73,18],[82,25],[72,26],[71,37],[62,29],[60,25],[50,34],[49,29],[38,38],[38,30],[28,42]],ink);
 p([[25,25],[34,19],[30,12],[41,15],[48,6],[52,14],[66,7],[60,16],[74,14],[70,20],[78,25],[67,25],[67,32],[59,22],[51,29],[51,23],[38,33],[39,24],[28,34]],'#7298ac');
 p([[30,22],[42,16],[47,9],[51,17],[62,11],[58,19],[71,17],[65,23],[57,19],[46,26],[46,20],[35,29],[37,21]],'#e4eef0');
 p([[35,18],[46,12],[48,16],[58,12],[53,18],[44,20],[39,25],[40,19]],'#ffffff');
 l([[26,31],[28,25],[36,21]],'#4b6c84',2);l([[71,28],[68,23],[74,22]],'#b0cfda');
 // electrical scar and conductor earring
 l([[41,46],[43,48],[41,51],[43,54]],'#267ea1');r(36,51,2,4,brass);r(36,54,2,2,cyan);
 // gauntlet crossing foreground, exposed copper and ion coils
 p([[96,112],[62,112],[53,102],[57,93],[69,88],[76,73],[86,67],[90,76],[86,89],[96,91]],ink);
 p([[93,112],[66,112],[59,102],[63,95],[74,93],[85,77],[88,78],[83,94],[93,96]],'#314f6c');
 p([[66,98],[72,94],[79,98],[77,106],[68,107]],'#b78a58');p([[69,99],[73,97],[76,99],[75,104],[70,104]],cyan);r(71,99,3,3,light);
 l([[82,73],[88,68],[91,72],[86,81],[82,82]],'#d3a875',3);l([[82,76],[87,71],[88,73]],light,2);
 l([[93,100],[85,103],[79,109],[69,108]],cyan,2);
 l([[88,74],[92,65],[87,55],[94,48],[91,36]],'#2c8cbe',3);l([[88,74],[92,65],[87,55],[94,48],[91,36]],light,1);
 l([[66,99],[54,93],[58,87],[52,82]],cyan,2);l([[66,99],[54,93],[58,87],[52,82]],light,1);
 }
 const sprites=new Map();
 function sprite(frame=0,form=false,gold=false){const k=frame+':'+form+':'+gold;if(sprites.has(k))return sprites.get(k);const a=cv(43,45),{r,p,l}=pen(a);
 const b=frame>=1&&frame<=6?[0,-1,0,1,0,-1][frame-1]:0,walk=frame>=1&&frame<=6,atk=frame>=7,pose=atk?frame-7:0,step=walk?[0,-3,-5,0,3,5][frame-1]:0;
 const x=18,y=b;const tone=form?'#247d9a':navy,lit=form?light:mid,edge=form?cyan:ink;
 // coat tails and two independently posed legs
 p([[10,24+y],[25,25+y],[29+step/2|0,38],[23,42],[18,34],[12-step/2|0,42],[5,39]],edge);
 p([[11,27+y],[16,29+y],[13-step/2|0,38],[8,38]],form?'#46d8df':blue);
 p([[22,27+y],[25,29+y],[27+step/2|0,38],[23,39]],tone);
 for(const [xx,offset] of [[13,step],[22,-step]]){p([[xx-3,30],[xx+3,30],[xx+offset+3,41],[xx+offset+2,44],[xx+offset-5,44],[xx+offset-5,41]],ink);p([[xx-2,32],[xx+2,32],[xx+offset+1,40],[xx+offset-2,40]],tone);r(xx+offset-3,41,5,2,lit);}
 // torso, coat lapels, collar and conductors; distinct arms
 p([[9,14+y],[25,14+y],[29,19+y],[26,31+y],[11,31+y],[7,20+y]],edge);
 p([[11,16+y],[24,16+y],[26,20+y],[24,29+y],[13,29+y],[10,20+y]],tone);
 p([[11,15+y],[17,21+y],[14,26+y],[9,21+y]],lit);p([[23,15+y],[19,21+y],[22,25+y],[27,19+y]],blue);l([[19,22+y],[19,28+y]],gold?brass:cyan,1);
 p([[7,18+y],[11,20+y],[9,28+y],[5,30+y],[4,27+y]],ink);r(6,23+y,3,5,blue);r(5,27+y,3,2,brass);
 const arm=atk?[2,6,8,3][pose]||0:walk?Math.round(step/3):0, ay=atk?-Math.min(6,pose*3):0;
 p([[25,17+y],[29,18+y],[28+arm,21+y+ay],[31+arm,23+y+ay],[29+arm,27+y+ay],[24,25+y]],ink);
 r(27+arm,21+y+ay,4,5,blue);r(28+arm,21+y+ay,3,2,brass);r(29+arm,23+y+ay,2,2,light);
 // silver hair and face, recognisable even at game scale
 p([[10,8+y],[10,5+y],[16,3+y],[24,4+y],[27,9+y],[26,15+y],[22,19+y],[15,18+y],[10,14+y]],edge);
 p([[14,8+y],[23,8+y],[25,12+y],[23,16+y],[20,17+y],[15,15+y],[13,11+y]],form?'#49cdd9':'#d9b299');r(16,10+y,4,2,ink);r(17,10+y,3,1,light);r(23,10+y,2,1,light);r(20,15+y,3,1,shadow);
 p([[8,9+y],[10,4+y],[14,4+y],[14,0+y],[19,3+y],[26,0+y],[24,4+y],[30,5+y],[26,9+y],[22,7+y],[18,11+y],[18,7+y],[12,12+y]],'#a4c2cf');
 p([[11,5+y],[16,3+y],[19,5+y],[25,2+y],[23,5+y],[27,5+y],[21,7+y],[17,7+y],[14,9+y]],'#f0f6eb');r(11,14+y,2,2,brass);
 if(form){l([[9,14+y],[6,18+y],[8,22+y],[3,30]],cyan,1);l([[27,8+y],[32,12+y],[29,16+y],[34,22+y]],light,1);r(18,24+y,3,4,light);}
 sprites.set(k,a);return a;}
 function portrait(a,h,o={}){if(h!==id)return false;const d=a.clientWidth?Math.min(2,devicePixelRatio||1):1,W=Math.round((a.clientWidth||a.width)*d),H=Math.round((a.clientHeight||a.height)*d);if(!W||!H)return true;a.width=W;a.height=H;const g=a.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#101c2d';g.fillRect(0,0,W,H);const q=Math.max(W/96,H/112);g.drawImage(art,(W-96*q)/2,(H-112*q)/2,96*q,112*q);if(o.gold){g.strokeStyle=brass;g.lineWidth=Math.max(2,W/48);g.strokeRect(2,2,W-4,H-4);}if(o.locked){g.fillStyle='#090b1588';g.fillRect(0,0,W,H);}return true;}
 const oldP=MENU8.portre,oldR=R.portrait,oldV=V.portrait;MENU8.portre=(a,h,o)=>portrait(a,h,o)||oldP(a,h,o);R.portrait=(a,h,g,col)=>portrait(a,h,{gold:g})||oldR(a,h,g,col);V.portrait=(a,h,o)=>portrait(a,h,o)||oldV(a,h,o);
 function px(a){const b=PX.buf(a.width,a.height),d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let i=0;i<b.d.length;i++){if(d[4*i+3]<128)continue;b.d[i]=PX.ID[P8.renk('#'+[d[4*i],d[4*i+1],d[4*i+2]].map(x=>x.toString(16).padStart(2,'0')).join(''))];}return b;}
 const face=cv(22,22);face.getContext('2d').imageSmoothingEnabled=false;face.getContext('2d').drawImage(art,20,1,60,73,0,0,22,22);FIGUR8.yuz[id]=px(face);FIGUR8.portre[id]=px(art);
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
 const oldHero=FG8.kahraman;FG8.kahraman=(c,s,t)=>{if(s.ch.id!==id)return oldHero(c,s,t);const p=s.p,st=s.hx.st,f=p.atkAnim>0?7+Math.min(3,Math.floor((1-p.atkAnim)*4)):p.moving?1+Math.floor(t*12)%6:0;
 FG8.golge(c,p.x,p.y,10);if(st.form>0&&p.moving)P8.bas(c,sprite(f,true,s.gold20),p.x-p.vx*.06,p.y-p.vy*.06,{ax:18,flip:p.f<0,alfa:.3});P8.bas(c,sprite(f,st.form>0,s.gold20),p.x,p.y,{ax:18,flip:p.f<0,alfa:p.inv>0&&Math.floor(t*10)%2?.65:1});if(st.shield||p.shield||p.manaShield)FG8.halka(c,p.x,p.y-14,35,'T',0,.9);};
 const oldFx=V.drawFx,TAU=Math.PI*2;
 V.drawFx=(c,s,ground)=>{if(s.ch.id!==id)return oldFx(c,s,ground);const st=s.hx.st,u=1/c.getTransform().a,m=c.getTransform();c.save();c.lineCap='square';c.lineJoin='bevel';
 const vis=(x,y,r=80)=>{const X=m.a*x+m.e,Y=m.d*y+m.f;return X>-r*m.a&&Y>-r*m.d&&X<c.canvas.width+r*m.a&&Y<c.canvas.height+r*m.d;};
 const ring=(x,y,r)=>{c.beginPath();c.ellipse(x,y,r,r*.58,0,0,TAU);c.stroke();};
 const bolt=(x,y,tx,ty,seed,power=1,branch=true)=>{const dx=tx-x,dy=ty-y,len=Math.hypot(dx,dy)||1,n=Math.max(3,Math.min(11,Math.ceil(len/16))),pts=[[x,y]];for(let i=1;i<n;i++){let v=Math.sin(seed*2.7+i*17.14)*Math.min(21,len*.18);pts.push([x+dx*i/n-dy/len*v,y+dy*i/n+dx/len*v]);}pts.push([tx,ty]);c.beginPath();for(const [i,q] of pts.entries())i?c.lineTo(...q):c.moveTo(...q);c.strokeStyle='#123c61';c.lineWidth=4*u*power;c.stroke();c.strokeStyle=cyan;c.lineWidth=2*u*power;c.stroke();c.strokeStyle=light;c.lineWidth=u*power;c.stroke();if(branch&&len>45){const q=pts[Math.floor(n*.6)];bolt(q[0],q[1],q[0]+dy*.23+dx*.14,q[1]-dx*.23+dy*.14,seed+2,.7,false);}};
 if(ground){for(const z of st.zones){if(!vis(z.x,z.y,100))continue;c.globalAlpha=Math.min(.75,z.t);bolt(z.x,z.y,z.tx,z.ty,Math.floor(z.x),.8,false);}for(const q of st.pending){if(!vis(q.x,q.y,q.r))continue;c.globalAlpha=.5;c.strokeStyle=cyan;c.lineWidth=u;ring(q.x,q.y,q.r);c.globalAlpha=.18;ring(q.x,q.y,q.r*(.4+.6*q.t/q.dur));}for(const q of st.rods){if(!vis(q.x,q.y))continue;c.globalAlpha=.45;c.strokeStyle=mid;c.lineWidth=u;ring(q.x,q.y,150);c.globalAlpha=1;c.fillStyle=ink;c.fillRect(q.x-4*u,q.y-18*u,8*u,19*u);c.fillStyle=brass;c.fillRect(q.x-2*u,q.y-17*u,4*u,15*u);c.fillStyle=light;c.fillRect(q.x-3*u,q.y-19*u,6*u,4*u);}}
 else {for(const [e,q] of st.marks){if(q.n<1||!vis(e.x,e.y))continue;c.globalAlpha=.8;c.fillStyle=cyan;for(let i=0;i<Math.min(3,q.n);i++)c.fillRect(e.x+(i-1)*4*u,e.y-24-3*u,2*u,2*u);}
 for(const f of st.fx){if(!vis(f.x,f.y,240)&&!vis(f.tx,f.ty,240))continue;const q=f.t/f.d;c.globalAlpha=Math.min(1,q*2);
 if(f.k==='arc'||f.k==='super'||f.k==='rod')bolt(f.x,f.y-12,f.tx,f.ty-12,f.seed,f.k==='super'?1.4:1);
 else if(f.k==='strike'){bolt(f.x-46,f.y-220,f.x,f.y-6,f.seed,1.45);c.strokeStyle=light;c.lineWidth=u;ring(f.x,f.y,f.r*(1-q*.55));}
 else{c.strokeStyle=cyan;c.lineWidth=u;const r=f.r*(.35+.65*(1-q));ring(f.x,f.y,r);for(let i=0;i<7;i++){const a=i*TAU/7+f.seed;c.fillStyle=light;c.fillRect(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.58,2*u,2*u);}}}
 }c.restore();};
})();
