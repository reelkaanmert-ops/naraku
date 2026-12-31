// Naraku: original compact skill paintings. 24×24 native pixels; no per-frame generation.
// Each row explicitly assigns a subject to every named card; paths get independent art.
(() => {
  const sets={
    akim:['ion','chain','thunder','shield','plasma','coil','storm','rod','rain','branchbolt','circuit','phase'],
    reaktor:['reactor','laser','missile','armor','jet','coolant','sun'],
    siper:['disc','blade','fist','shield','punch','boot','fort'],
    dokumaci:['thread','knot','net','silkvest','trailweb','swing','web'],
    hilebaz:['mask','mirror','maze','smoke','swap','cards','palace'],
    cekim:['vortex','meteor','burst','gravityshell','orbit','hole','eclipse'],
    kuzgun:['feather','bird','moon','cloak','feathertrail','wing','flock'],
    vampir:['claw','tentacle','blood','bloodshell','bat','fang','bloodmoon'],
    zumrut:['rune','crystal','storm','runeshield','runetrail','bottle','glyph'],
    kor:['ember','flame','wall','ashcoat','embertrail','wave','inferno'],
    kovan:['bee','flower','hive','honeyguard','flowertrail','wing','queen'],
    mezarci:['ghost','skull','chorus','bone','ghosttrail','candle','legion'],
    tilsim:['ring','prism','robot','armor','rune','clock','machine'],
    simyaci:['smoke','bottle','pool','gasmask','gastrail','pump','flood'],
    kok:['root','branch','tree','bark','seed','drop','giant'],
    tekyumruk:['fist','burst','punch','shield','boot','sun','impact'],
    kaos:['knot','mirror','vortex','cloak','maze','hourglass','fracture'],
    surat:['boot','dash','wave','kinetic','bolt','clock','storm'],
    pence:['claw','fang','slash','healing','paw','fist','beast'],
    ikiz:['arrow','fang','orbit','shield','ghost','swap','moon'],
    kapi:['gate','fist','boot','armor','wave','gate','sun'],
    suret:['blackfire','sword','spiritguard','mirror','blacktrail','ghost','guardian'],
    ayaz:['flower','crystal','statue','iceguard','snow','breath','garden'],
    duygu:['flame','mask','chorus','cloak','bolt','orbit','masks'],
    hilal:['crescent','sword','slash','moonshield','moontrail','moon','eclipse'],
    sis:['sword','cloud','pool','cloak','cloud','boot','horizon'],
    rezonans:['drum','notes','wave','shield','notes','clock','gong'],
    hukumdar:['crystal','hole','orbit','starshell','star','hourglass','galaxy'],
    gunes:['laser','beam','sun','sunguard','wing','star','dawn'],
    kutup:['metal','magnet','ring','metalguard','irontrail','magneticwave','storm']
  };
  const {ID,buf}=PX, light='q', ink='k';
  function painting(h,subject,role){
    const b=buf(24,24), C=P8.renk(h.lc), M=P8.renk(h.c), D=PX.PAL[M]?M:'s';
    const p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<24&&y>=0&&y<24)b.d[y*24+x]=ID[c]||ID.w};
    const rect=(x,y,w,ht,c)=>{for(let j=y;j<y+ht;j++)for(let i=x;i<x+w;i++)p(i,j,c)};
    const stroke=(pts,c,w=1)=>{for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[d,e]=pts[i],n=Math.max(Math.abs(d-a),Math.abs(e-b),1);for(let j=0;j<=n;j++){const x=Math.round(a+(d-a)*j/n),y=Math.round(b+(e-b)*j/n);rect(x-(w>>1),y-(w>>1),w,w,c)}}};
    const poly=(pts,c)=>{for(let y=0;y<24;y++)for(let x=0;x<24;x++){let hit=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,d]=pts[i],[f,g]=pts[j];if((d>y)!==(g>y)&&x<(f-a)*(y-d)/(g-d)+a)hit=!hit}if(hit)p(x,y,c)}};
    const ellipse=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if(i*i/(rx*rx)+j*j/(ry*ry)<=1)p(x+i,y+j,c)};
    const ring=(x,y,r,c)=>{const pts=[];for(let i=0;i<=24;i++){const a=i*Math.PI/12;pts.push([Math.round(x+r*Math.cos(a)),Math.round(y+r*Math.sin(a))])}stroke(pts,c)};
    const spark=(x,y,c=C)=>{stroke([[x-2,y],[x+2,y]],c);stroke([[x,y-2],[x,y+2]],c);p(x,y,light)};
    const bolt=(pts,w=3)=>{stroke(pts,ink,w+2);stroke(pts,C,w);stroke(pts,light,1)};
    const blade=(x=12,y=12)=>{poly([[x-8,y+7],[x+4,y-9],[x+9,y-10],[x+8,y-5],[x-5,y+9]],'G');stroke([[x-5,y+5],[x+7,y-8]],'w');stroke([[x-8,y+2],[x-2,y+8]],C,3);stroke([[x-6,y+7],[x-9,y+10]],'B',3)};
    const shield=()=>{poly([[12,2],[21,6],[19,16],[12,22],[5,16],[3,6]],'G');poly([[12,5],[18,8],[17,15],[12,19],[7,15],[6,8]],D);stroke([[12,6],[12,18]],C,2);stroke([[7,9],[17,9]],light)};
    const crystal=(x=12,y=12)=>{poly([[x,y-9],[x+6,y-4],[x+4,y+6],[x,y+9],[x-5,y+4],[x-6,y-3]],C);poly([[x,y-9],[x+1,y+5],[x-5,y+4],[x-6,y-3]],light);stroke([[x,y-8],[x+4,y-3],[x+2,y+5]],D)};
    const skull=(x=12,y=12)=>{ellipse(x,y-2,7,7,'w');rect(x-4,y+3,9,5,'b');rect(x-5,y-3,4,4,ink);rect(x+2,y-3,4,4,ink);rect(x-1,y+1,3,2,ink);for(let i=-3;i<5;i+=3)rect(x+i,y+5,1,3,ink)};
    const flame=(x=12,y=12,c=C)=>{poly([[x-8,y+8],[x-10,y+1],[x-4,y-7],[x-3,y+1],[x+2,y-11],[x+4,y-5],[x+9,y+1],[x+8,y+7],[x+2,y+10]],D);poly([[x-5,y+8],[x-6,y+2],[x+1,y-5],[x+1,y+1],[x+5,y-2],[x+6,y+5],[x+3,y+8]],c);poly([[x-2,y+8],[x+2,y+1],[x+4,y+8]],light)};
    const bird=(x=12,y=12)=>{poly([[x-11,y-7],[x-4,y-4],[x,y],[x+4,y-5],[x+11,y-8],[x+6,y+3],[x+3,y+5],[x,y+10],[x-3,y+5],[x-8,y+2]],D);stroke([[x-9,y-5],[x-3,y+1],[x,y+4],[x+4,y],[x+9,y-5]],C,2);rect(x+1,y-1,2,2,light)};
    const flower=()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;ellipse(12+Math.round(6*Math.cos(a)),12+Math.round(6*Math.sin(a)),4,4,C)}ellipse(12,12,4,4,'y');ellipse(12,12,2,2,light)};
    const fist=()=>{poly([[5,11],[5,6],[8,3],[12,3],[15,5],[20,5],[21,12],[17,17],[14,22],[6,19]],'b');rect(6,5,12,8,C);for(let i=8;i<19;i+=4)stroke([[i,6],[i,12]],D);stroke([[6,14],[15,14],[18,10]],light,2)};
    // Backgrounds use composition, not the same concentric-square frame.
    rect(0,0,24,24,'n');
    if(role==='a'){poly([[0,20],[0,12],[22,0],[24,0],[24,7],[5,24]],D);stroke([[0,18],[16,2]],M)}
    if(role==='b'){for(let i=2;i<24;i+=5)stroke([[0,i],[22,i-5]],D);stroke([[1,1],[1,22]],C)}
    if(role==='c'){ellipse(12,12,11,11,D);spark(3,4);spark(20,20)}
    if(role==='d'){rect(2,2,20,20,'s');stroke([[2,7],[2,2],[7,2]],C);stroke([[17,22],[22,22],[22,17]],C)}
    if(role==='e'||role==='f'){poly([[0,20],[18,2],[24,3],[24,8],[8,24]],D);for(let i=2;i<20;i+=5)stroke([[0,i+4],[5,i]],C)}
    if(role==='u'||role.startsWith('y')){ellipse(12,12,11,11,D);for(const [x,y] of [[3,3],[20,4],[3,19],[20,20]])spark(x,y,'y')}
    switch(subject){
      case 'laser':case 'beam': bolt([[2,19],[21,5]],subject==='beam'?6:4);if(subject==='beam')bolt([[3,11],[19,1]],2);else{rect(2,14,6,6,'G');spark(20,5)}break;
      case 'missile':for(let i=0;i<3;i++){const x=5+i*7;poly([[x,2+i*2],[x+3,7+i*2],[x+2,15+i*2],[x-2,15+i*2],[x-3,7+i*2]],'G');stroke([[x,16+i*2],[x-2,21]],'f',2)}break;
      case 'reactor':case 'prism':case 'crystal':crystal();if(subject==='reactor'){ring(12,12,10,'G');spark(12,12)}else if(subject==='prism'){bolt([[1,12],[8,12]],2);for(const y of [3,12,21])stroke([[15,12],[22,y]],C,2)}break;
      case 'disc':ellipse(12,12,10,7,'G');ellipse(12,12,7,5,D);ellipse(12,12,3,3,C);stroke([[2,13],[21,9]],light);break;
      case 'sword':case 'blade':case 'arrow':blade();if(subject==='arrow')stroke([[4,17],[4,22],[9,22]],C,2);break;
      case 'shield':case 'armor':case 'fort':shield();if(subject==='armor'){rect(2,7,5,7,'G');rect(17,7,5,7,'G')}if(subject==='fort'){rect(1,17,22,4,'G');rect(2,13,4,8,D);rect(18,13,4,8,D)}break;
      case 'fist':case 'punch':case 'impact':fist();if(subject!=='fist'){spark(20,3);stroke([[1,2],[7,7]],C,2);stroke([[21,15],[19,17]],light)}break;
      case 'thread':case 'knot':case 'net':case 'web':for(let i=0;i<8;i++){const a=i*Math.PI/4;stroke([[12,12],[12+Math.round(11*Math.cos(a)),12+Math.round(11*Math.sin(a))]],C)}if(subject==='thread'){bolt([[1,19],[7,5],[16,8],[21,2]],2)}else{ring(12,12,5,light);ring(12,12,9,C);if(subject==='knot')ellipse(12,12,4,4,D);if(subject==='net')rect(9,9,6,6,'G')}break;
      case 'mirror':case 'swap':case 'maze':poly([[4,3],[19,2],[21,18],[5,21]],'G');poly([[6,5],[17,4],[18,16],[8,18]],'t');if(subject==='mirror')stroke([[10,3],[13,12],[8,17],[12,22]],light,2);else if(subject==='swap'){stroke([[2,8],[20,8],[16,4]],C,2);stroke([[22,16],[4,16],[8,20]],light,2)}else stroke([[8,6],[15,6],[15,13],[10,13],[10,9],[18,9]],C,2);break;
      case 'mask':case 'masks':poly([[3,5],[12,2],[21,5],[19,15],[12,22],[5,15]],C);poly([[5,8],[11,10],[8,13],[5,11]],ink);poly([[19,8],[13,10],[16,13],[19,11]],ink);stroke([[8,17],[12,18],[16,15]],ink,2);if(subject==='masks')spark(20,20,'8');break;
      case 'vortex':case 'orbit':case 'hole':case 'eclipse':case 'galaxy':ellipse(12,12,7,7,ink);for(let j=0;j<3;j++){const pts=[];for(let i=0;i<15;i++){const a=i*.35+j*2.1,r=2+i*.65;pts.push([Math.round(12+Math.cos(a)*r),Math.round(12+Math.sin(a)*r)])}stroke(pts,j===1?light:C,2)}if(subject==='orbit')for(const [x,y] of [[4,5],[20,6],[17,20]])ellipse(x,y,2,2,'w');if(subject==='eclipse')ring(12,12,10,light);if(subject==='galaxy')for(const [x,y] of [[3,4],[21,5],[3,20]])spark(x,y);break;
      case 'feather':case 'wing':case 'bird':case 'flock':bird();if(subject==='feather'){stroke([[5,20],[17,3]],light,2);for(let i=0;i<4;i++)stroke([[7+i*2,16-i*3],[3+i*2,13-i*3]],C)}if(subject==='flock'){spark(3,4);spark(19,20);bird(4,5)}break;
      case 'claw':case 'slash':case 'crescent':case 'fang':for(let i=0;i<(subject==='crescent'?1:3);i++){const x=i*5+(subject==='crescent'?5:0);poly([[x+2,19],[x+7,12],[x+8,5],[x+5,1],[x+12,5],[x+12,13],[x+8,19]],C);stroke([[x+8,5],[x+10,11],[x+6,17]],light)}break;
      case 'blood':case 'drop':case 'bloodmoon':ellipse(12,15,7,7,subject==='drop'?'a':'e');poly([[12,2],[20,15],[4,15]],subject==='drop'?C:'R');ellipse(9,14,2,3,light);if(subject==='bloodmoon')ring(12,12,10,'e');break;
      case 'rune':case 'glyph':case 'ring':ring(12,12,10,C);stroke([[12,3],[20,17],[4,17],[12,3]],light,2);stroke([[4,7],[20,7],[12,21],[4,7]],C);break;
      case 'ember':case 'flame':case 'blackfire':case 'inferno':case 'wall':flame(12,12,subject==='blackfire'?'P':C);if(subject==='wall'){flame(4,15);flame(20,14)}if(subject==='inferno')for(const [x,y] of [[4,5],[19,4],[20,18]])spark(x,y,'f');break;
      case 'bee':case 'hive':case 'queen':if(subject==='hive'){for(let y=5;y<22;y+=5)for(let x=5+(y%2)*3;x<22;x+=6){ellipse(x,y,3,3,'y');rect(x-1,y-1,3,3,D)}}else{ellipse(7,8,5,4,'w');ellipse(17,8,5,4,'w');ellipse(12,13,7,6,'y');rect(8,8,3,11,ink);rect(14,8,3,11,ink);rect(18,11,3,3,light);if(subject==='queen')poly([[6,3],[9,0],[12,3],[15,0],[18,3],[18,5],[6,5]],'q')}break;
      case 'flower':case 'garden':flower();if(subject==='garden'){spark(4,4);spark(20,20);stroke([[2,22],[21,22]],'L',2)}break;
      case 'ghost':case 'chorus':case 'legion':case 'skull':case 'bone':case 'guardian':if(['skull','bone'].includes(subject))skull();else{poly([[5,21],[5,8],[8,3],[16,3],[19,8],[19,21],[15,17],[12,21],[9,17]],C);rect(8,9,3,3,ink);rect(14,9,3,3,ink);if(subject!=='ghost'){spark(3,4);spark(20,4);stroke([[1,21],[5,15],[9,20]],light,2);stroke([[15,20],[19,15],[23,21]],light,2)}}break;
      case 'robot':case 'machine':rect(4,4,16,15,'G');rect(7,7,10,8,D);rect(8,9,3,3,C);rect(14,9,3,3,C);rect(1,8,3,7,'g');rect(20,8,3,7,'g');rect(7,19,4,4,'G');rect(14,19,4,4,'G');if(subject==='machine')ring(12,12,11,C);break;
      case 'bottle':case 'coolant':case 'pump':rect(9,2,6,6,'b');poly([[9,7],[15,7],[20,17],[18,21],[6,21],[4,17]],'G');poly([[6,15],[18,15],[18,19],[6,19]],C);spark(9,15);if(subject==='pump')stroke([[15,4],[21,4],[21,13]],'G',3);break;
      case 'smoke':case 'cloud':case 'pool':case 'flood':case 'breath':for(const [x,y,r] of [[6,14,5],[12,8,6],[18,14,5],[11,17,6]]){ellipse(x,y,r,r-2,D);stroke([[x-r+2,y],[x,y-2],[x+r-2,y]],C,2)}if(subject==='pool'||subject==='flood')stroke([[1,20],[7,18],[13,20],[22,18]],light,2);break;
      case 'root':case 'branch':case 'tree':case 'seed':case 'giant':stroke([[12,22],[11,13],[13,5],[10,1]],'B',4);for(const [x,y] of [[3,8],[20,6],[4,19],[21,20]]){stroke([[12,12],[x,y]],'o',3);ellipse(x,y,3,2,C)}if(subject==='seed')ellipse(13,11,4,7,'y');if(subject==='giant')rect(9,7,7,6,'L');break;
      case 'bolt':case 'dash':case 'jet':case 'boot':case 'swing':bolt([[3,19],[11,13],[8,11],[20,3]],3);if(['boot','jet'].includes(subject)){poly([[10,5],[17,5],[16,13],[22,14],[22,19],[9,19],[7,15]],'G');stroke([[7,12],[2,16]],C,3)}if(subject==='swing')ring(12,12,9,C);break;
      case 'clock':case 'hourglass':ring(12,12,10,'G');if(subject==='clock'){stroke([[12,5],[12,12],[18,16]],light,2)}else{poly([[7,4],[17,4],[12,12],[17,20],[7,20],[12,12]],C);stroke([[6,4],[18,4]],'G',2);stroke([[6,20],[18,20]],'G',2)}break;
      case 'metal':case 'magnet':stroke([[5,4],[5,13],[8,18],[16,18],[19,13],[19,4]],'G',5);rect(3,3,5,5,'e');rect(17,3,5,5,'6');if(subject==='metal')for(const [x,y] of [[9,7],[14,2],[12,10]])rect(x,y,3,3,C);else spark(12,6);break;
      case 'notes':case 'drum':case 'gong':if(subject==='notes'){ellipse(7,16,4,3,C);ellipse(17,13,4,3,C);stroke([[10,16],[10,5],[20,2],[20,13]],light,2)}else{ellipse(12,12,10,8,'Y');ellipse(12,12,7,5,C);ellipse(12,12,3,3,light);stroke([[4,3],[20,3]],'G',2)}break;
      case 'moon':ellipse(12,12,10,10,C);ellipse(16,8,8,8,'n');spark(20,4);break;
      case 'sun':case 'dawn':case 'star':case 'storm':case 'burst':for(let j=0;j<8;j++){const a=j*Math.PI/4;stroke([[12+Math.round(5*Math.cos(a)),12+Math.round(5*Math.sin(a))],[12+Math.round(11*Math.cos(a)),12+Math.round(11*Math.sin(a))]],C,2)}ellipse(12,12,6,6,C);ellipse(12,12,3,3,light);if(subject==='storm')bolt([[16,3],[8,12],[14,12],[8,21]],2);break;
      case 'wave':case 'horizon':for(let j=0;j<3;j++)stroke([[0,8+j*5],[5,6+j*5],[12,10+j*5],[18,6+j*5],[23,8+j*5]],j===1?light:C,2);break;
      case 'silkvest':case 'bark':case 'ashcoat':case 'iceguard':case 'metalguard':case 'spiritguard':{
        poly([[4,4],[9,2],[12,5],[15,2],[20,4],[23,10],[19,14],[18,22],[6,22],[5,14],[1,10]],'G');
        poly([[7,5],[12,8],[17,5],[18,13],[16,20],[8,20],[6,13]],D);
        if(subject==='silkvest'){for(let i=5;i<22;i+=4){stroke([[5,6],[19,i]],C);stroke([[19,6],[5,i]],C)}}
        else if(subject==='bark'){for(let i=7;i<18;i+=3)stroke([[i,5],[i+1,12],[i-1,19]],'o',2)}
        else if(subject==='ashcoat'){flame(12,13,'f')}
        else if(subject==='iceguard'){crystal(12,12);spark(3,5,'T')}
        else if(subject==='metalguard'){for(let i=5;i<20;i+=4)stroke([[5,i],[19,i]],'g',2);spark(12,12)}
        else{skull(12,12);ring(12,12,10,C)}break;}
      case 'gravityshell':case 'bloodshell':case 'starshell':case 'kinetic':case 'moonshield':case 'sunguard':case 'runeshield':case 'honeyguard':{
        if(subject==='gravityshell'){ellipse(12,12,10,10,D);ellipse(12,12,6,6,ink);ring(12,12,10,C);ring(12,12,5,light)}
        else if(subject==='bloodshell'){ellipse(12,12,10,10,'R');ellipse(12,12,7,7,D);ellipse(12,13,4,5,'e');spark(11,8)}
        else if(subject==='starshell'){ring(12,12,10,'y');for(const [x,y] of [[6,6],[18,6],[6,18],[18,18],[12,12]])spark(x,y,C)}
        else if(subject==='kinetic'){for(let i=0;i<3;i++)stroke([[4+i*5,4],[10+i*5,12],[4+i*5,20]],C,3)}
        else if(subject==='moonshield'){ellipse(12,12,10,10,C);ellipse(16,9,7,7,D);ellipse(16,8,5,5,'n')}
        else if(subject==='sunguard'){shield();ellipse(12,11,4,4,'y');spark(12,11)}
        else if(subject==='runeshield'){shield();stroke([[12,6],[16,15],[8,15],[12,6]],C,2)}
        else{for(const [x,y] of [[8,6],[16,6],[4,12],[12,12],[20,12],[8,18],[16,18]]){ellipse(x,y,4,4,'y');ellipse(x,y,2,2,D)}}break;}
      case 'trailweb':case 'feathertrail':case 'runetrail':case 'embertrail':case 'flowertrail':case 'ghosttrail':case 'gastrail':case 'irontrail':case 'moontrail':case 'blacktrail':{
        const pos=[[4,18],[10,13],[17,8]];stroke(pos,D,5);
        for(const [x,y] of pos){
          if(subject==='trailweb'){ring(x,y,4,C);stroke([[x-3,y-3],[x+3,y+3]],light)}
          else if(subject==='feathertrail'){stroke([[x-3,y+3],[x+3,y-4]],C,3);p(x,y,light)}
          else if(subject==='runetrail'){ring(x,y,4,C);spark(x,y)}
          else if(subject==='embertrail'||subject==='blacktrail'){poly([[x-3,y+3],[x-4,y-1],[x,y-6],[x+4,y+1],[x+2,y+4]],subject==='blacktrail'?'P':'f');p(x,y,light)}
          else if(subject==='flowertrail'){ellipse(x,y,4,3,C);ellipse(x,y,2,2,'y')}
          else if(subject==='ghosttrail'){ellipse(x,y,4,4,C);rect(x-2,y-1,1,1,ink);rect(x+1,y-1,1,1,ink)}
          else if(subject==='gastrail'){ellipse(x,y,5,3,D);ellipse(x,y-2,3,2,C)}
          else if(subject==='irontrail'){rect(x-3,y-2,6,4,'G');stroke([[x-3,y],[x+2,y]],C)}
          else{ellipse(x,y,4,4,C);ellipse(x+2,y-2,3,3,D)}
        }break;}
      case 'gasmask':ellipse(12,10,8,7,'G');ellipse(8,8,3,3,'L');ellipse(16,8,3,3,'L');rect(9,12,6,8,D);ellipse(5,16,4,4,'g');ellipse(19,16,4,4,'g');stroke([[10,15],[14,15]],'w',2);break;
      case 'healing':poly([[12,21],[2,11],[3,6],[8,3],[12,7],[16,3],[21,6],[22,11]],'e');rect(10,8,4,10,'w');rect(7,11,10,4,'w');break;
      case 'magneticwave':for(let i=0;i<3;i++){const x=5+i*7;stroke([[x,2],[x+3,8],[x+3,16],[x,22]],C,2);spark(x,12)}break;
      case 'cloak':poly([[12,3],[19,7],[22,22],[14,19],[7,22],[2,20],[5,8]],D);poly([[12,5],[17,9],[19,19],[12,17],[5,20],[7,9]],C);poly([[12,6],[16,10],[14,15],[10,15],[8,10]],ink);break;
      case 'tentacle':for(let i=0;i<3;i++){const x=4+i*7;stroke([[12,22],[x,16],[x+3,9],[x,3]],'R',5);stroke([[12,21],[x,15],[x+3,9],[x,3]],C,2)}break;
      case 'bat':bird();poly([[0,6],[5,9],[8,15],[12,10],[15,15],[19,9],[24,6],[21,17],[15,18],[12,22],[8,18],[3,17]],D);rect(10,7,4,5,C);rect(10,8,1,1,'e');rect(13,8,1,1,'e');break;
      case 'beast':poly([[2,3],[8,7],[16,7],[22,3],[20,17],[12,23],[4,17]],'B');poly([[5,9],[11,12],[8,15]],C);poly([[19,9],[13,12],[16,15]],C);rect(9,17,7,3,ink);rect(10,17,2,2,'w');rect(14,17,2,2,'w');break;
      case 'paw':ellipse(12,16,7,5,C);for(const [x,y] of [[5,8],[10,4],[15,4],[20,8]])ellipse(x,y,3,4,'b');break;
      case 'cards':for(let i=0;i<3;i++){const x=2+i*6,y=6+(i%2)*3;poly([[x,y],[x+8,y-2],[x+10,y+10],[x+2,y+12]],'w');poly([[x+4,y+2],[x+7,y+5],[x+5,y+8],[x+2,y+5]],i===1?'e':D)}break;
      case 'gate':case 'palace':rect(3,6,18,16,'B');rect(6,9,12,13,ink);poly([[1,7],[12,1],[23,7]],C);rect(11,9,2,13,'y');if(subject==='palace'){rect(1,4,4,14,'G');rect(19,4,4,14,'G')}break;
      case 'candle':rect(9,10,6,12,'w');rect(9,10,2,12,'b');flame(12,6,'f');rect(8,21,8,2,'Y');break;
      case 'fracture':poly([[0,0],[24,0],[24,24],[0,24]],D);for(const pts of [[[0,5],[8,9],[12,12],[9,24]],[[23,2],[17,7],[12,12],[23,14]],[[1,21],[8,17],[12,12],[17,24]]])bolt(pts,2);break;
      case 'meteor':flame(6,5,'f');ellipse(15,15,7,7,'g');ellipse(13,13,4,4,C);stroke([[5,2],[11,11]],light,3);break;
      case 'snow':for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.round(12+9*Math.cos(a)),y=Math.round(12+9*Math.sin(a));stroke([[12,12],[x,y]],C,2);spark(x,y,light)}break;
      case 'statue':rect(8,2,8,6,'T');poly([[8,9],[16,9],[20,18],[4,18]],'6');stroke([[12,9],[12,18]],light);rect(3,19,18,3,'G');break;
      case 'ion':ring(12,12,9,'T');for(const [x,y] of [[4,6],[19,6],[12,20]]){ellipse(x,y,3,3,C);stroke([[12,12],[x,y]],light,2)}ellipse(12,12,3,3,'w');break;
      case 'chain':case 'branchbolt':bolt([[2,8],[8,6],[7,13],[14,9],[13,17],[22,16]],3);if(subject==='branchbolt')bolt([[14,9],[19,3],[22,5]],2);break;
      case 'thunder':case 'rain':ellipse(12,5,10,4,'g');if(subject==='thunder')bolt([[14,5],[8,12],[15,12],[10,21]],4);else for(let i=0;i<3;i++)bolt([[5+i*7,7],[3+i*7,14],[5+i*7,14],[3+i*7,21]],2);break;
      case 'plasma':bolt([[1,21],[7,17],[5,12],[13,13],[16,5],[22,3]],4);stroke([[2,23],[10,20],[9,16],[18,16],[22,9]],'u');break;
      case 'coil':rect(10,3,4,18,'G');for(let j=4;j<21;j+=4){ellipse(12,j,7,2,'y');stroke([[5,j],[19,j]],C)}break;
      case 'rod':rect(10,5,4,15,'G');rect(6,20,12,2,'B');ellipse(12,4,3,3,'T');bolt([[12,4],[4,8],[7,12],[2,17]],2);bolt([[12,4],[20,8],[17,12],[22,17]],2);break;
      case 'circuit':rect(5,5,14,14,'G');rect(8,8,8,8,D);bolt([[11,8],[9,12],[15,12],[12,16]],2);for(const y of [6,12,18]){rect(1,y,4,1,'y');rect(19,y,4,1,'y')}break;
      case 'phase':poly([[12,2],[17,6],[15,12],[20,16],[22,22],[15,19],[12,14],[9,22],[3,22],[7,14],[9,10],[7,6]],'T');bolt([[3,3],[5,9],[1,14]],2);bolt([[20,2],[22,8],[19,13]],2);break;
      default: throw Error('undefined ability painting: '+subject);
    }
    // Independent fusion compositions: paired subject + distinct path emblem.
    if(role.startsWith('y')){rect(0,18,24,6,'k');const path=+role[1];if(path===1){stroke([[3,23],[10,19],[15,22],[21,18]],'y',2);spark(10,19)}else if(path===2){rect(8,19,8,4,'G');stroke([[4,19],[4,22],[8,23],[12,21]],C,2)}else{stroke([[2,22],[8,19],[14,22],[22,19]],'a',2);spark(16,20)}}
    return b;
  }
  function sized(b,n){const a=buf(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)a.d[y*n+x]=b.d[Math.floor(y*24/n)*24+Math.floor(x*24/n)];return a}
  const publish=(id,art)=>{GORSEL8.yetenek[id]=sized(art,48);GORSEL8.yetenekK[id]=sized(art,16)};
  function fusion(h,a,b,i){
    const dst=buf(48,48), C=ID[P8.renk(h.lc)], M=ID[P8.renk(h.c)], gold=ID.y;
    dst.d.fill(ID.n);
    const left=painting(h,a,'a'),right=painting(h,b,'c');
    function put(src,x,y){for(let j=0;j<24;j++)for(let k=0;k<24;k++)dst.d[(y+j)*48+x+k]=src.d[j*24+k]}
    // Two illustrated materials in a crossing / layered arrangement.
    if(i===0){put(left,2,3);put(right,22,21)}
    if(i===1){put(left,2,2);put(right,22,22)}
    if(i===2){put(left,2,21);put(right,22,3)}
    for(let y=0;y<48;y++)for(let x=0;x<48;x++){
      const n=y*48+x,edge=Math.min(x,y,47-x,47-y);
      if(edge===0)dst.d[n]=gold;
      if(edge===1&&((x+y)%3===0))dst.d[n]=M;
      const dx=x-24,dy=y-24,dist=Math.abs(dx)+Math.abs(dy);
      if(dist===7)dst.d[n]=gold;
      if(dist<7&&dist>4)dst.d[n]=ID.k;
      if(dist<=4&&(dx===0||dy===0||i===2&&dx===dy))dst.d[n]=C;
    }
    return dst;
  }
  for(const h of D.V2.roster){const row=sets[h.key];if(!row)continue;
    D.SKILLS[h.id].forEach((sk,i)=>publish(sk.id,painting(h,row[i],sk.id.split('_').pop())));
    const pair=h.key==='akim'?[[0,1],[2,8],[4,5]]:[[0,1],[2,3],[4,5]];
    for(const [i,path] of (YOLLAR.paths[h.id]||[]).entries()){
      const art=fusion(h,row[pair[i][0]],row[pair[i][1]],i);
      GORSEL8.yetenek[path.id]=art;
      const small=buf(16,16);for(let y=0;y<16;y++)for(let x=0;x<16;x++)small.d[y*16+x]=art.d[(y*3+1)*48+x*3+1];
      GORSEL8.yetenekK[path.id]=small;path.icon=path.id;
    }
  }
})();
