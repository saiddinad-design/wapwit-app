// Click counter and waitlist.
// Brand clicks are sent anonymously to Supabase (wapwit_click); the brands-page table shows only this browser's clicks.
{
const KEY='wapwit-clicks';
const social=/(^|\.)(instagram|tiktok|youtube)\.com$/;
const week=()=>{const d=new Date();const t=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-H'+String(Math.ceil(((d-t)/864e5+t.getDay()+1)/7)).padStart(2,'0');};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{};}catch{return {};}};
const brandOf=a=>a.dataset.brand||a.closest('[data-brand]')?.dataset.brand||(()=>{try{return new URL(a.href).hostname.replace(/^www\d?\.|^shop\./,'').split('.')[0];}catch{return '';}})();
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="http"]');if(!a)return;
  let host='';try{host=new URL(a.href).hostname;}catch{return;}
  if(social.test(host)||host===location.hostname)return;
  if(a.closest('#shop')&&!/[?&]utm_source=/.test(a.href)){try{const u=new URL(a.href);u.searchParams.set('utm_source','wapwit');u.searchParams.set('utm_medium','website');u.searchParams.set('utm_campaign','shop_the_look');a.href=u.href;}catch{}}
  const b=brandOf(a);if(!b)return;
  const all=read(),w=week();all[w]=all[w]||{};all[w][b]=(all[w][b]||0)+1;
  try{localStorage.setItem(KEY,JSON.stringify(all));}catch{}
});
// Anonymous click count for brands and cafés, stored in WAPWIT's Supabase (no personal data).
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="http"]');if(!a)return;
  let host='';try{host=new URL(a.href).hostname;}catch{return;}
  if(host===location.hostname)return;
  const form=document.getElementById('join-form');
  const base=form&&form.dataset.endpoint,key=form&&form.dataset.key;if(!base||!key)return;
  const product=a.closest('.product'),spot=a.closest('.spot,.next-shoot');
  let brand='',kind='link';
  if(product){brand=(product.querySelector('.label')||{}).textContent||'';kind='shop';}
  else if(spot){brand=(spot.querySelector('h3')||{}).textContent||'';kind='cafe';}
  else{if(social.test(host))return;brand=brandOf(a)||'';}
  brand=brand.trim().slice(0,80);if(!brand)return;
  try{fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/wapwit_click',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},body:JSON.stringify({p_brand:brand,p_kind:kind,p_target:host})}).catch(()=>{});}catch{}
});
const table=document.getElementById('click-table');
if(table){
  const all=read(),rows=[];
  for(const w of Object.keys(all).sort().reverse())for(const [b,n] of Object.entries(all[w]).sort((x,y)=>y[1]-x[1]))rows.push([w,b,n]);
  const body=table.querySelector('tbody');
  if(!rows.length){const tr=body.insertRow();const td=tr.insertCell();td.colSpan=3;td.textContent=(typeof L==='function'?L('No clicks yet. Tap a brand link on the homepage and it will show up here.','Henüz tıklama yok. Ana sayfadaki bir marka linkine dokun, burada görünsün.'):'Henüz tıklama yok. Ana sayfadaki bir marka linkine dokun, burada görünsün.');}
  for(const r of rows){const tr=body.insertRow();for(const v of r)tr.insertCell().textContent=String(v);}
}
for(const f of document.querySelectorAll('.waitlist')){
  f.addEventListener('submit',e=>{
    e.preventDefault();const email=f.querySelector('input').value.trim();const note=f.parentElement.querySelector('.waitlist-note');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){if(note)note.textContent='Geçerli bir e-posta yaz.';return;}
    location.href='mailto:info@wapwit.com?subject='+encodeURIComponent('WAPWIT uygulama bekleme listesi')+'&body='+encodeURIComponent(email);
    if(note)note.textContent='E-posta uygulaman açıldı; gönderince listeye eklenirsin. Açılmadıysa info@wapwit.com adresine yaz.';
  });
}
}
// Membership signup. When data-endpoint is set (the Brevo form address), sign-ups are sent there and stored in the WAPWIT list.
(function(){
  const f=document.getElementById('join-form'); if(!f)return;
  const note=document.getElementById('join-note');
  const shownAt=Date.now();
  const tr=()=>typeof wapwitLang!=='undefined'&&wapwitLang==='tr';
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const email=f.querySelector('#join-email').value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){note.textContent=tr()?'Geçerli bir e-posta yaz.':'Enter a valid email.';return;}
    if(!f.querySelector('#join-consent').checked){note.textContent=tr()?'Devam etmek için onay kutusunu işaretle.':'Tick the box to continue.';return;}
    const base=f.dataset.endpoint, key=f.dataset.key;
    if(!base||!key){note.textContent=tr()?'Önizleme: kayıt henüz bağlı değil.':'Preview: sign-ups are not connected yet.';return;}
    const btn=f.querySelector('button');btn.disabled=true;
    try{
      const r=await fetch(base+'/rest/v1/rpc/wapwit_join',{method:'POST',headers:{'Content-Type':'application/json','apikey':key,'Authorization':'Bearer '+key},body:JSON.stringify({p_email:email,p_first_name:f.querySelector('#join-name').value.trim(),p_consent:true,p_hp:f.querySelector('#join-website').value,p_elapsed_ms:Date.now()-shownAt,p_lang:tr()?'tr':'en'})});
      if(!r.ok)throw new Error(r.status);
      f.reset();note.textContent=tr()?'Teşekkürler, artık WAPWIT üyesisin!':'Thank you, you are now a WAPWIT member!';
    }catch(err){note.textContent=tr()?'Kayıt gönderilemedi. Biraz sonra tekrar dene.':'We could not send that. Please try again shortly.';}
    btn.disabled=false;
  });
})();
