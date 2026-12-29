/* Normalizes a generated 3-column pose sheet into compact, lossless pixel assets.
 * Node.js + ImageMagick 7. Usage: node tools/pack-roster-art.js <group> <source PNG> <id>...
 * Each row = idle, walk, attack. All 80x96 artwork cells have common foot/torso alignment.
 */
const fs=require('fs'),{execFileSync}=require('child_process');
const args=process.argv.slice(2),repack=args[0]==="--repack";if(repack)args.shift();
const [group,src,...ids]=args;
if(!group||!src||!ids.length)throw Error('group, image and character ids required');
const mag=(...args)=>execFileSync('magick',args,{maxBuffer:40*1024*1024});
const size=p=>mag('identify','-format','%w %h',p).toString().trim().split(' ').map(Number);
const [W,H]=size(src),cw=80,ch=96,atlas=Buffer.alloc(cw*3*ch*ids.length*4),result={};
function pack(w,h,data){
 const colors=[[0,0,0,0]],map=new Map([['0,0,0,0',0]]),idx=[];
 for(let i=0;i<data.length;i+=4){const v=data[i+3]<128?[0,0,0,0]:[data[i],data[i+1],data[i+2],255],k=v.join(',');if(!map.has(k)){map.set(k,colors.length);colors.push(v);}idx.push(map.get(k));}
 if(colors.length>256)throw Error('Palette > 256');
 const r=[];for(let i=0;i<idx.length;){let n=1;while(n<255&&i+n<idx.length&&idx[i+n]===idx[i])n++;r.push(n,idx[i]);i+=n;}
 return {w,h,p:Buffer.from(colors.flat()).toString('base64'),r:Buffer.from(r).toString('base64')};
}
if(repack){
 if(W!==cw*3||H!==ch*ids.length)throw Error('Unexpected normalized atlas dimensions');
 for(const [row,id] of ids.entries()){
   result['v2_'+id]={frames:[0,1,2].map(col=>pack(cw,ch,mag(src,'-crop',cw+'x'+ch+'+'+(col*cw)+'+'+(row*ch),'+repage','-depth','8','rgba:-')))};
 }
 fs.writeFileSync('js/kadro-art-'+group+'.js','// Original Naraku 16-bit poses; generated from assets/kadro/kadro-'+group+'.png.\nwindow.NARAKU_ROSTER_ART=Object.assign(window.NARAKU_ROSTER_ART||{},'+JSON.stringify(result)+');\n');
 process.exit(0);
}
for(const [row,id] of ids.entries()){
 const out=[];
 for(let col=0;col<3;col++){
  const x=Math.round(W*col/3),y=Math.round(H*row/ids.length),w=Math.round(W*(col+1)/3)-x,h=Math.round(H*(row+1)/ids.length)-y;
  // Remove isolated alpha noise and stray pixels from adjoining cells, before fitting the body.
  const cell=mag(src,'-crop',w+'x'+h+'+'+x+'+'+y,'+repage','-channel','A','-threshold','65%','+channel','-depth','8','rgba:-');
  const seen=new Uint8Array(w*h),comp=[],stack=new Int32Array(w*h);
  for(let i=0;i<w*h;i++){if(seen[i]||cell[4*i+3]<128)continue;let end=1,k=0,minX=w,minY=h,maxX=-1,maxY=-1;stack[0]=i;seen[i]=1;const pixels=[];
    while(k<end){const n=stack[k++],xx=n%w,yy=Math.floor(n/w);pixels.push(n);minX=Math.min(minX,xx);maxX=Math.max(maxX,xx);minY=Math.min(minY,yy);maxY=Math.max(maxY,yy);
      for(let sy=-1;sy<=1;sy++)for(let sx=-1;sx<=1;sx++){const X=xx+sx,Y=yy+sy;if(X<0||X>=w||Y<0||Y>=h)continue;const z=Y*w+X;if(!seen[z]&&cell[z*4+3]>=128){seen[z]=1;stack[end++]=z;}}}
    comp.push({pixels,minX,minY,maxX,maxY});
  }
  comp.sort((a,b)=>b.pixels.length-a.pixels.length);
  const main=comp[0];if(!main||main.pixels.length<500)throw Error(id+' missing pose '+col);
  const mainH=main.maxY-main.minY+1,keep=comp.filter(c=>c===main||(c.pixels.length>main.pixels.length*.012&&c.minY<=main.maxY&&c.maxY>=main.minY-mainH*.12&&c.minX<=main.maxX+mainH*.18&&c.maxX>=main.minX-mainH*.18));
  const cleaned=Buffer.alloc(w*h*4);for(const c of keep)for(const n of c.pixels)cell.copy(cleaned,n*4,n*4,n*4+4);
  let minX=Math.min(...keep.map(q=>q.minX)),maxX=Math.max(...keep.map(q=>q.maxX)),minY=Math.min(...keep.map(q=>q.minY)),maxY=Math.max(...keep.map(q=>q.maxY));
  // Preserve character height in attack frames; cap wide spell silhouettes instead of shrinking the hero.
  const fh0=maxY-minY+1,scale=88/fh0,span=Math.floor(76/scale);
  if(maxX-minX+1>span){const bodyX=(main.minX+main.maxX)/2;minX=Math.max(minX,Math.min(maxX-span+1,Math.round(bodyX-span*.48)));maxX=minX+span-1;}
  const cw0=maxX-minX+1,fw0=Math.min(76,Math.round(cw0*scale));
  const region=execFileSync('magick',['-size',w+'x'+h,'-depth','8','rgba:-','-crop',cw0+'x'+fh0+'+'+minX+'+'+minY,'+repage','-sample',fw0+'x88!','+dither','-colors','64','-depth','8','-define','png:color-type=6','png:-'],{input:cleaned,maxBuffer:10*1024*1024});
  const meta=execFileSync('magick',['identify','-format','%w %h','png:-'],{input:region}).toString().trim().split(' ').map(Number);
  const [fw,fh]=meta,raw=execFileSync('magick',['png:-','-depth','8','rgba:-'],{input:region});
  if(fw<20||fh<40)throw Error(id+' frame '+col+' too small '+fw+'x'+fh);
  // Align torso rather than weapon tip; use upper central rows for the body center.
  const xs=[];for(let yy=Math.floor(fh*.13);yy<Math.floor(fh*.42);yy++)for(let xx=0;xx<fw;xx++)if(raw[(yy*fw+xx)*4+3]>=128)xs.push(xx);
  xs.sort((a,b)=>a-b);const median=xs[Math.floor(xs.length*.45)]??Math.floor(fw/2);
  const dx=Math.max(0,Math.min(cw-fw,40-median)),dy=92-fh,buf=Buffer.alloc(cw*ch*4);
  for(let yy=0;yy<fh;yy++)raw.copy(buf,((yy+dy)*cw+dx)*4,yy*fw*4,(yy+1)*fw*4);
  for(let yy=0;yy<ch;yy++)buf.copy(atlas,((row*ch+yy)*cw*3+col*cw)*4,yy*cw*4,(yy+1)*cw*4);
  out.push(pack(cw,ch,buf)); console.log(id,col,fw,fh);
 }
 result['v2_'+id]={frames:out};
}
fs.mkdirSync('assets/kadro',{recursive:true});
execFileSync('magick',['-size',(cw*3)+'x'+(ch*ids.length),'-depth','8','rgba:-','-define','png:color-type=6','assets/kadro/kadro-'+group+'.png'],{input:atlas});
fs.writeFileSync('js/kadro-art-'+group+'.js','// Original Naraku 16-bit poses; generated from assets/kadro/kadro-'+group+'.png.\nwindow.NARAKU_ROSTER_ART=Object.assign(window.NARAKU_ROSTER_ART||{},'+JSON.stringify(result)+');\n');
