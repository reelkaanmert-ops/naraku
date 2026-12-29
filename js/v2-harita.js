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
  V.boss=(biome,rank,b)=>{const m=maps[V.map(biome)],i=b.id==='sovalye'?0:b.id==='goblinSef'?1:2;const e=m.en[[0,3,4][i]];return {...b,n:m.boss[i],skin:{id:'boss_'+biome+i,shape:e[2],col:e[3],boss:true},rank};};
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
  const sprites=new Map(),ink='#171822';
  function art(o,frame=0,elite=false){
    const key=o.id+frame+elite;if(sprites.has(key))return sprites.get(key);
    const cv=make(32,32),c=cv.getContext('2d'),col=o.col,sh='#514952',hi='#f6ead4';
    const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h);};
    const legs=(count,y)=>{for(let i=0;i<count;i++){let j=3+i*(26/(count-1));r(j|0,y+(i%2===frame?2:0),3,6,ink);r((j+1)|0,y+(i%2===frame?2:0),1,5,col);}};
    switch(o.shape){
      case 'scorpion':legs(6,24);r(6,16,20,10,ink);r(8,17,16,7,col);r(20,5,7,12,ink);r(22,6,3,10,col);r(15,3,11,5,col);r(12,3,5,5,ink);r(0,13,8,7,ink);r(24,13,8,7,ink);r(1,14,6,4,col);r(25,14,6,4,col);r(12,17,3,2,hi);r(18,17,3,2,hi);break;
      case 'spider':legs(8,22);r(6,8,21,17,ink);r(8,10,17,12,col);r(10,17,13,8,sh);for(let i=0;i<4;i++)r(10+i*4,19,2,2,'#ff8e62');break;
      case 'beetle':case 'bat':r(4,9+frame*3,8,14,ink);r(20,9+frame*3,8,14,ink);r(7,10+frame*3,5,11,col);r(20,10+frame*3,5,11,col);r(12,9,8,15,ink);r(13,11,6,11,col);r(14,12,2,2,hi);r(17,12,2,2,hi);break;
      case 'worm':for(let i=0;i<5;i++){r(3+i*5,17-i*2+frame*(i%2),9,12,ink);r(4+i*5,18-i*2+frame*(i%2),7,10,col);}r(23,11,7,8,ink);r(24,12,5,3,hi);break;
      case 'wolf':legs(4,24);r(5,14,22,13,ink);r(7,15,19,10,col);r(18,6,12,14,ink);r(19,7,10,11,col);r(19,5,4,6,col);r(26,3,4,8,col);r(24,11,4,2,'#ff9c56');r(1,9,5,10,col);break;
      case 'ghost':case 'flame':r(11,5+frame,10,4,col);r(7,9+frame,18,15,ink);r(9,10+frame,14,13,col);for(let i=0;i<4;i++)r(9+i*4,22+frame*(i%2),3,5+(i%2)*2,col);r(12,14+frame,3,4,ink);r(18,14+frame,3,4,ink);if(o.shape==='flame')r(15,1,4,9,col);break;
      case 'root':legs(4,24);r(9,7,15,20,ink);r(11,8,11,18,col);r(3,2,6,15,col);r(24,1,5,17,col);r(13,13,3,2,hi);r(18,13,3,2,hi);break;
      case 'mushroom':legs(2,25);r(10,13,13,15,ink);r(12,15,9,11,hi);r(4,6,24,12,ink);r(6,7,20,10,col);r(9,8,4,3,hi);r(21,11,3,3,hi);r(13,20,2,2,ink);r(18,20,2,2,ink);break;
      default: {const big=o.shape==='golem';legs(2,24);r(big?3:7,13,big?26:18,14,ink);r(big?5:9,14,big?22:14,11,col);r(9,3,15,14,ink);r(11,5,11,10,col);r(12,9,3,3,ink);r(18,9,3,3,ink);r(3,15,5,12,col);r(24,15,5,12,col);if(o.shape==='archer')r(28,5,3,23,hi);if(o.shape==='mummy')for(let i=0;i<3;i++)r(9,15+i*4,14,2,hi);if(o.shape==='bones')for(let i=0;i<3;i++)r(10,15+i*4,12,1,ink);break;}
    }
    if(elite||o.boss){r(4,1,5,4,'#f1bc65');r(23,1,5,4,'#f1bc65');r(11,0,10,3,'#f1bc65');}
    if(elite||o.boss){const a=make(o.boss?66:38,o.boss?66:38),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,a.width,a.height);sprites.set(key,a);return a;}
    const a=make(23,23),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,23,23);sprites.set(key,a);return a;
  }
  const oldE=FG8.canavar,oldB=FG8.boss,oldD=FG8.olen;
  FG8.canavar=(c,e,t)=>{const o=info[e.type];if(!o)return oldE(c,e,t);if(e.petK&&e.petK<.55)return;const f=e.frozen||e.root||e.stun?0:Math.floor((t+e.seed)*9)%2;FG8.golge(c,e.x,e.y,e.elite?13:8);if(e.elite)FG8.halka(c,e.x,e.y,43,e.elite==='kalkanli'?'6':e.elite==='bolunen'?'L':'f',1,.4);P8.bas(c,art(o,f,!!e.elite),e.x,e.y,{flip:e.vx<0,alfa:e.flash>0?.75:1});if(e.elite)FG8.cubuk(c,e.x,e.y,25,e.hp/e.max,'y');};
  FG8.boss=(c,e,t)=>{if(!e.skin)return oldB(c,e,t);FG8.golge(c,e.x,e.y,25);P8.bas(c,art(e.skin,Math.floor(t*7)%2),e.x,e.y,{flip:e.vx<0,alfa:e.flash>0?.7:1});if(e.state==='tele')FG8.halka(c,e.x,e.y,60,'f',1,.7);};
  FG8.olen=(c,e,x,y,k)=>{const o=info[e.type];if(!o)return oldD(c,e,x,y,k);P8.bas(c,art(o,0,!!e.elite),x,y,{alfa:Math.max(0,1-k)});};
  V.eliteName=(id,e)=>info[e.type]?info[e.type].n+' · '+({kalkanli:'Kalkanlı',bolunen:'Bölünen',patlayan:'Patlayan'}[id]||'Elit'):null;
})();
