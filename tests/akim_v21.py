"""Akım-specific mechanic and rendering regression, run against local HTTP server."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
    page=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
    code=Path('js/game.js').read_text().replace('return { gmRoute, clock,','return { spawnEnemy,render,grant,hitPlayer,gmRoute, clock,')
    page.route('**/js/game.js?*',lambda r:r.fulfill(body=code,content_type='application/javascript'))
    page.goto(os.getenv('NARAKU_TEST_URL','http://127.0.0.1:8765/'))
    page.click('#gm-sec');page.locator('#gm-kod').evaluate("e=>e.value='0000'");page.locator('#gm-form').evaluate('f=>f.requestSubmit()')
    page.wait_for_selector('[data-act=play]'); page.click('[data-act=play]');page.wait_for_timeout(250)
    result=page.evaluate("""() => {
      const gear=Game.state.gear,id='v2_akim',rows=[];
      const assert=(x,m)=>{if(!x)throw Error(m);};
      if (D.V2.akimArt) {
        const art=D.V2.akimArt;
        assert(art.portrait.width===68&&art.portrait.height===88,'portrait dimensions');
        assert(art.frames.length===9,'nine animation poses');
        if(['2.1.2','2.2.0','2.2.1','2.3.0'].includes(window.SURUM)){
          assert(art.battleFrames.length===9&&art.battleFrames.every(f=>f.width===(['2.2.1','2.3.0'].includes(SURUM)?44:56)&&f.height===(['2.2.1','2.3.0'].includes(SURUM)?48:50)),'compact battle poses');
          assert(new Set(art.battleFrames.map(f=>f.toDataURL())).size===9,'distinct compact poses');
          assert(art.battle.ax===(['2.2.1','2.3.0'].includes(SURUM)?22:28)&&art.battle.ay===(['2.2.1','2.3.0'].includes(SURUM)?44:46),'battle anchor');
        }
        assert(new Set(art.frames.map(f=>f.toDataURL())).size===9,'duplicate poses');
        for(const f of art.frames){const d=f.getContext('2d').getImageData(0,0,64,64).data;
          assert(f.width===64&&f.height===64&&d.some((v,i)=>i%4===3&&v===255),'empty animation frame');}
      }
      for(const biome of Object.keys(D.V2.maps))for(const kabus of [0,1])for(const route of ['base','y1','y2','y3']){
        Game.stop();Game.start({charId:id,charLv:20,gear,biome,kabus,olayKapali:true});
        const s=Game.state,p=s.p,st=s.hx.st; assert(st.charge===30,'initial charge');s.paused=true;s.wave=1;s.betweenT=0;s.waveLen=200;s.spawnT=999;p.sk={};
        if(route!=='base')Game.gmRoute(id+'_'+route);
        for(let i=0;i<12;i++){const a=i*Math.PI/6,e=Game.spawnEnemy('iskelet',{x:p.x+Math.cos(a)*105,y:p.y+Math.sin(a)*105});e.hp=e.max=100000;e.spd=0;}
        st.charge=100;p.atkT=100;s.paused=false;Game._step(1/30);
        const expect={base:'base',y1:'chain',y2:'storm',y3:'energy'}[route];
        assert(st.casts===1&&st.kind===expect,'wrong ult '+route);
        assert(st.charge<100,'charge reset');assert(st.ult>3,'cooldown');
        if(route==='y1')assert(st.fx.filter(f=>f.k==='super').length>=8,'chain count');
        if(route==='y2')assert(st.pending.length===5,'storm strikes');
        if(route==='y3')assert(st.form>3.9&&s.hx.speedMul()===1.3,'energy form');
        Game.grant(id+'_d',5);st.ult=0;st.charge=100;Game._step(1/30);assert(st.shield===1,'shield');let hp=p.hp;p.inv=0;Game.hitPlayer(10);assert(p.hp===hp&&st.shield===0,'shield absorb');
        st.charge=64;const d=Game.dump();assert(d.heroState.charge===64,'save');
        if(route==='y3'&&['2.1.2','2.2.0','2.2.1','2.3.0'].includes(window.SURUM)){
          const original=P8.bas,seen=[];P8.bas=(c,art,x,y,o={})=>{if(art.width===(['2.2.1','2.3.0'].includes(SURUM)?44:56)&&art.height===(['2.2.1','2.3.0'].includes(SURUM)?48:50))seen.push(o);return original(c,art,x,y,o);};
          st.ult=3;st.form=2;p.moving=true;p.atkAnim=0;
          try{Game.render();}finally{P8.bas=original;}
          assert(seen.length>=2&&seen.every(o=>o.ax===(['2.2.1','2.3.0'].includes(SURUM)?22:28)&&o.ay===(['2.2.1','2.3.0'].includes(SURUM)?44:46)),'powered compact frame and afterimage');
        }else Game.render();
        Game.stop();Game.start({charId:id,charLv:20,gear,biome,kabus,devam:d,olayKapali:true});assert(Game.state.hx.st.charge===64,'restore');
        rows.push([biome,kabus,route]); 
      }
      Game.stop();return {runs:rows.length,skills:D.SKILLS[id].length,paths:YOLLAR.paths[id].map(q=>q.n)};
    }""")
    print(result,errors,flush=True);assert result['runs']==40 and result['skills']==12 and not errors
    # Draw the original portrait and inspect it in the browser.
    page.evaluate("""()=>{const a=document.createElement('canvas');a.width=384;a.height=448;D.V2.portrait(a,'v2_akim');a.id='art-preview';a.style='position:fixed;inset:0;z-index:9999;width:384px;height:448px';document.body.append(a);}""")
    if os.getenv('AKIM_SCREENSHOT'):page.locator('#art-preview').screenshot(path=os.environ['AKIM_SCREENSHOT'])
    browser.close()
