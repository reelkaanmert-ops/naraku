// Biome-specific enemy pools, elite skins and boss identities. Original cached pixel sprites.
(() => {
  const V=D.V2, TAU=Math.PI*2;
  const maps={
    zindan:{n:'Karanlık Zindan',short:'Zindan',bg:'#282632',line:'#30303c',edge:'#393540',en:[['iskelet','Kemik Nöbetçi','bones','#ddd5b8'],['goblin','Mahzen Hortlağı','ghost','#b7c2c8'],['yarasa','Gece Yarasası','bat','#b59ec9'],['okcuIsk','Rün Okçusu','archer','#c1c6e6'],['zirhli','Demir Muhafız','golem','#9fa7b8']],boss:['Mahzen Gardiyanı','Nekropol Hükümdarı','Zindan Leviathanı']},
    col:{n:'Güneş Çölü',short:'Çöl',bg:'#a78c60',line:'#ad9367',edge:'#b89c70',en:[['iskelet','Kum Akrebi','scorpion','#683d2d'],['goblin','Çöl Örümceği','spider','#493c39'],['yarasa','Kum Böceği','beetle','#77552d'],['okcuIsk','Çöl Mumya Büyücüsü','mummy','#e5d5a3'],['zirhli','Kum Solucanı','worm','#7e5139']],boss:['Akrep Kraliçesi','Kum Firavunu','Dev Kum Solucanı']},
    buzul:{n:'Buzul Uçurumu',short:'Buzul',bg:'#536977',line:'#5a7180',edge:'#67838e',en:[['iskelet','Buz Kurdu','wolf','#e3eff1'],['goblin','Kar Porsu','wolf','#bad9d8'],['yarasa','Kırağı Ruhu','ghost','#b1e5f4'],['okcuIsk','Buz Mızrakçısı','archer','#c5eafb'],['zirhli','Buz Golemi','golem','#b6efff']],boss:['Buz Devriyesi','Kar Yeti Lideri','Buzul Kalbi']},
    volkan:{n:'Kül Volkanı',short:'Volkan',bg:'#362c30',line:'#403337',edge:'#55403e',en:[['iskelet','Lav Sürüngeni','worm','#ef8b60'],['goblin','Kül Tazısı','wolf','#cf6946'],['yarasa','Köz Ruhu','flame','#ffc078'],['okcuIsk','Magma Fırlatıcısı','archer','#ffad78'],['zirhli','Obsidyen Devi','golem','#b36a58']],boss:['Köz Muhafızı','Obsidyen Kralı','Magma Leviathanı']},
    orman:{n:'Lanetli Orman',short:'Orman',bg:'#34423a',line:'#3c4a41',edge:'#46594b',en:[['iskelet','Kök Yürüyücüsü','root','#a5b775'],['goblin','Zehir Mantarı','mushroom','#d88baf'],['yarasa','Bataklık Ruhu','ghost','#8cd8ab'],['okcuIsk','Diken Avcısı','archer','#b2cb85'],['zirhli','Lanetli Ağaç','golem','#9da66d']],boss:['Diken Bekçisi','Mantar Hükümdarı','Lanetli Kadim Ağaç']}
  };
  const info={};
  for(const [id,m] of Object.entries(maps)){
    m.pool={};
    for(const [base,n,shape,col] of m.en){const k='v2_'+id+'_'+base;m.pool[base]=k;info[k]={id:k,n,shape,col,biome:id};const stats={col:{iskelet:{spd:64,hp:21},goblin:{spd:83},zirhli:{hp:112}},buzul:{iskelet:{spd:63},goblin:{hp:24},zirhli:{hp:125,spd:29}},volkan:{iskelet:{dmg:11},yarasa:{dmg:7},okcuIsk:{dmg:10}},orman:{iskelet:{hp:34,spd:40},goblin:{hp:23,spd:60},okcuIsk:{hp:31}}};
      D.ENEMIES[k]={...D.ENEMIES[base],...stats[id]?.[base],n,col,base};}
  }
  V.maps=maps;V.map=id=>maps[id]?id:'zindan';V.enemy=(biome,type)=>maps[V.map(biome)].pool[type]||type;
  V.boss=(biome,rank,b)=>{const m=maps[V.map(biome)],i=b.id==='sovalye'?0:b.id==='goblinSef'?1:2;const e=m.en[[0,3,4][i]];return {...b,n:m.boss[i],skin:{id:'boss_'+biome+i,shape:e[2],col:e[3],biome,boss:true},rank};};
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  // One tile per map. Single pattern fill per frame; no moving decorations or chunk generation.
  const tiles={};
  function tile(id){if(tiles[id])return tiles[id];const m=maps[id],cv=make(128,128),c=cv.getContext('2d');c.fillStyle=m.bg;c.fillRect(0,0,128,128);
    c.fillStyle=m.line;
    if(id==='zindan')for(let y=0;y<128;y+=32){c.fillRect(0,y,128,2);for(let x=-48;x<128;x+=64)c.fillRect(x+(y%64?32:0),y,2,32);}
    else for(let i=0;i<13;i++){const x=(i*47+19)%128,y=(i*73+11)%128;c.fillRect(x,y,8+(i%3)*3,2);}
    c.fillStyle=m.edge;
    for(let i=0;i<9;i++){const x=(i*59+7)%128,y=(i*37+17)%128;c.fillRect(x,y,3,3);}
    return tiles[id]=cv;
  }
  const patterns=new WeakMap();
  window.ZEMIN8=(seed,id)=>{id=V.map(id);return {ground(c,x,y,w,h){let p=patterns.get(c);if(!p){p={};patterns.set(c,p);}p[id] ||= c.createPattern(tile(id),'repeat');c.fillStyle=p[id];c.fillRect(x-10,y-10,w+20,h+20);},ahead(){},props(){return[];}};};
  const sprites=new Map(),ink='#0c111d';
  // Hand-drawn low-resolution silhouettes. Every opaque pixel is a native square;
  // black outer contours and bright eyes remain visible on all five ground palettes.
  function art(o,frame=0,elite=false){
    const key=o.id+':'+frame+':'+elite;if(sprites.has(key))return sprites.get(key);
    const cv=make(16,16),c=cv.getContext('2d'),col=o.col;
    const rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
    const tone=(f,b=0)=>'#'+rgb.map(v=>Math.round(Math.min(255,Math.max(0,v*f+b))).toString(16).padStart(2,'0')).join('');
    const mid=tone(1.12,12),dark=tone(.53,10),light=tone(.7,88),eye=o.biome==='buzul'?'#6dfaff':'#ffb453';
    const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h);};
    const poly=(pts,k)=>{for(let y=0;y<16;y++){const xx=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[j],b=pts[i];if((a[1]>y+.5)!==(b[1]>y+.5))xx.push(a[0]+(b[0]-a[0])*(y+.5-a[1])/(b[1]-a[1]));}xx.sort((a,b)=>a-b);for(let i=0;i+1<xx.length;i+=2){const l=Math.ceil(xx[i]),rr=Math.floor(xx[i+1]);if(rr>=l)r(l,y,rr-l+1,1,k);}}};
    const eyes=(x,y)=>{r(x,y,1,1,eye);r(x+3,y,1,1,eye);};
    const foot=(x,y,i,w=2)=>r(x,y-(i===frame?1:0),w,2,dark);
    const legs=()=>{for(let i=0;i<4;i++)foot(2+i*3,13,i%2);};
    switch(o.shape){
      case 'scorpion':
        // arched tail, pincers, segmented body
        poly([[8,7],[10,3],[9,1],[6,1],[5,3],[7,4],[8,3],[8,5],[7,8]],dark);r(6,1,2,2,light);r(8,4,1,3,mid);
        legs();r(2,10,3,2,dark);r(11,10,3,2,dark);poly([[4,7],[11,7],[13,10],[11,13],[4,13],[2,10]],mid);r(6,7,5,2,light);r(6,10,5,2,dark);
        poly([[2,6],[4,7],[3,10],[1,10],[1,7]],mid);poly([[12,6],[14,7],[14,10],[12,10],[11,8]],mid);eyes(6,10);break;
      case 'spider':
        for(let i=0;i<4;i++){const y=5+i*2;poly([[5,y],[2,y-1],[1,y+2+(i%2===frame?1:0)],[3,y+2],[4,y+1],[6,y+1]],dark);poly([[10,y],[13,y-1],[14,y+2+(i%2===frame?1:0)],[12,y+2],[11,y+1],[9,y+1]],dark);}
        poly([[5,2],[10,2],[12,5],[11,9],[9,11],[6,11],[3,8],[3,5]],mid);r(5,3,4,2,light);r(5,8,6,4,dark);r(6,10,4,3,mid);eyes(6,11);break;
      case 'beetle':
        legs();poly([[5,3],[10,3],[13,6],[13,11],[10,14],[5,14],[2,11],[2,6]],mid);r(5,4,5,2,light);r(7,5,1,7,dark);r(3,10,2,2,dark);r(11,10,2,2,dark);r(5,12,6,2,dark);eyes(6,12);r(5,2,1,2,light);r(10,2,1,2,light);break;
      case 'bat':{
        const y=frame?5:2;poly([[7,5],[5,y],[1,y+1],[2,y+7],[4,y+4],[6,10],[7,11]],mid);poly([[9,5],[11,y],[14,y+1],[13,y+7],[11,y+4],[9,11]],mid);
        r(6,7,4,6,dark);r(6,5,1,3,light);r(9,5,1,3,light);r(6,7,4,4,mid);eyes(6,8);r(7,11,2,1,light);break;}
      case 'worm':
        for(let i=0;i<4;i++){const x=1+i*3,y=9-i+(i%2===frame?1:0);poly([[x,y+1],[x+2,y-1],[x+5,y],[x+5,y+4],[x+2,y+5],[x,y+4]],mid);r(x+2,y,2,1,light);r(x+3,y+3,1,2,dark);}
        r(11,5,3,5,dark);r(12,6,2,2,eye);r(11,10,3,1,light);break;
      case 'wolf':
        legs();poly([[3,7],[10,6],[12,8],[12,12],[4,13],[2,11]],mid);r(4,7,6,2,light);poly([[10,4],[11,2],[13,4],[14,8],[14,10],[11,11],[9,8]],mid);
        r(11,6,1,1,eye);r(13,9,2,1,dark);poly([[4,8],[2,5],[1,5],[1,9],[3,11]],dark);r(4,11,5,2,dark);break;
      case 'ghost':case 'flame':{
        const y=frame%2;
        poly([[7,1+y],[9,2+y],[12,5+y],[13,10+y],[11,13+y],[9,12+y],[7,14+y],[5,12+y],[3,14+y],[2,9+y],[4,4+y]],mid);
        if(o.shape==='flame'){poly([[5,7],[5,3],[7,5],[9,0],[11,5],[12,7],[9,10]],light);r(7,3,2,3,'#ffe99c');}
        else{r(6,3+y,4,2,light);r(4,6+y,1,4,light);}
        r(5,7+y,2,2,dark);r(9,7+y,2,2,dark);eyes(5,7+y);r(7,10+y,2,2,dark);break;}
      case 'root':
        legs();poly([[5,4],[10,4],[12,9],[10,13],[5,13],[4,8]],mid);poly([[5,6],[3,1],[2,3],[2,8],[4,10]],dark);poly([[11,6],[12,1],[14,3],[13,9],[11,11]],mid);
        r(6,5,4,2,light);eyes(6,8);r(7,10,1,3,dark);r(9,11,1,2,dark);r(2,3,2,1,light);r(12,2,2,1,light);break;
      case 'mushroom':
        foot(6,13,0);foot(9,13,1);r(5,8,6,6,light);r(6,10,4,3,mid);eyes(6,10);
        poly([[2,7],[4,3],[7,1],[10,2],[13,4],[14,7],[12,9],[3,9]],mid);r(5,3,3,2,light);r(10,5,2,2,light);r(3,7,9,1,dark);break;
      default:{
        const golem=o.shape==='golem';
        foot(5,13,0,3);foot(9,13,1,3);poly([[4,7],[11,7],[13,10],[11,13],[4,13],[2,10]],mid);r(5,8,5,2,light);r(6,11,4,2,dark);
        poly([[5,2],[10,2],[12,4],[11,7],[4,7],[3,4]],mid);r(5,3,4,1,light);r(5,5,6,2,dark);eyes(6,5);
        if(golem){r(2,6,3,4,dark);r(11,6,3,4,dark);r(3,6,2,2,light);r(11,6,2,2,light);r(7,9,2,2,eye);}
        else if(o.shape==='archer'){r(13,3,1,10,light);r(14,5,1,6,dark);r(11,8,4,1,eye);}
        else if(o.shape==='mummy'){for(const [x,y,w] of [[5,3,5],[4,6,5],[4,9,7],[6,12,5]])r(x,y,w,1,light);}
        else if(o.shape==='bones'){r(5,9,6,1,light);r(7,8,1,5,dark);r(5,11,5,1,light);r(4,7,1,5,light);r(11,7,1,5,light);}
        break;}
    }
    if(elite||o.boss){r(4,1,2,2,'#f6ba59');r(10,1,2,2,'#f6ba59');r(6,2,4,1,'#d6a34c');}
    // A one-texel dark contour keeps fast mobs readable without glow/blur.
    const d=c.getImageData(0,0,16,16).data,outline=make(16,16),g=outline.getContext('2d');g.fillStyle=ink;
    for(let y=0;y<16;y++)for(let x=0;x<16;x++){const at=(y*16+x)*4;if(d[at+3])continue;
      if([[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(([X,Y])=>X>=0&&X<16&&Y>=0&&Y<16&&d[(Y*16+X)*4+3]))g.fillRect(x,y,1,1);}
    g.drawImage(cv,0,0);
    const n=o.boss?64:elite?48:32,a=make(n,n),ag=a.getContext('2d');ag.imageSmoothingEnabled=false;ag.drawImage(outline,0,0,n,n);sprites.set(key,a);return a;
  }
  V.enemyArt=(e,frame=0)=>{const o=e.skin||info[e.type];return o?art(o,frame,!!e.elite):null;};
  const oldE=FG8.canavar,oldB=FG8.boss,oldD=FG8.olen;
  FG8.canavar=(c,e,t)=>{const o=info[e.type];if(!o)return oldE(c,e,t);if(e.petK&&e.petK<.55)return;const f=e.frozen||e.root||e.stun?0:Math.floor((t+e.seed)*9)%2;FG8.golge(c,e.x,e.y,e.elite?13:8);if(e.elite)FG8.halka(c,e.x,e.y,43,e.elite==='kalkanli'?'6':e.elite==='bolunen'?'L':'f',1,.4);P8.bas(c,art(o,f,!!e.elite),e.x,e.y,{actor:true,flip:e.vx<0,alfa:e.flash>0?.75:1});if(e.elite)FG8.cubuk(c,e.x,e.y,25,e.hp/e.max,'y');};
  FG8.boss=(c,e,t)=>{if(!e.skin)return oldB(c,e,t);FG8.golge(c,e.x,e.y,25);P8.bas(c,art(e.skin,Math.floor(t*7)%2),e.x,e.y,{actor:true,flip:e.vx<0,alfa:e.flash>0?.7:1});if(e.state==='tele')FG8.halka(c,e.x,e.y,60,'f',1,.7);};
  FG8.olen=(c,e,x,y,k)=>{const o=info[e.type];if(!o)return oldD(c,e,x,y,k);P8.bas(c,art(o,0,!!e.elite),x,y,{actor:true,alfa:Math.max(0,1-k)});};
  V.eliteName=(id,e)=>info[e.type]?info[e.type].n+' · '+({kalkanli:'Kalkanlı',bolunen:'Bölünen',patlayan:'Patlayan'}[id]||'Elit'):null;
})();
