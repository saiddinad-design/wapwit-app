// Home-screen shortcuts made before the site moved to the root still open the app.
if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) location.replace('app.html' + location.hash);
