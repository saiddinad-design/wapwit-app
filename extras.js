// Roadmap demo. Click counter and waitlist.
// The counter only keeps clicks in this browser. Real counts need a small server (for example Supabase).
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
  const b=brandOf(a);if(!b)return;
  const all=read(),w=week();all[w]=all[w]||{};all[w][b]=(all[w][b]||0)+1;
  try{localStorage.setItem(KEY,JSON.stringify(all));}catch{}
});
const table=document.getElementById('click-table');
if(table){
  const all=read(),rows=[];
  for(const w of Object.keys(all).sort().reverse())for(const [b,n] of Object.entries(all[w]).sort((x,y)=>y[1]-x[1]))rows.push([w,b,n]);
  const body=table.querySelector('tbody');
  if(!rows.length){const tr=body.insertRow();const td=tr.insertCell();td.colSpan=3;td.textContent='Henüz tıklama yok. Ana sayfadaki bir marka linkine dokun, burada görünsün.';}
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
  const tr=()=>typeof wapwitLang!=='undefined'&&wapwitLang==='tr';
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const email=f.querySelector('#join-email').value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){note.textContent=tr()?'Geçerli bir e-posta yaz.':'Enter a valid email.';return;}
    if(!f.querySelector('#join-consent').checked){note.textContent=tr()?'Devam etmek için onay kutusunu işaretle.':'Tick the box to continue.';return;}
    const endpoint=f.dataset.endpoint;
    if(!endpoint){note.textContent=tr()?'Önizleme: kayıt henüz bir listeye bağlı değil.':'Preview: sign-ups are not connected to a list yet.';return;}
    const btn=f.querySelector('button');btn.disabled=true;
    try{
      await fetch(endpoint,{method:'POST',mode:'no-cors',body:new FormData(f)});
      f.reset();note.textContent=tr()?'Teşekkürler! Onay için e-postana bak.':'Thank you! Check your inbox to confirm.';
    }catch(err){note.textContent=tr()?'Kayıt gönderilemedi. Biraz sonra tekrar dene.':'We could not send that. Please try again shortly.';}
    btn.disabled=false;
  });
})();
