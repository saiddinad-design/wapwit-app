// WAPWIT extras: Dress me (Kombinle), wardrobe stats, the 30-day challenge and the Create sheet.
Object.assign(trText,{'Dress me':'Kombinle','Pieces':'Parçalar','Canvas':'Tuval'});

/* ---------- shared ---------- */
const ownItem=entry=>!menIds.has(entry.id)&&!womenIds.has(entry.id);
const tl=n=>'₺'+Math.round(n).toLocaleString('tr-TR');
const svgIcon={
 camera:'<svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 grid:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
 web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5S9.5 6.1 12 3.5"/></svg>',
 dice:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/></svg>',
 hanger:'<svg viewBox="0 0 24 24"><path d="M10 7a2 2 0 1 1 3.15 1.64c-.73.51-1.15.97-1.15 1.86V12l8.25 5a1.5 1.5 0 0 1-.78 2.8H4.53a1.5 1.5 0 0 1-.78-2.8L12 12"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M8 3.5v4m8-4v4M3.5 10h17"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-4.9 3.4-7.9.9 1.3 1.4 2.4 1.5 3.6C12.5 9 13.6 6 13 3c3.3 2 5 5.9 5 9.6 0 4.6-2.6 8.4-6 8.4z"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M5 19V11m5 8V5m5 14v-6m5 6V8"/></svg>'
};

/* ---------- Dress me ---------- */
const dressRows=[['Outerwear','Dış giyim','Outerwear'],['Top','Üst','Tops'],['Bottom','Alt','Bottoms'],['Shoes','Ayakkabı','Shoes']];
function dressPool(){const pool=stylingPool();return dressRows.map(([cat,tr,en])=>({cat,label:L(en,tr),list:pool.filter(entry=>entry.category===cat)})).filter(row=>row.list.length);}
function dressSelection(){state.dressPick=state.dressPick||{};return dressPool().map(row=>{const i=Math.min(state.dressPick[row.cat]||0,row.list.length-1);return row.list[i];}).filter(Boolean);}
function renderDressMe(heading){
 state.dressPick=state.dressPick||{};
 const rows=dressPool();
 const source='<div class="styling-controls"><div class="edit-switch" aria-label="'+L('Wardrobe source','Dolap')+'"><button data-styling-source="sample" aria-pressed="'+(wardrobeSource==='sample')+'">'+L('Sample wardrobe','Örnek dolap')+'</button><button data-styling-source="mine" aria-pressed="'+(wardrobeSource==='mine')+'">'+L('My wardrobe','Dolabım')+'</button></div><button class="button" data-quick-menu>'+L('Add a piece','Parça ekle')+'</button></div>';
 if(!rows.length){app.innerHTML=heading+source+'<div class="x-empty"><strong>'+L('Your rails are empty','Askıların boş')+'</strong><p>'+L('Add a top, a bottom and shoes to start dressing.','Kombinlemeye başlamak için bir üst, bir alt ve bir ayakkabı ekle.')+'</p><button class="button primary" data-quick-menu>'+L('Add a piece','Parça ekle')+'</button></div>';return;}
 const saved=(state.dressSaved||[]).slice(-6).reverse();
 app.innerHTML=heading+source+
 '<p class="x-hint">'+L('Swipe each rail, or roll the dice.','Her sırayı yana kaydır ya da zar at.')+'</p>'+
 '<div class="dress">'+rows.map(row=>'<section class="dress-row" data-dress-row="'+row.cat+'"><h2>'+row.label+'<small>'+row.list.length+'</small></h2>'+
  '<button class="dress-arrow prev" data-dress-step="'+row.cat+':-1" aria-label="'+L('Previous','Önceki')+' '+row.label+'">‹</button>'+
  '<div class="dress-scroll">'+row.list.map(entry=>'<div class="dress-item" data-id="'+entry.id+'">'+image(entry)+'<span>'+escapeHtml(t(entry.name))+'</span></div>').join('')+'</div>'+
  '<button class="dress-arrow next" data-dress-step="'+row.cat+':1" aria-label="'+L('Next','Sonraki')+' '+row.label+'">›</button></section>').join('')+'</div>'+
 '<div class="dress-bar"><button class="dress-dice" data-dress-dice aria-label="'+L('Roll the dice','Zar at')+'">'+svgIcon.dice+'</button><button class="button" data-dress-save>'+L('Save','Kaydet')+'</button><button class="button primary" data-dress-wear>'+L('Wear tomorrow','Yarın giy')+'</button></div>'+
 (saved.length?'<section class="dress-saved"><h2>'+L('Saved outfits','Kaydettiğin kombinler')+'</h2><div class="dress-saved-row">'+saved.map(o=>'<div class="dress-mini">'+o.ids.map(item).filter(Boolean).map(entry=>image(entry)).join('')+'</div>').join('')+'</div></section>':'');
 requestAnimationFrame(initDress);
}
function initDress(){
 document.querySelectorAll('.dress-row').forEach(row=>{
  const cat=row.dataset.dressRow, sc=row.querySelector('.dress-scroll'), items=[...sc.children];
  const go=(i,smooth)=>{const el=items[i];if(!el)return;sc.scrollTo({left:el.offsetLeft-sc.offsetLeft-(sc.clientWidth-el.clientWidth)/2,behavior:smooth?'smooth':'auto'});};
  go(Math.min(state.dressPick[cat]||0,items.length-1),false);
  let tm;sc.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const mid=sc.scrollLeft+sc.clientWidth/2;let best=0,bd=1e9;items.forEach((el,i)=>{const d=Math.abs(el.offsetLeft-sc.offsetLeft+el.clientWidth/2-mid);if(d<bd){bd=d;best=i}});state.dressPick[cat]=best;items.forEach((el,i)=>el.classList.toggle('on',i===best));save();},90);},{passive:true});
  items.forEach((el,i)=>el.classList.toggle('on',i===(state.dressPick[cat]||0)));
  row._go=go;row._n=items.length;
 });
}
function dressStep(cat,delta){const row=document.querySelector('[data-dress-row="'+cat+'"]');if(!row)return;const n=row._n;const i=((state.dressPick[cat]||0)+delta+n)%n;state.dressPick[cat]=i;row._go(i,true);}

/* ---------- stats ---------- */
const colorRules=[['Black','Siyah','#1e1d20',/black|siyah|charcoal|antrasit/i],['Navy','Lacivert','#1f2f5c',/navy|midnight|lacivert/i],['Blue','Mavi','#3d6190',/blue|denim|indigo|cobalt|jean|mavi/i],['Grey','Gri','#9a9a9f',/gr[ae]y|gri/i],['White & cream','Beyaz ve krem','#e9e1d0',/white|cream|ivory|ekru|beyaz|krem/i],['Brown','Kahve','#7a5236',/brown|caramel|camel|suede|cord|kahve|taba/i],['Green','Yeşil','#62684b',/olive|green|khaki|haki|yeşil/i],['Red & burgundy','Kırmızı ve bordo','#9a282c',/red|burgundy|oxblood|bordo|kırmızı/i],['Yellow','Sarı','#e0c56e',/yellow|butter|sarı/i],['Lilac','Lila','#9c88b5',/lilac|purple|lila|mor/i]];
function colorOf(entry){if(entry.color){const r=colorRules.find(c=>c[0]===entry.color);if(r)return r;}return colorRules.find(c=>c[3].test(entry.name))||null;}
function renderStats(){
 const kept=keptItems(), worn=kept.filter(e=>wearCount(e)>0), month=dayKey(0).slice(0,7);
 const usage=kept.length?Math.round(worn.length/kept.length*100):0;
 const thisMonth=kept.filter(e=>(e.lastWorn||'').startsWith(month)).length;
 const planned=Object.keys(state.schedule||{}).length, saved=(state.dressSaved||[]).length, letGo=letGoItems().length;
 const priced=kept.filter(e=>Number(e.price)>0), value=priced.reduce((s,e)=>s+Number(e.price),0), wears=priced.reduce((s,e)=>s+wearCount(e),0);
 const circ=2*Math.PI*44;
 const cats=categoryOrder.map(c=>{const list=kept.filter(e=>e.category===c);if(!list.length)return '';const w=list.filter(e=>wearCount(e)).length,p=Math.round(w/list.length*100);
  return '<li><span>'+categoryLabels[c]+'</span><div class="x-bar"><i style="width:'+p+'%"></i></div><b>'+w+'/'+list.length+'</b></li>'}).join('');
 const counts={};let unknown=0;kept.forEach(e=>{const c=colorOf(e);if(c)counts[c[0]]=(counts[c[0]]||0)+1;else unknown++;});
 const colorList=colorRules.filter(c=>counts[c[0]]).sort((a,b)=>counts[b[0]]-counts[a[0]]);const known=kept.length-unknown;
 const top=kept.slice().sort((a,b)=>wearCount(b)-wearCount(a)).filter(e=>wearCount(e)).slice(0,3);
 app.innerHTML='<div class="x-head"><button class="x-back" data-page="closet" aria-label="'+L('Back','Geri')+'">‹</button><h1>'+L('My stats','İstatistiklerim')+'</h1></div>'+
 '<section class="x-hero"><div class="x-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="rgb(255 255 255/.18)" stroke-width="9"/><circle cx="50" cy="50" r="44" fill="none" stroke="#87c9eb" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+(circ*usage/100).toFixed(1)+' '+circ.toFixed(1)+'" transform="rotate(-90 50 50)"/></svg><b>%'+usage+'</b></div><div><small>'+L('Wardrobe use','Dolap kullanımı')+'</small><p>'+L('<strong>'+worn.length+'</strong> of '+kept.length+' pieces worn at least once.','<strong>'+kept.length+'</strong> parçanın <strong>'+worn.length+'</strong> tanesi en az bir kez giyildi.')+'</p>'+(kept.length-worn.length?'<button class="x-pill" data-sort-start>'+L((kept.length-worn.length)+' never worn · sort them',(kept.length-worn.length)+' hiç giyilmedi · ayıkla')+'</button>':'')+'</div></section>'+
 '<section class="x-cards">'+
  '<div class="x-card"><small>'+L('Worn this month','Bu ay giyilen')+'</small><b>'+thisMonth+'</b><span>'+L('pieces','parça')+'</span></div>'+
  '<div class="x-card"><small>'+L('Outfits planned','Planlanan kombin')+'</small><b>'+planned+'</b><span>'+L(saved+' saved',saved+' kayıtlı')+'</span></div>'+
  '<div class="x-card"><small>'+L('Wardrobe value','Dolap değeri')+'</small>'+(priced.length?'<b>'+tl(value)+'</b><span>'+L(priced.length+' priced pieces',priced.length+' fiyatlı parça')+'</span>':'<p>'+L('Add a price when you add a piece.','Parça eklerken fiyat yazarsan burada görünür.')+'</p>')+'</div>'+
  '<div class="x-card"><small>'+L('Cost per wear','Giyim başı maliyet')+'</small>'+(priced.length&&wears?'<b>'+tl(value/wears)+'</b><span>'+L('drops every time you wear it','her giydiğinde düşer')+'</span>':'<p>'+L('Wear priced pieces to see it.','Fiyatlı parçaları giydikçe hesaplanır.')+'</p>')+'</div>'+
 '</section>'+
 '<section class="x-block"><h2>'+L('By category','Kategoriye göre')+'<small>'+L('worn / total','giyilen / toplam')+'</small></h2><ul class="x-cats">'+cats+'</ul></section>'+
 '<section class="x-block"><h2>'+L('Colours','Renkler')+'</h2>'+(known?'<div class="x-stack">'+colorList.map(c=>'<i style="flex:'+counts[c[0]]+';background:'+c[2]+'" title="'+L(c[0],c[1])+'"></i>').join('')+'</div><ul class="x-legend">'+colorList.map(c=>'<li><span style="background:'+c[2]+'"></span>'+L(c[0],c[1])+'<b>'+counts[c[0]]+'</b></li>').join('')+'</ul>':'')+'<p class="x-note">'+L('Colours are read from piece names'+(unknown?'; '+unknown+' pieces have no colour yet':'')+'. Pick a colour when you add a piece to make it exact.','Renkler parça adından okunur'+(unknown?'; '+unknown+' parçanın rengi henüz yok':'')+'. Parça eklerken renk seçersen kesinleşir.')+'</p></section>'+
 (top.length?'<section class="x-block"><h2>'+L('Most worn','En çok giyilenler')+'</h2><div class="x-top">'+top.map(e=>'<button data-item="'+e.id+'">'+image(e)+'<span>'+escapeHtml(t(e.name))+'</span><b>'+wearCount(e)+'×</b></button>').join('')+'</div></section>':'')+
 (letGo?'<section class="x-block x-row"><div><h2>'+L('Let-go list','Ayrılacaklar')+'</h2><p class="x-note">'+L(letGo+' pieces you decided to part with.',letGo+' parçadan ayrılmaya karar verdin.')+'</p></div><button class="button" data-filter="sell">'+L('Open','Aç')+'</button></section>':'')+
 challengeBanner();
}

/* ---------- 30-day challenge ---------- */
const CH_DAYS=30;
const daysBetween=(a,b)=>Math.round((Date.parse(b+'T12:00:00Z')-Date.parse(a+'T12:00:00Z'))/86400000);
function chState(){const c=state.challenge;if(!c?.start)return null;const day=daysBetween(c.start,dayKey(0))+1;const done=Object.keys(c.done||{}).filter(k=>c.done[k]&&daysBetween(c.start,k)>=0&&daysBetween(c.start,k)<CH_DAYS).length;return {...c,day,done,finished:day>CH_DAYS};}
function challengeBanner(){
 const c=chState();
 if(!c)return '<button class="x-chal" data-page="challenge">'+svgIcon.flame+'<span><b>'+L('30 days, nothing new','30 gün, yeni almadan')+'</b><small>'+L('Dress from your wardrobe for 30 days.','30 gün boyunca sadece dolabından giyin.')+'</small></span><em>'+L('Start','Başla')+'</em></button>';
 return '<button class="x-chal on" data-page="challenge">'+svgIcon.flame+'<span><b>'+(c.finished?L('Challenge complete','Meydan okuma bitti'):L('Day '+Math.min(c.day,CH_DAYS)+' of 30',Math.min(c.day,CH_DAYS)+'. gün / 30'))+'</b><small>'+L(c.done+' days ticked off',c.done+' gün işaretlendi')+'</small></span><em>'+(c.done*100/CH_DAYS|0)+'%</em></button>';
}
function renderChallenge(){
 const c=chState(), head='<div class="x-head"><button class="x-back" data-page="closet" aria-label="'+L('Back','Geri')+'">‹</button><h1>'+L('30-day challenge','30 gün meydan okuma')+'</h1></div>';
 if(!c){
  app.innerHTML=head+'<section class="x-chal-hero"><span class="x-badge">30</span><h2>'+L('30 days, nothing new','30 gün, yeni almadan')+'</h2><p>'+L('Wear what you already own for 30 days. You will find the pieces you forgot, and see what you really need.','30 gün boyunca sadece dolabındakileri giy. Unuttuğun parçaları bulursun, gerçekten neye ihtiyacın olduğunu görürsün.')+'</p></section>'+
  '<ol class="x-steps"><li><b>'+L('Start','Başla')+'</b><span>'+L('The count starts today.','Sayaç bugün başlar.')+'</span></li><li><b>'+L('Tick off every day','Her gün işaretle')+'</b><span>'+L('Dressed from your wardrobe and bought nothing new? Tick the day. Logging an outfit ticks it too.','Dolabından giyindin, yeni bir şey almadın mı? Günü işaretle. Kombin kaydettiğinde de otomatik işaretlenir.')+'</span></li><li><b>'+L('Earn badges','Rozet kazan')+'</b><span>'+L('At 7, 14 and 30 days.','7, 14 ve 30. günlerde.')+'</span></li></ol>'+
  '<div class="x-actions"><button class="button primary" data-chal-start>'+L('Start today','Bugün başla')+'</button><button class="button" data-page="closet">'+L('Maybe later','Belki sonra')+'</button></div>';return;
 }
 const today=dayKey(0), todayDone=Boolean(c.done&&state.challenge.done[today]);
 const cells=Array.from({length:CH_DAYS},(_,i)=>{const key=dateFor(i-(c.day-1)).toISOString().slice(0,10);const isDone=state.challenge.done[key];const cls=isDone?'done':i<c.day-1?'miss':i===c.day-1?'today':'';return '<li class="'+cls+'"><span>'+(i+1)+'</span></li>';}).join('');
 const badges=[[7,L('First week','İlk hafta')],[14,L('Two weeks','İki hafta')],[30,L('Full month','Tam ay')]].map(([n,label])=>'<li class="'+(c.done>=n?'got':'')+'"><span>'+n+'</span>'+label+'</li>').join('');
 app.innerHTML=head+'<section class="x-hero"><div class="x-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="rgb(255 255 255/.18)" stroke-width="9"/><circle cx="50" cy="50" r="44" fill="none" stroke="#87c9eb" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+(2*Math.PI*44*c.done/CH_DAYS).toFixed(1)+' 999" transform="rotate(-90 50 50)"/></svg><b>'+c.done+'</b></div><div><small>'+(c.finished?L('Finished','Bitti'):L('Day '+c.day+' of 30',c.day+'. gün / 30'))+'</small><p>'+L('<strong>'+c.done+'</strong> days dressed from your wardrobe.','<strong>'+c.done+'</strong> gün dolabından giyindin.')+'</p></div></section>'+
 (c.finished?'':'<button class="x-today'+(todayDone?' done':'')+'" data-chal-today aria-pressed="'+todayDone+'">'+(todayDone?L('Today is ticked off ✓','Bugün işaretlendi ✓'):L('I dressed from my wardrobe today','Bugün dolabımdan giyindim'))+'</button>')+
 '<section class="x-block"><h2>'+L('Your 30 days','30 günün')+'</h2><ol class="x-days">'+cells+'</ol></section>'+
 '<section class="x-block"><h2>'+L('Badges','Rozetler')+'</h2><ul class="x-badges">'+badges+'</ul></section>'+
 '<div class="x-actions"><button class="link-button" data-chal-reset>'+L(c.finished?'Start again':'Leave the challenge',c.finished?'Yeniden başla':'Meydan okumadan çık')+'</button></div>';
}
const _logActivity=logActivity;
logActivity=function(kind){_logActivity(kind);const c=chState();if(kind==='worn'&&c&&!c.finished){state.challenge.done[dayKey(0)]=true;save();}};

/* ---------- Create sheet, catalogue, web ---------- */
function createSheet(){
 openDialog('<h2>'+L('Create','Ekle')+'</h2><p class="x-sub">'+L('Add a piece','Parça ekle')+'</p><div class="x-opts">'+
 '<button data-create="photo">'+svgIcon.camera+'<span><b>'+L('Photo','Fotoğraf')+'</b><small>'+L('Take one or pick from your gallery','Çek ya da galeriden seç')+'</small></span></button>'+
 '<button data-create="catalog">'+svgIcon.grid+'<span><b>'+L('WAPWIT catalogue','WAPWIT kataloğu')+'</b><small>'+L('Add a similar piece in one tap','Benzer bir parçayı tek dokunuşla ekle')+'</small></span></button>'+
 '<button data-create="web">'+svgIcon.web+'<span><b>'+L('From the web','Web’den')+'</b><small>'+L('Paste an image address','Görsel adresini yapıştır')+'</small></span></button></div>'+
 '<p class="x-sub">'+L('Outfits','Kombin')+'</p><div class="x-opts">'+
 '<button data-create="dress">'+svgIcon.hanger+'<span><b>'+L('Dress me','Kombinle')+'</b><small>'+L('Swipe rails, roll the dice','Sıraları kaydır, zar at')+'</small></span></button>'+
 '<button data-create="plan">'+svgIcon.cal+'<span><b>'+L('Plan the week','Haftayı planla')+'</b><small>'+L('Pick outfits for the days ahead','Önümüzdeki günlere kombin seç')+'</small></span></button>'+
 '<button data-create="challenge">'+svgIcon.flame+'<span><b>'+L('30-day challenge','30 gün meydan okuma')+'</b><small>'+L('Nothing new for a month','Bir ay yeni almadan')+'</small></span></button></div>');
 modal.classList.add('quick-sheet','x-sheet');
}
const catalogue=()=>Object.keys(sampleGarmentPhotos).map(id=>state.items.find(e=>e.id===id)).filter(Boolean);
function catalogSheet(){
 const list=catalogue();
 openDialog('<h2>'+L('WAPWIT catalogue','WAPWIT kataloğu')+'</h2><p class="x-note">'+L('Tap a piece that looks like one you own. It goes into your wardrobe and you can rename it.','Sende olana benzeyen parçaya dokun. Dolabına eklenir, adını sonra değiştirebilirsin.')+'</p>'+
 categoryOrder.map(c=>{const row=list.filter(e=>e.category===c);return row.length?'<h3 class="x-cat-h">'+categoryLabels[c]+'</h3><div class="x-catalog">'+row.map(e=>'<button data-catalog-add="'+e.id+'">'+image(e)+'<span>'+escapeHtml(t(e.name))+'</span></button>').join('')+'</div>':'';}).join(''));
 modal.classList.add('quick-sheet','x-sheet');
}
function webSheet(){
 openDialog('<h2>'+L('Add from the web','Web’den ekle')+'</h2><p class="x-note">'+L('On the shop’s page, long-press the product photo, copy the image address and paste it here.','Mağaza sayfasında ürün fotoğrafına basılı tut, görsel adresini kopyala ve buraya yapıştır.')+'</p><form id="web-form"><label>'+L('Image address','Görsel adresi')+'<input name="url" type="url" inputmode="url" placeholder="https://…" required></label><label>'+L('Name','Ad')+'<input name="name" maxlength="60" required></label><label>'+L('Category','Kategori')+'<select name="category">'+categoryOrder.map(c=>'<option value="'+c+'">'+categoryLabels[c]+'</option>').join('')+'</select></label><button class="button primary">'+L('Add to wardrobe','Dolabıma ekle')+'</button></form>');
}

/* ---------- home + add form additions ---------- */
const _homeTop=homeTop;
homeTop=function(){const html=_homeTop();
 const stats='<button class="h-stats" data-page="stats" aria-label="'+L('My stats','İstatistiklerim')+'">'+svgIcon.chart+'</button>';
 return html.replace('</div></section>',  '</div>'+stats+'</section>').replace('<section class="h-today','<div class="h-chal">'+challengeBanner()+'</div><section class="h-today');};
function colorPriceFields(){return '<label>'+L('Colour (optional)','Renk (isteğe bağlı)')+'<select name="color"><option value="">'+L('Not set','Seçilmedi')+'</option>'+colorRules.map(c=>'<option value="'+c[0]+'">'+L(c[0],c[1])+'</option>').join('')+'</select></label><label>'+L('Price paid, ₺ (optional)','Ödediğin fiyat, ₺ (isteğe bağlı)')+'<input name="price" type="number" min="0" step="1" inputmode="numeric"></label>';}

/* ---------- clicks + forms ---------- */
function handleExtraClick(d){
 if(d.quickMenu!==undefined){createSheet();return true;}
 if(d.create){modal.close();state.started=true;save();
  if(d.create==='photo'){page='closet';render();addItem();}
  else if(d.create==='catalog')catalogSheet();
  else if(d.create==='web')webSheet();
  else if(d.create==='dress'){page='styling';stylingTab='dress';render();}
  else if(d.create==='plan'){page='week';render();}
  else if(d.create==='challenge'){page='challenge';render();}
  window.scrollTo({top:0});return true;}
 if(d.catalogAdd){const src=item(d.catalogAdd);if(!src)return true;state.items.push({id:crypto.randomUUID(),name:src.name,category:src.category,image:sampleGarmentPhotos[src.id],place:'',added:dayKey(0)});logActivity('added');save();notify(L('Added to your wardrobe.','Dolabına eklendi.'));return true;}
 if(d.dressStep){const [cat,delta]=d.dressStep.split(':');dressStep(cat,Number(delta));return true;}
 if(d.dressDice!==undefined){document.querySelectorAll('.dress-row').forEach(row=>{const n=row._n;const i=Math.floor(Math.random()*n);state.dressPick[row.dataset.dressRow]=i;row._go(i,true);});return true;}
 if(d.dressSave!==undefined){const ids=dressSelection().map(e=>e.id);state.dressSaved=[...(state.dressSaved||[]),{ids,at:dayKey(0)}];save();notify(L('Outfit saved.','Kombin kaydedildi.'));render();return true;}
 if(d.dressWear!==undefined){const ids=dressSelection().map(e=>e.id);state.schedule[dayKey(1)]={title:L('My outfit','Kombinim'),ids};save();notify(L('Saved for tomorrow.','Yarın için kaydedildi.'));return true;}
 if(d.chalStart!==undefined){state.challenge={start:dayKey(0),done:{}};save();render();return true;}
 if(d.chalToday!==undefined){state.challenge.done[dayKey(0)]=!state.challenge.done[dayKey(0)];save();render();return true;}
 if(d.chalReset!==undefined){openDialog('<h2>'+L('Leave the challenge?','Meydan okumadan çıkılsın mı?')+'</h2><p>'+L('Your ticked days will be cleared.','İşaretlediğin günler silinir.')+'</p><div class="x-actions"><button class="button primary" data-chal-confirm>'+L('Yes, leave','Evet, çık')+'</button><button class="button" data-chal-cancel>'+L('Stay','Devam et')+'</button></div>');return true;}
 if(d.chalConfirm!==undefined){state.challenge=null;save();modal.close();render();return true;}
 if(d.chalCancel!==undefined){modal.close();return true;}
 return false;
}
function handleExtraSubmit(event){
 if(event.target.id!=='web-form')return false;event.preventDefault();
 const data=new FormData(event.target), url=String(data.get('url')).trim(), name=String(data.get('name')).trim();
 if(!/^https:\/\//i.test(url)||!name){notify(L('Use an address that starts with https://','https:// ile başlayan bir adres yapıştır'));return true;}
 state.items.push({id:crypto.randomUUID(),name,category:data.get('category'),image:url,place:'',added:dayKey(0)});logActivity('added');save();modal.close();page='closet';filter='active';render();notify(L('Added to your wardrobe.','Dolabına eklendi.'));return true;
}

/* ---------- first 10 pieces setup ---------- */
const SETUP_GOAL=10;
let setupStep='intro', setupCat='all';
const ownCount=()=>state.items.filter(e=>ownItem(e)&&!e.sell).length;
const setupSource=()=>state.items.filter(e=>!ownItem(e)&&(e.image||sampleGarmentPhotos[e.id])&&inEdit(e));
function setupSel(){state.setupPick=(state.setupPick||[]).filter(id=>item(id));return state.setupPick;}
function setupBanner(){
 if(state.setupDone||ownCount()>=SETUP_GOAL)return '';
 const n=Math.min(ownCount(),SETUP_GOAL);
 return '<button class="x-chal x-setup-b" data-setup-open>'+svgIcon.hanger+'<span><b>'+L('Set up your wardrobe','Dolabını kur')+'</b><small>'+L('Pick the 10 pieces you wore this week.','Bu hafta giydiğin 10 parçayı seç.')+'</small></span><em>'+n+'/'+SETUP_GOAL+'</em></button>';
}
function renderSetup(){
 document.querySelectorAll('nav button').forEach(b=>b.removeAttribute('aria-current'));
 const sel=setupSel(), total=ownCount()+sel.length, pct=Math.min(100,total/SETUP_GOAL*100);
 if(setupStep==='intro'){
  app.innerHTML='<section class="x-setup-hero"><div class="x-setup-pics" aria-hidden="true"><img src="garments/butter-knit.webp" alt=""><img src="jeans.webp" alt=""><img src="garments/red-flats.webp" alt=""><img src="garments/navy-coat.webp" alt=""></div><h1>'+L('Set up your wardrobe in 3 minutes','Dolabını 3 dakikada kur')+'</h1><p>'+L('Pick the 10 pieces you wore this week. Tap similar ones from our catalogue or snap your own. Your first outfit is ready at the end.','Bu hafta giydiğin 10 parçayı seç. Katalogdan benzerine dokun ya da kendi fotoğrafını çek. Sonunda ilk kombinin hazır.')+'</p></section>'+
  '<div class="x-actions"><button class="button primary" data-setup-go="pick">'+L('Start','Başla')+'</button><button class="button" data-styling-start="sample">'+L('Look at a sample wardrobe first','Önce örnek dolaba göz at')+'</button></div>';return;
 }
 if(setupStep==='done'){
  const mine=state.items.filter(e=>ownItem(e)&&!e.sell);
  const pick=['Outerwear','Top','Bottom','Shoes'].map(c=>mine.find(e=>e.category===c)).filter(Boolean);
  app.innerHTML='<section class="x-setup-hero"><span class="x-badge">'+mine.length+'</span><h1>'+L('Your wardrobe is ready','Dolabın hazır')+'</h1><p>'+L('Here is a first outfit from your own pieces. Roll the dice in Dress me for more.','İşte kendi parçalarından ilk kombinin. Daha fazlası için Kombinle’de zar at.')+'</p>'+
  (pick.length?'<div class="x-first">'+pick.map(e=>'<div>'+image(e)+'<span>'+escapeHtml(t(e.name))+'</span></div>').join('')+'</div>':'')+'</section>'+
  '<div class="x-actions"><button class="button primary" data-setup-finish="dress">'+L('Open Dress me','Kombinle’yi aç')+'</button><button class="button" data-setup-finish="home">'+L('Go to my wardrobe','Dolabıma git')+'</button></div>';return;
 }
 const src=setupSource(), cats=['all',...categoryOrder.filter(c=>src.some(e=>e.category===c))];
 const list=src.filter(e=>setupCat==='all'||e.category===setupCat);
 app.innerHTML='<div class="x-head"><button class="x-back" data-setup-go="intro" aria-label="'+L('Back','Geri')+'">‹</button><h1>'+L('What did you wear this week?','Bu hafta ne giydin?')+'</h1></div>'+
 '<p class="x-hint">'+L('Tap the pieces that look like yours. Exact match is not needed.','Seninkine benzeyen parçalara dokun. Birebir aynısı olması gerekmez.')+'</p>'+
 '<div class="chips x-setup-cats">'+cats.map(c=>'<button class="chip" data-setup-cat="'+c+'" aria-pressed="'+(setupCat===c)+'">'+(c==='all'?L('All','Tümü'):categoryLabels[c])+'</button>').join('')+'</div>'+
 '<div class="x-setup-grid"><button class="x-setup-photo" data-setup-photo>'+svgIcon.camera+'<span>'+L('Add my own photo','Kendi fotoğrafımı ekle')+'</span></button>'+
 list.map(e=>{const on=sel.includes(e.id);return '<button class="x-setup-item" data-setup-pick="'+e.id+'" aria-pressed="'+on+'">'+image(e)+'<span>'+escapeHtml(t(e.name))+'</span><i aria-hidden="true">✓</i></button>'}).join('')+'</div>'+
 '<div class="x-setup-bar"><div class="x-setup-count"><b>'+Math.min(total,SETUP_GOAL)+'/'+SETUP_GOAL+'</b><div class="x-bar"><i style="width:'+pct+'%"></i></div></div><button class="button primary" data-setup-commit '+(total<3?'disabled':'')+'>'+(total>=SETUP_GOAL?L('Done','Tamam'):total>=3?L('Done for now','Şimdilik bu kadar'):L('Pick at least 3','En az 3 seç'))+'</button></div>';
}
const _handleExtraClick=handleExtraClick;
handleExtraClick=function(d){
 if(d.setupOpen!==undefined){setupStep=ownCount()?'pick':'intro';page='setup';render();window.scrollTo({top:0});return true;}
 if(d.setupGo){setupStep=d.setupGo;state.started=true;save();page='setup';render();window.scrollTo({top:0});return true;}
 if(d.setupCat){setupCat=d.setupCat;render();return true;}
 if(d.setupPick){const sel=setupSel(),i=sel.indexOf(d.setupPick);if(i>=0)sel.splice(i,1);else sel.push(d.setupPick);save();const y=scrollY;render();window.scrollTo({top:y});return true;}
 if(d.setupPhoto!==undefined){addItem();return true;}
 if(d.setupCommit!==undefined){
  for(const id of setupSel()){const src=item(id);if(!src)continue;state.items.push({id:crypto.randomUUID(),name:src.name,category:src.category,image:src.image||sampleGarmentPhotos[src.id],place:'',added:dayKey(0)});logActivity('added');}
  state.setupPick=[];state.setupDone=true;wardrobeSource='mine';state.stylingSource='mine';state.dressPick={};state.started=true;save();setupStep='done';render();window.scrollTo({top:0});return true;}
 if(d.setupFinish){page=d.setupFinish==='dress'?'styling':'closet';if(d.setupFinish==='dress')stylingTab='dress';render();window.scrollTo({top:0});return true;}
 return _handleExtraClick(d);
};
const _homeTop2=homeTop;
homeTop=function(){const html=_homeTop2();const b=setupBanner();return b?html.replace('<div class="h-chal">','<div class="h-chal">'+b+'</div><div class="h-chal">'):html;};

/* ---------- Explore: symmetric layout ---------- */
renderFeed=function(){
 const posts=looks.map((entry,index)=>({entry,index}))
  .filter(({entry,index})=>!entry.season&&(feedFilter==='all'||(feedFilter==='saved'?state.favorites.includes(index):editFor(index)===feedFilter)))
  .sort((a,b)=>Number(Boolean(b.entry.edit))-Number(Boolean(a.entry.edit)));
 const filters=[['all',L('All','Tümü')],['women',L('Women','Kadın')],['men',L('Men','Erkek')],['saved',L('Saved','Kayıtlı')]];
 const bookmark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.6L7 20z"/></svg>';
 app.innerHTML='<section class="x-explore">'+
 '<div class="x-ex-head"><h1>'+L('Explore','Keşfet')+'</h1><a class="x-ex-pill" href="studio/index.html#shop">Shop the Look</a></div>'+
 '<a class="x-battle" href="studio/index.html#battle"><div class="x-battle-pics"><img src="midnight-cream.webp" alt="" loading="lazy"><span>VS</span><img src="warm-texture.webp" alt="" loading="lazy"></div><div class="x-battle-copy"><small>'+L('Fit Battle · Dinner in Karaköy','Kombin Düellosu · Karaköy’de akşam yemeği')+'</small><h2>'+L('Which would you wear?','Sen hangisini giyerdin?')+'</h2><span>'+L('Vote now','Oy ver')+' →</span></div></a>'+
 '<div class="x-ex-sec"><h2>'+L('From Istanbul','İstanbul’dan')+'</h2><a href="studio/index.html#event-films">'+L('All films','Tüm filmler')+' →</a></div>'+
 '<div class="x-films">'+exploreFilms.map(f=>'<a href="'+f.url+'" target="_blank" rel="noopener noreferrer"><img src="'+f.photo+'" alt="" loading="lazy"><strong>'+escapeHtml(t(f.title))+'</strong><small>'+escapeHtml(t(f.place))+'</small></a>').join('')+'</div>'+
 '<div class="x-ex-sec"><h2>'+L('Sample looks','Örnek kombinler')+'</h2></div><p class="x-ex-note">'+L('Try them with your own clothes.','Kendi kıyafetlerinle dene.')+'</p>'+
 '<div class="x-seg" role="group" aria-label="'+L('Filter looks','Kombinleri filtrele')+'">'+filters.map(([k,label])=>'<button data-feed-filter="'+k+'" aria-pressed="'+(feedFilter===k)+'">'+label+'</button>').join('')+'</div>'+
 (posts.length?'<div class="x-looks">'+posts.map(({entry,index})=>{const saved=state.favorites.includes(index);const edit=[...newEdits,...edits].find(c=>c.look===index);
  return '<article class="x-look"><div class="x-look-pic"><button class="x-look-open" data-look="'+index+'" aria-label="'+escapeHtml(t(entry.title))+'">'+outfitVisual(entry,true)+'</button><span class="x-look-tag">'+(editFor(index)==='women'?L('Women','Kadın'):L('Men','Erkek'))+'</span><button class="x-look-save" data-feed-save="'+index+'" aria-pressed="'+saved+'" aria-label="'+(saved?L('Saved','Kaydedildi'):L('Save','Kaydet'))+'">'+bookmark+'</button></div>'+
  '<div class="x-look-copy"><h3>'+escapeHtml(t(entry.title))+'</h3><p>'+escapeHtml(t(entry.description??edit?.description??''))+'</p><button class="button primary" data-match="'+index+'">'+L('Use my clothes','Dolabımla kur')+'</button></div></article>';}).join('')+'</div>'
 :'<p class="x-empty">'+L('Save a look with the bookmark and it will show up here.','İşaret simgesiyle bir kombin kaydet, burada görünür.')+'</p>')+'</section>';
};
