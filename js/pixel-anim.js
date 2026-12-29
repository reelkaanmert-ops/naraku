// Shared 2x logical pixel grid for Naraku's combat artwork.
// Original illustration sources remain unchanged. Palette reduction, alpha edges and all animation frames are cached at load.
window.NARAKU_PIXEL = (() => {
  const W=22,H=24,S=2;
  const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const pixels=a=>a.getContext('2d').getImageData(0,0,a.width,a.height).data;
  const from=(w,h,d)=>{const a=canvas(w,h),g=a.getContext('2d'),q=g.createImageData(w,h);q.data.set(d);g.putImageData(q,0,0);return a;};
  function sample(src,w,h,battle=false){
    const a=canvas(w,h),g=a.getContext('2d');
    // Area filtering happens ONLY here, before threshold/quantization, to preserve small features.
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);
    const d=pixels(a),raw=battle?pixels(src):null,clamp=v=>Math.max(0,Math.min(255,v));
    for(let i=0;i<d.length;i+=4){
      if(d[i+3]<105){d.fill(0,i,i+4);continue;}
      if(battle){
        // Prefer source pixel colors, not averaged colors, to avoid a muddy thumbnail look.
        const n=i/4,x=n%w,y=Math.floor(n/w),j=(Math.min(src.height-1,Math.floor((y+.5)*src.height/h))*src.width+Math.min(src.width-1,Math.floor((x+.5)*src.width/w)))*4;
        if(raw[j+3]>=160){for(let k=0;k<3;k++)d[i+k]=raw[j+k]*.8+d[i+k]*.2;}
        const l=.299*d[i]+.587*d[i+1]+.114*d[i+2],target=clamp((l-105)*1.27+115);
        for(let k=0;k<3;k++)d[i+k]=clamp(target+(d[i+k]-l)*1.22);
      }
      d[i+3]=255;
    }
    return d;
  }
  function palette(samples,max){
    // Weighted median-cut: one palette for a whole character, so pose changes do not change the costume colors.
    const hist=new Map();
    for(const d of samples)for(let i=0;i<d.length;i+=4)if(d[i+3]){
      const key=(d[i]<<16)|(d[i+1]<<8)|d[i+2];hist.set(key,(hist.get(key)||0)+1);
    }
    let boxes=[[...hist].map(([k,n])=>({c:[k>>16,k>>8&255,k&255],n}))];
    const stats=b=>{let lo=[255,255,255],hi=[0,0,0],weight=0;
      for(const {c,n} of b){weight+=n;for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],c[j]);hi[j]=Math.max(hi[j],c[j]);}}
      const span=hi.map((x,j)=>(x-lo[j])*[1,.95,.8][j]);let axis=span.indexOf(Math.max(...span));return {axis,weight,score:span[axis]*Math.sqrt(weight)};};
    while(boxes.length<max){let k=-1,best=-1,meta;
      for(let i=0;i<boxes.length;i++){if(boxes[i].length<2)continue;const q=stats(boxes[i]);if(q.score>best){k=i;meta=q;best=q.score;}}
      if(k<0)break;const b=boxes[k].sort((a,b)=>a.c[meta.axis]-b.c[meta.axis]);let n=0,mid=0;
      while(mid<b.length-1&&n<meta.weight/2){n+=b[mid++].n;}mid=Math.max(1,Math.min(b.length-1,mid));boxes.splice(k,1,b.slice(0,mid),b.slice(mid));
    }
    return boxes.map(b=>{const total=b.reduce((n,q)=>n+q.n,0);return [0,1,2].map(j=>Math.round(b.reduce((n,q)=>n+q.c[j]*q.n,0)/total));});
  }
  function quantize(d,pal){const out=new Uint8ClampedArray(d.length);
    for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;let c=pal[0],best=Infinity;
      for(const q of pal){const e=2*(q[0]-d[i])**2+3*(q[1]-d[i+1])**2+(q[2]-d[i+2])**2;if(e<best){best=e;c=q;}}
      out.set([...c,255],i);
    }return out;
  }
  function upscale(a,m=S){const b=canvas(a.width*m,a.height*m),g=b.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(a,0,0,b.width,b.height);return b;}
  function make(srcs){const ds=srcs.map(a=>sample(a,W,H,true)),pal=palette(ds,15);return ds.map(d=>from(W,H,quantize(d,pal)));}
  function menu(src,w=40,h=48){const d=sample(src,w,h);return from(w,h,quantize(d,palette([d],32)));}
  function bounds(d){let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]){x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);}return {x0,x1,y0,y1};}
  function shift(a,dx){const d=pixels(a),q=new Uint8ClampedArray(d.length);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+dx;if(X>=0&&X<W)q.set(d.subarray((y*W+x)*4,(y*W+x)*4+4),(y*W+X)*4);}return from(W,H,q);}
  // Align differing illustrator poses by head/upper-torso silhouette, never by weapon tip.
  function align(base,pose){const a=pixels(base),b=pixels(pose),bb=bounds(a),top=bb.y0,bottom=Math.min(H,top+Math.ceil((bb.y1-top)*.48));
    let best=Infinity,offset=0;for(let dx=-2;dx<=2;dx++){let score=Math.abs(dx)*.8;
      for(let y=top;y<bottom;y++)for(let x=4;x<W-4;x++){const i=(y*W+x)*4,j=(y*W+x-dx)*4;if(!!a[i+3]!==!!b[j+3])score+=2;else if(a[i+3])score+=(Math.abs(a[i]-b[j])+Math.abs(a[i+1]-b[j+1])+Math.abs(a[i+2]-b[j+2]))/220;}
      if(score<best){best=score;offset=dx;}
    }return shift(pose,offset);
  }
  // The head, armor, and upper body are locked during walking. Only lower limbs / robe hem move.
  function step(base,dir){const d=pixels(base),bb=bounds(d),q=new Uint8ClampedArray(d),mid=Math.round((bb.x0+bb.x1)/2),start=Math.max(bb.y0+2,bb.y1-7);
    for(let y=start;y<H;y++)q.fill(0,y*W*4,(y+1)*W*4);
    for(let y=start;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(!d[i+3])continue;const side=x<mid?-1:1,depth=y-start,lift=depth>=4&&side===dir?1:0;
      const X=x+(depth>=3?(side===dir?dir:-dir):0),Y=y-lift;
      if(X>=0&&X<W&&Y>=start&&Y<H)q.set(d.subarray(i,i+4),(Y*W+X)*4);}
    return from(W,H,q);
  }
  function lean(base,dir){const d=pixels(base),bb=bounds(d),q=new Uint8ClampedArray(d),end=Math.min(H,bb.y0+Math.round((bb.y1-bb.y0)*.7));
    for(let y=0;y<end;y++){q.fill(0,y*W*4,(y+1)*W*4);for(let x=0;x<W;x++){const X=x+dir;if(X>=0&&X<W)q.set(d.subarray((y*W+x)*4,(y*W+x)*4+4),(y*W+X)*4);}}return from(W,H,q);}
  function powered(a){const d=pixels(a),out=new Uint8ClampedArray(d);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]){out[i]=Math.round(d[i]*.82+25);out[i+1]=Math.min(255,Math.round(d[i+1]*.88+35));out[i+2]=Math.min(255,Math.round(d[i+2]*.92+38));continue;}
      if([[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(([X,Y])=>X>=0&&X<W&&Y>=0&&Y<H&&d[(Y*W+X)*4+3]))out.set([72,225,242,255],i);
    }return from(W,H,out);}
  function roster(srcs){const [idle,,attack]=make(srcs),strike=align(idle,attack),left=step(idle,-1),right=step(idle,1),recover=lean(idle,1);
    return {idle,walk:[idle,left,idle,right],attack:[strike,recover,idle],ready:lean(idle,-1)};}
  return {W,H,S,make,menu,upscale,roster,powered};
})();
