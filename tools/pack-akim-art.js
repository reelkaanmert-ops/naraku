/* Pack the two approved source PNGs into synchronous, lossless canvas data.
 * Requires Node.js and ImageMagick 7. Run from repository root:
 *   node tools/pack-akim-art.js
 */
const {execFileSync}=require('child_process'),fs=require('fs');
function raw(path) {
  const [w,h]=execFileSync('magick',['identify','-format','%w %h',path],{encoding:'utf8'}).trim().split(' ').map(Number);
  return {w,h,data:execFileSync('magick',[path,'-depth','8','rgba:-'])};
}
function encode(w,h,data) {
  const colors=[[0,0,0,0]],map=new Map([['0,0,0,0',0]]),idx=[];
  for(let i=0;i<data.length;i+=4){
    const v=data[i+3]<128?[0,0,0,0]:[data[i],data[i+1],data[i+2],255],k=v.join(',');
    if(!map.has(k)){map.set(k,colors.length);colors.push(v);}idx.push(map.get(k));
  }
  if(colors.length>256)throw Error('A frame palette must have <=256 colors');
  const r=[];for(let i=0;i<idx.length;){let n=1;while(n<255&&i+n<idx.length&&idx[i+n]===idx[i])n++;r.push(n,idx[i]);i+=n;}
  return {w,h,p:Buffer.from(colors.flat()).toString('base64'),r:Buffer.from(r).toString('base64')};
}
const portrait=raw('assets/akim/portrait.png'),atlas=raw('assets/akim/frames.png'),frames=[];
if(atlas.w!==192||atlas.h!==192)throw Error('Expected 3x3 sheet with 64x64 cells');
for(let i=0;i<9;i++){
  const data=Buffer.alloc(64*64*4);
  for(let y=0;y<64;y++){const pos=((Math.floor(i/3)*64+y)*192+i%3*64)*4;atlas.data.copy(data,y*64*4,pos,pos+64*4);}
  frames.push(encode(64,64,data));
}
const d={portrait:encode(portrait.w,portrait.h,portrait.data),frames};
fs.writeFileSync('js/akim-art.js','// Akım 2.1.1: approved pixel art, lossless palette/RLE packed from assets/akim. Synchronous decode avoids first-frame loading flashes.\nwindow.AKIM_ART='+JSON.stringify(d)+';\n');
