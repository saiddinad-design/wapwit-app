// Stretchy sliding highlight for the dock and the segment switches.
(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 const last=new Map();
 function move(pill,key,box,on){
  const prev=last.get(key);
  const go=()=>{pill.style.left=box.l+'px';pill.style.right=box.r+'px';pill.style.top=box.t+'px';pill.style.bottom=box.b+'px';};
  pill.classList.toggle('off',!on);
  if(prev&&prev.l===box.l&&prev.r===box.r&&!still.matches){go();}
  else if(!prev||still.matches){pill.classList.remove('go-left','go-right');go();}
  else{
   pill.classList.remove('go-left','go-right');
   pill.style.left=prev.l+'px';pill.style.right=prev.r+'px';pill.style.top=box.t+'px';pill.style.bottom=box.b+'px';
   void pill.offsetWidth;
   pill.classList.add(box.l>prev.l?'go-right':'go-left');go();
  }
  if(on)last.set(key,box);
 }
 function boxOf(holder,btn){const h=holder.getBoundingClientRect(),b=btn.getBoundingClientRect(),x=h.left+holder.clientLeft,y=h.top+holder.clientTop,r2=v=>Math.round(v*10)/10;return{l:r2(b.left-x),r:r2(x+holder.clientWidth-b.right),t:r2(b.top-y),b:r2(y+holder.clientHeight-b.bottom)};}
 function boxOff(holder,btn){return{l:btn.offsetLeft,r:holder.clientWidth-btn.offsetLeft-btn.offsetWidth,t:btn.offsetTop,b:holder.clientHeight-btn.offsetTop-btn.offsetHeight};}
 // Segments
 function segs(){
  document.querySelectorAll('#app .edit-switch,#app .x-seg,#app .styling-tabs').forEach(g=>{
   const on=g.querySelector(':scope>button[aria-pressed=true]');if(!on)return;
   let pill=g.querySelector(':scope>.seg-pill');
   if(!pill){pill=document.createElement('span');pill.className='seg-pill';pill.setAttribute('aria-hidden','true');g.prepend(pill);g.classList.add('has-seg-pill');}
   const key='seg:'+(g.parentElement?g.parentElement.className:'')+':'+(g.className.split(' ')[0])+':'+[...g.querySelectorAll(':scope>button')].map(b=>Object.keys(b.dataset).join()).join('|');
   move(pill,key,boxOf(g,on),true);
  });
 }
 // Dock
 const dock=document.querySelector('.app-dock'),items=dock&&dock.querySelector('.app-dock-items');
 let dpill;
 function dockPill(){
  if(!items)return;
  if(!dpill){dpill=document.createElement('span');dpill.className='dock-pill off';dpill.setAttribute('aria-hidden','true');items.prepend(dpill);dock.classList.add('has-pill');}
  const on=items.querySelector('button[aria-current=page]');
  if(on)move(dpill,'dock',boxOff(items,on),true);else dpill.classList.add('off');
 }
 if(dock){
  const up=()=>dock.classList.remove('squish');
  dock.addEventListener('pointerdown',e=>{if(!still.matches&&e.target.closest('button'))dock.classList.add('squish');});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>dock.addEventListener(t,up));
  new MutationObserver(dockPill).observe(items,{attributes:true,subtree:true,attributeFilter:['aria-current']});
 }
 const app=document.getElementById('app');
 if(app)new MutationObserver(()=>{segs();requestAnimationFrame(segs);}).observe(app,{childList:true,subtree:true});
 addEventListener('resize',()=>{last.clear();segs();dockPill();});
 segs();dockPill();requestAnimationFrame(()=>{segs();dockPill();});
})();
