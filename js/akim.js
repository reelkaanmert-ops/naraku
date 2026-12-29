// AKIM 2.1 — independent charge-based character. No shared V2 spell archetype.
(() => {
  const id='v2_akim',char=D.V2.defs[id],key=k=>id+'_'+k;
  Object.assign(char,{c:'#244969',lc:'#7deaff',hp:157,dmg:29,spd:119,range:245,cd:.72,
    d:'İsabet ve hareketle 100 yük biriktir, otomatik deşarj et. Seçtiğin birleşim elektriğin çalışma şeklini değiştirir.',
    pas:['Kapasitör','Her ana saldırı 12 yük kazandırır. Yakında rakip varken hareket etmek saniyede 4 yük kazandırır. 100 yükte ulti hazırdır.'],
    f5:['Ön Şarj','Her savaşa 30 yükle başlar.'],f15:['Süperiletken','Ana saldırı yükü 12 yerine 15 olur.']});
  const K=(k,n,t,d,x,v,m,icon)=>({id:key(k),n,t,d,x,v,m,i:icon});
  const kit=[
    K('a','İyon İşareti','Pasif','Ana yıldırım hedefe 5 saniye iyon yükü bırakır. Üçüncü isabette işaret patlar.',[.55,.75,.95,1.15,1.35],['%55','%75','%95','%115','%135'],'Patlama 4 yük kazandırır.','bolt'),
    K('b','Zincir Arkı','Pasif','Ana yıldırım yakındaki daha fazla düşmana seker. Her hedef yalnız bir kere vurulur.',[1,2,3,4,5],['+1 hedef','+2 hedef','+3 hedef','+4 hedef','+5 hedef'],'Sıçrama uzaklığı 35 birim artar.','multi'),
    K('c','Gök Mızrağı','Aktif · 5 sn','Gökyüzü kalabalığın üstüne bir yıldırım indirir. Yarım saniye önce hedefte işaret belirir.',[1.1,1.45,1.8,2.15,2.5],['%110','%145','%180','%215','%250'],'Çarpma sonrası küçük bir şok halkası oluşur.','meteor'),
    K('d','Dielektrik','Savunma','Her tam deşarj bir elektrik kalkanı üretir. Süresi dolmadan bir darbeyi engeller.',[2,3,4,5,6],['2 sn','3 sn','4 sn','5 sn','6 sn'],'Kırılan kalkan 12 yük kazandırır.','guard'),
    K('e','Plazma İzi','Sürekli','Her 44 birim yürüdüğünde 2,5 sn yaşayan plazma hattı bırakır. Değen hedeflere tekrar tekrar hasar verir.',[.24,.32,.40,.48,.56],['%24','%32','%40','%48','%56'],'Hatlar 3,5 saniye kalır.','flame'),
    K('f','Kinetik Bobin','Pasif','Hareket hâlinde saniyede fazladan elektrik yükü biriktirir.',[3,5,7,9,11],['+3 yük/sn','+5 yük/sn','+7 yük/sn','+9 yük/sn','+11 yük/sn'],'Tam deşarj sonrası 2 saniye %16 hız kazanır.','speed'),
    K('u','Aşırı Gerilim','Ulti · 100 yük','Tam yük deşarjının hasarını artırır. Birleşime göre bu gücün biçimi değişir.',[.2,.35,.5,.65,.8],['+%20','+%35','+%50','+%65','+%80'],'Deşarj 15 yük iade eder.','power'),
    K('g','Paratoner','Aktif · 9 sn','Yere bir paratoner bırakır. 6 saniye boyunca çevresindeki rakipleri düzenli aralıklarla çarpar.',[.35,.45,.55,.65,.75],['%35','%45','%55','%65','%75'],'Aynı anda iki paratoner tutulabilir.','trap'),
    K('h','Fırtına Çekirdeği','Aktif · 11 sn','Kalabalıkta bir fırtına alanı açar. Alan 3 saniye boyunca 4 küçük yıldırım yağdırır.',[.45,.60,.75,.90,1.05],['%45','%60','%75','%90','%105'],'Alan 5 yıldırım yağdırır.','rain'),
    K('i','Artçı Deşarj','Pasif','İyon işaretli düşman ölünce en yakın düşmana elektrik aktarır. Kendi kendini sonsuza dek tetiklemez.',[.45,.65,.85,1.05,1.25],['%45','%65','%85','%105','%125'],'Artçı iki ayrı hedefe sıçrar.','shock'),
    K('j','Kısa Devre','Pasif','İyon işaretli rakibe yapılan normal saldırılarda kritik şansı artar.',[.05,.10,.15,.20,.25],['+%5','+%10','+%15','+%20','+%25'],'Kritik isabet 5 yük kazandırır.','eye'),
    K('k','Faz Kayması','Pasif','Deşarjdan sonra kısa süre alınan hasar %25 azalır. Hareket odaklı Saf Enerji formunu destekler.',[.7,1.1,1.5,1.9,2.3],['0,7 sn','1,1 sn','1,5 sn','1,9 sn','2,3 sn'],'Faz kayması sürerken düşmanların arasındaki hareket yavaşlaması kalkar.','wind')
  ];
  D.SKILLS[id]=D.V2.skills[id]=kit;
  const paths=[
    {id:key('y1'),n:'Zincir Reaksiyonu',a:key('a'),b:key('b'),icon:key('y1'),d:'Tam yükte 12 hedefe kadar şimşek ağı kurar. Ana saldırı iki ek hedefe seker; üçüncü isabette iyon patlatır. Artçı Deşarj seçiliyse zincir ölümlerle yayılır.'},
    {id:key('y2'),n:'Yıldırım Hükümdarı',a:key('c'),b:key('h'),icon:key('y2'),d:'Tam yükte 5 hedef çevresine sırayla gökten yıldırım indirir. Paratoner varsa merkezinden ek yıldırım gelir. İsabetli gök yıldırımları 3 yük kazandırır. Alan kontrolü odaklı.'},
    {id:key('y3'),n:'Saf Enerji',a:key('e'),b:key('f'),icon:key('y3'),d:'Tam yükte 4 saniye elektrik bedenine dönüşür. %30 hızlı hareket eder, %25 az hasar alır. Düşmana temas ve plazma izleri saldırıya dönüşür.'}
  ];
  YOLLAR.paths[id]=paths;D.FUSIONS[id]=paths[0];
  AGAC.T[id]={def:2,k:[
    ['Zincir Arkı',['saldiri','krit','kritH','menzil'],['a','g'],['İyon Uyanışı','basla','a']],
    ['Fırtına',['hasar','boss','cdr','kalabalik'],['c','b'],['Gök Mızrağı','hizli','c']],
    ['Saf Enerji',['hiz','hareket','can','zirh'],['f','g'],['İletken Adım','usta','e']]
  ]};
  OZEL.L[id].n='Fırtına Kondansatörü';
  const old=window.HEROX;
  const TAU=Math.PI*2,ds=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2, copy=a=>({x:a.x,y:a.y});
  function make(A,h){
    const S=()=>A.S,P=()=>S().p,L=k=>A.lv(key(k)),V=k=>L(k)?A.sv(key(k)):0,M=k=>A.mastered(key(k));
    const st={charge:0,ult:0,cool:0,form:0,phase:0,shield:0,shieldT:0,boost:0,fx:[],zones:[],rods:[],pending:[],after:[],marks:new Map(),hitCD:new WeakMap(),trailDist:0,last:null,contact:0,hits:0,casts:0,kind:'base',cd:{c:.4,g:1,h:2},pulse:0};
    const path=()=>S().fuse?.on?S().fuse.f.id:'';
    const add=n=>{st.charge=Math.min(100,st.charge+n);};
    const near=(p,r)=>A.nearest(p.x,p.y,r);
    const primaryTarget=()=>near(P(),P().range);
    const targets=()=>A.targets().filter(e=>e.hp>0);
    const inRange=(p,r)=>targets().filter(e=>ds(p,e)<(r+e.r)**2);
    const eff=(k)=>1-(S().tree.cd[key(k)]||0);
    function fx(k,a,b=null,r=0,t=.26){if(st.fx.length>=30)st.fx.shift();st.fx.push({k,x:a.x,y:a.y,tx:b?.x??a.x,ty:b?.y??a.y,r,t,d:t,seed:Math.random()*100|0});}
    function mark(e){if(!e||e.hp<=0)return;let m=st.marks.get(e);if(!m||m.t<=0)m={n:0,t:5};m.n=Math.min(3,m.n+1);m.t=5;st.marks.set(e,m);if(m.n>=3&&L('a')){m.n=0;fx('blast',e,null,37,.35);hit(e,P().dmg*V('a'),{canCrit:false});if(M('a'))add(4);}}
    // source-specific hit: pet/equipment damage never marks enemies or triggers arcs.
    function hit(e,d,o={}){if(!e||e.hp<=0)return;A.hurt(e,d,{canCrit:false,akim:true,...o});}
    function arc(origin,target,n,d,r=125,kind='arc',markIt=true){
      let from=copy(origin),e=target,seen=new Set();
      for(let i=0;i<n&&e&&e.hp>0;i++){seen.add(e);fx(kind,from,e,0,.22);if(i===0&&(origin===P()||origin.hand))st.fx[st.fx.length-1].hand=true;
        const critBonus=markIt&&kind==='arc'&&st.marks.has(e)?V('j'):0;hit(e,d*(i===0?1:.74),{canCrit:true,critBonus,onCrit:critBonus&&M('j')?()=>add(5):null});
        if(markIt)mark(e);from=copy(e);
        let next=null,best=r*r;for(const q of targets()){if(seen.has(q))continue;const dd=ds(q,from);if(dd<best){best=dd;next=q;}}e=next;
      }
    }
    function blast(a,r,d,k='blast'){fx(k,a,null,r,.44);for(const e of inRange(a,r))hit(e,d,{kb:8,stun:.16,from:a});}
    function schedule(a,delay,r,d,kind='strike'){if(st.pending.length>=14)return;st.pending.push({x:a.x,y:a.y,t:delay,dur:delay,r,d,kind});}
    function castStrike(a,r,d){fx('strike',a,null,r,.35);const es=inRange(a,r);for(const e of es){hit(e,d,{stun:.24,from:a});mark(e);}if(es.length&&path()===key('y2'))add(3);}
    function best(){const p=P(),es=inRange(p,340);let top=null,score=-1;for(let i=0;i<es.length;i+=Math.max(1,Math.floor(es.length/20))){let n=0;for(const e of es)if(ds(e,es[i])<90**2)n++;if(n>score){top=es[i];score=n;}}return top;}
    function rod(p){if(st.rods.length>=(M('g')?2:1))st.rods.shift();st.rods.push({...copy(p),t:6,tick:.2});}
    function decharge(t){
      const p=P(),route=path(),d=p.dmg*(1+V('u'));st.charge=M('u')?15:0;st.ult=4;st.casts++;
      st.kind=route===key('y1')?'chain':route===key('y2')?'storm':route===key('y3')?'energy':'base';
      if(L('d')){st.shield=1;st.shieldT=V('d');}
      if(L('k'))st.phase=V('k');
      if(M('f'))st.boost=2;
      if(st.kind==='chain'){
        A.toast('Zincir Reaksiyonu!');arc(p,t,12,d*2.1,180,'super',true);fx('blast',p,null,63,.48);
      }else if(st.kind==='storm'){
        A.toast('Yıldırım Hükümdarı!');const es=inRange(t,270).sort((a,b)=>ds(a,t)-ds(b,t));
        const pts=[copy(t)];for(const e of es){if(pts.length>=5)break;if(pts.every(q=>ds(q,e)>46**2))pts.push(copy(e));}
        while(pts.length<5){const a=pts.length*TAU/5;pts.push({x:t.x+Math.cos(a)*72,y:t.y+Math.sin(a)*72});}
        pts.forEach((q,i)=>schedule(q,.24+i*.21,65,d*1.7));for(const n of st.rods)schedule(n,.5,78,d*1.3);
      }else if(st.kind==='energy'){
        A.toast('Saf Enerji!');st.form=4;st.contact=0;fx('blast',p,null,75,.4);blast(p,80,d*1.5);
      }else{
        A.toast('Gök Gürültüsü!');schedule(t,.29,82,d*3.2);fx('blast',p,null,45,.35);
      }
    }
    function addTrail(a,b){if(st.zones.length>=12)st.zones.shift();st.zones.push({x:a.x,y:a.y,tx:b.x,ty:b.y,t:M('e')?3.5:2.5,tick:0});}
    function lineDistance(e,z){const dx=z.tx-z.x,dy=z.ty-z.y,q=Math.min(1,Math.max(0,((e.x-z.x)*dx+(e.y-z.y)*dy)/(dx*dx+dy*dy||1)));return (e.x-z.x-q*dx)**2+(e.y-z.y-q*dy)**2;}
    return {
      st,primaryTarget,init(){st.charge=S().charLv>=5?30:0;},attack(dt){
        const p=P();p.atkAnim=Math.max(0,p.atkAnim-dt*3.5);p.atkT-=dt*p.atkMul;if(p.atkT>0)return;
        const t=primaryTarget();if(!t)return;p.atkT=h.cd;p.atkAnim=1;p.f=t.x<p.x?-1:1;st.hits++;add(S().charLv>=15?15:12);
        if(st.form>0){arc(p,t,1,p.dmg*.7,100,'super');return;}
        arc({x:p.x+13*p.f,y:p.y-10,hand:true},t,2+Math.floor(V('b'))+(path()===key('y1')?2:0),p.dmg,125+(M('b')?35:0),'arc');
      },
      tick(dt){
        const p=P(),t=near(p,Math.max(p.range,285)),last=st.last||copy(p),dist=Math.sqrt(ds(p,last));st.last=copy(p);
        st.ult=Math.max(0,st.ult-dt);st.form=Math.max(0,st.form-dt);st.phase=Math.max(0,st.phase-dt);st.boost=Math.max(0,st.boost-dt);st.shieldT=Math.max(0,st.shieldT-dt);if(!st.shieldT)st.shield=0;
        if(p.moving&&t)add(dt*(4+V('f')));
        if(t&&st.charge>=100&&st.ult<=0)decharge(t);
        for(const k of ['c','g','h'])st.cd[k]-=dt;
        if(L('c')&&t&&st.cd.c<=0){st.cd.c=5*(1-p.cdr)*eff('c');const q=best()||t;schedule(q,.48,57,p.dmg*V('c'));if(M('c'))schedule(q,.80,72,p.dmg*.55,'pulse');}
        if(L('g')&&t&&st.cd.g<=0){st.cd.g=9*(1-p.cdr)*eff('g');rod(p);}
        if(L('h')&&t&&st.cd.h<=0){st.cd.h=11*(1-p.cdr)*eff('h');const q=best()||t;for(let i=0;i<(M('h')?5:4);i++){const a=i*2.399; schedule({x:q.x+Math.cos(a)*35,y:q.y+Math.sin(a)*35},.28+i*.7,49,p.dmg*V('h'));}}
        if((L('e')||st.form>0)&&p.moving&&dist>0&&dist<150){if(!st.trailStart)st.trailStart=last;st.trailDist+=dist;if(st.trailDist>44){addTrail(st.trailStart,p);st.trailStart=copy(p);st.trailDist=0;}}
        else if(!p.moving||dist>=150){st.trailDist=0;st.trailStart=null;}
        for(const z of st.zones){z.t-=dt;z.tick-=dt;if(z.tick<=0&&z.t>0){z.tick=.46;for(const e of targets())if(lineDistance(e,z)<(e.r+12)**2){hit(e,p.dmg*(V('e')+(path()===key('y3')?.32:0)),{dot:true});e.slow=Math.max(e.slow,.35);}}}
        st.zones=st.zones.filter(z=>z.t>0);
        for(const n of st.rods){n.t-=dt;n.tick-=dt;if(n.tick<=0&&n.t>0){n.tick=.72;const q=near(n,150);if(q)arc(n,q,2,p.dmg*V('g'),95,'rod');}}st.rods=st.rods.filter(n=>n.t>0);
        st.contact-=dt;if(st.form>0&&st.contact<=0){st.contact=.15;for(const e of inRange(p,36)){if((st.hitCD.get(e)||0)>S().t)continue;st.hitCD.set(e,S().t+.42);hit(e,p.dmg*(1+V('u')),{stun:.12});fx('super',p,e,0,.2);}}
        const ready=st.pending.filter(q=>q.t-dt<=0);st.pending=st.pending.filter(q=>(q.t-=dt)>0);for(const q of ready)if(q.kind==='pulse')blast(q,q.r,q.d);else castStrike(q,q.r,q.d);
        const after=st.after.splice(0,5);st.inAfter=true;for(const q of after){const es=inRange(q,155).sort((a,b)=>ds(a,q)-ds(b,q));for(const e of es.slice(0,M('i')?2:1)){fx('arc',q,e);hit(e,p.dmg*V('i'),{noAfter:true});}}st.inAfter=false;
        for(const [e,m] of st.marks){m.t-=dt;if(e.hp<=0||m.t<=0)st.marks.delete(e);}
        for(const f of st.fx)f.t-=dt;st.fx=st.fx.filter(f=>f.t>0);
      },
      dmgMul(){return 1;},critBonus(){return 0;},onHit(){},onKill(e){
        if(!st.inAfter&&L('i')&&st.marks.has(e)&&st.after.length<10){st.marks.delete(e);st.after.push(copy(e));}
      },
      onPlayerHurt(d){if(st.shield){st.shield=0;st.shieldT=0;fx('blast',P(),null,55,.30);if(M('d'))add(12);return 0;}return d*(st.form>0||st.phase>0?.75:1);},
      revive(){return false;},ignoreCrowd(){return st.form>0||(M('k')&&st.phase>0);},speedMul(){return 1+(st.form>0?.30:st.boost>0?.16:0);},
      waveStart(){},waveEnd(){},proj(){return null;},drawProj(c,b){EFEKT8.mermi(c,b,S().t);},drawGround(){},drawTop(){},
      save(){return {charge:st.charge,ult:st.ult,casts:st.casts};},
      load(d){if(d){st.charge=Math.max(0,Math.min(100,Number(d.charge)||0));st.ult=Math.max(0,Math.min(4,Number(d.ult)||0));st.casts=Math.max(0,Number(d.casts)||0);}}
    };
  }
  window.HEROX=(A,h)=>h.id===id?make(A,h):old(A,h);
})();
