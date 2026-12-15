// Website: soft reveal of photo cards on scroll + press dip. Off with reduced motion.
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const sel='.weekly-grid>li,.event-film-grid>li,.look-shop,.portfolio-grid>*,.spot-grid>article,.featured,.battle-card';
 const items=[...document.querySelectorAll(sel)];
 document.documentElement.classList.add('wp-motion');
 const done=el=>setTimeout(()=>{el.classList.remove('wp-reveal','in');el.style.transitionDelay='';},1400);
 const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target,sib=[...el.parentElement.children].filter(c=>c.classList.contains('wp-reveal')&&!c.classList.contains('in'));
   el.style.transitionDelay=Math.min(sib.indexOf(el),4)*80+'ms';
   el.classList.add('in');io.unobserve(el);done(el);
  });
 },{rootMargin:'0px 0px -8% 0px',threshold:.12});
 items.forEach(el=>{el.classList.add('wp-reveal');io.observe(el);});
 let pressed=null;
 const off=()=>{if(pressed){const b=pressed;pressed=null;setTimeout(()=>{b.classList.add('spring');b.classList.remove('dip');setTimeout(()=>b.classList.remove('spring'),420);},90);}};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('.button,.chip,.battle-card,.weekly-grid a,.event-film-card,.portfolio-grid a');if(b){pressed=b;b.classList.add('dip');}},{passive:true});
 ['pointerup','pointercancel','dragstart','scroll'].forEach(t=>addEventListener(t,off,{passive:true}));
})();
