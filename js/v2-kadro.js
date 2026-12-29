// Naraku 2.0 — original characters, shared bounded combat runtime.
(() => {
  // id, name, color, highlight, shape, attack, passive, range, hp, damage, speed,
  // three independent build pairs, ultimate (each path changes its effect)
  const rows = [
['akim','Akım','#155b82','#80f5ff','coil','chain','Yük: her dördüncü saldırı ek sıçrama yapar.',235,150,25,118,'Ark Kıyısı','Voltaj','Fırtına Alanı','Yalıtım','İletken İz','Hızlı Yük','Gökyüzü Kırığı'],
['reaktor','Reaktör','#525b68','#ff9f48','armor','beam','Isı: ardışık atışlar üçüncü vuruşu güçlendirir.',270,174,27,103,'Işın Odaklama','Çift Emiter','Füze Salvosu','Isı Zırhı','İtki Motoru','Çekirdek Soğutma','360° Reaktör'],
['siper','Siper','#325869','#ffe3aa','shield','bounce','Kalkan: önden gelen hasarı azaltır, atış dönüşünde saldırır.',175,225,30,100,'Sekme Diski','Çelik Kenar','Kalkan Hücumu','Cephe Savunması','Karşı Yumruk','Nöbet Hızı','Yıkılmaz Cephe'],
['dokumaci','Dokumacı','#65537e','#d7f4ed','weaver','web','Ağ: vurulan hedefler köklenir; hareket ederken hız kazanır.',220,145,23,133,'İpek Bağı','Çift Düğüm','Ağ Kapanı','Esnek Zırh','İpek İzi','Salınım','Örüm Ağı'],
['hilebaz','Hilebaz','#365947','#91e0b1','mask','clone','Yanılsama: kopya bırakır, sonra onunla yer değiştirir.',220,145,25,118,'Hayalet İkiz','Kırık Ayna','Yalan Çemberi','Sis Perdesi','Yer Değişimi','Hile Ustalığı','Ayna Sarayı'],
['cekim','Çekim','#705a79','#f2b6ff','gravity','pull','Önce hedefleri toplar, sonraki saldırıyla dışa savurur.',195,175,29,105,'Çekim Alanı','Yoğunluk','Ters İtki','Kütle Zırhı','Yörünge İzi','Boşluk','Çöküş'],
['kuzgun','Kuzgun','#31394d','#d679aa','raven','swarm','Kuşlar işaretli hedefi izler ve yakın hedeflere dağılır.',250,150,24,116,'Kara Tüy','Sürü Çağrısı','Kuzgun Gecesi','Gölge Pelerini','Tüy İzi','Kanat Hızı','Kara Göç'],
['vampir','Vampir','#6e283f','#ff8a9b','vampire','lash','Her vuruş az miktar can yeniler, düşük canda güçlenir.',120,210,29,112,'Gece Pençesi','Uzayan Kol','Gece Çemberi','Kan Zırhı','Dönüşüm','Av Hızı','Kızıl Metamorfoz'],
['zumrut','Zümrüt','#264e43','#6cf7ac','rune','mark','İlk isabet mühürler, ikincisi alan patlaması yapar.',230,175,27,107,'Yeşil Mühür','Çatlak Rün','Rün Fırtınası','Tılsım Kalkanı','Mühür İzi','Mana Akışı','Zümrüt Felaketi'],
['kor','Kor','#853c26','#ffbd64','flame','fire','Ateş hatları kısa süre yerde kalır ve hasar verir.',190,165,29,110,'Köz Hattı','Alev Uzantısı','Ateş Duvarı','Kül Zırhı','Köz İzi','Sıcak Akış','Kor Fırtınası'],
['kovan','Kovan','#977124','#ffde72','bee','swarm','Her dördüncü saldırıda çiçek tozu bal kalkanına dönüşür.',240,163,23,113,'İşçi Arılar','Polen Demeti','Altın Kovan','Bal Kalkanı','Çiçek İzi','Kanat Çırpışı','Kraliçe Dansı'],
['mezarci','Mezarcı','#3a4960','#a5e7d0','witch','summon','Yerden çıkan ruh askerler yakın düşmanları avlar.',210,164,26,103,'Ruh Çağrısı','Mezar Nöbetçisi','Ölü Korosu','Kemik Tılsımı','Ruh İzi','Gece Ritüeli','Sessiz Lejyon'],
['tilsim','Tılsım','#586072','#60e4ff','tech','split','Metal rün atışları hedefte üçe ayrılır.',240,172,25,112,'Rün Halkası','Prizma Çekirdeği','Otonom Muhafız','Manyetik Zırh','Rün İzi','Saat Büyüsü','Arkano Makine'],
['simyaci','Simyacı','#536d36','#c6f175','flask','poison','Yürüdükçe zehir bulutu bırakır, geridekiler yavaşlar.',160,205,23,120,'Yoğun Buhar','Aşındırıcı Gaz','Zehir Havuzu','Filtre Zırhı','Gaz İzi','Basınç Pompası','Yeşil Taşkın'],
['kok','Kök','#66503a','#9add84','root','root','Yerden çıkan kökler hedefi sabitler.',215,205,27,102,'Yaban Kökü','Çatallanan Dal','Kadim Orman','Kabuk Zırhı','Tohum İzi','Özsuyu','Uyanan Dev'],
['tekyumruk','Tek Yumruk','#5e5043','#fff0b7','fist','god','GM laboratuvarı: dokunulmazlık ve olağanüstü hasar.',270,99999,99999,155,'Sıradan Yumruk','Keskin Basınç','Süper Darbe','Mutlak Savunma','Hız İzi','Sınırsız Güç','Tek Vuruş'],
['kaos','Kaos','#732c4e','#ff8fae','crown','chaos','Kaos işaretleri yakın hedeflere yayılır, kontrol bozar.',235,150,28,111,'Kızıl Düğüm','Olasılık Kırığı','Kaos Alanı','Kızıl Perde','Bozuk Gerçeklik','Düğüm Hızı','Gerçeklik Çatlağı'],
['surat','Sürat','#42546b','#ffc879','runner','dash','Hareket ederken temas izi ve hızlı ataklar bırakır.',125,148,20,155,'Hız Çizgisi','Atılım','Sonic Dalga','Momentum Zırhı','Yıldırım İzi','Adım Ritmi','Anlık Fırtına'],
['pence','Pençe','#704e36','#e3e9cf','claw','combo','Üçlü pençe kombosu, zamanla can yeniler.',100,220,27,120,'Çift Pençe','Yırtıcı Darbe','Pençe Dansı','Yenilenen Deri','Av İzi','Öfke Ritmi','Vahşi Hücum'],
['ikiz','İkiz','#45445d','#b9eaff','twins','twins','İki ruh sırayla uzaktan saldırır; biri zayıflatır.',235,158,25,117,'Ay Oku','Ruh Dişi','Av Çemberi','Yaşam Sınırı','İkiz İzi','Ruh Değişimi','Son Nöbet'],
['kapi','Kapı','#573d43','#ffc0a0','martial','combo','Üçlü dövüş ritmi; hareket halinde hasar artar.',115,195,28,133,'İlk Kapı','Basınç Yumruğu','Hava Tekmesi','Nefes Zırhı','Akış İzi','İç Kapılar','Son Kapı'],
['suret','Suret','#483966','#d3b2ff','spirit','blackfire','Kara alev hedefte yanar; ruh zırhı darbeleri azaltır.',215,180,30,114,'Kara Köz','Ruh Kılıcı','Ruh Zırhı','Boyut Perdesi','Kara İz','Ruh Akışı','Mor Gözcü'],
['ayaz','Ayaz','#355f76','#bbf4ff','ice','ice','Buz çiçekleri düşmanları kısa süre dondurur.',220,166,25,108,'Buz Çiçeği','Kristal Yaprak','Buz Heykeli','Ayaz Zırhı','Kırağı İzi','Soğuk Nefes','Kristal Bahçe'],
['duygu','Duygu','#675044','#dfb7ff','multi','emotion','Dört duygu sırayla ateş, rüzgâr, yıldırım ve korku uygular.',220,172,26,109,'Öfke','Sevinç','Keder Korosu','Korku Perdesi','Duygu İzi','Dört Yankı','Duygu Birliği'],
['hilal','Hilal','#59415a','#ffb8dd','crescent','crescent','Hilal kılıçları geniş yayı tarar ve arkaya küçük kesik bırakır.',157,185,31,113,'Ay Kesiti','Hilal Uzantısı','Yay Yağmuru','Gece Zırhı','Hilal İzi','Ay Ritmi','Tutulma'],
['sis','Sis','#40666b','#c3f6ed','mist','mist','Sis içinde düşman yavaşlar, karakterin aldığı hasar düşer.',185,155,25,132,'Sis Kılıcı','Bulut Kenarı','Sis Denizi','Görünmez Perde','Bulut İzi','Sessiz Adım','Kaybolan Ufuk'],
['rezonans','Rezonans','#655244','#ffca91','sound','sound','Her üçüncü ritim daha geniş ses dalgası çıkarır.',170,185,27,117,'Darbe Ritmi','Çift Nota','Titreşim Alanı','Ses Bariyeri','Yankı İzi','Tempo','Son Perde'],
['hukumdar','Hükümdar','#655145','#e9bf8c','cosmic','cosmic','Altı renkli kozmik odak sırayla farklı etki uygular.',235,215,32,94,'Kozmik Odak','Boşluk Taşı','Kozmik Çember','Yıldız Zırhı','Uzay İzi','Zaman Akışı','Altı Ufuk'],
['gunes','Güneş','#46577b','#ffe2a0','solar','beam','Güneş ışını deler; hareket sırasında uçuş hızı kazanır.',270,190,29,129,'Işık Bakışı','Çift Işın','Güneş Patlaması','Işık Kalkanı','Uçuş İzi','Gün Işığı','Şafak'],
['kutup','Kutup','#64506d','#b8d7f2','metal','metal','Metal parçaları hedefe çeker, sonra çevreye fırlatır.',235,179,28,107,'Metal Yağmuru','Kutup Alanı','Çelik Çember','Metal Perde','Demir İzi','Manyetik Akış','Kutup Çöküşü']
  ];
  const archive = D.CHARS.slice(), roster=[], skills={}, defs={};
  const active = () => roster.filter(c=>!c.admin || (typeof Hesap!=='undefined'&&Hesap.gm));
  const legacy={akim:'akim',siper:'bastion',kovan:'kovan',mezarci:'mezarci',tilsim:'cark',pence:'boz',cekim:'kutle',kor:'nefes',ayaz:'kiragi'};
  const spec = [
    ['a','Pasif','Ana saldırının hasarını artırır.','%','arc'],
    ['b','Pasif','Ana saldırının alanını ve ikincil hedef sayısını artırır.','%','multi'],
    ['c','Aktif · 7 sn','Hedef çevresinde karaktere özgü ek bir saldırı yapar.','×','blast'],
    ['d','Pasif','Gelen hasarı azaltır.','%','guard'],
    ['e','Sürekli','Yürürken temaya özgü hasar alanları bırakır; 2 saniye sürer.','×','flame'],
    ['f','Pasif','Ana saldırı ve ulti daha hızlı hazır olur.','%','speed'],
    ['u','Ulti · 24 sn','Yakındaki düşmanlara karşı karakterin imza gücünü açar.','×','meteor']
  ];
  const vals=[[.12,.24,.36,.48,.6],[.12,.24,.36,.48,.6],[1.2,1.6,2,2.4,2.8],[.07,.14,.21,.28,.35],[.18,.26,.34,.42,.5],[.08,.16,.24,.32,.4],[2.5,3,3.5,4,4.5]];
  const maxText=['Ana saldırı %15 daha güçlü.','Ek hedef sayısı artar.','Bekleme 5 saniyeye iner.','Her 12 sn bir darbe engellenir.','Alan 3 saniye sürer.','Ulti %15 daha sık hazır olur.','Ulti alanı %25 büyür.'];
  for(const r of rows){
    const [key,n,c,lc,shape,style,pass,range,hp,dmg,spd,...names]=r,id='v2_'+key, admin=key==='tekyumruk';
    const h={id,key,n,c,lc,shape,style,admin,hero:true,rar:admin?3:2,unlock:admin?Infinity:25,hp,dmg,spd,range,cd:style==='dash'?.45:style==='combo'?.55:.82,kind:'magic',arc:120,aoe:42,d:pass,pas:['Kimlik',pass],f5:['Uyanış','İlk ulti daha erken hazır olur.'],f15:['Ustalık','Ana saldırı %20 daha güçlü.']};
    if(['akim','siper','kovan'].includes(key)){h.hero=false;h.rar=0;h.unlock=0;}
    roster.push(h);defs[id]=h;D.CHARS.push(h);
    D.SKILLS[id]=skills[id]=spec.map(([k,t,d,unit,icon],i)=>({id:id+'_'+k,n:names[i],t,d:i===6?names[i]+': '+pass+' Geniş alanda özel saldırı.':d,v:vals[i].map(v=>unit==='%'?'+'+Math.round(v*100)+'%':v.toFixed(2)+'×'),m:maxText[i],x:vals[i],i:icon,cd:i===2?7:i===6?24:undefined}));
    D.DONEN[id]={h:2};
    const path=(k,a,b,s,d)=>({id:id+'_y'+k,n:s,a:id+'_'+a,b:id+'_'+b,icon:id+'_'+b,d});
    const paths=[path(1,'a','b',names[0]+' · Taarruz','Ana saldırı %40 güçlenir, alanı büyür.'),path(2,'c','d',names[2]+' · Muhafız','Ek saldırı %60 güçlenir, alınan hasar %20 azalır.'),path(3,'e','f',names[4]+' · Akış','İzler %60 güçlenir, ulti beklemesi %30 kısalır.')];
    D.FUSIONS[id]=paths[0];YOLLAR.paths[id]=paths;
    AGAC.T[id]={def:1,k:[['Taarruz',['hasar','krit','saldiri','boss'],['a','g'],['Uyanış','basla','a']],['Muhafız',['can','zirh','yen','kes'],['c','b'],['Nöbet','basla','d']],['Akış',['hiz','cdr','hareket','menzil'],['u','b'],['Akış','basla','f']]]};
    if(!admin)D.ANCIENT.push({id:'a_win_'+id,t:n+' ile 15. dalgayı bitir',k:'win_'+id,tiers:[1],e:[50],cards:{[id]:10}});
  }
  D.BASIC=roster.filter(c=>!c.hero).map(c=>c.id);
  D.HEROES=roster.filter(c=>c.hero&&!c.admin).map(c=>c.id);
  D.SKILLS.ortak.find(k=>k.id==='donen').yok.push(...roster.map(c=>c.id));
  D.V2={roster,archive,defs,active,legacy,skills};
  // Existing boss loot and equipment menus keep working with the new roster.
  const oldOz=window.OZELX;
  for(const h of roster){
    const tank=['bounce','lash','combo','god','root'].includes(h.style);
    OZEL.L[h.id]={n:D.SKILLS[h.id][0].n+' Tılsımı',st:tank?'can':'hasar',v:[.04,.06,.09,.135],t:tank?'Alınan hasar %{v} azalır.':'Canı yarının altında olan hedeflere %{v} ek hasar.'};
  }
  window.OZELX=(A,it)=>{const h=defs[it.c];if(!h)return oldOz(A,it);
    const tank=OZEL.L[it.c].st==='can',v=OZEL.eff(it);
    return {it,mul:e=>!tank&&e.hp<e.max*.5?1+v:1,hit(){},kill(){},hurt:d=>tank?d*(1-v):d,tick(){}};
  }; Object.assign(window.OZELX,oldOz);

  // Generic fusion contract; actual effects are in this character runtime.
  const prevFuse=window.FUSE;
  window.FUSE=(A,ch)=>defs[ch.id]?{f:D.FUSIONS[ch.id],on:false,tick(){},draw(){}}:prevFuse(A,ch);
  const prevHero=window.HEROX;
  const TAU=Math.PI*2, d2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
  function hero(A,h){
    const S=()=>A.S,P=()=>S().p, L=k=>A.lv(h.id+'_'+k), V=k=>L(k)?A.sv(h.id+'_'+k):0,M=k=>A.mastered(h.id+'_'+k);
    const st={hits:0,fx:[],zones:[],summons:[],cool:1,ult:8,trail:0,shield:0,guard:0};
    const path=k=>S().fuse?.on&&S().fuse.f.id===h.id+'_y'+k;
    const enemies=()=>A.targets().filter(e=>e.hp>0);
    const nearby=(p,r)=>enemies().filter(e=>d2(e,p)<(r+e.r)**2);
    const near=(p,r)=>A.nearest(p.x,p.y,r);
    const primaryTarget=()=>near(P(),P().range*(1+V('b')));
    const fx=(k,a,b,r=0,t=.32)=>{if(st.fx.length<36)st.fx.push({k,x:a.x,y:a.y,tx:b?.x??a.x,ty:b?.y??a.y,r,t,d:t});};
    function hit(e,d,o={}){A.hurt(e,d,{canCrit:true,...o});}
    function area(p,r,d,o={},kind='ring'){fx(kind,p,null,r,.48);for(const e of nearby(p,r))hit(e,d,{...o,from:p});}
    function line(p,t,w,d,kind='line',o={}){
      const a=Math.atan2(t.y-p.y,t.x-p.x),len=Math.max(1,Math.hypot(t.x-p.x,t.y-p.y)),cx=Math.cos(a),sy=Math.sin(a);
      fx(kind,p,t,w,.24);
      for(const e of enemies()){const x=e.x-p.x,y=e.y-p.y,z=x*cx+y*sy;if(z>=-5&&z<=len+e.r&&Math.abs(y*cx-x*sy)<w+e.r)hit(e,d,{...o,from:p});}
    }
    function chain(p,t,r,d,n,kind='bolt',o={}){
      const seen=new Set();let a=p,e=t;
      for(let i=0;i<n&&e;i++){seen.add(e);fx(kind,a,e,0,.28);hit(e,d*(i?.72:1),o);a=e;e=nearby(a,r).filter(q=>!seen.has(q)).sort((x,y)=>d2(x,a)-d2(y,a))[0];}
    }
    function zone(a,r,d,kind='field',dur=2){
      if(st.zones.length>=18)st.zones.shift();
      st.zones.push({x:a.x,y:a.y,r,d,kind,t:dur,life:dur,tick:0});
    }
    function summon(a,n,d,kind='spirit'){
      while(st.summons.length+n>8)st.summons.shift();
      for(let i=0;i<n;i++)st.summons.push({x:a.x+Math.cos(i*TAU/n)*26,y:a.y+Math.sin(i*TAU/n)*26,t:6,cd:.2+i*.13,d,kind});
    }
    const opts={kb:7};
    function cast(style,p,t,d,r,n,ult=false){
      let at=t||p; const end={x:p.x+(at.x-p.x)/(Math.hypot(at.x-p.x,at.y-p.y)||1)*r,y:p.y+(at.y-p.y)/(Math.hypot(at.x-p.x,at.y-p.y)||1)*r};
      switch(style){
      case 'chain':chain(p,at,115,d,n+(st.hits%4===0?2:0),'bolt',{stun:.22});break;
      case 'beam':if(ult&&h.key==='reaktor'){st.spin=1.2;st.spinD=d*.55;st.spinR=r;st.spinTick=0;}else if(ult){for(let i=0;i<6;i++){const a=i*TAU/6+S().t;line(p,{x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r},17,d*.8,'beam');}}else line(p,end,13,d*(h.key==='reaktor'&&st.hits%3===0?1.4:1),'beam');break;
      case 'bounce':chain(p,at,130,d,n,'disc',{kb:20});line(at,p,12,d*.45,'disc');st.guard=1;break;
      case 'web':line(p,end,15,d,'web',{stun:.5});zone(at,52+n*8,d*.35,'web');break;
      case 'clone':{const x=p.x,y=p.y;if(st.clone&&d2(st.clone,p)<180**2&&st.hits%3===0){p.x=st.clone.x;p.y=st.clone.y;p.inv=Math.max(p.inv,.35);fx('shade',{x,y},p,0,.45);}st.clone={x,y,t:3};area(at,55+n*6,d,{stun:.35},'shade');break;}
      case 'pull':{const pull=st.hits%2===1&&!ult;for(const e of nearby(at,r*.55)){const dx=at.x-e.x,dy=at.y-e.y;if(pull&&!e.isBoss){e.x+=dx*.48;e.y+=dy*.48;}hit(e,d,{kb:pull?0:40,stun:.25,from:at});}fx(pull?'pull':'ring',at,null,r*.55,.55);break;}
      case 'swarm':if(h.key==='kuzgun'){if(st.mark?.hp>0&&d2(st.mark,p)<(r*1.4)**2)at=st.mark;st.mark=at;}chain(p,at,105,d,n,h.key==='kovan'?'bee':'bird');if(ult)summon(at,Math.min(6,n),d*.35,h.key==='kovan'?'bee':'bird');if(h.key==='kovan'&&st.hits%4===0)st.shield=Math.max(st.shield,1);break;
      case 'lash':line(p,end,22,d,'claw',{kb:14});A.heal(P().maxhp*.012);if(ult){area(p,r*.8,d,opts,'claw');A.heal(p.maxhp*.07);}break;
      case 'mark':fx('rune',at,null,40,.44);if(at.v2mark||ult){at.v2mark=0;area(at,67+n*7,d*1.55,opts,'rune');}else{at.v2mark=1;hit(at,d);}break;
      case 'fire':line(p,end,20,d,'flame');zone(at,42+n*7,d*.36,'flame');if(ult)for(let i=0;i<4;i++)zone({x:p.x+Math.cos(i*TAU/4)*80,y:p.y+Math.sin(i*TAU/4)*80},75,d*.42,'flame',4);break;
      case 'summon':summon(at,ult?6:1,d*.5);area(at,45,d*.7,opts,'rune');break;
      case 'split':line(p,at,12,d,'beam');for(let i=0;i<n;i++){const a=Math.atan2(at.y-p.y,at.x-p.x)+(i-(n-1)/2)*.44;line(at,{x:at.x+Math.cos(a)*90,y:at.y+Math.sin(a)*90},12,d*.45,'metal');}if(ult)summon(at,4,d*.4,'metal');break;
      case 'poison':zone(p,55+n*7,d*.45,'poison',ult?5:2.4);zone(at,48+n*7,d*.38,'poison',3);hit(at,d*.65);break;
      case 'root':area(at,55+n*8,d,{stun:.8},'root');if(ult)zone(at,125,d*.45,'root',5);break;
      case 'god':area(p,r*1.3,d*10,{kb:90},'ring');break;
      case 'chaos':area(at,55+n*8,d,{stun:.5},'rune');chain(at,at,90,d*.5,n,'shade',{stun:.5});break;
      case 'dash':line(p,end,26,d,'bolt',{kb:10});if(ult){area(p,r*1.4,d,opts,'ring');P().inv=Math.max(P().inv,1);}break;
      case 'combo':area(p,r,d*(st.hits%3===0?1.6:1),{kb:12},'claw');if(h.key==='pence')A.heal(P().maxhp*.009);break;
      case 'twins':chain(p,at,100,d,n,st.hits%2?'bird':'beam',{stun:.2});if(ult){summon(p,2,d*.9);p.inv=Math.max(p.inv,2);A.heal(p.maxhp*.08);zone(p,90,d*.3,'spirit',3);}break;
      case 'blackfire':line(p,end,19,d,'shade');zone(at,60,d*.45,'shade',3);if(ult){st.shield=2;const a=Math.atan2(at.y-p.y,at.x-p.x);const x=p.x,y=p.y;p.x+=Math.cos(a)*Math.min(r*.45,Math.sqrt(d2(p,at))*.6);p.y+=Math.sin(a)*Math.min(r*.45,Math.sqrt(d2({x,y},at))*.6);fx('shade',{x,y},p,0,.45);}break;
      case 'ice':area(at,53+n*8,d,{},'ice');for(const e of nearby(at,60+n*8))e.frozen=Math.max(e.frozen,e.isBoss?.24:.7);if(ult)summon(at,3,d*.5,'ice');break;
      case 'emotion':cast(['fire','sound','chain','mist'][st.hits%4],p,t,d,r,n,ult);break;
      case 'crescent':{const a=Math.atan2(at.y-p.y,at.x-p.x);for(let i=-1;i<=1;i++)line(p,{x:p.x+Math.cos(a+i*.48)*r,y:p.y+Math.sin(a+i*.48)*r},14,d*.68,'crescent');if(ult)area(p,r,d,opts,'crescent');break;}
      case 'mist':zone(p,65+n*8,d*.36,'mist',3);line(p,end,20,d,'mist',{stun:.2});break;
      case 'sound':area(p,r*(st.hits%3===0?1.2:.85),d,{kb:19,stun:.3},'sound');break;
      case 'cosmic':cast(['pull','beam','mark','ice','chain','sound'][st.hits%6],p,t,d,r,n,ult);break;
      case 'metal':chain(p,at,120,d,n,'metal',{kb:12});if(ult)area(at,r*.7,d,{kb:40},'metal');break;
      }
    }
    function basic(p,t){st.hits++;const d=p.dmg*(1+V('a')+(M('a')?.15:0))*(S().charLv>=15?1.2:1)*(path(1)?1.4:1);const r=p.range*(1+V('b')+(path(1)?.2:0)),n=2+Math.floor(V('b')*5)+(M('b')?1:0);
      cast(h.style,p,t,d,r,n);}
    return {st,primaryTarget,init(){st.ult=S().charLv>=5?3:8;},attack(dt){
      const p=P();p.atkAnim=Math.max(0,p.atkAnim-dt*3);p.atkT-=dt*p.atkMul*(1+V('f'));if(p.atkT>0)return;
      const t=primaryTarget();if(!t)return;p.atkT=h.cd;p.atkAnim=1;p.f=t.x<p.x?-1:1;basic(p,t);
    },tick(dt){
      const p=P(),t=near(p,Math.max(p.range,250));st.cool-=dt;st.ult-=dt;st.trail-=dt;st.guard=Math.max(0,st.guard-dt);st.spin=Math.max(0,(st.spin||0)-dt);if(st.spin>0){st.spinTick-=dt;if(st.spinTick<=0){st.spinTick=.15;const a=S().t*15;for(let i=0;i<2;i++)line(p,{x:p.x+Math.cos(a+i*Math.PI)*st.spinR,y:p.y+Math.sin(a+i*Math.PI)*st.spinR},16,st.spinD,'beam');}}
      if(L('c')&&st.cool<=0&&t){st.cool=(M('c')?5:7)*(1-p.cdr)*(1-(S().tree.cd[h.id+'_c']||0));cast(h.style,p,t,p.dmg*V('c')*(path(2)?1.6:1),p.range*1.15,4,true);}
      if(st.ult<=0&&t){st.ult=24*(1-p.cdr)*(1-(S().tree.cd[h.id+'_u']||0))*(1-V('f')*.5)*(M('f')?.85:1)*(path(3)?.7:1);A.toast(D.SKILLS[h.id][6].n+'!');cast(h.style,p,t,p.dmg*(L('u')?V('u'):1.8),p.range*(M('u')?1.6:1.28),6,true);}
      if(p.moving&&st.trail<=0&&(L('e')||['poison','dash'].includes(h.style))){st.trail=.48;zone(p,32+L('e')*3,p.dmg*(V('e')||.14)*(path(3)?1.6:1),h.style,M('e')?3:2);}
      if(st.clone&&(st.clone.t-=dt)<=0)st.clone=null;
      for(const z of st.zones){z.t-=dt;z.tick-=dt;if(z.tick<=0){z.tick=.45;for(const e of nearby(z,z.r)){hit(e,z.d*.7,{dot:true});if(['poison','mist','web','ice','root'].includes(z.kind))e.slow=Math.max(e.slow,1);}}}
      st.zones=st.zones.filter(z=>z.t>0);
      for(const m of st.summons){m.t-=dt;m.cd-=dt;const q=near(m,270);if(q){let dx=q.x-m.x,dy=q.y-m.y,len=Math.hypot(dx,dy)||1;if(len>25){m.x+=dx/len*150*dt;m.y+=dy/len*150*dt;}if(m.cd<=0&&len<80){m.cd=.65;fx(m.kind,m,q,0,.3);hit(q,m.d,{pet:true});}}}
      st.summons=st.summons.filter(m=>m.t>0);for(const f of st.fx)f.t-=dt;st.fx=st.fx.filter(f=>f.t>0);
      if(h.key==='pence')A.heal(p.maxhp*.005*dt);
      if(M('d')&&(st.shieldCd||0)<=S().t){st.shieldCd=S().t+12;st.shield=Math.max(st.shield,1);}
    },dmgMul(){return h.key==='vampir'&&P().hp<P().maxhp*.4?1.25:h.key==='kapi'&&P().moving?1.15:1;},critBonus(){return 0;},onHit(){},onKill(){},onPlayerHurt(d,src,kind){
      if(h.admin)return 0;if(st.shield>0){st.shield--;return 0;}if(h.key==='siper'&&st.guard<=0&&src&&Math.sign(src.x-P().x)===P().f)d*=.65;
      if(['mist','blackfire'].includes(h.style))d*=.88;
      return d*(1-V('d'))*(path(2)?.8:1);
    },revive(){return false;},speedMul(){return P().moving&&['web','beam','dash'].includes(h.style)?(h.key==='reaktor'?1:1.12):1;},waveStart(){},waveEnd(){},proj(){return null;},drawProj(c,b){EFEKT8.mermi(c,b,S().t);},drawGround(){},drawTop(){}};
  }
  window.HEROX=(A,h)=>defs[h.id]?hero(A,h):prevHero(A,h);
})();
