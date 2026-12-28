// Ayak noktasına göre pozlar: el x/y, silah açısı, gövdenin öne ve aşağı hareketi.
// İlk vuruş, takip ve toparlanma süreleri savaş saatinden okunur. Hasar burada hesaplanmaz.
window.HAREKET8 = (() => {
  // Hazırlık, temas, savuruş sonu, adım süresi (ms), nefes süresi (ms).
  const poz = {
    savasci:  [[-4,-23,-144,-2,0],[10,-18,-16,2,0],[9,-9,52,3,1],122,1700],
    buyucu:   [[5,-18,-109,-1,-1],[11,-16,-44,2,0],[10,-13,-58,1,1],129,2050],
    akim:     [[3,-14,-18,-2,1],[11,-19,-9,2,-1],[9,-13,10,1,0],84,1080],
    bastion:  [[4,-13,0,-2,2],[10,-13,0,3,1],[11,-9,0,2,2],148,2130],
    golge:    [[1,-11,35,-2,2],[12,-16,-6,4,1],[10,-20,-42,2,0],80,1220],
    merhem:   [[7,-15,-113,-1,0],[10,-18,-58,1,-1],[9,-16,-69,0,0],114,1760],
    kuyruklu: [[4,-19,-105,-1,-2],[12,-17,-30,2,-1],[9,-12,-46,1,1],102,1540],
    yanki:    [[4,-17,-25,-1,0],[10,-18,-6,1,-1],[11,-14,8,1,0],108,1520],
    gelgit:   [[0,-13,-38,-3,1],[12,-15,0,3,0],[10,-19,-30,1,-1],125,1890],
    cark:     [[6,-16,-73,0,0],[11,-15,-4,1,0],[8,-19,-29,-2,0],105,1250],
    boz:      [[-1,-22,-80,-2,-1],[10,-16,4,3,1],[10,-7,45,2,2],135,1830],
    kutle:    [[3,-16,0,-2,1],[10,-21,-12,1,-2],[12,-13,15,2,0],141,2320],
    mezarci:  [[-3,-21,-155,-2,-1],[11,-13,16,2,1],[7,-7,44,3,2],134,1950],
    tasgoz:   [[6,-13,0,-1,0],[8,-17,0,1,-1],[8,-16,0,1,0],121,2200],
    zincir:   [[0,-19,-42,-2,0],[12,-15,-4,2,1],[5,-14,26,-2,1],118,1510],
    kovan:    [[5,-12,-10,0,1],[9,-21,-35,0,-2],[11,-17,-8,1,-1],105,1300],
    falci:    [[3,-14,12,-1,0],[9,-19,-18,1,-1],[10,-14,14,0,0],114,1840],
    adak:     [[3,-17,-9,0,1],[7,-22,-16,0,-2],[11,-13,8,1,1],127,1570],
    muhur:    [[0,-23,-126,-1,-1],[10,-14,-2,2,0],[8,-8,55,2,2],116,1720],
    nefes:    [[4,-13,0,-1,0],[7,-12,0,2,1],[5,-10,0,1,1],113,1480],
    suret:    [[1,-10,48,-2,2],[11,-16,-8,3,0],[8,-22,-64,2,-1],87,1330],
    firdondu: [[0,-18,-95,-2,0],[11,-17,-12,2,0],[8,-11,40,1,1],92,1160],
    tomar:    [[3,-13,20,-1,1],[11,-18,-19,1,-1],[9,-12,9,2,0],120,1850],
    pervane:  [[4,-12,22,-1,1],[9,-21,-60,0,-2],[11,-15,-6,1,-1],93,1340],
    sekizkol: [[1,-15,8,-2,1],[11,-14,0,3,0],[7,-17,-21,-1,1],103,1270],
    kiragi:   [[2,-9,47,-2,2],[12,-16,-9,3,0],[8,-22,-80,2,-1],83,1630]
  };
  const round = Math.round;
  function frames(id, P, draw) {
    const [wind, hit, follow] = poz[id];
    const rest = [...P.bekle[0].el, P.bekle[0].ac, 0, 0];
    const mix = (a,b,t) => a.map((v,i) => round(v+(b[i]-v)*t));
    const poses = [wind, mix(wind,hit,.45), hit, mix(hit,follow,.45), follow, mix(follow,rest,.09),
                   mix(follow,rest,.29), mix(follow,rest,.6), mix(follow,rest,.84), rest];
    const saldir = poses.map(([x,y,ac,a,b],i) => draw({
      el:[x,y], ac, a, b, g:i<2?1:2, iz:i===2?1:(i===3||i===4) ? .5 : 0, frame:i
    }, 'g'));
    const bekle = [0,0,1,1,1,0].map((b,i) => draw({
      el:[rest[0]+(i===4?1:0),rest[1]+[0,-1,-1,0,0,1][i]],
      ac:rest[2]+[0,-3,-2,1,3,1][i], b
    },null));
    const yuru = [0,1,2,3].map(i => draw({
      el:[P.el[0]+[2,0,-2,0][i],P.el[1]+[0,-1,0,1][i]],
      ac:P.ac+[6,0,-6,0][i], a:1, b:0
    }, i, -(i%2)));
    return {bekle,yuru,saldir,vurul:[draw(P.vurul,'g')]};
  }
  function bow(poses, draw) {
    const o = {};
    for (const k in poses) o[k] = poses[k].map(draw);
    o.saldir = [[.55,8,0],[1,0,-1],[.03,-3,1],[0,-6,0],[0,2,-1],[0,5,-1],[0,10,0],[0,16,0],[0,21,0],[0,25,0]]
      .map(([ger,ac,a]) => draw({b8:0,ger,ac,a}));
    o.bekle = [25,22,21,23,26,27].map((ac,i)=>draw({b8:0,ger:0,ac,b:i>=2&&i<=4?1:0}));
    return o;
  }
  // Kısa menzilli silah izleri. Her poz üretilirken yalnız bir kez çizilir.
  function trace(id,q) {
    const i=q.frame;
    if (i==null || i>6) return;
    const [hx,hy]=q.el, x=30+q.a+hx, y=52+q.b+hy;
    const dot=(a,b,k=3)=>PX.px(round(a),round(b),id+k);
    const line=(a,b,c,d,k=2)=>PX.line(round(a),round(b),round(c),round(d),id+k);
    const arc=(cx,cy,r,start,end,k,aspect=1)=>{
      for(let a=start;a<=end;a+=.033) dot(cx+r*Math.cos(a),cy+aspect*r*Math.sin(a),k);
    };
    const t=i-2;
    if(i<2) {
      if(['buyucu','merhem','kuyruklu'].includes(id)) {
        const a=q.ac*Math.PI/180;
        const cx=x+14*Math.cos(a),cy=y+14*Math.sin(a);
        for(let j=0;j<4;j++) dot(cx+(7-i*2)*Math.cos(j*1.57+i),cy+(7-i*2)*Math.sin(j*1.57+i));
      }
      return;
    }
    const k=t<2?3:2;
    switch(id) {
      case 'savasci': case 'muhur': case 'mezarci': {
        const end=(id==='mezarci' ? .35:0)+t*.28;
        arc(33,34,23+t,-1.65+t*.57,end,k);
        if (t<3) arc(33,34,21+t,-1.2+t*.42,end,1);
        if (id==='mezarci'&&t>0) for(let j=0;j<6;j++) dot(46+j*3,50-(j%3+1)*t+t*t*.5,k);
        break;
      }
      case 'golge': case 'suret': case 'kiragi':
        for(let j=0;j<3;j++) line(42+t*3,39-j*4-t*3,58+t,35-j*4-t*4,j===1?k:1);
        break;
      case 'bastion': for(let j=0;j<3;j++) line(45+t*3,28+7*j,52+t*2,25+9*j,k); break;
      case 'boz': for(let j=0;j<3;j++) arc(27+j*4,32,20+t,-1.2+t*.47,.2+t*.33,k); break;
      case 'gelgit': for(let j=0;j<3;j++) arc(45+t*3,36,5+j*3,-1.3+t*.18,1.2,k); break;
      case 'zincir': for(let j=0;j<3;j++) arc(x+7+j*4,y-3-j+t,2,0,6.3,k,.65); break;
      case 'sekizkol': arc(54+t*2,35,4+t*2,-1.6,1.6,k,1.3); break;
      case 'tasgoz': line(36+t*4,27,45+t*3,27,k);break;
      case 'yanki': for(let j=0;j<2;j++) arc(40,34,9+t*4+j*4,-.8,.8,k);break;
      case 'kutle': case 'adak': case 'kovan': case 'falci': case 'pervane': {
        const cx=id==='adak'?30:44,cy=id==='adak'?36:32;
        for(let j=0;j<5;j++){
          const a=j*1.257+t*.45,r=id==='kutle'?16-2*t:8+2*t;
          const u=cx+r*Math.cos(a),v=cy+r*Math.sin(a)*.65;
          dot(u,v,k);dot(u+1,v,2);
          if(id==='falci')line(u,v,u+1,v+3,k);
          if(id==='pervane')dot(u-1,v-2,3);
        } break;
      }
      case 'nefes': break; // Alev tek başına, hedef yönünde çizilir.
      default: {
        const a=q.ac*Math.PI/180, staff=['buyucu','merhem','kuyruklu'].includes(id);
        const u=x+(staff?14*Math.cos(a):6),v=y+(staff?14*Math.sin(a):-3);
        for(let j=0;j<4;j++){
          const angle=j*1.57+t*.33,r=5+t*2;
          line(u+r*Math.cos(angle),v+r*Math.sin(angle),u+(r+3)*Math.cos(angle),v+(r+3)*Math.sin(angle),k);
        }
      }
    }
  }
  return {frames,bow,trace,walk:id=>(poz[id]?.[3]||99)/1000,idle:id=>(poz[id]?.[4]||1600)/6000};
})();
