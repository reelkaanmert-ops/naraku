from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
 errs=[]; page.on('pageerror',lambda e:errs.append(str(e)))
 code=Path('js/game.js').read_text().replace('return { gmRoute, clock,','return { spawnEnemy,spawnBoss,grant,render,hitPlayer,gainXp,gmRoute, clock,')
 page.route('**/js/game.js?*',lambda r:r.fulfill(body=code,content_type='application/javascript'))
 page.goto(os.getenv('NARAKU_TEST_URL','http://127.0.0.1:8765/'))
 page.wait_for_timeout(300)
 page.click('#gm-sec');page.locator('#gm-kod').evaluate("e=>e.value='0000'");page.locator('#gm-form').evaluate('f=>f.requestSubmit()');page.wait_for_selector('[data-act=play]',timeout=15000)
 page.click('[data-tab=karakter]');page.wait_for_timeout(450)
 print('GM cards',page.locator('[data-cv]').count(),'admin',page.locator('[data-cv=v2_tekyumruk]').count(),flush=True)
 page.click('[data-tab=savas]');page.wait_for_timeout(420);page.click('[data-act=play]')
 page.wait_for_timeout(300)
 result=page.evaluate(r'''() => {
  const gear={...Game.state.gear}, failures=[], samples=[];let count=0, hits=0, bosses=0, routeChecks=0, skillChecks=0;
  if(['2.2.0','2.2.1','2.3.0'].includes(SURUM)){
    const roster=D.V2.rosterArt,unique=new Set();
    if(Object.keys(roster).length!==29)throw Error('missing roster art '+Object.keys(roster).length);
    for(const h of D.V2.roster){
      if(h.id==='v2_akim')continue;
      const a=roster[h.id];
      if(!a||a.frames.length!==3||a.battle.length!==3||a.portrait.width!==80||a.portrait.height!==96||a.battle.some(f=>f.width!==(['2.2.1','2.3.0'].includes(SURUM)?44:56)||f.height!==(['2.2.1','2.3.0'].includes(SURUM)?48:50)))throw Error('invalid art '+h.id);
      if(new Set(a.frames.map(f=>f.toDataURL())).size!==3)throw Error('repeated pose '+h.id);
      if(a.battle.some(f=>!f.getContext('2d').getImageData(0,0,f.width,f.height).data.some((v,i)=>i%4===3&&v>0)))throw Error('empty art '+h.id);
      if(['2.2.1','2.3.0'].includes(SURUM)){
        if(a.menu.width!==40||a.menu.height!==48||a.walk.length!==4||a.attack.length!==3)throw Error('new motion '+h.id);
        const block=f=>{const d=f.getContext('2d').getImageData(0,0,44,48).data;for(let y=0;y<48;y+=2)for(let x=0;x<44;x+=2){const i=(y*44+x)*4;for(const j of [i+4,i+176,i+180])for(let k=0;k<4;k++)if(d[i+k]!==d[j+k])throw Error('non-pixel block '+h.id);}};
        [...a.walk,...a.attack].forEach(block);
        if(new Set(a.walk.map(f=>f.toDataURL())).size<3)throw Error('walk poses '+h.id);
        const data=a.walk.map(f=>f.getContext('2d').getImageData(0,0,44,24).data);
        if(data.some(q=>q.some((v,i)=>v!==data[0][i])))throw Error('unstable top body '+h.id);
      }
      unique.add(a.portrait.toDataURL());
    }
    if(unique.size!==29)throw Error('repeated character art');
  }
  for(const h of D.V2.roster)for(const biome of Object.keys(D.V2.maps))for(const kabus of [0,1]){
    try {
      Game.stop();Game.start({charId:h.id,charLv:20,gear,biome,kabus,olayKapali:true});
      const s=Game.state,p=s.p;
      for(const [i,k] of s.kit.entries()){Game.grant(k.id,5);if(p.sk[k.id]!==5)throw Error('grant '+k.id);skillChecks++;}
      s.wave=5;s.betweenT=0;s.waveLen=60;s.p.hp=s.p.maxhp;
      for(let i=0;i<6;i++){const e=Game.spawnEnemy(['iskelet','goblin','yarasa','okcuIsk','zirhli'][i%5],{x:p.x+70+i*6,y:p.y+10});e.hp=e.max=30000; if(!e.type.startsWith('v2_'+biome+'_'))throw Error('enemy '+e.type);}
      Game.spawnBoss(5);s.boss.x=p.x+110;s.boss.y=p.y+30;s.boss.hp=s.boss.max=100000;bosses++;
      s.hx.st.ult=.1;s.hx.st.cool=.1;p.atkT=0;
      const before=s.en.reduce((a,e)=>a+e.hp,0)+s.boss.hp;
      for(let i=0;i<90;i++){s.paused=false;Game._step(1/30);if(s.over)break;}
      const after=s.en.filter(e=>e.max===30000).reduce((a,e)=>a+e.hp,0)+(s.boss?.hp||0);
      if(!(after<before))throw Error('no damage');
      hits++;
      if(!Number.isFinite(p.hp)||!Number.isFinite(p.x))throw Error('non-finite player');
      if(h.admin){const hp=p.hp;p.inv=0;Game.hitPlayer(900000);if(p.hp!==hp)throw Error('GM receives damage');}
      s.paused=true;s.offering=false;s.fuse.on=false;s.route.active=null;p.sk={};Game.gmRoute(D.FUSIONS[h.id].id);if(!s.fuse.on)throw Error('fusion');routeChecks++;
      p.moving=true;p.atkAnim=0;Game.render();p.atkAnim=.5;Game.render();
      if(kabus===0&&biome==='col')samples.push(h.n+': '+Math.round(before-after));
      count++;
    }catch(e){failures.push([h.id,biome,kabus,String(e),e.stack?.split('\n').slice(0,4)]);}
  }
  Game.stop();return {count,hits,bosses,routeChecks,skillChecks,failures,samples};
}''')
 print('MATRIX',result,flush=True)
 print('PAGE ERRORS',errs,flush=True)
 assert result['count']==300 and not result['failures'] and not errs
 # fresh normal account
 q=b.new_page(viewport={'width':390,'height':844})
 q.on('pageerror',lambda e:errs.append(str(e)))
 q.route('**/js/game.js?*',lambda r:r.fulfill(body=code,content_type='application/javascript'))
 q.goto(os.getenv('NARAKU_TEST_URL','http://127.0.0.1:8765/'))
 print('guest buttons',q.get_by_role('button',name='Misafir olarak oyna').count(),flush=True)
 q.get_by_role('button',name='Misafir olarak oyna').click();q.wait_for_selector('[data-act=play]')
 normal=q.evaluate("({count:D.V2.active().length,admin:D.V2.active().some(c=>c.admin),gm:Hesap.gm,blocked:Game.start({charId:'v2_tekyumruk'})===false})")
 print('normal active',normal,flush=True)
 assert normal=={'count':29,'admin':False,'gm':False,'blocked':True}
 print('errors',errs,flush=True)
 assert not errs
 b.close()
