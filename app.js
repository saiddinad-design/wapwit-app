const app = document.querySelector('#app');
const modal = document.querySelector('#modal');
const content = document.querySelector('#modal-content');
const toast = document.querySelector('#toast');
const stock = [
  {id:'olive',name:'Olive overshirt',category:'Top',place:'Bedroom rail',image:'overshirt.webp'},
  {id:'navy',name:'Navy trousers',category:'Bottom',place:'Top drawer',image:'trousers.webp'},
  {id:'white',name:'White sneakers',category:'Shoes',place:'Entryway',image:'sneakers.webp'},
  {id:'jacket',name:'Training jacket',category:'Top',place:'Bedroom rail'},
  {id:'joggers',name:'Black joggers',category:'Bottom',place:'Middle drawer'},
  {id:'blazer',name:'Charcoal blazer',category:'Top',place:'Bedroom rail'},
  {id:'loafers',name:'Brown loafers',category:'Shoes',place:'Entryway'}
];
const womenStock = [
  {id:'cardigan',name:'Lilac cardigan',category:'Top',place:'Bedroom rail',image:'cardigan.webp'},
  {id:'jeans',name:'Straight-leg jeans',category:'Bottom',place:'Top drawer',image:'jeans.webp'},
  {id:'flats',name:'Black ballet flats',category:'Shoes',place:'Entryway',image:'flats.webp'},
  {id:'w-jacket',name:'Black zip jacket',category:'Top',place:'Bedroom rail'},
  {id:'leggings',name:'Black leggings',category:'Bottom',place:'Middle drawer'},
  {id:'trainers',name:'Cream trainers',category:'Shoes',place:'Entryway'},
  {id:'slip',name:'Burgundy slip dress',category:'Dress',place:'Bedroom rail'},
  {id:'bag',name:'Black shoulder bag',category:'Accessory',place:'Hall cupboard'}
];
const stylePieces = [
  {id:'butter-knit',name:'Butter yellow sweater',category:'Top',edit:'women'},
  {id:'indigo-wide',name:'Wide-leg indigo jeans',category:'Bottom',edit:'women'},
  {id:'red-flats',name:'Red flats',category:'Shoes',edit:'women'},
  {id:'charcoal-jacket',name:'Oversized charcoal blazer',category:'Outerwear',edit:'women'},
  {id:'pleated-skirt',name:'Long pleated skirt',category:'Bottom',edit:'women'},
  {id:'chunky-loafers',name:'Chunky black loafers',category:'Shoes',edit:'women'},
  {id:'olive-bomber',name:'Olive bomber',category:'Outerwear',edit:'women'},
  {id:'cream-midi',name:'Cream midi dress',category:'Dress',edit:'women'},
  {id:'blue-overshirt',name:'Blue denim overshirt',category:'Top',edit:'men'},
  {id:'loose-indigo',name:'Loose indigo jeans',category:'Bottom',edit:'men'},
  {id:'knit-vest',name:'Cable-knit vest over pinstripe',category:'Top',edit:'men'},
  {id:'black-bomber',name:'Black bomber',category:'Outerwear',edit:'men'},
  {id:'cargos',name:'Olive cargo trousers',category:'Bottom',edit:'men'},
  {id:'burgundy-trainers',name:'Burgundy sneakers',category:'Shoes',edit:'men'},
  {id:'long-charcoal',name:'Long charcoal coat',category:'Outerwear',edit:'women'},
  {id:'ivory-knit',name:'Ivory knit',category:'Top',edit:'women'},
  {id:'black-wide',name:'Black wide-leg trousers',category:'Bottom',edit:'women'},
  {id:'oxblood-bag',name:'Oxblood bag',category:'Accessory',edit:'women'},
  {id:'black-boots',name:'Black ankle boots',category:'Shoes',edit:'women'},
  {id:'shearling',name:'Caramel shearling coat',category:'Outerwear',edit:'women'},
  {id:'black-knit',name:'Black turtleneck',category:'Top',edit:'women'},
  {id:'cream-wide',name:'Cream wide-leg trousers',category:'Bottom',edit:'women'},
  {id:'dark-slingbacks',name:'Dark slingbacks',category:'Shoes',edit:'women'},
  {id:'navy-coat',name:'Midnight navy coat',category:'Outerwear',edit:'men'},
  {id:'gray-knit',name:'Grey crewneck knit',category:'Top',edit:'men'},
  {id:'suede-boots',name:'Brown suede boots',category:'Shoes',edit:'men'},
  {id:'gray-blazer',name:'Warm grey blazer',category:'Outerwear',edit:'men'},
  {id:'brown-knit',name:'Dark brown knit',category:'Top',edit:'men'},
  {id:'brown-cord',name:'Wide-leg corduroy trousers',category:'Bottom',edit:'men'},
  {id:'red-scarf',name:'Muted red scarf',category:'Accessory',edit:'men'}
];
const styling = [
  {edit:'women',title:'Butter & Denim',palette:[['Butter yellow','#e8d58a'],['Indigo','#294461'],['Red','#9a282c']],photo:'butter-denim.webp',ids:['butter-knit','indigo-wide','red-flats'],description:'Butter yellow knit, wide-leg denim and red flats.'},
  {edit:'women',title:'Charcoal Tailoring',palette:[['Charcoal','#404044'],['Cream','#eae1ca'],['Black','#1e1d20']],photo:'charcoal-tailoring.webp',ids:['charcoal-jacket','pleated-skirt','chunky-loafers'],description:'Oversized blazer, long pleats and chunky loafers.'},
  {edit:'women',title:'Olive Layers',palette:[['Olive','#62684b'],['Cream','#f1eadb'],['Stone','#b2a799']],photo:'olive-layers.webp',ids:['olive-bomber','cream-midi','trainers'],description:'An olive bomber over a cream midi dress with neutral trainers.'},
  {edit:'men',title:'Double Denim',palette:[['Cobalt','#3d6190'],['Indigo','#253e62'],['White','#f5f0e6']],photo:'double-denim.webp',ids:['blue-overshirt','loose-indigo','white'],description:'Relaxed denim on denim with clean white sneakers.'},
  {edit:'men',title:'Soft Tailoring',palette:[['Oat','#baaa8f'],['Pale blue','#a7bfd3'],['Navy','#28354a']],photo:'soft-tailoring.webp',ids:['knit-vest','navy','loafers'],description:'A cable-knit vest over pinstripe, with wide trousers and loafers.'},
  {edit:'men',title:'Cargo Layers',palette:[['Black','#292829'],['Olive','#656948'],['Burgundy','#752b40']],photo:'cargo-layers.webp',ids:['black-bomber','cargos','burgundy-trainers'],description:'A dark bomber, olive cargos and burgundy sneakers.'},
  {edit:'women',title:'Midnight & Cream',palette:[['Charcoal','#39383d'],['Ivory','#eee4cd'],['Oxblood','#62232c']],photo:'midnight-cream.webp',ids:['long-charcoal','ivory-knit','black-wide','black-boots','oxblood-bag'],description:'A long charcoal coat, ivory knit and one oxblood accent.',source:'https://shopmy.us/shop/collections/9643159',sourceLabel:'Reference · A Hint of Red'},
  {edit:'women',title:'Warm Texture',palette:[['Caramel','#a67246'],['Cream','#e9dec5'],['Black','#1c1b1d']],photo:'warm-texture.webp',ids:['shearling','black-knit','cream-wide','dark-slingbacks'],description:'Caramel shearling, black knit and cream trousers for a soft contrast.',source:'https://shopmy.us/shop/collections/9795964',sourceLabel:'Reference · Winter Dressing'},
  {edit:'men',title:'Navy over Denim',palette:[['Navy','#283247'],['Grey','#898581'],['Suede','#85664d']],photo:'navy-over-denim.webp',ids:['navy-coat','gray-knit','loose-indigo','suede-boots'],description:'A tailored navy coat gives relaxed denim and a grey knit a sharper line.',source:'https://www.instagram.com/thecuratededit.studio/p/DgUU5OkiGIu/',sourceLabel:'Reference · The Edit for Him'},
  {edit:'men',title:'Corduroy Accent',palette:[['Warm grey','#7e7870'],['Chocolate','#4c3428'],['Muted red','#922c39']],photo:'corduroy-accent.webp',ids:['gray-blazer','brown-knit','brown-cord','loafers','red-scarf'],description:'Warm grey tailoring and brown corduroy lifted by a muted red scarf.',source:'https://shopmy.us/shop/collections/8951774',sourceLabel:'Reference · Corduroy'}
];
const seasonNames={spring:'Spring',summer:'Summer',autumn:'Autumn',winter:'Winter'};
const seasonReferences={
 spring:'https://shopmy.us/shop/collections/8479330',
 summer:'https://shopmy.us/shop/collections/5935604',
 autumn:'https://shopmy.us/shop/collections/8951774',
 winter:'https://shopmy.us/shop/collections/9795964'
};
const seasonalPieces=new Map();
const seasonalLooks=Object.entries(seasonalCatalog).flatMap(([season,entries])=>
 entries.map(([title,...pieces],index)=>{
  const key='collection-'+season+'-'+(index+1);
  return {
   edit:index<6?'women':'men',season,title,photo:key+'.webp',
   description:pieces.map(piece=>piece.split(': ')[1]).join(' · '),
   ids:pieces.map((piece,i)=>{
    const [category,name]=piece.split(': ');
    const id=key+'-'+i;
    seasonalPieces.set(id,{id,category,name,reference:true});
    return id;
   })
  };
 })
);
const looks = [
  {title:'Olive & Navy',photo:'everyday.webp',ids:['olive','navy','white']},
  {title:'Off-duty Layers',photo:'gym.webp',ids:['jacket','joggers','white']},
  {title:'After Hours',photo:'dinner.webp',ids:['blazer','navy','loafers']},
  {title:'Lilac on the go',photo:'women-everyday.webp',ids:['cardigan','jeans','flats']},
  {title:'Studio to street',photo:'women-gym.webp',ids:['w-jacket','leggings','trainers']},
  {title:'Dinner downtown',photo:'women-dinner.webp',ids:['slip','flats','bag']},
  ...styling
];
const edits = [
  {look:3,title:'Soft Layers',description:'A cropped knit, relaxed denim and a flat shoe. A street-style formula you can rebuild with your own pieces.',source:'https://www.instagram.com/p/DeZwfFtI2DV/',sourceLabel:'Nişantaşı Reel'},
  {look:5,title:'After Dark',description:'Build around one deep burgundy piece and let the black accessories frame it.',source:'https://www.instagram.com/p/Ddg1wftsSSF/',sourceLabel:'Istanbul After Dark Reel'},
  {look:4,title:'Studio to Street',description:'A short zip layer, a clean black base and light trainers for a day on the move.',source:'https://www.instagram.com/p/DcrH25KMnLV/',sourceLabel:'Istanbul Street Style Reel'},
  {look:0,title:'City Layers',description:'An olive overshirt, loose trousers and clean sneakers. A simple formula for an everyday look.',source:'https://www.instagram.com/p/DayMQTmsArG/',sourceLabel:'Istanbul Street Style Reel'},
  {look:2,title:'Late Plans',description:'A relaxed blazer over a light tee, finished with dark trousers and loafers.',source:'https://www.instagram.com/p/Ddg1wftsSSF/',sourceLabel:'Istanbul After Dark Reel'},
  {look:1,title:'Track Layers',description:'A dark zip jacket and tapered bottoms with a lighter shoe.',source:'https://www.instagram.com/p/DcrH25KMnLV/',sourceLabel:'Istanbul Street Style Reel'}
];
function stylingPalette(palette){
 return '<ul class="style-palette" aria-label="Outfit colors">'+palette.map(([label,color])=>'<li><span style="--swatch:'+color+'"></span>'+label+'</li>').join('')+'</ul>';
}
const newEdits=[...styling].map((style,index)=>({...style,look:index+6}));
const defaults = {items:[...stock,...womenStock,...stylePieces],favorites:[],schedule:{},boards:[],canvas:null,stylingSource:'sample',started:false,photo:'',edit:'women',catalogVersion:4};
let state;
try {
 const saved=JSON.parse(localStorage.getItem('wearcue'));
 state={...defaults,...saved};
 if(saved?.items && saved.catalogVersion!==defaults.catalogVersion){
  const additions=[...(!saved.catalogVersion?womenStock:[]),...stylePieces];
  state.items=[...saved.items,...additions.filter(entry=>!saved.items.some(existing=>existing.id===entry.id))];
  state.catalogVersion=defaults.catalogVersion;
 }
} catch {state=defaults;}
state.favorites=(state.favorites||[]).filter(index=>Number.isInteger(index)&&index>=0&&index<looks.length);
let page='feed', lookIndex=state.edit==='men'?0:3, occasion='Everyday', customIds=null, filter='active', closetCategory='', closetQuery='', toastTimer;
const menIds=new Set([...stock,...stylePieces.filter(entry=>entry.edit==='men')].map(entry=>entry.id));
const womenIds=new Set([...womenStock,...stylePieces.filter(entry=>entry.edit==='women')].map(entry=>entry.id));
const occasionLooks={
 Everyday:['Olive & Navy','Lilac on the go'],
 Work:['Soft Tailoring','Charcoal Tailoring'],
 Gym:['Off-duty Layers','Studio to street'],
 Dinner:['After Hours','Dinner downtown'],
 Event:['Corduroy Accent','Midnight & Cream']
};
const sectionStart=()=>state.edit==='men'?0:3;
function selectOccasion(kind,label=kind){
 const title=occasionLooks[kind][state.edit==='men'?0:1];
 applyLook(looks.findIndex(entry=>entry.title===title),label);
}
function occasionForPlan(plan){
 if(/event|wedding|party|gala|ceremony|davet|düğün|mezuniyet/i.test(plan))return 'Event';
 if(/gym|sport|run|workout|spor/i.test(plan))return 'Gym';
 if(/dinner|date|yemek|buluşma/i.test(plan))return 'Dinner';
 if(/work|office|meeting|iş|ofis|toplantı/i.test(plan))return 'Work';
 return 'Everyday';
}
const look=()=>looks[lookIndex];
const editFor=index=>looks[index].edit??(index<3?'men':'women');
const editLooks=()=>looks.map((entry,index)=>({entry,index})).filter(({index})=>editFor(index)===state.edit);
const inEdit=entry=>!(state.edit==='men'?womenIds:menIds).has(entry.id);
function editSwitch(){return '<div class="edit-switch" aria-label="Sample wardrobe"><button data-edit="women" aria-pressed="'+(state.edit==='women')+'">Women</button><button data-edit="men" aria-pressed="'+(state.edit==='men')+'">Men</button></div>';}
const currentIds=()=>customIds ?? look().ids;
let closetMatch=false;
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const item=id=>state.items.find(entry=>entry.id===id)??seasonalPieces.get(id);
const dateFor=offset=>{const [year,month,day]=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date()).split('-').map(Number);return new Date(Date.UTC(year,month-1,day+offset,12));};
const formatDate=(offset,options)=>dateFor(offset).toLocaleDateString(wapwitLang==='tr'?'tr-TR':'en-GB',{...options,timeZone:'Europe/Istanbul'});
const dayKey=offset=>dateFor(offset).toISOString().slice(0,10);
const events={'2026-12-06':{name:'Dinner',occasion:'Dinner'}};
function weekRow(offset){
 const key=dayKey(offset);
 const planned=state.schedule[key];
 const event=events[key];
 const pics=(planned?.ids||[]).map(item).filter(Boolean).slice(0,3).map(entry=>{const src=entry.image||sampleGarmentPhotos[entry.id];return src?'<img src="'+escapeHtml(src)+'" alt="" loading="lazy">':'';}).join('');
 return '<li class="wk-day'+(planned?' is-planned':'')+'"><button type="button" data-day="'+offset+'" aria-label="'+escapeHtml(formatDate(offset,{weekday:'long',day:'numeric',month:'long'}))+'">'+
 '<span class="wk-head"><span class="wk-name">'+formatDate(offset,{weekday:'short'})+'</span><span class="wk-num">'+formatDate(offset,{day:'numeric'})+'</span><span class="wk-mon">'+formatDate(offset,{month:'short'})+'</span></span>'+
 (event?'<span class="wk-event">'+escapeHtml(event.name)+'</span>':'')+
 (planned?'<span class="wk-pics">'+pics+'</span><span class="wk-title">'+escapeHtml(planned.title)+'</span><span class="wk-cta">'+L('Change','Değiştir')+'</span>'
 :'<span class="wk-empty" aria-hidden="true">+</span><span class="wk-cta">'+L('Pick an outfit','Kombin seç')+'</span>')+
 '</button></li>';
}
const currentSeason=['winter','spring','summer','autumn'][Math.floor((dateFor(0).getUTCMonth()+1)%12/3)];
let seasonFilter=currentSeason;
function seasonSwitch(){
 const options={...seasonNames,all:'All seasons'};
 return '<div class="chips seasons" aria-label="Filter by season">'+Object.entries(options).map(([id,label])=>'<button class="chip" data-season="'+id+'" aria-pressed="'+(id===seasonFilter)+'">'+label+'</button>').join('')+'</div>';
}
function notify(message){clearTimeout(toastTimer);toast.textContent=message;toastTimer=setTimeout(()=>toast.textContent='',3500);}
function save(){try{localStorage.setItem('wearcue',JSON.stringify(state));return true;}catch{notify('Browser storage is full. Changes last for this session.');return false;}}
function weeklySummary(){
 const kept=keptItems();if(!kept.length)return '';
 const daysAgo=entry=>{if(!entry.lastWorn)return Infinity;const [y,m,d]=entry.lastWorn.split('-').map(Number);return Math.round((dateFor(0)-Date.UTC(y,m-1,d,12))/86400000);};
 const week=kept.filter(e=>daysAgo(e)<7).length, idle=kept.filter(e=>daysAgo(e)>=60).length;
 return '<section class="week-summary"><small>'+L('This week','Bu hafta')+'</small><p><b>'+L(week+' pieces worn',week+' parça giydin')+'</b> · '+L(idle+' pieces unworn for 60+ days',idle+' parça 60 gündür dolapta')+'</p>'+(idle?'<button class="button" data-page="closet">'+L('Sort them out','Ayıkla')+'</button>':'')+'</section>';
}
function openDialog(html){
 modal.classList.remove('fitting-room','quick-sheet');
 content.innerHTML=html;
 if(!modal.open)modal.showModal();
}
function image(entry){
 const src=entry.image||sampleGarmentPhotos[entry.id];
 return src?'<img src="'+escapeHtml(src)+'" alt="" loading="lazy">':'<div class="placeholder piece-placeholder" aria-hidden="true">'+escapeHtml(entry.category)+'</div>';
}
function getPieces(){return currentIds().map(item).filter(entry=>entry&&!entry.sell);}
function tile(entry){return '<article class="tile">'+image(entry)+'<div><strong>'+escapeHtml(entry.name)+'</strong><br><span class="muted">'+escapeHtml(entry.place||entry.category)+'</span></div><button class="button" data-item="'+entry.id+'">Details</button></article>';}
function seasonBoard(){
 if(!editorialBoards.has(seasonFilter))return '';
 return '<figure class="season-board"><img src="board-'+seasonFilter+'.webp" alt="'+seasonNames[seasonFilter]+' womenswear and menswear mood board"><figcaption><a href="'+seasonReferences[seasonFilter]+'" target="_blank" rel="noopener noreferrer">Collection reference</a></figcaption></figure>';
}
function outfitVisual(entry,lazy=false){
 if(entry.season&&!seasonalPhotos.has(entry.photo)){
  const tags=entry.ids.map(id=>'<li>'+escapeHtml(item(id).name)+'</li>').join('');
  return '<div class="outfit-formula '+entry.season+'"><p>'+seasonNames[entry.season]+' outfit</p><strong>'+escapeHtml(entry.title)+'</strong><ul>'+tags+'</ul></div>';
 }
 const loading=lazy?' loading="lazy"':'';
 return '<img src="'+entry.photo+'"'+loading+' alt="Sample outfit for '+entry.title+'">';
}
function render(){
 updateAppNavigation();
 if(page==='street')page='feed';
 if(page==='feed'){renderFeed();return;}
 if(page==='setup'||(page==='welcome'&&!state.setupDone)){renderSetup();return;}
 if(page==='welcome'||page==='styling'){renderStylingPage();return;}
 document.querySelectorAll('nav button').forEach(button=>{if(button.dataset.page===page)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
 if(page==='street'){
  const cards=[...newEdits.slice(6,10),...newEdits.slice(10),...newEdits.slice(0,6),...edits].filter(edit=>{
   const season=edit.season??(edit.look>=12?'winter':null);
   return editFor(edit.look)===state.edit&&(seasonFilter==='all'||seasonFilter===season);
  });
  app.innerHTML='<div class="intro"><div><h1>Istanbul Street Edit</h1><p>Find a look you like and try it with pieces from your wardrobe.</p></div>'+editSwitch()+'</div>'+seasonSwitch()+seasonBoard()+'<div class="street-grid">'+cards.map(edit=>'<article class="street-card'+(edit.edit?' styling-card':'')+'">'+outfitVisual(looks[edit.look],true)+'<div><h2>'+edit.title+'</h2><p>'+edit.description+'</p>'+(edit.palette?stylingPalette(edit.palette):'')+'<button class="button primary" data-match="'+edit.look+'">Use my clothes</button><button class="button" data-styling-pin="'+edit.look+'">Save inspiration</button>'+(edit.source?'<a href="'+edit.source+'" target="_blank" rel="noopener noreferrer">'+edit.sourceLabel+'</a>':'')+'</div></article>').join('')+'</div><div class="trend-sources"><strong>Trend references</strong> <a href="https://shopmy.us/shop/thecuratededit.studio?Section_id=477203&amp;tab=collections" target="_blank" rel="noopener noreferrer">The Curated Edit on ShopMy</a> <a href="index.html#shop">Shop the Look on the WAPWIT website</a> <a href="https://www.zara.com/tr/tr/kadin-yuksek-bel-genis-paca-kot-pantolon-l17970.html" target="_blank" rel="noopener noreferrer">Zara wide-leg denim</a> <a href="https://www.zara.com/tr/tr/kadin-bordo-ceket-l18780.html" target="_blank" rel="noopener noreferrer">Zara burgundy layers</a> <a href="https://www.bershka.com/tr/suni-deri-bomber-ceket-c0p230420864.html" target="_blank" rel="noopener noreferrer">Bershka bomber</a></div>';return;
 }
 if(page==='closet'){renderCloset();return;}
 if(page==='stats'){renderStats();return;}
 if(page==='challenge'){renderChallenge();return;}
 if(page==='sort'){renderSort();return;}
 if(page==='week'){
  const days=Array.from({length:7},(_,i)=>i+1),plannedCount=days.filter(i=>state.schedule[dayKey(i)]).length;
  app.innerHTML='<div class="wk-top"><h1>Your week</h1><p class="wk-lead">'+L('Pick an outfit for each day. In the morning, just get dressed.','Her güne bir kombin seç. Sabah düşünmeden giyin.')+'</p></div>'+
  '<div class="wk-progress"><b>'+plannedCount+'/7</b><span>'+L('days planned','gün planlandı')+'</span><span class="wk-bars" aria-hidden="true">'+days.map(i=>'<i'+(state.schedule[dayKey(i)]?' class="on"':'')+'></i>').join('')+'</span></div>'+
  '<ol class="wk-grid">'+days.map(weekRow).join('')+'</ol>'+
  weeklySummary()+
  '<div class="week-shortcuts"><button class="button primary" data-page="looks">What to wear tomorrow</button><button class="button" data-page="saved">Saved outfits</button></div>';return;
 }
 if(page==='saved'){
  app.innerHTML='<div class="section-head"><h1>Saved outfits</h1></div><div class="grid">'+state.favorites.map(index=>'<article class="tile">'+outfitVisual(looks[index],true)+'<div><strong>'+looks[index].title+'</strong></div><button class="button" data-look="'+index+'">View outfit</button></article>').join('')+'</div>'+(!state.favorites.length?'<p class="muted">Save a look with the star and it’ll be here when you need it.</p>':'');return;
 }
 const pieces=getPieces();
 const favorite=state.favorites.includes(lookIndex);
 const tomorrow=events[dayKey(1)];
 const picked=state.schedule[dayKey(1)]?.ids.join()===pieces.map(entry=>entry.id).join();
 app.innerHTML='<div class="intro outfit-intro"><div><time class="outfit-date" datetime="'+dayKey(1)+'">'+formatDate(1,{weekday:'long',day:'numeric',month:'long'})+'</time><h1>What to wear tomorrow</h1></div>'+editSwitch()+'</div>'+
 (tomorrow?'<div class="upcoming"><div><strong>'+tomorrow.name+'</strong><span>Tomorrow</span></div><button class="button" data-occasion="'+tomorrow.occasion+'">See dinner outfit</button></div>':'')+
 '<section class="hero outfit-layout"><div class="portrait'+(look().edit?' styling-portrait':'')+'">'+outfitVisual(look())+'</div>'+
 '<div class="panel"><div class="panel-head"><div><h2>'+look().title+'</h2>'+(closetMatch?'<p>Your pieces are listed below. The photo shows the original look.</p>':'')+'</div><button class="star" data-action="star" aria-label="Save outfit" aria-pressed="'+favorite+'">'+(favorite?'★':'☆')+'</button></div>'+
 '<ul class="outfit-pieces">'+pieces.map(entry=>'<li><button class="outfit-piece" data-item="'+entry.id+'">'+image(entry)+'<span><strong>'+escapeHtml(entry.name)+'</strong><small>'+escapeHtml(entry.place||entry.category)+'</small></span></button></li>').join('')+'</ul>'+
 (pieces.length===0?'<p class="muted">Add a piece to your wardrobe to build this look.</p>':'')+
 '<div class="actions"><button class="button primary" data-action="wear" '+(!pieces.length?'disabled':'')+'>'+(picked?'Saved for tomorrow':'Wear this tomorrow')+'</button><button class="button" data-action="shuffle">See another look</button></div></div></section>'+
 '<section class="occasion outfit-occasion"><div><h2>What’s the plan?</h2><div class="chips">'+Object.keys(occasionLooks).map(name=>'<button class="chip" data-occasion="'+name+'" aria-pressed="'+(occasion===name)+'">'+name+'</button>').join('')+'</div></div><form id="occasion-form"><input name="plan" placeholder="e.g. Dinner with friends" aria-label="Describe your plan" required><button class="button" type="submit">Find an outfit</button></form></section>';
}
function applyLook(index,label){closetMatch=false;lookIndex=index;state.edit=editFor(index);occasion=label;customIds=null;page='looks';render();}
function setPlan(offset){state.schedule[dayKey(offset)]={title:look().title,ids:getPieces().map(entry=>entry.id)};if(save())notify(offset===1?'Saved for tomorrow.':'Added to your week.');render();}
let fittingIndex;
function profile(view=state.photo?'photo':'sample'){
 const sampleIndex=fittingIndex??lookIndex;
 const preview=looks[sampleIndex];
 const showingPhoto=view==='photo'&&Boolean(state.photo);
 const roomTitle=showingPhoto?'Your reference photo':preview.title;
 const samples=looks.slice(sectionStart(),sectionStart()+3);
 openDialog('<div class="fitting-heading"><h2 id="fitting-title">'+escapeHtml(roomTitle)+'</h2>'+
 '<div class="fitting-tabs"><button class="button" data-fitting="sample" aria-pressed="'+!showingPhoto+'">Sample look</button><button class="button" data-fitting="photo" aria-pressed="'+showingPhoto+'"'+(!state.photo?' disabled':'')+'>My photo</button></div></div>'+
 '<div class="fitting-stage">'+(showingPhoto?'<img src="'+state.photo+'" alt="Your reference photo">':outfitVisual(preview))+'</div>'+
 '<div class="fitting-controls">'+(showingPhoto?'<p class="muted">Your photo is saved on this device. This preview shows outfits on sample models.</p>':'<div class="fitting-samples" aria-label="Sample looks">'+samples.map((sample,index)=>'<button data-fitting-look="'+(sectionStart()+index)+'" aria-pressed="'+(showingPhoto?'false':sampleIndex===sectionStart()+index)+'"><img src="'+sample.photo+'" alt=""><span>'+sample.title+'</span></button>').join('')+'</div>')+
 '<label class="fitting-upload">'+(state.photo?'Replace full-body photo':'Upload a full-body photo')+'<input id="reference" type="file" accept="image/*"></label>'+
 (state.photo?'<button class="button" data-action="remove-photo">Remove photo</button>':'')+'</div>');
 modal.classList.add('fitting-room');
}
function details(entry){
 if(entry.reference){
  openDialog('<h2>'+escapeHtml(entry.name)+'</h2><p>Sample piece · '+escapeHtml(entry.category)+'</p>');
  return;
 }
 const alternatives=state.items.filter(other=>!other.sell&&inEdit(other)&&other.id!==entry.id&&other.category===entry.category);
 openDialog('<h2>'+escapeHtml(entry.name)+'</h2>'+image(entry)+'<label>Where is it?<input id="location" maxlength="60" value="'+escapeHtml(entry.place)+'"></label><button class="button" data-location="'+entry.id+'">Save location</button>'+wardrobeDetailExtras(entry)+
 (page==='looks'&&alternatives.length?'<label>Swap this piece<select id="replacement">'+alternatives.map(other=>'<option value="'+other.id+'">'+escapeHtml(other.name)+'</option>').join('')+'</select></label><button class="button primary" data-swap="'+entry.id+'">Swap piece</button>':''));
}
function addItem(){openDialog('<h2>Add a piece</h2><form id="add-form" class="add-form"><label class="add-photo"><span class="add-photo-box"><img class="add-photo-prev" alt="" hidden><span class="add-photo-plus" aria-hidden="true">+</span><span class="add-photo-text">'+L('Add a photo','Fotoğraf ekle')+'</span><small>'+L('Take one or pick from your gallery','Çek ya da galeriden seç')+'</small></span><input name="photo" type="file" accept="image/*" required></label><label>Name<input name="name" maxlength="60" required></label><label>Category<select name="category"><option value="Top">Top</option><option value="Outerwear">Outerwear</option><option value="Bottom">Bottom</option><option value="Shoes">Shoes</option><option value="Accessory">Accessory</option><option value="Dress">Dress</option></select></label><label>Location (optional)<input name="location" maxlength="60"></label>'+colorPriceFields()+'<button class="button primary">Add to wardrobe</button></form>');}
document.addEventListener('change',event=>{const input=event.target;if(!input.matches?.('.add-photo input[type=file]'))return;const file=input.files?.[0];const box=input.closest('.add-photo');const prev=box.querySelector('.add-photo-prev');if(file&&file.type.startsWith('image/')){const url=URL.createObjectURL(file);prev.src=url;prev.hidden=false;box.classList.add('has-photo');}else{prev.hidden=true;box.classList.remove('has-photo');}});
function readImage(file){return new Promise((resolve,reject)=>{if(!file?.type.startsWith('image/')){reject();return;}const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{const ratio=Math.min(1,900/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.82));};img.src=reader.result;};reader.readAsDataURL(file);});}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return;
 const d=button.dataset;
 if(d.edit){const previousPage=page;applyLook(d.edit==='men'?0:3,'Everyday');page=previousPage;save();render();return;}
 if(d.match!==undefined){
  const index=Number(d.match);
  const uploads=state.items.filter(entry=>!entry.sell&&!menIds.has(entry.id)&&!womenIds.has(entry.id));
  const slots=looks[index].ids.map(id=>item(id)?.category).filter(Boolean);
  const matches=[];
  for(const category of slots){
   const match=uploads.find(entry=>entry.category===category&&!matches.includes(entry));
   if(match)matches.push(match);
  }
  if(!matches.length){
   openDialog('<h2>Add a piece you own</h2><p>Upload a photo of a piece you’d wear with this look.</p><button class="button primary" data-action="add">Add a piece</button><button class="button" data-look="'+index+'">View sample outfit</button>');
   return;
  }
  applyLook(index,[...newEdits,...edits].find(edit=>edit.look===index)?.title??looks[index].title);
  closetMatch=true;
  customIds=matches.map(entry=>entry.id);
  render();
  const missing=[...new Set(slots.filter(category=>!matches.some(entry=>entry.category===category)))];
  if(missing.length)openDialog('<h2>'+L('Missing piece','Eksik parça')+'</h2><p>'+L('Your wardrobe has no match yet for: ','Dolabında henüz şunun karşılığı yok: ')+missing.map(c=>escapeHtml(categoryLabels[c])).join(', ')+'.</p><p class="muted">'+L('See similar pieces from brands on the site. You buy on the brand’s own site.','Markaların benzer parçalarına sitede bak. Satın alma markanın kendi sitesinde.')+'</p><a class="button primary" href="index.html#shop">'+L('See similar pieces','Benzer parçalara bak')+'</a>');
  return;
 }
 if(d.season){seasonFilter=d.season;render();return;}
 if(handleExtraClick(d))return;
 if(handleFeedClick(d))return;
 if(handleStylingClick(d))return;
 if(handleWardrobeClick(d))return;
 if(d.page){page=d.page;render();window.scrollTo({top:0});return;}
 if(button.id==='profile'||d.action==='try'){fittingIndex=lookIndex;profile();return;}
 if(d.fitting){profile(d.fitting);modal.querySelector('[data-fitting="'+d.fitting+'"]')?.focus();return;}
 if(d.fittingLook!==undefined){
  fittingIndex=Number(d.fittingLook);
  profile('sample');
  modal.querySelector('[data-fitting-look="'+d.fittingLook+'"]')?.focus();
  return;
 }
 if(d.filter){filter=d.filter;closetQuery='';closetCategory='';render();return;}
 if(d.item){details(item(d.item));return;}
 if(d.look!==undefined){if(modal.open)modal.close();applyLook(Number(d.look),'Saved outfit');return;}
 if(d.occasion){selectOccasion(d.occasion);return;}
 if(d.day){const offset=Number(d.day);openDialog('<h2>'+formatDate(offset,{weekday:'long',day:'numeric',month:'short'})+'</h2>'+(events[dayKey(offset)]?'<p>'+events[dayKey(offset)].name+'</p>':'')+'<div class="chips">'+editLooks().filter(({entry})=>!entry.season||entry.season===currentSeason).map(({entry,index})=>'<button class="button" data-plan="'+offset+'-'+index+'">'+entry.title+'</button>').join('')+'</div>');return;}
 if(d.plan){const [offset,index]=d.plan.split('-').map(Number);lookIndex=index;customIds=null;if(!getPieces().length){notify('There are no available pieces for this look.');return;}setPlan(offset);modal.close();return;}
 if(d.location){item(d.location).place=document.querySelector('#location').value.trim();if(save())notify('Location saved.');render();modal.close();return;}
 if(d.sell){const entry=item(d.sell);entry.sell=!entry.sell;if(entry.sell){for(const [key,plan] of Object.entries(state.schedule)){if(plan.ids.includes(entry.id))delete state.schedule[key];}}save();render();details(entry);return;}
 if(d.swap){const replacement=document.querySelector('#replacement').value;customIds=currentIds().map(id=>id===d.swap?replacement:id);render();modal.close();notify('Piece swapped. The model shows the original sample look.');return;}
 switch(d.action){
 case 'add':addItem();break;
 case 'star':state.favorites=state.favorites.includes(lookIndex)?state.favorites.filter(index=>index!==lookIndex):[...state.favorites,lookIndex];save();render();break;
 case 'shuffle': {
   const options=editLooks().filter(({entry})=>!entry.season||entry.season===currentSeason);
   const current=options.findIndex(({index})=>index===lookIndex);
   applyLook(options[(current+1)%options.length].index,'Another option');break;
 }
 case 'wear':setPlan(1);break;
 case 'remove-photo':state.photo='';save();profile();break;
 }
});
document.addEventListener('change',async event=>{if(event.target.id!=='reference')return;try{state.photo=await readImage(event.target.files[0]);save();profile();}catch{notify('Choose a supported image file.');}});
document.addEventListener('submit',async event=>{
 if(handleStylingSubmit(event))return;
 if(handleExtraSubmit(event))return;
 if(event.target.id==='closet-search'){event.preventDefault();const data=new FormData(event.target);closetQuery=data.get('query').trim();closetCategory=data.get('category');render();return;}
 if(event.target.id==='occasion-form'){event.preventDefault();const plan=new FormData(event.target).get('plan').trim();if(!plan)return;selectOccasion(occasionForPlan(plan),plan);}
 if(event.target.id==='add-form'){event.preventDefault();const data=new FormData(event.target);const name=data.get('name').trim();if(!name)return;const submit=event.target.querySelector('button');submit.disabled=true;try{const photo=await readImage(data.get('photo'));state.items.push({id:crypto.randomUUID(),name,image:photo,category:data.get('category'),place:data.get('location').trim(),added:dayKey(0),...(data.get('color')?{color:data.get('color')}:{}),...(Number(data.get('price'))>0?{price:Number(data.get('price'))}:{})});logActivity('added');save();filter='active';render();modal.close();}catch{notify('Could not read the photo.');submit.disabled=false;}}
});
wardrobeSource=state.stylingSource;
if(location.hash==='#feed')page='feed';
else if(location.hash==='#women'||location.hash==='#men'){page='feed';feedFilter=location.hash.slice(1);}
else if(location.hash==='#street')page='street';
else if(location.hash==='#styling')page='styling';
else if(location.hash==='#week')page='week';
else if(location.hash==='#closet')page='closet';
else if(!state.started)page='welcome';
render();
// In the home-screen app, open the website in Safari so it never bounces back into the app.
(function(){
 var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
 var link=document.querySelector('.site-link');
 if(!link)return;
 link.href='https://wapwit.com/?site=1';
 if(standalone){link.target='_blank';link.rel='noopener';}
})();
