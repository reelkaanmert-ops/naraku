"""Camera, combat target and widescreen/fullscreen regression."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
    for w,h in [(390,844),(1440,900)]:
        page=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if w<500 else 1,has_touch=w<500)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        code=Path('js/game.js').read_text().replace('return { gmRoute, clock,','return { spawnEnemy,spawnBoss,ringPos,render,grant,gmRoute, clock,')
        page.route('**/js/game.js?*',lambda r:r.fulfill(body=code,content_type='application/javascript'))
        page.goto(os.getenv('NARAKU_TEST_URL','http://127.0.0.1:8765/'))
        page.click('#gm-sec');page.locator('#gm-kod').evaluate("e=>e.value='0000'");page.locator('#gm-form').evaluate('f=>f.requestSubmit()')
        page.wait_for_selector('[data-act=play]')
        if w>800:
            layout=page.evaluate("""()=>({width:document.querySelector('#app').clientWidth,nav:document.querySelector('#nav').getBoundingClientRect().right,view:document.querySelector('#view').getBoundingClientRect().left})""")
            assert layout['width']==w and layout['nav']<=layout['view']+1,layout
        if os.getenv('NARAKU_SCREENSHOTS'):page.screenshot(path=f'/tmp/naraku-{w}-menu.png')
        page.click('[data-tab=karakter]');page.wait_for_timeout(350)
        assert page.locator('[data-cv]').count()>=30
        if os.getenv('NARAKU_SCREENSHOTS'):page.screenshot(path=f'/tmp/naraku-{w}-characters.png')
        page.click('[data-tab=savas]');page.wait_for_timeout(350);page.click('[data-act=play]')
        page.wait_for_timeout(200)
        start=page.evaluate("""()=>{const gear=Game.state.gear;Game.stop();Game.start({charId:'v2_akim',charLv:20,gear,biome:'col',olayKapali:true});const s=Game.state;s.p.atkT=999;s.betweenT=999;return Game.camera;}""")
        assert start['actorScale']==(.5 if w>800 else 1),start
        if w>800:assert start['height']>=1400 and start['width']>=2200,start
        page.keyboard.down('d')
        moving=page.evaluate("""()=>{for(let i=0;i<65;i++)Game._step(1/30);return Game.camera;}""")
        page.keyboard.up('d')
        resting=page.evaluate("""()=>{for(let i=0;i<110;i++)Game._step(1/30);return Game.camera;}""")
        assert moving['zoom']<.8 and moving['width']>start['width']*1.24 and resting['zoom']>.98,(start,moving,resting)
        result=page.evaluate("""()=>{
          const s=Game.state,p=s.p;
          s.en.length=0;
          const a=Game.spawnEnemy('iskelet',{x:p.x+58,y:p.y+20}),b=Game.spawnEnemy('goblin',{x:p.x+110,y:p.y+10});
          a.hp=a.max=b.hp=b.max=10000;a.spd=b.spd=0;
          if(Game.primaryTarget()!==a||s.hx.primaryTarget()!==a)throw Error('target mismatch');
          const original=P8.bas,sizes=[];P8.bas=(c,art,x,y,o={})=>{if(x===p.x&&y===p.y&&art.width===44&&art.height===48)sizes.push([art.width,art.height]);return original(c,art,x,y,o);};
          Game.render();P8.bas=original;
          if(!sizes.length)throw Error('changed character source size');
          const aimg=document.createElement('canvas');aimg.width=44;aimg.height=48;const scaled=P8.actorCanvas(aimg);
          if(scaled.width!==44*Game.camera.actorScale||scaled.height!==48*Game.camera.actorScale||scaled!==P8.actorCanvas(aimg))throw Error('actor cache');
          if(Game.camera.desktop){for(let i=0;i<30;i++){const q=Game.ringPos();if(Math.abs(q.x-p.x)>771||Math.abs(q.y-p.y)>573)throw Error('spawn too far');}}
          const cv=document.querySelector('#cv'),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let red=0;
          for(let i=0;i<d.length;i+=4)if(d[i]===255&&d[i+1]===72&&d[i+2]===72)red++;
          if(red<20)throw Error('target red frame absent '+red);
          a.hp=0;if(Game.primaryTarget()!==b)throw Error('dead target selected');a.hp=a.max;
          const art=new Set();for(const [id,m] of Object.entries(D.V2.maps))for(const type of Object.values(m.pool)){
            const f=D.V2.enemyArt({type});if(f.width!==32||f.height!==32)throw Error('enemy art '+type);
            const q=f.getContext('2d').getImageData(0,0,32,32).data;
            for(let y=0;y<32;y+=2)for(let x=0;x<32;x+=2){const n=(y*32+x)*4;for(const j of [n+4,n+128,n+132])for(let k=0;k<4;k++)if(q[n+k]!==q[j+k])throw Error('enemy art not pixel aligned');}
            art.add(f.toDataURL());
          }
          if(art.size!==25)throw Error('repeated enemy art');
          return {actor:[scaled.width,scaled.height],view:Game.camera,red,enemyArt:art.size,canvasWidth:cv.clientWidth,screen:innerWidth};
        }""")
        assert result['canvasWidth']>=w-1,result
        if os.getenv('NARAKU_SCREENSHOTS'):page.screenshot(path=f'/tmp/naraku-{w}-battle.png')
        page.click('#fullBtn');page.wait_for_timeout(350)
        assert page.evaluate('NarakuFullscreen.active'),'fullscreen not entered'
        page.click('#fullBtn');page.wait_for_timeout(350)
        assert not page.evaluate('NarakuFullscreen.active'),'fullscreen did not exit'
        # Explicitly exercise the iOS-style fallback when fullscreen methods are not available.
        page.evaluate("""()=>{Object.defineProperty(document.documentElement,'requestFullscreen',{value:undefined,configurable:true});Object.defineProperty(document.documentElement,'webkitRequestFullscreen',{value:undefined,configurable:true});}""")
        page.click('#fullBtn');page.wait_for_timeout(150)
        assert page.evaluate("document.documentElement.classList.contains('naraku-immersive') && !document.fullscreenElement")
        page.click('#fullBtn');page.wait_for_timeout(150)
        assert not page.evaluate('NarakuFullscreen.active')
        print(w, result,'zoom',moving['zoom'],'errors',errors,flush=True)
        assert not errors
        page.close()
    b.close()
