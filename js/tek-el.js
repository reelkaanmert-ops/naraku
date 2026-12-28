// Savaşta hareket Game'e aittir. Açık bir seçim penceresi tuşları önce alır.
(() => {
  const ov=document.getElementById('ov'), menu=document.getElementById('menu');
  const dirs={w:-1,arrowup:-1,a:-1,arrowleft:-1,s:1,arrowdown:1,d:1,arrowright:1};
  const visible=el=>el && el.getClientRects().length && !el.closest('[hidden],.hide,[inert]');
  const buttons=root=>[...root.querySelectorAll('button:enabled,.dg,[role="button"][tabindex]')]
    .filter(el=>visible(el)&&el.getAttribute('aria-disabled')!=='true');
  let keyboard=false;
  function mark(el){
    if(!el)return;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  function first(){
    const list=buttons(ov);
    return list.find(el=>el.matches('[data-act="resume"],[data-pick="0"],.osec,[data-act="closeov"]'))||list[0];
  }
  new MutationObserver(()=>{
    if(keyboard && visible(ov))mark(first());
  }).observe(ov,{childList:true});
  addEventListener('pointerdown',()=>{keyboard=false},true);
  addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
    const k=e.key.toLowerCase(), step=dirs[k], confirm=k==='enter'||k===' ';
    if(!step&&!confirm)return;
    const modal=visible(ov), home=!modal&&visible(menu)&&menu.querySelector('.home');
    keyboard=true;
    if(!modal&&!visible(menu)){
      if(Game.state && step)e.preventDefault();
      if(Game.state && confirm){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)document.getElementById('pauseBtn').click()}
      return;
    }
    const horizontal=['a','d','arrowleft','arrowright'].includes(k);
    const root=modal?ov:menu;
    const active=root.contains(document.activeElement)?document.activeElement:null;
    const play=home&&home.querySelector('[data-act="play"]');
    e.preventDefault();e.stopImmediatePropagation();
    if(e.repeat)return;
    if(home && (!active||active===play||active.matches('.arr'))){
      if(confirm){if(!play.disabled)play.click();else mark(home.querySelector('.mode.on'));return}
      if(horizontal){
        home.querySelector(step<0?'.arr.l':'.arr.r').click();
        mark(menu.querySelector('.playbtn:enabled')||menu.querySelector('.mode.on'));return;
      }
      mark(step<0?home.querySelector('.mapbtn'):menu.querySelector('#nav button.on'));return;
    }
    if(confirm){
      const target=active||(modal?first():null);
      if(target)target.click();else mark(buttons(root)[0]);
      return;
    }
    let list=buttons(root);
    if(!list.length)return;
    if(!active&&!modal){mark(root.querySelector('.cpanel button,.akutu button,.cc')||list[0]);return}
    if(home && active?.matches('.mapbtn')){
      mark(step<0||play.disabled?home.querySelector('.mode.on'):play);return;
    }
    if(home && active?.matches('.mode') && !horizontal && step>0 && !play.disabled){mark(play);return}
    if(home && active?.closest('#nav') && !horizontal && step<0 && !play.disabled){mark(play);return}
    if(active?.matches('.cc')&&!horizontal){
      const cards=buttons(menu.querySelector('.cgrid'));
      const cols=cards.filter(el=>el.offsetTop===cards[0].offsetTop).length;
      const next=cards[cards.indexOf(active)+step*cols];
      if(next){mark(next);return}
    }
    if(horizontal && active?.closest('#nav,.modes,.kbsec'))list=buttons(active.closest('#nav,.modes,.kbsec'));
    const i=list.indexOf(active||(modal?first():null));
    mark(list[(i+step+list.length)%list.length]);
  },true);
})();
