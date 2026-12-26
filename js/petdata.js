// Pet verisi ve sandık kuralları (plan §6c). Hem canlı sayfa hem Pet sekmesi bunu kullanır; oyuna olduğu gibi alınabilir.
window.PETD=(()=>{
const R={nadir:'#3b78b0',epik:'#8a55c8',efsanevi:'#c9922a'},RN={nadir:'Nadir',epik:'Epik',efsanevi:'Efsanevi'};
const v=(a,b)=>l=>a+(b-a)*(l-1)/19,n0=x=>Math.round(x),n1=x=>x.toFixed(1).replace('.',',').replace(',0','');
const L=[
{id:'tazi',r:'nadir',rol:'Avcı',job:'En yakın canavara koşar, üstüne atlayıp ısırır. En düz ve en güvenilir hasar peti.',val:l=>`Isırığı karakter hasarının %${n0(v(50,125)(l))} kadarını vurur`,
 lv:[['Sv 1','1,2 saniyede bir ısırır, karakter hasarının %50\'si kadar vurur. Sv 20\'de %125.'],['Sv 5','Isırdığı canavar 3 saniye yanar.'],['Sv 10','Arka arkaya üç canavara atlar.'],['Sv 15','Boss\'lara %50 fazla hasar verir.']]},
{id:'orumcek',r:'nadir',rol:'Tuzakçı',job:'Kalabalığın üstüne ağ atar. Ağa giren canavarlar yavaşlar, senden uzak durur.',val:l=>`Ağı ${n1(v(5.5,3.2)(l))} saniyede bir atar`,
 lv:[['Sv 1','5,5 saniyede bir ağ atar. İçindekiler 3 saniye %40 yavaşlar ve zehirlenir. Sv 20\'de 3,2 saniyede bir.'],['Sv 5','Ağdaki canavar %10 fazla hasar alır.'],['Sv 10','Ağın zehri neredeyse iki kat güçlenir.'],['Sv 15','Her dalga üç hazır ağla başlar.']]},
{id:'kuzgun',r:'nadir',rol:'Toplayıcı',job:'Uzakta kalan EXP taşlarını sana getirir, arada pike yapıp canavar gagalar.',val:l=>`${n1(v(2.4,.8)(l))} saniyede bir taş toplar`,
 lv:[['Sv 1','2,4 saniyede bir taş toplamaya çıkar, iki taş taşır. Getirdiği taş %50 fazla EXP verir. Pikesi karakter hasarının %80\'i kadar vurur. Sv 20\'de 0,8 saniye ve %170.'],['Sv 5','Boss\'un düşürdüğü ödülleri hemen toplar.'],['Sv 10','Her seferinde dört taş taşır.'],['Sv 15','Gagaladığı canavar 4 saniye %15 fazla hasar alır.']]},
{id:'fener',r:'epik',rol:'Nişancı',job:'Yanında süzülür, uzaktaki canavara ruh alevi yollar. Yakın dövüşen karakterlere iyi gelir.',val:l=>`Alevi karakter hasarının %${n0(v(50,120)(l))} kadarını vurur`,
 lv:[['Sv 1','1,6 saniyede bir alev atar, karakter hasarının %50\'si kadar vurur. Sv 20\'de %120.'],['Sv 5','Alev bir canavarı delip arkadakine de vurur.'],['Sv 10','Her üçüncü atışta üç alev birden çıkar.'],['Sv 15','Dalga bitince canının %5\'ini yeniler.']]},
{id:'mimik',r:'epik',rol:'Yutucu',job:'Diliyle bir canavarı yakalayıp bütün yutar. Boss\'u yutamaz, onu ısırır.',val:l=>`${n1(v(6,3)(l))} saniyede bir canavar yutar`,
 lv:[['Sv 1','6 saniyede bir canavar yutar, her yutuşta canının %2\'si dolar. Boss\'a karakter hasarının beş katını vurur. Sv 20\'de 3 saniyede bir.'],['Sv 5','Yuttuğu canavar iki kat EXP verir.'],['Sv 10','Bazen altın tükürür, günde en fazla 100.'],['Sv 15','Dili iki canavarı birden yakalar.']]},
{id:'gargoyl',r:'efsanevi',rol:'Koruyucu',job:'Tehlike yaklaşınca önüne atlar, taş kanatlarını açıp darbeyi keser ve canavarları iter.',val:l=>`${n0(v(25,14)(l))} saniyede bir darbeyi keser`,
 lv:[['Sv 1','25 saniyede bir, alacağın bir darbeyi tamamen keser. Sv 20\'de 14 saniyede bir.'],['Sv 5','Kanatlarını açınca yakındakiler sersemler.'],['Sv 10','Okçuların oklarını da geri çevirir.'],['Sv 15','Oyunda bir kez ölmeni engeller, 2 saniye taşa dönersin.']]}];
// yem: [id, ad, XP, şans]
const FD=[['kemik','Kemik',10,.6],['et','Çiğ et',30,.3],['yurek','Kan yüreği',100,.1]];
const DUP={nadir:1,epik:3,efsanevi:10}; // tekrar çıkan pet kaç kan yüreği eder
const PRICE=[60,540],PITY=10,LPITY=80,MAX=20;
const need=n=>40*n; // n'den n+1'e XP
const level=x=>{let n=1;while(n<MAX&&x>=need(n)){x-=need(n);n++}return[n,x,need(n)]};
const fresh=()=>({own:{tazi:0},sel:'tazi',food:{kemik:0,et:0,yurek:0},ready:0,since:0,ls:0});
// bir sandık açar, S'yi değiştirir, çıkanları döndürür: {f:yem} ya da {p:pet, nw:yeni mi, d:yürek}
function roll(S,rnd=Math.random){S.since++;S.ls++;const out=[];
 for(let i=0;i<2;i++){let q=rnd();const f=FD.find(f=>(q-=f[3])<0)||FD[0];S.food[f[0]]++;out.push({f:f[0]})}
 let q=rnd(),r=q<.01?'efsanevi':q<.05?'epik':q<.2?'nadir':null;
 if(S.ls>=LPITY)r='efsanevi';else if(!r&&S.since>=PITY){q=rnd();r=q<.05?'efsanevi':q<.25?'epik':'nadir'}
 if(r){S.since=0;if(r==='efsanevi')S.ls=0;const l=L.filter(c=>c.r===r),c=l[Math.floor(rnd()*l.length)];
  if(c.id in S.own){S.food.yurek+=DUP[r];out.unshift({p:c.id,d:DUP[r]})}else{S.own[c.id]=0;out.unshift({p:c.id,nw:1})}}
 return out}
// n tane yem yedirir; 20. seviyede durur
function feed(S,id,k,n=1){const f=FD.find(f=>f[0]===k);while(n-->0&&S.food[k]>0&&level(S.own[id])[0]<MAX){S.food[k]--;S.own[id]+=f[2]}}
// petin XP'sinin %80'ini yem olarak geri verir, pet Sv 1 olur
function refund(S,id){let x=Math.floor(S.own[id]*.8);S.own[id]=0;for(const f of[...FD].reverse()){const k=Math.floor(x/f[2]);S.food[f[0]]+=k;x-=k*f[2]}}
return{R,RN,L,by:Object.fromEntries(L.map(c=>[c.id,c])),v,FD,DUP,PRICE,PITY,LPITY,MAX,need,level,fresh,roll,feed,refund}})();
