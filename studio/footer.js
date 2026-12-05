// Newsletter: no mailing service yet, so it opens an email draft to WAPWIT.
const footerForm=document.querySelector('#footer-form');
footerForm?.addEventListener('submit',event=>{
 event.preventDefault();
 const input=footerForm.querySelector('input');
 const note=document.querySelector('#footer-note');
 const tr=typeof wapwitLang!=='undefined'&&wapwitLang==='tr';
 if(!input.value.includes('@')){note.textContent=tr?'Geçerli bir e-posta yaz.':'Enter a valid email.';return;}
 const subject=encodeURIComponent(tr?'Haftalık bülten kaydı':'Weekly edit signup');
 const body=encodeURIComponent((tr?'Bu adresle haftalık bültene katılmak istiyorum: ':'Please add me to the weekly edit: ')+input.value);
 location.href='mailto:info@wapwit.com?subject='+subject+'&body='+body;
 note.textContent=tr?'E-posta uygulaman açılıyor. Gönder’e basınca listeye eklenirsin.':'Your email app is opening. Press send to join the list.';
});
