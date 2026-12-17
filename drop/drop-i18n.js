// English for the Drop 01 page. Runs only when the visitor chose EN on the site (localStorage 'wapwit-lang').
(()=>{
let lang='tr';try{lang=localStorage.getItem('wapwit-lang')||'tr'}catch{}
if(lang!=='en')return;
document.documentElement.lang='en';
const M={
'Giriş':'Entrance','Stantlar':'Stands','Drop 01 stantları':'Drop 01 stands','Kapat':'Close','Kartı kapat':'Close card','WAPWIT ana sayfa':'WAPWIT home',
'Sürükle: etrafa bak · Yere dokun: yürü · Standa dokun: içeri gir':'Drag: look around · Tap the floor: walk · Tap a stand: step in',
'Taslak · markalar ve ürünler örnektir':'Draft · brands and products are examples',
'10 İstanbul markası, tek bir depoda. 48 saat boyunca her stantta o hafta sonuna özel bir kod var. Alışveriş markanın kendi sitesinde.':'10 Istanbul brands in one warehouse. For 48 hours every stand has a code just for that weekend. You buy on the brand’s own site.',
'İçeri gir':'Step inside','Mekân hazırlanıyor…':'Setting up the space…',
'En iyi stant hangisi?':'Which stand is best?','En iyi stant?':'Best stand?','Oy ver':'Vote',
"Kazanan marka Drop 02'de girişteki ilk stanta geçer. Koridorun sonundaki lacivert kutudan da oy verebilirsin.":'The winning brand gets the first stand by the entrance at Drop 02. You can also vote at the navy kiosk at the end of the hall.',
'15–17 Ocak 2027 · 10 İstanbul markası':'15–17 January 2027 · 10 Istanbul brands',
'Açık':'Open','kapanışa':'until close','gün':'days','saat':'hours','dakika':'minutes',
'Sokaktan duvarı':'Street wall','Sokaktan · WAPWIT arşivi':'From the street · WAPWIT archive','Koridor':'Hallway',
'Markanın sitesi →':'Brand’s site →','Örnek: marka linki buraya gelir':'Example: the brand link goes here',
'Dış giyim':'Outerwear','Ayakkabı':'Shoes','Çanta':'Bags','Giyim':'Clothing','Abiye':'Eveningwear','Spor':'Sportswear','Terzilik':'Tailoring','Triko':'Knitwear',
'Akşam için elbise ve aksesuar.':'Dresses and accessories for the evening.','Bol kesim denim ve iş gömleği.':'Loose-fit denim and work shirts.',
'Deri babet ve loafer, küçük seri üretim.':'Leather flats and loafers, made in small batches.','Gündelik deri çantalar.':'Everyday leather bags.',
'Kaban, bomber ve shearling.':'Coats, bombers and shearling.','Koşu ve günlük spor giyim.':'Running and everyday sportswear.',
'Oversize blazer ve kumaş pantolon.':'Oversized blazers and tailored trousers.','Seçilmiş vintage ceketler.':'Hand-picked vintage jackets.',
'Tek tek dikilen ipek ve yün parçalar.':'Silk and wool pieces, sewn one by one.','Yerli yünle elde ve makinede örgü.':'Hand and machine knits in local wool.',
'Antrasit ceket':'Charcoal jacket','Beyaz sneaker':'White sneakers','Bordo saten elbise':'Burgundy satin dress','Denim gömlek':'Denim shirt','Ekru kazak':'Ecru sweater',
'Fitilli kazak':'Ribbed sweater','Geniş paça jean':'Wide-leg jeans','Gri blazer':'Grey blazer','Gri kazak':'Grey sweater','Haki bomber':'Khaki bomber','Kahve loafer':'Brown loafers',
'Kargo pantolon':'Cargo trousers','Kumaş pantolon':'Tailored trousers','Kırmızı babet':'Red flats','Lacivert kaban':'Navy coat','Mini çanta':'Mini bag','Omuz çantası':'Shoulder bag',
'Pliseli etek':'Pleated skirt','Sarı kazak':'Yellow sweater','Saten slip elbise':'Satin slip dress','Shearling ceket':'Shearling jacket','Siyah babet':'Black flats',
'Siyah blazer':'Black blazer','Siyah bomber':'Black bomber','Yün blazer':'Wool blazer','Babet':'Flats','Kargo':'Cargo'
};
const P=[
[/^Oyun (.+) için\. Canlı sonuçlar Drop günü açılır\.$/,'Your vote went to $1. Live results open on Drop day.'],
[/^Mekân hazırlanıyor… (\d+)%$/,'Setting up the space… $1%'],
[/^(.*) · kopyalandı$/,'$1 · copied'],
[/^(.*) kodu göster$/,'Show $1 code'],
[/^WAPWIT Drop 01 sanal pop-up alanı\..*$/,'WAPWIT Drop 01 virtual pop-up. Drag to look around, tap the floor to walk, tap a stand to step inside.']
];
const tr=s=>{const t=s.trim();if(!t)return s;if(M[t])return s.replace(t,M[t]);for(const [re,to] of P){if(re.test(t))return s.replace(t,t.replace(re,to));}return s;};
const attrs=['aria-label','title','placeholder'];
function run(root){
 if(root.nodeType===3){const n=tr(root.data);if(n!==root.data)root.data=n;return;}
 if(root.nodeType!==1)return;
 for(const a of attrs){if(root.hasAttribute?.(a)){const v=root.getAttribute(a),n=tr(v);if(n!==v)root.setAttribute(a,n);}}
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
 while((n=w.nextNode())){if(n.nodeType===3){if(n.parentElement?.closest('script,style'))continue;const x=tr(n.data);if(x!==n.data)n.data=x;}else for(const a of attrs){if(n.hasAttribute(a)){const v=n.getAttribute(a),x=tr(v);if(x!==v)n.setAttribute(a,x);}}}
}
const start=()=>{run(document.body);new MutationObserver(rs=>{for(const r of rs){if(r.type==='characterData')run(r.target);else if(r.type==='attributes')run(r.target);else r.addedNodes.forEach(run);}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});};
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
