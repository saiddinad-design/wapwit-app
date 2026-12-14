// Home-screen shortcuts made before the site moved to the root still open the app.
// When the visitor chose "Website" inside the app (?site=1), stay on the site for this visit.
(function(){
  var standalone=(window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if(!standalone) return;
  var chose=false;
  try{
    if(new URLSearchParams(location.search).has('site')) sessionStorage.setItem('wapwit-site','1');
    chose=sessionStorage.getItem('wapwit-site')==='1';
  }catch(e){chose=/[?&]site=/.test(location.search);}
  if(!chose) location.replace('app.html' + location.hash);
})();
