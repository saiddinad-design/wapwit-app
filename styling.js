const stylingTabs={dress:'Dress me',mix:'Mix pieces',canvas:'Outfit canvas'};
const mixCategories=['Outerwear','Top','Bottom','Dress','Shoes','Accessory'];
let stylingTab='dress';
let wardrobeSource='sample';
let weatherChoice='Any weather';
let forecastNote='';
let pendingBoardLook=null;

function stylingPool(){
 return state.items.filter(entry=>!entry.sell&&(entry.image||sampleGarmentPhotos[entry.id])&&(wardrobeSource==='mine'
  ? !menIds.has(entry.id)&&!womenIds.has(entry.id)
  : (state.edit==='women'?womenIds:menIds).has(entry.id)));
}
function styledPieces(){
 return (state.canvas??[]).map(item).filter(entry=>entry&&!entry.sell&&stylingPool().some(piece=>piece.id===entry.id));
}
function chooseMix(){
 const pool=stylingPool();
 const picked=[];
 for(const category of mixCategories){
  if(category==='Outerwear'&&weatherChoice==='Warm')continue;
  if(category==='Dress'&&picked.some(entry=>entry.category==='Top'&&picked.some(piece=>piece.category==='Bottom')))continue;
  const choices=pool.filter(entry=>entry.category===category);
  if(!choices.length)continue;
  const rainShoes=category==='Shoes'&&weatherChoice==='Rainy'
   ? choices.filter(entry=>/boot|trainer|sneaker/i.test(entry.name))
   : [];
  const options=rainShoes.length?rainShoes:choices;
  picked.push(options[Math.floor(Math.random()*options.length)]);
 }
 state.canvas=picked.map(entry=>entry.id);
}
function stylingHeading(){
 return '<div class="styling-heading"><div><h1>Styling room</h1><p>Put a look together, then make it yours.</p></div>'+editSwitch()+'</div>'+
 '<div class="styling-tabs" aria-label="Styling view">'+Object.entries(stylingTabs).map(([key,title])=>'<button data-styling-tab="'+key+'" aria-pressed="'+(key===stylingTab)+'">'+title+'</button>').join('')+'</div>';
}
function stylingPiece(entry){
 return '<div class="styling-piece">'+image(entry)+'<span>'+escapeHtml(entry.name)+'</span></div>';
}
function renderStylingPage(){
 document.querySelectorAll('nav button').forEach(button=>{
  if(button.dataset.page===page)button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 });
 if(page==='welcome'){
  app.innerHTML='<section class="onboarding"><div class="onboarding-copy"><h1>Make more of your wardrobe.</h1><p>Start with a sample look or add a piece you wear all the time.</p><div class="actions"><button class="button primary" data-styling-start="sample">Explore a sample wardrobe</button><button class="button" data-styling-start="mine">Add my clothes</button><button class="button" data-page="feed">Explore looks</button></div></div><div class="onboarding-photos" aria-hidden="true"><img src="midnight-cream.webp" alt=""><img src="cardigan.webp" alt=""><img src="soft-tailoring.webp" alt=""></div></section>';
  return;
 }
 if(stylingTab==='dress'){renderDressMe(stylingHeading());return;}
 const selected=styledPieces();
 const pool=stylingPool();
 if(stylingTab==='boards')stylingTab='mix';
 if(false){
  app.innerHTML=stylingHeading()+'<div class="board-bar"><h2>Your moodboards</h2><button class="button primary" data-board-create>New board</button></div>'+
  (!state.boards.length?'<p class="muted">Create a board, then save a look from the outfit canvas.</p>':'<div class="board-grid">'+state.boards.map(board=>{
   const tiles=board.looks.map(outfit=>outfit.lookIndex!=null&&looks[outfit.lookIndex]
    ? '<figure class="board-inspiration">'+outfitVisual(looks[outfit.lookIndex],true)+'<figcaption>'+escapeHtml(looks[outfit.lookIndex].title)+'</figcaption></figure>'
    : '<div class="board-look">'+outfit.ids.map(item).filter(Boolean).map(stylingPiece).join('')+'</div>').join('');
   return '<article><h3>'+escapeHtml(board.name)+'</h3>'+(tiles||'<p class="muted">No looks saved yet.</p>')+'</article>';
  }).join('')+'</div>')+'<p><a href="studio/index.html#battle">See Fit Battle on the WAPWIT website</a></p>';
  return;
 }
 const controls='<div class="styling-controls"><div class="edit-switch" aria-label="Wardrobe source"><button data-styling-source="sample" aria-pressed="'+(wardrobeSource==='sample')+'">Sample wardrobe</button><button data-styling-source="mine" aria-pressed="'+(wardrobeSource==='mine')+'">My wardrobe</button></div><button class="button" data-styling-upload>Add a piece</button></div>';
 if(stylingTab==='canvas'){
  app.innerHTML=stylingHeading()+controls+'<div class="outfit-board">'+(selected.length?selected.map((entry,i)=>'<div>'+stylingPiece(entry)+'<div class="canvas-actions"><button class="button" data-canvas-move="'+i+':-1" '+(i===0?'disabled':'')+' aria-label="Move '+escapeHtml(entry.name)+' earlier">Earlier</button><button class="button" data-canvas-move="'+i+':1" '+(i===selected.length-1?'disabled':'')+' aria-label="Move '+escapeHtml(entry.name)+' later">Later</button><button class="button" data-canvas-remove="'+entry.id+'" aria-label="Remove '+escapeHtml(entry.name)+'">Remove</button></div></div>').join(''):'<p class="muted">Pick pieces in Mix pieces to start your canvas.</p>')+'</div>'+
  '<div class="actions styling-actions"><button class="button primary" data-canvas-plan '+(!selected.length?'disabled':'')+'>Plan for tomorrow</button></div>';
  return;
 }
 app.innerHTML=stylingHeading()+controls+'<div class="weather-controls"><button class="button primary" data-styling-remix '+(!pool.length?'disabled':'')+'>Mix it up</button></div>'+
 (!pool.length?'<p class="muted">Add a photo to start styling your own clothes.</p>':mixCategories.map(category=>{
  const row=pool.filter(entry=>entry.category===category)
   .sort((first,second)=>Number(Boolean(second.image||sampleGarmentPhotos[second.id]))-Number(Boolean(first.image||sampleGarmentPhotos[first.id])));
  return row.length?'<section class="styling-rail"><h2>'+category+'</h2><div class="styling-scroll">'+row.map(entry=>'<button class="mix-option" data-mix-piece="'+entry.id+'" aria-pressed="'+selected.some(piece=>piece.id===entry.id)+'">'+stylingPiece(entry)+'</button>').join('')+'</div></section>':'';
 }).join(''))+'<div class="actions styling-actions"><button class="button" data-styling-tab="canvas">Open outfit canvas'+(selected.length?' ('+selected.length+')':'')+'</button></div>';
}

function handleStylingClick(d){
 if(d.quickMenu!==undefined){
  openDialog('<h2>Create</h2><div class="quick-actions"><button class="button" data-quick-action="upload"><strong>Add a piece</strong><span>Take or upload a photo</span></button><button class="button" data-quick-action="plan"><strong>Plan an outfit</strong><span>Open your week</span></button><button class="button" data-quick-action="create"><strong>Build an outfit</strong><span>Mix pieces from your wardrobe</span></button></div>');
  modal.classList.add('quick-sheet');
  return true;
 }
 if(d.quickAction){
  modal.close();
  state.started=true;
  save();
  if(d.quickAction==='upload'){page='closet';render();addItem();}
  else if(d.quickAction==='plan'){page='week';render();}
  else{page='styling';stylingTab='mix';render();}
  return true;
 }
 if(d.reminder){downloadOutfitReminder(d.reminder);return true;}
 if(d.stylingStart){
  state.started=true;wardrobeSource=d.stylingStart;state.stylingSource=wardrobeSource;page='styling';
  chooseMix();save();render();
  if(wardrobeSource==='mine')addItem();
  return true;
 }
 if(page==='welcome'&&d.page){state.started=true;save();}
 if(d.stylingTab){stylingTab=d.stylingTab;render();return true;}
 if(d.stylingSource){wardrobeSource=d.stylingSource;state.stylingSource=wardrobeSource;chooseMix();save();render();return true;}
 if(d.stylingUpload!==undefined){wardrobeSource='mine';state.stylingSource=wardrobeSource;save();addItem();return true;}
 if(d.stylingForecast!==undefined){loadIstanbulForecast();return true;}
 if(d.stylingRemix!==undefined){chooseMix();save();render();return true;}
 if(d.mixPiece){
  const picked=item(d.mixPiece);
  const pieces=styledPieces();
  const already=pieces.some(entry=>entry.id===picked.id);
  state.canvas=pieces.filter(entry=>entry.category!==picked.category&&!(picked.category==='Dress'&&['Top','Bottom'].includes(entry.category))&&!(['Top','Bottom'].includes(picked.category)&&entry.category==='Dress')).map(entry=>entry.id);
  if(!already)state.canvas.push(picked.id);
  save();render();modalFocus('[data-mix-piece="'+picked.id+'"]');return true;
 }
 if(d.canvasMove){
  const [from,delta]=d.canvasMove.split(':').map(Number);
  const ids=styledPieces().map(entry=>entry.id);
  const to=from+delta;
  if(to>=0&&to<ids.length){[ids[from],ids[to]]=[ids[to],ids[from]];state.canvas=ids;save();render();}
  return true;
 }
 if(d.canvasRemove){
  state.canvas=styledPieces().map(entry=>entry.id).filter(id=>id!==d.canvasRemove);
  save();render();return true;
 }
 if(d.canvasPlan!==undefined){
  const ids=styledPieces().map(entry=>entry.id);
  if(ids.length){
   state.schedule[dayKey(1)]={title:'Outfit from your canvas',ids};
   if(save())notify('Outfit saved for tomorrow.');
   page='week';render();
  }
  return true;
 }
 if(d.boardCreate!==undefined){
  openDialog('<h2>New moodboard</h2><form id="board-form"><label>Board name<input name="name" maxlength="48" required></label><button class="button primary">Create board</button></form>');
  return true;
 }
 if(d.canvasBoard!==undefined||d.stylingPin!==undefined){
  pendingBoardLook=d.stylingPin===undefined?null:Number(d.stylingPin);
  openDialog('<h2>Save your look</h2><form id="board-save-form">'+(state.boards.length?'<label>Moodboard<select name="board"><option value="">New board</option>'+state.boards.map(board=>'<option value="'+board.id+'">'+escapeHtml(board.name)+'</option>').join('')+'</select></label>':'')+'<label>New board name<input name="name" maxlength="48" placeholder="e.g. Weekend looks"></label><button class="button primary">Save look</button></form>');
  return true;
 }
 return false;
}
function modalFocus(selector){document.querySelector(selector)?.focus();}
function handleStylingSubmit(event){
 const form=event.target;
 if(!['board-form','board-save-form'].includes(form.id))return false;
 event.preventDefault();
 const data=new FormData(form);
 const name=String(data.get('name')??'').trim();
 let board=state.boards.find(entry=>entry.id===data.get('board'));
 if(!board&&!name){form.elements.name.setCustomValidity('Enter a name for your new board.');form.elements.name.reportValidity();return true;}
 if(!board){board={id:crypto.randomUUID(),name,looks:[]};state.boards.push(board);}
 if(form.id==='board-save-form'){
  if(pendingBoardLook!=null){
   if(!board.looks.some(entry=>entry.lookIndex===pendingBoardLook))board.looks.push({lookIndex:pendingBoardLook,ids:[]});
  } else {
   const ids=styledPieces().map(entry=>entry.id);
   if(ids.length&&!board.looks.some(entry=>entry.lookIndex==null&&entry.ids.join()===ids.join()))board.looks.push({ids});
  }
 }
 pendingBoardLook=null;
 save();modal.close();page='styling';stylingTab='boards';render();return true;
}
async function loadIstanbulForecast(){
 forecastNote='Checking tomorrow’s forecast…';
 render();
 try {
  const endpoint='https://api.open-meteo.com/v1/forecast?latitude=41.01&longitude=28.98&daily=temperature_2m_max,precipitation_probability_max&timezone=Europe%2FIstanbul&forecast_days=2';
  const response=await fetch(endpoint);
  if(!response.ok)throw new Error('Forecast unavailable');
  const {daily}=await response.json();
  const index=daily.time.indexOf(dayKey(1));
  const temperature=daily.temperature_2m_max[index];
  const rain=daily.precipitation_probability_max[index];
  if(!Number.isFinite(temperature)||!Number.isFinite(rain))throw new Error('Incomplete forecast');
  weatherChoice=rain>=55?'Rainy':temperature>=23?'Warm':'Cool';
  forecastNote='Istanbul tomorrow · '+Math.round(temperature)+'°C high · '+rain+'% chance of rain. Forecast by Open-Meteo.';
 } catch {
  forecastNote='Forecast unavailable. You can still choose weather above.';
 }
 if(page==='styling')render();
}
document.addEventListener('change',event=>{
 if(event.target.id==='styling-weather')weatherChoice=event.target.value;
});
document.addEventListener('input',event=>{
 if(['board-form','board-save-form'].includes(event.target.form?.id)&&event.target.name==='name')event.target.setCustomValidity('');
});

function downloadOutfitReminder(key){
 const outfit=state.schedule[key];
 if(!outfit)return;
 const date=key.replaceAll('-','');
 const next=new Date(key+'T12:00:00Z');
 next.setUTCDate(next.getUTCDate()+1);
 const end=next.toISOString().slice(0,10).replaceAll('-','');
 const stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//WAPWIT//Wardrobe//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@wapwit.com','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+date,'DTEND;VALUE=DATE:'+end,'SUMMARY:Wear your WAPWIT outfit','BEGIN:VALARM','TRIGGER:-PT5H','ACTION:DISPLAY','DESCRIPTION:Check your outfit for tomorrow','END:VALARM','END:VEVENT','END:VCALENDAR'];
 const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
 const link=document.createElement('a');
 link.href=url;link.download='wapwit-'+date+'.ics';link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 notify('Open the calendar file to add your reminder.');
}
