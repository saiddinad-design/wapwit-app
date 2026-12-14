// Language layer: Turkish by default, English on request. Translates rendered text in place, so the app code stays in English.
let wapwitLang='tr';
try{wapwitLang=localStorage.getItem('wapwit-lang')||'tr';}catch{}
document.documentElement.lang=wapwitLang;
const L=(en,tr)=>wapwitLang==='tr'?tr:en;

const trText={
 // Shell and navigation
 'Tomorrow':'Yarın','Saved':'Kaydedilenler','Wardrobe':'Dolabım','Style':'Stil','Create':'Ekle','Week':'Hafta','Explore':'Keşfet',
 'wapwit on Instagram':'Instagram’da wapwit','Main navigation':'Ana menü','Close':'Kapat','Wardrobe tools':'Dolap araçları','wapwit feed':'wapwit akışı',
 // Categories, sections, places
 'Top':'Üst','Bottom':'Alt','Shoes':'Ayakkabı','Dress':'Elbise','Accessory':'Aksesuar','Outerwear':'Dış giyim',
 'Bedroom rail':'Yatak odası askılığı','Top drawer':'Üst çekmece','Entryway':'Antre','Middle drawer':'Orta çekmece','Hall cupboard':'Hol dolabı',
 'Women':'Kadın','Men':'Erkek','Everyday':'Günlük','Event':'Davet','Gym':'Spor','Dinner':'Akşam yemeği','Work':'İş',
 'Spring':'İlkbahar','Summer':'Yaz','Autumn':'Sonbahar','Winter':'Kış','All seasons':'Tüm mevsimler','Reference':'Referans',
 // Sample pieces
 'Olive overshirt':'Haki gömlek ceket','Navy trousers':'Lacivert pantolon','White sneakers':'Beyaz spor ayakkabı','Training jacket':'Antrenman ceketi',
 'Black joggers':'Siyah eşofman altı','Charcoal blazer':'Antrasit blazer','Brown loafers':'Kahverengi loafer','Lilac cardigan':'Lila hırka',
 'Straight-leg jeans':'Düz paça jean','Black ballet flats':'Siyah babet','Black zip jacket':'Siyah fermuarlı ceket','Black leggings':'Siyah tayt',
 'Cream trainers':'Krem spor ayakkabı','Burgundy slip dress':'Bordo saten elbise','Black shoulder bag':'Siyah omuz çantası',
 'Butter yellow sweater':'Tereyağı sarısı kazak','Wide-leg indigo jeans':'Bol paça indigo jean','Red flats':'Kırmızı babet',
 'Oversized charcoal blazer':'Oversize antrasit blazer','Long pleated skirt':'Uzun pileli etek','Chunky black loafers':'Kalın tabanlı siyah loafer',
 'Olive bomber':'Haki bomber ceket','Cream midi dress':'Krem midi elbise','Blue denim overshirt':'Mavi denim gömlek ceket','Loose indigo jeans':'Bol indigo jean',
 'Cable-knit vest over pinstripe':'Çizgili gömlek üstüne örgü yelek','Black bomber':'Siyah bomber ceket','Olive cargo trousers':'Haki kargo pantolon',
 'Burgundy sneakers':'Bordo spor ayakkabı','Long charcoal coat':'Uzun antrasit kaban','Ivory knit':'Ekru triko','Black wide-leg trousers':'Siyah bol paça pantolon',
 'Oxblood bag':'Koyu bordo çanta','Black ankle boots':'Siyah bot','Caramel shearling coat':'Karamel shearling mont','Black turtleneck':'Siyah balıkçı yaka',
 'Cream wide-leg trousers':'Krem bol paça pantolon','Dark slingbacks':'Koyu slingback ayakkabı','Midnight navy coat':'Gece mavisi kaban',
 'Grey crewneck knit':'Gri bisiklet yaka triko','Brown suede boots':'Kahverengi süet bot','Warm grey blazer':'Sıcak gri blazer','Dark brown knit':'Koyu kahve triko',
 'Wide-leg corduroy trousers':'Bol paça kadife pantolon','Muted red scarf':'Soluk kırmızı atkı',
 // Colors
 'Butter yellow':'Tereyağı sarısı','Indigo':'İndigo','Red':'Kırmızı','Charcoal':'Antrasit','Cream':'Krem','Black':'Siyah','Olive':'Haki','Stone':'Taş',
 'Cobalt':'Kobalt','White':'Beyaz','Oat':'Yulaf','Pale blue':'Açık mavi','Navy':'Lacivert','Burgundy':'Bordo','Ivory':'Ekru','Oxblood':'Koyu bordo',
 'Caramel':'Karamel','Grey':'Gri','Suede':'Süet','Warm grey':'Sıcak gri','Chocolate':'Çikolata','Muted red':'Soluk kırmızı','Outfit colors':'Kombin renkleri',
 // Look descriptions
 'Butter yellow knit, wide-leg denim and red flats.':'Tereyağı sarısı triko, bol paça denim ve kırmızı babet.',
 'Oversized blazer, long pleats and chunky loafers.':'Oversize blazer, uzun pileli etek ve kalın tabanlı loafer.',
 'An olive bomber over a cream midi dress with neutral trainers.':'Krem midi elbisenin üstüne haki bomber, altına nötr spor ayakkabı.',
 'Relaxed denim on denim with clean white sneakers.':'Rahat kesim denim üstüne denim, temiz beyaz spor ayakkabıyla.',
 'A cable-knit vest over pinstripe, with wide trousers and loafers.':'Çizgili gömleğin üstüne örgü yelek, bol pantolon ve loafer.',
 'A dark bomber, olive cargos and burgundy sneakers.':'Koyu bomber, haki kargo ve bordo spor ayakkabı.',
 'A long charcoal coat, ivory knit and one oxblood accent.':'Uzun antrasit kaban, ekru triko ve tek bir koyu bordo detay.',
 'Caramel shearling, black knit and cream trousers for a soft contrast.':'Karamel shearling, siyah triko ve krem pantolonla yumuşak bir kontrast.',
 'A tailored navy coat gives relaxed denim and a grey knit a sharper line.':'Kalıplı lacivert kaban, rahat denimle gri trikoya daha net bir duruş veriyor.',
 'Warm grey tailoring and brown corduroy lifted by a muted red scarf.':'Sıcak gri takım ve kahverengi kadife, soluk kırmızı bir atkıyla canlanıyor.',
 'A cropped knit, relaxed denim and a flat shoe. A street-style formula you can rebuild with your own pieces.':'Kısa triko, rahat denim ve düz ayakkabı. Kendi parçalarınla kurabileceğin bir sokak stili formülü.',
 'Build around one deep burgundy piece and let the black accessories frame it.':'Kombini tek bir koyu bordo parçanın etrafında kur, siyah aksesuarlar onu çerçevelesin.',
 'A short zip layer, a clean black base and light trainers for a day on the move.':'Kısa fermuarlı bir katman, sade siyah bir temel ve açık renk spor ayakkabı. Koşturmalı günler için.',
 'An olive overshirt, loose trousers and clean sneakers. A simple formula for an everyday look.':'Haki gömlek ceket, bol pantolon ve temiz spor ayakkabı. Her gün için basit bir formül.',
 'A relaxed blazer over a light tee, finished with dark trousers and loafers.':'Açık renk tişörtün üstüne rahat bir blazer, koyu pantolon ve loafer’la tamam.',
 'A dark zip jacket and tapered bottoms with a lighter shoe.':'Koyu fermuarlı ceket, daralan paça alt ve açık renk bir ayakkabı.',
 // Outfit and week pages
 'No outfit picked yet':'Henüz kombin seçilmedi','Change outfit':'Kombini değiştir','Pick an outfit':'Kombin seç','Details':'Detaylar',
 'Collection reference':'Koleksiyon referansı','Use my clothes':'Kendi kıyafetlerimle','Copy from the street':'Sokaktan kopyala','Save inspiration':'İlham olarak kaydet','View outfit':'Kombini gör',
 'Your week':'Haftan','Saved outfits':'Kaydedilen kombinler','Save a look with the star and it’ll be here when you need it.':'Bir kombini yıldızla kaydet, ihtiyacın olduğunda burada olsun.',
 'What to wear tomorrow':'Yarın ne giysem?','See dinner outfit':'Akşam kombinini gör',
 'Your pieces are listed below. The photo shows the original look.':'Parçaların aşağıda. Fotoğraf orijinal kombini gösteriyor.',
 'Save outfit':'Kombini kaydet','Add a piece to your wardrobe to build this look.':'Bu kombini kurmak için dolabına bir parça ekle.',
 'Saved for tomorrow':'Yarın için kaydedildi','Wear this tomorrow':'Yarın bunu giy','See another look':'Başka kombin göster',
 'What’s the plan?':'Plan ne?','Find an outfit':'Kombin bul','e.g. Dinner with friends':'örn. Arkadaşlarla akşam yemeği','Describe your plan':'Planını yaz',
 'Saved for tomorrow.':'Yarın için kaydedildi.','Added to your week.':'Haftana eklendi.','Saved outfit':'Kaydedilen kombin',
 'Sample piece':'Örnek parça','Where is it?':'Nerede duruyor?','Save location':'Yeri kaydet','Swap this piece':'Bu parçayı değiştir','Swap piece':'Parçayı değiştir',
 'Add a piece':'Parça ekle','Photo':'Fotoğraf','Name':'İsim','Category':'Kategori','Location (optional)':'Yeri (isteğe bağlı)','Add to wardrobe':'Dolaba ekle',
 'Add a piece you own':'Sahip olduğun bir parçayı ekle','Upload a photo of a piece you’d wear with this look.':'Bu kombinle giyeceğin bir parçanın fotoğrafını yükle.',
 'View sample outfit':'Örnek kombini gör','Some categories have no uploaded match yet.':'Bazı kategorilerde henüz eşleşen parçan yok.',
 'There are no available pieces for this look.':'Bu kombin için uygun parça yok.','Location saved.':'Yeri kaydedildi.',
 'Piece swapped. The model shows the original sample look.':'Parça değişti. Model hâlâ orijinal örnek kombini gösteriyor.','Another option':'Başka seçenek',
 'Choose a supported image file.':'Desteklenen bir görsel dosyası seç.','Could not read the photo.':'Fotoğraf okunamadı.',
 'Browser storage is full. Changes last for this session.':'Tarayıcı hafızası dolu. Değişiklikler bu oturumla sınırlı kalacak.',
 'Find a look you like and try it with pieces from your wardrobe.':'Beğendiğin bir kombini bul, kendi dolabındaki parçalarla dene.',
 'Trend references':'Trend referansları','Shop the Look on WAPWIT Studio':'WAPWIT Studio’da Shop the Look',
 // Styling room
 'Mix pieces':'Parçaları karıştır','Outfit canvas':'Kombin tuvali','Styling room':'Stil odası','Put a look together, then make it yours.':'Bir kombin kur, sonra kendine göre değiştir.',
 'Make more of your wardrobe.':'Dolabından daha fazlasını çıkar.','Start with a sample look or add a piece you wear all the time.':'Örnek bir kombinle başla ya da sürekli giydiğin bir parçayı ekle.',
 'Explore a sample wardrobe':'Örnek dolaba göz at','Add my clothes':'Kıyafetlerimi ekle','Explore looks':'Kombinleri keşfet',
 'Sample wardrobe':'Örnek dolap','My wardrobe':'Dolabım','Earlier':'Öne al','Later':'Geri al','Remove':'Kaldır',
 'Pick pieces in Mix pieces to start your canvas.':'Tuvale başlamak için Parçaları karıştır’dan parça seç.','Plan for tomorrow':'Yarına planla','Mix it up':'Karıştır',
 'Add a photo to start styling your own clothes.':'Kendi kıyafetlerinle kombin yapmak için bir fotoğraf ekle.','Open outfit canvas':'Kombin tuvalini aç',
 'Take or upload a photo':'Fotoğraf çek ya da yükle','Plan an outfit':'Kombin planla','Open your week':'Haftanı aç','Build an outfit':'Kombin kur',
 'Mix pieces from your wardrobe':'Dolabındaki parçaları karıştır','Outfit from your canvas':'Tuvalindeki kombin','Outfit saved for tomorrow.':'Kombin yarın için kaydedildi.',
 'Open the calendar file to add your reminder.':'Hatırlatıcıyı eklemek için takvim dosyasını aç.','Istanbul tomorrow':'Yarın İstanbul','Forecast unavailable':'Hava tahmini alınamadı',
 // Explore
 'All looks':'Tüm kombinler','From Istanbul':'İstanbul’dan','All event films':'Tüm etkinlik filmleri','Fashion and culture in Istanbul':'İstanbul’da moda ve kültür',
 'What Istanbul Wore Last Night':'İstanbul Dün Gece Ne Giydi','Which would you wear?':'Sen hangisini giyerdin?','Vote now':'Oy ver',
 'Sample looks':'Örnek kombinler','Illustrative outfits to try with your own clothes.':'Kendi kıyafetlerinle deneyebileceğin örnek kombinler.',
 'Sample look':'Örnek kombin','Save':'Kaydet','See the pieces in this look.':'Bu kombindeki parçaları gör.','Save an outfit and it’ll show up here.':'Bir kombin kaydet, burada görünsün.',
 'My pieces':'Parçalarım','Saved looks':'Kayıtlı kombinler','Boards':'Panolar',
 'Filter sample looks':'Örnek kombinleri süz','Wardrobe summary':'Dolap özeti','Wardrobe source':'Dolap kaynağı','Daily goal':'Günlük hedef',
 'wapwit — Your wardrobe, ready':'wapwit — Dolabın hazır',
 'WAPWIT website':'WAPWIT web sitesi','See Fit Battle on the WAPWIT website':'Fit Battle’ı WAPWIT sitesinde gör','Shop the Look on the WAPWIT website':'WAPWIT sitesinde Shop the Look',
 'Website':'Web sitesi',
 // Feature and look names
 'Fit Battle':'Kombin Düellosu','What People Are Wearing In Türkiye':'Türkiye’de insanlar ne giyiyor','Styling view':'Stil görünümü',
 'Shop the Look on the WAPWIT website':'WAPWIT sitesinde Shop the Look','Suud Collection Event':'Suud Collection Etkinliği',
 'Butter & Denim':'Tereyağı & Denim','Charcoal Tailoring':'Antrasit Takım','Olive Layers':'Haki Katmanlar','Double Denim':'Çift Denim','Soft Tailoring':'Yumuşak Takım',
 'Cargo Layers':'Kargo Katmanlar','Midnight & Cream':'Gece & Krem','Warm Texture':'Sıcak Doku','Navy over Denim':'Denim Üstü Lacivert','Corduroy Accent':'Kadife Detay',
 'Olive & Navy':'Haki & Lacivert','Off-duty Layers':'Rahat Gün Katmanları','After Hours':'Mesai Sonrası','Lilac on the go':'Hareketli Lila','Studio to street':'Stüdyodan Sokağa',
 'Studio to Street':'Stüdyodan Sokağa','Dinner downtown':'Şehirde Akşam Yemeği','After Dark':'Gece Çıkışı','Soft Layers':'Yumuşak Katmanlar','City Layers':'Şehir Katmanları',
 'Late Plans':'Geç Saat Planı','Track Layers':'Eşofman Katmanları','The Weekend Edit':'Hafta Sonu Seçkisi','The Karaköy Look':'Karaköy Kombini',
 'Search':'Ara','Find a piece':'Parça ara','All categories':'Tüm kategoriler'
};
const trPatterns=[
 [/^Fit Battle · Dinner in Karaköy$/,()=>'Kombin Düellosu · Karaköy’de akşam yemeği'],
 [/^(-?\d+)°C high$/,(m)=>'en yüksek '+m[1]+'°C'],
 [/^(\d+)% chance of rain\. Forecast by Open-Meteo\.$/,(m)=>'%'+m[1]+' yağmur ihtimali. Tahmin: Open-Meteo.'],
 [/^Sample outfit for (.+)$/,(m)=>m[1]+' için örnek kombin'],
 [/^Open (.+)$/,(m)=>trOne(m[1])+' aç'],
 [/^Remove (.+)$/,(m)=>trOne(m[1])+' kaldır']
];
function trOne(text){
 if(trText[text])return trText[text];
 for(const [pattern,make] of trPatterns){const m=text.match(pattern);if(m)return make(m);}
 return null;
}
function t(text){
 if(wapwitLang!=='tr'||!text)return text;
 const core=text.trim();
 if(!core)return text;
 let out=trOne(core);
 if(out===null&&core.includes(' · ')){
  const parts=core.split(' · ').map(part=>trOne(part));
  if(parts.some(part=>part!==null))out=core.split(' · ').map((part,i)=>parts[i]??part).join(' · ');
 }
 if(out===null)return text;
 return text.slice(0,text.indexOf(core))+out+text.slice(text.indexOf(core)+core.length);
}

const trAttrs=['aria-label','placeholder','title'];
function translateTree(root){
 if(!root)return;
 if(root.nodeType===3){translateText(root);return;}
 if(root.nodeType!==1||root.closest?.('script,style,head'))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
 let node=root;
 do{
  if(node.nodeType===3)translateText(node);
  else for(const attr of trAttrs){if(node.hasAttribute(attr))translateAttr(node,attr);}
 }while((node=walker.nextNode()));
}
function translateText(node){
 const source=node.__tr!==undefined&&node.data===node.__tr?node.__en:node.data;
 const output=t(source);
 if(output===source){delete node.__tr;return;}
 node.__en=source;node.__tr=output;
 if(node.data!==output)node.data=output;
}
function translateAttr(el,attr){
 el.__i18n=el.__i18n||{};
 const saved=el.__i18n[attr];
 const value=el.getAttribute(attr);
 const source=saved&&value===saved.tr?saved.en:value;
 const output=t(source);
 if(output===source){delete el.__i18n[attr];return;}
 el.__i18n[attr]={en:source,tr:output};
 if(value!==output)el.setAttribute(attr,output);
}
function restoreEnglish(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
 let node;
 while((node=walker.nextNode())){
  if(node.nodeType===3){if(node.__tr!==undefined&&node.data===node.__tr)node.data=node.__en;delete node.__tr;}
  else if(node.__i18n){for(const [attr,{en,tr}] of Object.entries(node.__i18n)){if(node.getAttribute(attr)===tr)node.setAttribute(attr,en);}node.__i18n={};}
 }
}
const i18nObserver=new MutationObserver(records=>{
 if(wapwitLang!=='tr')return;
 for(const record of records){
  if(record.type==='characterData')translateText(record.target);
  else if(record.type==='attributes')translateAttr(record.target,record.attributeName);
  else record.addedNodes.forEach(translateTree);
 }
});
// Pages written in Turkish (i18n-src.js loaded): remember each node's English so the EN switch still works.
const enSrc=typeof enFromTr==='undefined'?null:enFromTr;
function adoptSource(root){
 if(!enSrc||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
 let node;
 while((node=walker.nextNode())){
  if(node.nodeType===3){
   if(node.__tr!==undefined)continue;
   const core=node.data.trim();const en=core&&enSrc[core];
   if(!en)continue;
   const exact=enSrc.__exact&&enSrc.__exact[node.data];
   const pin=node.parentElement&&node.parentElement.getAttribute('data-i18n-en');
   node.__tr=node.data;
   node.__en=exact||node.data.replace(core,pin||en);
  }else{
   for(const attr of trAttrs){
    if(!node.hasAttribute(attr)||(node.__i18n&&node.__i18n[attr]))continue;
    const value=node.getAttribute(attr);const en=enSrc[value.trim()];
    if(en){node.__i18n=node.__i18n||{};node.__i18n[attr]={en,tr:value};}
   }
  }
 }
}
const englishTitle=(enSrc&&enSrc[document.title.trim()])||document.title;
if(enSrc&&document.body){adoptSource(document.body);if(wapwitLang==='en')restoreEnglish();}
function syncSwitch(){
 document.title=wapwitLang==='tr'?(trText[englishTitle]||englishTitle):englishTitle;
 document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===wapwitLang)));
}
function setLanguage(next){
 if(next===wapwitLang)return;
 wapwitLang=next;
 try{localStorage.setItem('wapwit-lang',next);}catch{}
 document.documentElement.lang=next;
 if(next==='en')restoreEnglish();
 syncSwitch();
 if(typeof render==='function')render();
 if(next==='tr')translateTree(document.body);
}
document.addEventListener('DOMContentLoaded',()=>{
 if(enSrc){adoptSource(document.body);if(wapwitLang==='en')restoreEnglish();}
 syncSwitch();
 if(wapwitLang==='tr')translateTree(document.body);
 i18nObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:trAttrs});
});
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-lang]');
 if(!button)return;
 event.stopImmediatePropagation();
 setLanguage(button.dataset.lang);
},true);
