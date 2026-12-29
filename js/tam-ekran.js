// Fullscreen is entered only on explicit user interaction. On browsers without the API,
// the local immersive layout fills the usable viewport without claiming to hide browser chrome.
(() => {
  const root=document.documentElement, native=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
  let immersive=false;
  const update=()=>{const active=native()||immersive;root.classList.toggle('naraku-immersive',active);
    for(const b of document.querySelectorAll('[data-fullscreen]')){b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Tam ekrandan çık':'Tam ekran');b.title=active?'Tam ekrandan çık (F)':'Tam ekran (F)';if(b.classList.contains('fulltext'))b.textContent=active?'Tam ekrandan çık':'Tam ekran';}
  };
  function notice(message){const n=document.querySelector('#fullNotice');if(!n)return;n.textContent=message;n.hidden=false;clearTimeout(notice.t);notice.t=setTimeout(()=>n.hidden=true,4200);}
  async function toggle(){
    if(native()){
      try{await (document.exitFullscreen?.()||document.webkitExitFullscreen?.());}catch{}immersive=false;update();return;
    }
    if(immersive){immersive=false;update();return;}
    const request=root.requestFullscreen||root.webkitRequestFullscreen;
    if(request){try{await request.call(root);if(native()){update();return;}}catch{}}
    immersive=true;update();
    notice('Tarayıcı tam ekranı desteklemiyor. Oyun görünümü genişletildi; tam ekran için ana ekrana ekleyebilirsin.');
  }
  document.addEventListener('fullscreenchange',update);document.addEventListener('webkitfullscreenchange',update);
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fullscreen]');if(b){e.preventDefault();toggle();}});
  document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest?.('input,textarea,select,[contenteditable]')){e.preventDefault();toggle();}});
  window.NarakuFullscreen={toggle,get active(){return native()||immersive;}};
  update();
})();
