// Sadece pencere açılırken veya seçim yapılırken çalışan piksel efektleri.
window.SECIM8 = (() => {
  const ov = document.getElementById('ov');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const gold='#ffbd45', white='#fff4bf', ink='#120c24', tau=Math.PI*2;
  const {sin,cos,round:R}=Math;
  let active, pending;
  function paint(ms,draw) {
    active?.remove();
    const cv=active=document.createElement('canvas');
    const w=cv.width=200,h=cv.height=R(w*ov.clientHeight/ov.clientWidth);
    cv.setAttribute('aria-hidden','true');
    cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated;z-index:11';
    ov.after(cv);
    const c=cv.getContext('2d'), start=performance.now();
    const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(R(x),R(y),a,b)};
    function line(x,y,X,Y,color,r=1){
      const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));
      for(let i=0;i<=n;i++) box(x+(X-x)*i/n-r/2,y+(Y-y)*i/n-r/2,r,r,color);
    }
    function star(x,y,r,color){
      r=Math.max(1,R(r));box(x-r,y,r*2+1,1,color);box(x,y-r,1,r*2+1,color);box(x-1,y-1,3,3,white);
    }
    function tick(now){
      const t=Math.max(0,(now-start)/ms);
      if(cv!==active||t>=1||ov.classList.contains('hide')){cv.remove();return}
      c.clearRect(0,0,w,h);
      draw({c,w,h,box,line,star},t);
      requestAnimationFrame(tick);
    }
    tick(start);
  }
  // Tek bir pencere için, içeriğin tamamı yerleştirildikten sonra bir kez.
  new MutationObserver(()=>{
    if(reduce.matches||!ov.clientWidth||ov.classList.contains('hide')||!ov.firstElementChild)return;
    const hero=window.Game?.state?.ch;
    const hue=hero?.lc||gold;
    ov.querySelectorAll(':scope > h1,:scope > .modal,.pick').forEach((el,i)=>{
      el.animate?.([{opacity:0,transform:'translateY(14px) scale(.96)'},{opacity:1,transform:'none'}],
        {duration:210,delay:Math.min(i,4)*33,fill:'backwards',easing:'ease-out'});
    });
    paint(670,({w,h,c,box,star},t)=>{
      const f=sin(Math.PI*t);
      for(let side=0;side<2;side++){
        const x=side?w-2:1, dir=side?-1:1;
        c.globalAlpha=f*.75;
        box(x,h*(.5-.48*f),1,R(.96*h*f),gold);
        for(let j=0;j<7;j++){c.globalAlpha=f*(7-j)*.038;box(x+dir*j*2,0,2,h,hue)}
        for(let i=0;i<23;i++){
          const a=(i*.618+t*.28)%1, y=h*(1-a), u=x+dir*(2+(i*7%13)*t);
          c.globalAlpha=f*(.5+.5*sin(i*3+t*12));
          if(i%4===0)star(u,y,2+f*2,i%8?gold:hue);else box(u,y,2,2,i%2?white:hue);
        }
      }
    });
  }).observe(ov,{childList:true});
  function impact(button,hero) {
    const rect=button.getBoundingClientRect(), base=ov.getBoundingClientRect();
    const scale=200/base.width, id=hero.id.startsWith('v2_')?({chain:'akim',beam:'kuyruklu',bounce:'bastion',web:'zincir',clone:'golge',pull:'kutle',swarm:hero.key==='kovan'?'kovan':'tomar',lash:'boz',mark:'muhur',fire:'nefes',summon:'mezarci',split:'cark',poison:'adak',root:'tasgoz',god:'sekizkol',chaos:'buyucu',dash:'akim',combo:'sekizkol',twins:'suret',blackfire:'nefes',ice:'kiragi',emotion:'falci',crescent:'savasci',mist:'gelgit',sound:'yanki',cosmic:'kutle',metal:'cark'}[hero.style]||'buyucu'):hero.id, hue=hero.lc||gold;
    const x=(rect.left+rect.width*(button.matches('.pick') ? .23 : .72)-base.left)*scale;
    const y=(rect.top+rect.height*.55-base.top)*scale;
    paint(380,({c,line,box,star},t)=>{
      const u=Math.min(1,t/.38), p=Math.max(0,(t-.38)/.62), z=1-u*u;
      c.globalAlpha=Math.min(1,(1-t)*5);
      const ray=(a,r,b,color,n=1)=>line(x+cos(a)*r,y+sin(a)*r,x+cos(a)*b,y+sin(a)*b,color,n);
      function ring(r,n,color,off=0){
        for(let i=0;i<n;i++){
          const a=off+tau*i/n,b=a+tau/n;
          line(x+r*cos(a),y+r*sin(a),x+r*cos(b),y+r*sin(b),color);
        }
      }
      function blade(a,l=36){
        const v=(d,b)=>[x+cos(a)*(d+l*z)-sin(a)*b,y+sin(a)*(d+l*z)+cos(a)*b];
        const stroke=(d,b,e,f,color,n)=>line(...v(d,b),...v(e,f),color,n);
        stroke(0,0,l,0,ink,6);stroke(0,0,l-10,0,'#9cccf9',4);stroke(0,-1,l-10,-1,white,2);
        stroke(l-10,-7,l-10,7,ink,5);stroke(l-10,-7,l-10,7,gold,3);
        stroke(l-7,0,l,0,'#a34332',3);star(...v(l,0),2,gold);
      }
      function arrow(a){
        const r=58*z;
        ray(a,r,r+36,ink,4);ray(a,r,r+36,gold,2);
        for(const m of [-1,1])for(const b of [0,25,29]){
          const d=r+b;
          line(x+d*cos(a),y+d*sin(a),x+(d+6)*cos(a)-m*4*sin(a),y+(d+6)*sin(a)+m*4*cos(a),b? hue:white,2);
        }
      }
      function burst(n,spin,r,len){
        for(let i=0;i<n;i++)ray(spin+tau*i/n,r,r+len,i%2?white:hue,3);
      }
      switch(id){
        case 'savasci': blade(-1.14,43);break;
        case 'okcu':arrow(-.45);break;
        case 'golge':blade(-.72,30);blade(-2.42,30);break;
        case 'kiragi':blade(-.5);burst(6,.3,3,14*u);break;
        case 'kuyruklu':
          for(let i=9;i>=0;i--)star(x+z*50+i*2,y-z*58-i*2,Math.max(1,9-i),i<3?gold:'#ed5423');
          break;
        case 'nefes':for(let i=-3;i<=3;i++)for(let j=0;j<10;j++)box(x-24+j*4*u,y+i*j*.36+sin(j-t*22)*2,5,4,Math.abs(i)>1?'#f3531f':gold);break;
        case 'akim':for(let j=0;j<7;j++)line(x+(j%2)*10,y-j*8-z*32,x+((j+1)%2)*10,y-j*8-8-z*32,j%2?hue:white,4);break;
        case 'bastion':ring(19+z*26,6,gold,1.57);ring(15+z*26,6,hue,1.57);ray(1.57,-12,12,white,3);break;
        case 'merhem':box(x-4,y-15-z*28,8,30,hue);box(x-15,y-4-z*28,30,8,hue);star(x,y,7,white);break;
        case 'yanki':for(let j=1;j<=3;j++)ring(j*9*t+4,24,j===2?white:hue);break;
        case 'gelgit':for(let j=0;j<38;j++)box(x-19+j,y+7*sin(j*.24-t*10)-z*19,2,6,j%4?hue:white);break;
        case 'cark':ring(10,10,gold,t*4);burst(8,t*4,11,7);break;
        case 'boz':for(let j=-1;j<=1;j++)line(x+j*8+9,y-16,x+j*8+9-18*u,y-16+32*u,j?gold:white,3);break;
        case 'kutle':for(let j=0;j<4;j++)ring(5+(j+1)*7*(1-t),16,j%2?hue:white,t*3);break;
        case 'mezarci':for(let j=-1;j<=1;j++){box(x+12*j-2,y-14*u,4,23,hue);box(x+12*j-5,y-14*u+5,10,3,gold)}break;
        case 'tasgoz':ring(18,4,gold);ring(9,8,hue);box(x-1,y-6,3,12,white);burst(4,.7,10,15*p);break;
        case 'zincir':for(let j=0;j<9;j++){const d=z*45+j*6;box(x+d,y-d*.6,j%2?4:7,5,gold);box(x+d+1,y-d*.6+1,2,3,ink)}break;
        case 'kovan':for(let j=0;j<6;j++){const a=j*tau/6+t*4,r=9+26*z;star(x+cos(a)*r,y+sin(a)*r,3,gold)}break;
        case 'falci':for(let j=-1;j<=1;j++){const xx=x+j*(11+18*z);box(xx-5,y-9,10,18,gold);box(xx-4,y-8,8,16,ink);star(xx,y,3,hue)}break;
        case 'adak':for(let j=-2;j<=2;j++)line(x+j*7,y+14,x+j*7,y+14-(32-6*Math.abs(j))*u,'#ff3648',4);break;
        case 'muhur':ring(19+24*z,3,gold,-1.57);ring(12,3,hue,1.57);break;
        case 'suret':for(let j=2;j>=0;j--){c.save();c.translate(j*8*(1-p),0);c.globalAlpha*=1-j*.32;blade(-1.9,29);c.restore()}break;
        case 'firdondu':burst(4,t*10,2,19);ring(8,4,white,t*10);break;
        case 'tomar':for(let j=0;j<26;j++)box(x-14+j,y+10-22*sin(j*.13)*u,4,7,j%5?hue:ink);break;
        case 'pervane':for(let j=0;j<4;j++){const a=j*tau/4+.78;line(x,y,x+cos(a)*(16+9*cos(t*14)),y+sin(a)*22,hue,8)}break;
        case 'sekizkol':burst(8,0,4+24*z,9);break;
        case 'buyucu':ring(20+z*18,6,hue,t*3);ring(13,3,white,-t*4);star(x,y,9,hue);break;
        default:star(x,y,12,gold);
      }
      if(p>0){
        c.globalAlpha=1-p;ring(5+26*Math.sqrt(p),20,white);
        for(let i=0;i<13;i++){const d=p*(22+i%4*6);ray(i*2.4,d,d+4,i%2?gold:white,2)}
        star(x,y,10*(1-p),white);
      }
    });
  }
  function choose(button,done){
    if(pending||!button)return;
    const state=Game.state;
    if(reduce.matches||!state)return done();
    pending=button;
    setTimeout(()=>{
      pending=null;
      if(button.isConnected&&Game.state===state&&!ov.classList.contains('hide'))done();
    },380);
    button.animate?.([{transform:'scale(1)'},{transform:'scale(.97)',offset:.38,outline:'3px solid #fff3ad'},{transform:'scale(1)',outline:'2px solid #ffb844'}],380);
    impact(button,state.ch);
  }
  return {choose};
})();
