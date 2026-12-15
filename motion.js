// Small, soft reactions: numbers count to their new value, rings and bars fill in,
// dots and badges light up one by one, buttons dip when pressed. App only.
(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 const app=document.getElementById('app');
 if(!app)return;
 const last=new Map();          // key -> last value shown
 const busy=new WeakSet();      // nodes mid-animation
 const ease=t=>1-Math.pow(1-t,3);

 function pageKey(){
  const h=app.querySelector('h1');
  const d=document.querySelector('.app-dock button[aria-current=page]');
  return (d?d.dataset.page:'')+'|'+(h?h.textContent.trim():'');
 }

 // ---- numbers ----
 const NUM='.h-big,.h-tile>b,.closet-stat strong,.x-card b,.x-ring b,.daily-streak strong';
 function textNode(el){
  for(const n of el.childNodes){if(n.nodeType===3&&n.nodeValue.trim())return n;}
  return null;
 }
 function countUp(node,from,to,pre,post){
  busy.add(node);
  const dur=Math.min(900,380+Math.abs(to-from)*40);let start=null;
  const step=now=>{
   if(start===null)start=now;
   const p=Math.max(0,Math.min(1,(now-start)/dur));
   node.nodeValue=pre+Math.round(from+(to-from)*ease(p))+post;
   if(p<1&&node.isConnected)requestAnimationFrame(step);else{node.nodeValue=pre+to+post;busy.delete(node);}
  };
  node.nodeValue=pre+from+post;requestAnimationFrame(step);
 }
 function numbers(page){
  app.querySelectorAll(NUM).forEach((el,i)=>{
   const node=textNode(el);if(!node||busy.has(node))return;
   const m=node.nodeValue.match(/^(\s*\D?)(\d{1,5})(\s*)$/);if(!m)return;
   const to=+m[2],key='n'+page+i+el.className,prev=last.get(key);
   last.set(key,to);
   if(still.matches||prev===to)return;
   const from=prev===undefined?0:prev;
   if(from!==to)countUp(node,from,to,m[1],m[3]);
  });
 }

 // ---- rings ----
 function rings(page){
  app.querySelectorAll('.h-goal svg circle:nth-of-type(2),.x-ring svg circle:nth-of-type(2)').forEach((c,i)=>{
   const v=(c.getAttribute('stroke-dasharray')||'').split(/\s+/);if(v.length<2)return;
   const to=parseFloat(v[0]),total=v[1],key='r'+page+i,prev=last.get(key);
   last.set(key,to);
   if(still.matches||prev===to||!(to>0||prev>0))return;
   const from=prev===undefined?0:prev;
   c.animate([{strokeDasharray:from+' '+total},{strokeDasharray:to+' '+total}],{duration:900,easing:'cubic-bezier(.22,1,.36,1)',delay:80,fill:'backwards'});
  });
 }

 // ---- bars ----
 function bars(page){
  app.querySelectorAll('.x-bar i').forEach((b,i)=>{
   const to=parseFloat(b.style.width)||0,key='b'+page+i,prev=last.get(key);
   last.set(key,to);
   if(still.matches||prev===to)return;
   const from=prev===undefined?0:prev;
   b.animate([{width:from+'%'},{width:to+'%'}],{duration:700,easing:'cubic-bezier(.22,1,.36,1)',delay:60+i*60,fill:'backwards'});
  });
 }

 // ---- light-up, one by one ----
 function lights(page){
  [['.daily-dots span.on','d'],['.x-badges li.got span','g'],['.x-days li.done','y']].forEach(([sel,tag])=>{
   const list=[...app.querySelectorAll(sel)],key='l'+tag+page,prev=last.get(key);
   last.set(key,list.length);
   if(still.matches||prev===list.length)return;
   const fromIdx=prev===undefined||prev>list.length?0:prev;
   list.slice(fromIdx).forEach((el,i)=>el.animate([{scale:.55,opacity:.35},{scale:1.12,opacity:1,offset:.6},{scale:1,opacity:1}],{duration:420,easing:'ease-out',delay:120+i*90,fill:'backwards'}));
  });
 }

 let queued=false;
 function scan(){
  queued=false;
  const page=pageKey();
  numbers(page);rings(page);bars(page);lights(page);
 }
 new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(scan);}}).observe(app,{childList:true,subtree:true});
 requestAnimationFrame(scan);

 // ---- press dip ----
 let pressed=null,at=0;
 const release=()=>{if(!pressed)return;const b=pressed;pressed=null;setTimeout(()=>b.classList.remove('dip'),Math.max(0,90-(performance.now()-at)));};
 document.addEventListener('pointerdown',e=>{
  if(still.matches)return;
  const b=e.target.closest('#app button,#modal button,.dress-bar button');
  if(!b||b.disabled)return;
  pressed=b;at=performance.now();b.classList.add('dip');
 },{passive:true});
 ['pointerup','pointercancel','dragstart'].forEach(t=>document.addEventListener(t,release,{passive:true}));
 document.addEventListener('pointermove',e=>{if(pressed&&!pressed.contains(document.elementFromPoint(e.clientX,e.clientY)))release();},{passive:true});
})();
