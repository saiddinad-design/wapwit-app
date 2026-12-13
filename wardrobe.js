// Wardrobe inventory: category counts, worn vs not worn, sorting cards and the let-go list.
const categoryNames={Top:['Tops','Üst'],Outerwear:['Outerwear','Dış giyim'],Bottom:['Bottoms','Alt'],Dress:['Dresses','Elbise'],Shoes:['Shoes','Ayakkabı'],Accessory:['Accessories','Aksesuar']};
const categoryLabels=new Proxy({}, {get:(_,key)=>categoryNames[key]?L(...categoryNames[key]):key});
const categoryOrder=['Top','Bottom','Outerwear','Dress','Shoes','Accessory'];
let sortQueue=[], sortIndex=0, sortTally={keep:0,go:0};

const hasPhoto=entry=>Boolean(entry.image||sampleGarmentPhotos[entry.id]);
const wardrobeItems=()=>{const all=state.items.filter(entry=>inEdit(entry)&&hasPhoto(entry));const own=all.filter(entry=>!menIds.has(entry.id)&&!womenIds.has(entry.id));return state.setupDone&&own.length?own:all;};
const keptItems=()=>wardrobeItems().filter(entry=>!entry.sell);
const letGoItems=()=>wardrobeItems().filter(entry=>entry.sell);
const wearCount=entry=>entry.wears||0;

function lastWornText(entry){
 if(!entry.lastWorn)return L('Not worn yet','Henüz giyilmedi');
 const [y,m,d]=entry.lastWorn.split('-').map(Number);
 const days=Math.round((dateFor(0)-Date.UTC(y,m-1,d,12))/86400000);
 return days<=0?L('Worn today','Bugün giyildi'):days===1?L('Worn yesterday','Dün giyildi'):L('Worn '+days+' days ago',days+' gün önce giyildi');
}

function wardrobeSummary(){
 const kept=keptItems();
 const worn=kept.filter(entry=>wearCount(entry)>0).length;
 const cards=categoryOrder.map(category=>{
  const inCategory=kept.filter(entry=>entry.category===category);
  if(!inCategory.length)return '';
  const wornHere=inCategory.filter(entry=>wearCount(entry)>0).length;
  const thumb=inCategory.find(hasPhoto);
  return '<button class="count-card" data-closet-category="'+category+'" aria-pressed="'+(closetCategory===category)+'">'+(thumb?'<img class="count-thumb" src="'+escapeHtml(thumb.image||sampleGarmentPhotos[thumb.id])+'" alt="" loading="lazy">':'')+'<strong>'+inCategory.length+'</strong><span>'+categoryLabels[category]+'</span><small>'+L(wornHere+' worn · '+(inCategory.length-wornHere)+' not yet',wornHere+' giyildi · '+(inCategory.length-wornHere)+' giyilmedi')+'</small></button>';
 }).join('');
 return '<section class="wardrobe-summary" aria-label="Wardrobe summary">'+
  '<div class="summary-line"><p>'+L('<strong>'+kept.length+'</strong> pieces in your wardrobe · <strong>'+worn+'</strong> worn · <strong>'+(kept.length-worn)+'</strong> not worn yet','Dolabında <strong>'+kept.length+'</strong> parça · <strong>'+worn+'</strong> giyildi · <strong>'+(kept.length-worn)+'</strong> hiç giyilmedi')+'</p>'+
  '<button class="button primary" data-sort-start>'+L('Sort my wardrobe','Dolabımı ayıkla')+'</button></div>'+
  '<div class="count-grid">'+cards+'</div></section>';
}

function closetTile(entry){
 return '<article class="tile closet-tile">'+image(entry)+'<div><strong>'+escapeHtml(entry.name)+'</strong><br><span class="muted">'+
  (wearCount(entry)?L(wearCount(entry)+'× · ',wearCount(entry)+' kez · '):'')+lastWornText(entry)+'</span></div>'+
  (entry.sell
   ? '<button class="button" data-let-go="'+entry.id+'">'+L('Back to wardrobe','Dolaba geri al')+'</button>'
   : '<div class="tile-actions"><button class="button" data-wore="'+entry.id+'">'+L('Wore it today','Bugün giydim')+'</button><button class="button" data-item="'+entry.id+'">'+L('Details','Detaylar')+'</button></div>')+
  '</article>';
}

function renderCloset(){
 const showingLetGo=filter==='sell';
 const pool=showingLetGo?letGoItems():keptItems();
 const query=closetQuery.toLocaleLowerCase(L('en','tr'));
 const items=pool.filter(entry=>(!closetCategory||entry.category===closetCategory)&&(!query||entry.name.toLocaleLowerCase('en').includes(query)||t(entry.name).toLocaleLowerCase('tr').includes(query)));
 const hasOwn=state.items.some(entry=>!menIds.has(entry.id)&&!womenIds.has(entry.id));
 app.innerHTML=homeTop()+
  (hasOwn?'':'<p class="muted sample-note">'+L('Sample pieces · add your own clothes and they’ll show up here.','Örnek parçalar · kendi kıyafetlerini ekleyince burada görünecek.')+'</p>')+
  '<div class="chips closet-filter"><button class="chip" data-filter="active" aria-pressed="'+!showingLetGo+'">'+L('In my wardrobe','Dolabımda')+' ('+keptItems().length+')</button><button class="chip" data-filter="sell" aria-pressed="'+showingLetGo+'">'+L('Let go','Elden çıkacaklar')+' ('+letGoItems().length+')</button>'+
  (closetCategory?'<button class="chip" data-closet-category="">'+categoryLabels[closetCategory]+' ×</button>':'')+'</div>'+
  (showingLetGo?'<p class="muted let-go-note">'+L('Pieces you’ve decided to sell, give away or pass on. They stay out of styling until you bring them back.','Satmaya, hediye etmeye ya da bağışlamaya karar verdiğin parçalar. Geri alana kadar kombinlere girmezler.')+'</p>':'')+
  '<form class="closet-search" id="closet-search"><label>'+L('Find a piece','Parça ara')+'<input name="query" type="search" value="'+escapeHtml(closetQuery)+'"></label><label>'+L('Category','Kategori')+'<select name="category"><option value="">'+L('All categories','Tüm kategoriler')+'</option>'+
  categoryOrder.filter(category=>pool.some(entry=>entry.category===category)).map(category=>'<option value="'+category+'"'+(category===closetCategory?' selected':'')+'>'+categoryLabels[category]+'</option>').join('')+
  '</select></label><button class="button">'+L('Search','Ara')+'</button></form>'+
  '<div class="grid">'+items.map(closetTile).join('')+'</div>'+
  (!items.length?'<p class="muted">'+(showingLetGo?L('Nothing here yet. Use Sort my wardrobe to pick what you no longer wear.','Burası henüz boş. Artık giymediklerini seçmek için Dolabımı ayıkla’yı kullan.'):L('No matching pieces.','Eşleşen parça yok.'))+'</p>':'');
}

function startSort(){
 const unsorted=keptItems().filter(entry=>!entry.sorted);
 sortQueue=(unsorted.length?unsorted:keptItems()).map(entry=>entry.id);
 sortIndex=0; sortTally={keep:0,go:0};
 page='sort'; render(); window.scrollTo({top:0});
}

function renderSort(){
 const total=sortQueue.length;
 const entry=item(sortQueue[sortIndex]);
 if(!entry||sortIndex>=total){
  app.innerHTML='<section class="sort-done"><h1>'+L('All sorted','Hepsi ayıklandı')+'</h1><p>'+L('You kept <strong>'+sortTally.keep+'</strong> and set aside <strong>'+sortTally.go+'</strong> to let go.','<strong>'+sortTally.keep+'</strong> parçayı tuttun, <strong>'+sortTally.go+'</strong> parçayı elden çıkarmak için ayırdın.')+'</p><div class="actions"><button class="button primary" data-page="closet">'+L('Back to my wardrobe','Dolabıma dön')+'</button><button class="button" data-sort-letgo>'+L('See my let-go list','Elden çıkacakları gör')+'</button></div></section>';
  return;
 }
 app.innerHTML='<section class="sort-room"><div class="sort-head"><h1>'+L('Sort my wardrobe','Dolabımı ayıkla')+'</h1><p class="muted">'+(sortIndex+1)+' / '+total+' · '+L('Do you still wear this?','Bunu hâlâ giyiyor musun?')+'</p><div class="sort-progress" aria-hidden="true"><span style="width:'+Math.round(sortIndex/total*100)+'%"></span></div></div>'+
  '<div class="sort-stage"><article class="sort-card" id="sort-card" tabindex="0" aria-label="'+escapeHtml(entry.name)+'">'+image(entry)+
  '<div class="sort-card-copy"><strong>'+escapeHtml(entry.name)+'</strong><span>'+categoryLabels[entry.category]+' · '+lastWornText(entry)+'</span></div>'+
  '<span class="sort-stamp keep">'+L('Keep','Kalsın')+'</span><span class="sort-stamp go">'+L('Let go','Çıkar')+'</span></article></div>'+
  '<div class="sort-actions"><button class="button" data-sort-choice="keep">'+L('← I wear this','← Giyiyorum')+'</button><button class="button sort-go" data-sort-choice="go">'+L('Let go →','Elden çıkar →')+'</button></div>'+
  '<p class="muted sort-hint">'+L('Swipe left to keep, right to let go. Arrow keys work too.','Tutmak için sola, elden çıkarmak için sağa kaydır. Ok tuşları da çalışır.')+'</p>'+
  '<button class="link-button" data-page="closet">'+L('Stop for now','Şimdilik bırak')+'</button></section>';
 bindSortSwipe();
}

function sortChoose(choice){
 const entry=item(sortQueue[sortIndex]);
 if(!entry)return;
 entry.sorted=true;
 entry.sell=choice==='go';
 sortTally[choice]+=1;
 if(entry.sell){for(const [key,plan] of Object.entries(state.schedule)){if(plan.ids.includes(entry.id))delete state.schedule[key];}}
 save();
 sortIndex+=1;
 render();
 document.querySelector('#sort-card')?.focus({preventScroll:true});
}

function bindSortSwipe(){
 const card=document.querySelector('#sort-card');
 if(!card)return;
 let startX=null, dx=0;
 card.addEventListener('pointerdown',event=>{startX=event.clientX;dx=0;card.setPointerCapture(event.pointerId);card.classList.add('dragging');});
 card.addEventListener('pointermove',event=>{
  if(startX===null)return;
  dx=event.clientX-startX;
  card.style.transform='translateX('+dx+'px) rotate('+(dx/22)+'deg)';
  card.dataset.lean=dx>40?'go':dx<-40?'keep':'';
 });
 const end=()=>{
  if(startX===null)return;
  startX=null; card.classList.remove('dragging');
  if(Math.abs(dx)>90){sortChoose(dx>0?'go':'keep');return;}
  card.style.transform=''; card.dataset.lean='';
 };
 card.addEventListener('pointerup',end);
 card.addEventListener('pointercancel',end);
}

document.addEventListener('keydown',event=>{
 if(page!=='sort'||modal.open)return;
 if(event.key==='ArrowRight'){event.preventDefault();sortChoose('go');}
 if(event.key==='ArrowLeft'){event.preventDefault();sortChoose('keep');}
});

function wearToday(id){
 const entry=item(id);
 if(!entry)return;
 const today=dayKey(0);
 if(entry.lastWorn===today){notify(L('Already logged for today.','Bugün için zaten kaydedildi.'));return;}
 entry.wears=wearCount(entry)+1;
 entry.lastWorn=today;
 logActivity('worn');
 if(save())notify(t(entry.name)+' · '+L('worn '+entry.wears+'×',entry.wears+'. kez giyildi'));
 render();
}

function wardrobeDetailExtras(entry){
 return '<p class="wear-line">'+(wearCount(entry)?L('Worn '+wearCount(entry)+'× · ',wearCount(entry)+' kez giyildi · '):'')+lastWornText(entry)+'</p>'+
  '<div class="actions">'+(entry.sell?'':'<button class="button primary" data-wore="'+entry.id+'">'+L('Wore it today','Bugün giydim')+'</button>')+
  '<button class="button" data-let-go="'+entry.id+'">'+(entry.sell?L('Back to wardrobe','Dolaba geri al'):L('Let go','Elden çıkar'))+'</button></div>';
}

function handleWardrobeClick(d){
 if(d.sortStart!==undefined){startSort();return true;}
 if(d.nextPick!==undefined){todayPick+=1;render();return true;}
 if(d.woreLook!==undefined){woreLook(Number(d.woreLook));return true;}
 if(d.sortChoice){sortChoose(d.sortChoice);return true;}
 if(d.sortLetgo!==undefined){filter='sell';closetCategory='';closetQuery='';page='closet';render();return true;}
 if(d.closetCategory!==undefined){closetCategory=closetCategory===d.closetCategory?'':d.closetCategory;render();return true;}
 if(d.wore){if(modal.open)modal.close();wearToday(d.wore);return true;}
 if(d.letGo){
  const entry=item(d.letGo);
  if(!entry)return true;
  entry.sell=!entry.sell; entry.sorted=true;
  if(entry.sell){for(const [key,plan] of Object.entries(state.schedule)){if(plan.ids.includes(entry.id))delete state.schedule[key];}}
  if(save())notify(entry.sell?L('Moved to Let go.','Elden çıkacaklara taşındı.'):L('Back in your wardrobe.','Dolabına geri döndü.'));
  if(modal.open)modal.close();
  render();return true;
 }
 return false;
}

// Daily goal and streak: add a few pieces a day; any day with an added piece or a logged wear keeps the streak alive.
const dailyGoal=3;
function todayActivity(){state.activity=state.activity||{};return state.activity[dayKey(0)]||{added:0,worn:0};}
function logActivity(kind){
 state.activity=state.activity||{};
 const key=dayKey(0);
 const day=state.activity[key]||{added:0,worn:0};
 const before=day.added;
 day[kind]=(day[kind]||0)+1;
 state.activity[key]=day;
 const oldest=dayKey(-60);
 for(const stamp of Object.keys(state.activity)){if(stamp<oldest)delete state.activity[stamp];}
 if(kind==='added'&&before<dailyGoal&&day.added>=dailyGoal)setTimeout(()=>notify(L('Today’s goal done · '+streakDays()+'-day streak','Bugünkü hedef tamam · '+streakDays()+' günlük seri')),400);
}
function streakDays(){
 const activity=state.activity||{};
 const active=offset=>{const day=activity[dayKey(offset)];return Boolean(day&&(day.added||day.worn));};
 let offset=active(0)?0:-1, days=0;
 while(active(offset)){days+=1;offset-=1;}
 return days;
}
function dailyCard(){
 const day=todayActivity();
 const done=Math.min(day.added,dailyGoal);
 const streak=streakDays();
 const met=day.added>=dailyGoal;
 const title=met?L('Today’s goal is done','Bugünkü hedef tamam'):L('Today: add '+dailyGoal+' pieces','Bugünün hedefi: '+dailyGoal+' parça ekle');
 const note=met?L('Come back tomorrow to keep your streak going.','Serin devam etsin diye yarın yine gel.'):L((dailyGoal-done)+' to go. Logging what you wore also keeps your streak.',(dailyGoal-done)+' parça kaldı. Giydiğini işaretlemek de seriyi korur.');
 return '<section class="daily-card" aria-label="'+L('Daily goal','Günlük hedef')+'">'+
  '<div class="daily-streak"><strong>'+streak+'</strong><span>'+L('day streak','günlük seri')+'</span></div>'+
  '<div class="daily-copy"><h2>'+title+'</h2><div class="daily-dots" role="img" aria-label="'+done+' / '+dailyGoal+'">'+
  Array.from({length:dailyGoal},(_,i)=>'<span class="'+(i<done?'on':'')+'"></span>').join('')+'</div><p class="muted">'+note+'</p></div>'+
  (met?'':'<button class="button primary" data-action="add">'+L('Add a piece','Parça ekle')+'</button>')+
  '</section>';
}

function closetHead(){
 const own=state.items.filter(entry=>!entry.sell&&!menIds.has(entry.id)&&!womenIds.has(entry.id)).length;
 const stat=(value,label)=>'<div class="closet-stat"><strong>'+value+'</strong><span>'+label+'</span></div>';
 return '<section class="closet-head"><div class="closet-title"><h1>'+L('My wardrobe','Dolabım')+'</h1>'+editSwitch()+'</div>'+
  '<div class="closet-stats">'+stat(own,L('My pieces','Parçalarım'))+stat(state.favorites.length,L('Saved looks','Kayıtlı kombinler'))+stat(state.boards.length,L('Boards','Panolar'))+'</div></section>';
}

// ===== Home v2: greeting, week strip, bento cards, today's look, categories =====
let todayPick=0;
const photoOf=entry=>entry&&(entry.image||sampleGarmentPhotos[entry.id]);
function weekStrip(){
 const now=new Date(); const dow=(now.getDay()+6)%7;
 const names=L('Mon Tue Wed Thu Fri Sat Sun','Pzt Sal Çar Per Cum Cmt Paz').split(' ');
 let html='';
 for(let i=0;i<7;i++){
  const offset=i-dow; const date=new Date(now); date.setDate(now.getDate()+offset);
  const planned=Boolean(state.schedule&&state.schedule[dayKey(offset)]);
  html+='<button class="wk-day'+(offset===0?' on':'')+(planned?' dot':'')+'" data-page="week" aria-label="'+date.toLocaleDateString(L('en-GB','tr-TR'),{weekday:'long',day:'numeric',month:'long'})+'">'+names[i]+'<b>'+date.getDate()+'</b><i></i></button>';
 }
 return html;
}
function greeting(){const h=new Date().getHours();return h<12?L('Good morning','Günaydın'):h<18?L('Good afternoon','İyi günler'):L('Good evening','İyi akşamlar');}
function homeTop(){
 const kept=keptItems(); const unworn=kept.filter(entry=>!wearCount(entry)).length;
 const day=todayActivity(); const done=Math.min(day.added,dailyGoal); const streak=streakDays();
 const own=state.items.find(entry=>!menIds.has(entry.id)&&!womenIds.has(entry.id)&&entry.image);
 const avatar=own?own.image:'wapwit-icon.png';
 const topPiece=kept.find(entry=>entry.category==='Top'&&photoOf(entry))||kept.find(photoOf);
 const pool=editLooks(); const pick=pool.length?pool[todayPick%pool.length]:null;
 const circ=2*Math.PI*17, arc=circ*done/dailyGoal;
 const month=new Date().toLocaleDateString(L('en-GB','tr-TR'),{month:'long',year:'numeric'});
 const note=day.added>=dailyGoal?L('Today’s goal is done. See you tomorrow.','Bugünkü hedef tamam. Yarın görüşürüz.'):L('Add '+(dailyGoal-done)+' more today to keep your streak.','Bugün '+(dailyGoal-done)+' parça daha ekle, serin devam etsin.');
 const cats=categoryOrder.map(category=>{
  const list=kept.filter(entry=>entry.category===category); if(!list.length)return '';
  const worn=list.filter(entry=>wearCount(entry)).length; const ph=list.find(photoOf);
  return '<button class="h-cat cat-'+category.toLowerCase()+'" data-closet-category="'+category+'" aria-pressed="'+(closetCategory===category)+'"><span class="ph">'+(ph?'<img src="'+escapeHtml(photoOf(ph))+'" alt="" loading="lazy">':'')+'</span><b>'+categoryLabels[category]+'</b><small>'+list.length+' '+L('pieces','parça')+(worn?' · '+worn+' '+L('worn','giyildi'):'')+'</small></button>';
 }).join('');
 return '<section class="h-top"><img class="h-avatar" src="'+escapeHtml(avatar)+'" alt=""><div class="h-hello"><small>'+greeting()+'</small><strong>'+L('Your wardrobe is ready','Dolabın hazır')+'</strong></div></section>'+
  '<div class="h-month"><h2>'+month.charAt(0).toLocaleUpperCase(L('en','tr'))+month.slice(1)+'</h2>'+editSwitch()+'</div><div class="h-week">'+weekStrip()+'</div>'+
  '<section class="h-bento">'+
   '<div class="h-streak"><small>'+L('Streak','Seri')+'</small><div class="h-big">'+streak+'<span>'+L(streak===1?'day':'days','gün')+'</span></div>'+
   '<div class="h-goal"><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="17" fill="none" stroke="rgb(255 255 255/.18)" stroke-width="5"/><circle cx="21" cy="21" r="17" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+arc.toFixed(1)+' '+circ.toFixed(1)+'" transform="rotate(-90 21 21)"/><text x="21" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">'+done+'/'+dailyGoal+'</text></svg><span>'+note+'</span></div>'+
   '<button class="h-pill" data-action="add">＋ '+L('Add a piece','Parça ekle')+'</button></div>'+
   '<button class="h-tile t-butter" data-filter="active">'+(topPiece?'<img src="'+escapeHtml(photoOf(topPiece))+'" alt="">':'')+'<b>'+kept.length+'</b><span>'+L('pieces','parça')+'<em>'+L('in your wardrobe','dolabında')+'</em></span></button>'+
   '<button class="h-tile t-wine" data-sort-start><b>'+unworn+'</b><span>'+L('never worn','hiç giyilmedi')+'<em>'+L('Sort','Ayıkla')+'</em></span><i class="h-arrow">→</i></button>'+
  '</section>'+
  (pick?'<section class="h-today"><img src="'+escapeHtml(pick.entry.photo||pick.entry.image)+'" alt=""><span class="h-tag">'+L('Today’s pick','Bugünün önerisi')+'</span><div class="h-copy"><h3>'+escapeHtml(pick.entry.title)+'</h3>'+(pick.entry.description?'<p>'+escapeHtml(pick.entry.description)+'</p>':'')+'<div class="h-btns"><button class="w" data-wore-look="'+pick.index+'">'+L('I wore this','Bunu giydim')+'</button><button class="g" data-next-pick>'+L('Show another','Başka göster')+'</button></div></div></section>':'')+
  '<div class="h-head"><h2>'+L('Categories','Kategoriler')+'</h2>'+(closetCategory?'<button class="link-button" data-closet-category="">'+L('All','Tümü')+'</button>':'')+'</div><div class="h-cats">'+cats+'</div>';
}
function woreLook(index){
 const entry=looks[index]; if(!entry)return;
 const today=dayKey(0); let count=0;
 for(const id of entry.ids){const piece=item(id); if(piece&&piece.lastWorn!==today){piece.wears=wearCount(piece)+1;piece.lastWorn=today;count++;}}
 if(count)logActivity('worn');
 if(save())notify(count?L(count+' pieces logged as worn today.',count+' parça bugün giyildi olarak kaydedildi.'):L('Already logged for today.','Bugün için zaten kaydedildi.'));
 render();
}
