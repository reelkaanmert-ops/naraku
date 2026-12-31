"""Skill cards and fusion art regression; the deployed game exposes no test hooks."""
from playwright.sync_api import sync_playwright
import os
from pathlib import Path
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
    page=b.new_page(viewport={'width':1440,'height':900})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    code=Path('js/game.js').read_text().replace('return { gmRoute, clock,','return { offerCards,gmRoute, clock,')
    page.route('**/js/game.js?*',lambda r:r.fulfill(body=code,content_type='application/javascript'))
    page.goto(os.getenv('NARAKU_TEST_URL','http://127.0.0.1:8765/'))
    result=page.evaluate("""()=>{
      const counts={skill:0,path:0},seen=new Set(),within=[];
      const sheet=document.createElement('canvas');sheet.width=11*74+140;sheet.height=30*74;const c=sheet.getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#181720';c.fillRect(0,0,sheet.width,sheet.height);
      for(const [i,h] of D.V2.roster.entries()){
        for(const p of YOLLAR.paths[h.id])if(p.icon!==p.id)throw Error('path icon not used '+p.id);
        const local=new Set(),ids=[...D.SKILLS[h.id].map(x=>x.id),...YOLLAR.paths[h.id].map(x=>x.id)];
        c.font='15px sans-serif';c.fillStyle='#fff';c.fillText(h.n,4,i*74+36);
        ids.forEach((id,j)=>{
          const a=GORSEL8.yetenek[id],m=GORSEL8.yetenekK[id];
          if(!a||a.w!==48||a.h!==48||m.w!==16||m.h!==16)throw Error(id+' dimensions');
          const hash=Array.from(a.d).join(','),colors=new Set(a.d);
          if(colors.size<3)throw Error(id+' insufficient colors');
          if(local.has(hash))throw Error(id+' duplicate within '+h.n);
          local.add(hash);seen.add(hash);
          counts[j<D.SKILLS[h.id].length?'skill':'path']++;
          if(j<11)c.drawImage(PX.cv(a),140+j*74,i*74+5,64,64);
        });
        within.push(local.size);
      }
      document.body.appendChild(sheet);sheet.id='skillTestSheet';Object.assign(sheet.style,{position:'absolute',top:'0',left:'0',zIndex:99999});
      return {...counts,unique:seen.size,within};
    }""")
    print(result,errors,flush=True)
    assert result['skill']==215 and result['path']==90 and result['unique']==305 and not errors
    if os.getenv('NARAKU_SCREENSHOTS'):page.locator('#skillTestSheet').screenshot(path='/tmp/naraku-skill-sheet.png')
    page.evaluate("document.querySelector('#skillTestSheet').remove()")
    page.click('#gm-sec');page.locator('#gm-kod').evaluate("e=>e.value='0000'");page.locator('#gm-form').evaluate('f=>f.requestSubmit()')
    page.wait_for_selector('[data-act=play]');page.click('[data-act=play]')
    page.wait_for_timeout(250)
    page.evaluate('()=>{Game.state.pendingLv=1;Game.offerCards()}')
    page.wait_for_selector('.pick .res>.yg')
    assert page.locator('.pick').count()>=2
    assert page.locator('.pick .res>.yg').first.bounding_box()['width']>=100
    page.wait_for_timeout(700)
    if os.getenv('NARAKU_SCREENSHOTS'):page.screenshot(path='/tmp/naraku-skill-cards.png')
    page.wait_for_timeout(450);page.locator('.pick').first.click();page.wait_for_timeout(650)
    assert page.evaluate("document.querySelector('#ov').dataset.mode!=='cards'")
    assert not errors,errors
    b.close()
