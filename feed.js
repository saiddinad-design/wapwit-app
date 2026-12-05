// Illustrative garment photography for the sample wardrobe.
const sampleGarmentPhotos=Object.fromEntries([
 'black-bomber','navy-coat','gray-blazer','blazer','blue-overshirt','gray-knit','joggers','cargos','loafers',
 'charcoal-jacket','olive-bomber','shearling','butter-knit','ivory-knit','pleated-skirt','red-flats','slip','bag'
].map(id=>[id,'garments/'+id+'.webp']));
const feedCollections=[
 {name:'All looks',filter:'all',photo:'midnight-cream.webp'},
 {name:'Women',filter:'women',photo:'butter-denim.webp'},
 {name:'Men',filter:'men',photo:'navy-over-denim.webp'},
 {name:'Saved',filter:'saved',photo:'olive-layers.webp'}
];
let feedFilter='all';

function updateAppNavigation(){
 document.querySelectorAll('[data-page]').forEach(button=>{
  if(button.dataset.page===page)button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 });
}

const exploreFilms=[
 {title:'Suud Collection Event',place:'Nişantaşı',photo:'studio/portfolio/suud-collection-event.webp',url:'https://www.instagram.com/reel/DeZwfFtI2DV/'},
 {title:'What Istanbul Wore Last Night',place:'The Cube Pop-Up',photo:'studio/portfolio/the-cube-last-night.webp',url:'https://www.instagram.com/reel/Ddg1wftsSSF/'},
 {title:'Seen Together Vol. III',place:'Fashion and culture in Istanbul',photo:'studio/portfolio/seen-together-event.webp',url:'https://www.instagram.com/reel/DbI719RsFeN/'}
];

function renderFeed(){
 const posts=looks.map((entry,index)=>({entry,index}))
  .filter(({entry,index})=>!entry.season&&(feedFilter==='all'||(feedFilter==='saved'?state.favorites.includes(index):editFor(index)===feedFilter)))
  .sort((first,second)=>Number(Boolean(second.entry.edit))-Number(Boolean(first.entry.edit)));
 const battle='<a class="explore-battle" href="studio/index.html#battle"><div class="explore-battle-photos"><img src="midnight-cream.webp" alt="" loading="lazy"><span>VS</span><img src="warm-texture.webp" alt="" loading="lazy"></div><div><p class="explore-kicker">Fit Battle · Dinner in Karaköy</p><h2>Which would you wear?</h2><span class="explore-link">Vote now</span></div></a>';
 const films='<section class="explore-films" aria-labelledby="films-title"><div class="explore-section-head"><h2 id="films-title">From Istanbul</h2><a href="studio/index.html#event-films">All event films</a></div><div class="explore-film-row">'+exploreFilms.map(film=>
  '<a class="explore-film" href="'+film.url+'" target="_blank" rel="noopener noreferrer"><img src="'+film.photo+'" alt="" loading="lazy"><strong>'+escapeHtml(film.title)+'</strong><small>'+escapeHtml(film.place)+'</small></a>'
 ).join('')+'</div></section>';
 app.innerHTML='<section class="feed-layout"><div class="feed-intro"><div class="feed-heading"><h1>Explore</h1><a href="studio/index.html#shop">Shop the Look</a></div>'+battle+'</div>'+films+
 '<div class="explore-section-head"><h2>Sample looks</h2></div><p class="muted sample-note">Illustrative outfits to try with your own clothes.</p>'+
 '<div class="feed-collections" aria-label="Filter sample looks">'+feedCollections.map(collection=>
  '<button data-feed-filter="'+collection.filter+'" aria-pressed="'+(collection.filter===feedFilter)+'"><img src="'+collection.photo+'" alt="" width="58" height="58"><span>'+collection.name+'</span></button>'
 ).join('')+'</div>'+
 (posts.length?'<div class="feed-posts">'+posts.map(({entry,index})=>{
  const saved=state.favorites.includes(index);
  const edit=[...newEdits,...edits].find(candidate=>candidate.look===index);
  return '<article class="feed-post"><div class="post-byline"><img src="wapwit-icon.png" alt="" width="36" height="36"><div><strong>wapwit</strong><small>Sample look</small></div><span class="post-edit">'+(editFor(index)==='women'?'Women':'Men')+'</span></div>'+
  '<button class="post-image" data-look="'+index+'" aria-label="Open '+escapeHtml(entry.title)+'">'+outfitVisual(entry,true)+'</button>'+
  '<div class="post-copy"><div class="post-title"><h2>'+escapeHtml(entry.title)+'</h2><button class="post-save" data-feed-save="'+index+'" aria-pressed="'+saved+'">'+(saved?'Saved':'Save')+'</button></div>'+
  '<p>'+escapeHtml(entry.description??edit?.description??'See the pieces in this look.')+'</p><div class="post-actions"><button class="button primary" data-match="'+index+'">Use my clothes</button><button class="button" data-look="'+index+'">View outfit</button></div></div></article>';
 }).join('')+'</div>':'<p class="feed-empty">Save an outfit and it’ll show up here.</p>')+'</section>';
}

function wardrobeOverview(){
 const ownPieces=state.items.filter(entry=>!entry.sell&&!menIds.has(entry.id)&&!womenIds.has(entry.id)).length;
 return '<section class="wardrobe-overview"><img src="wapwit-icon.png" alt="" width="63" height="63"><div><h1>My wardrobe</h1><dl><div><dt>My pieces</dt><dd>'+ownPieces+'</dd></div><div><dt>Saved looks</dt><dd>'+state.favorites.length+'</dd></div><div><dt>Boards</dt><dd>'+state.boards.length+'</dd></div></dl></div><button class="button primary" data-action="add">Add a piece</button></section>';
}

function handleFeedClick(d){
 if(d.feedFilter){
  feedFilter=d.feedFilter;
  render();
  document.querySelector('[data-feed-filter="'+d.feedFilter+'"]')?.focus({preventScroll:true});
  return true;
 }
 if(d.feedSave!==undefined){
  const index=Number(d.feedSave);
  state.favorites=state.favorites.includes(index)?state.favorites.filter(id=>id!==index):[...state.favorites,index];
  save();
  render();
  (document.querySelector('[data-feed-save="'+index+'"]')??document.querySelector('[data-feed-filter="'+feedFilter+'"]'))?.focus({preventScroll:true});
  return true;
 }
 return false;
}
