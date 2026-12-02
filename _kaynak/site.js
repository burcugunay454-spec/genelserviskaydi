(function(){
var d=document,w=window;
/* menü */
var b=d.querySelector('.menu-ac'),m=d.getElementById('menu');
if(b&&m){b.addEventListener('click',function(){var a=m.classList.toggle('acik');b.setAttribute('aria-expanded',a)});
m.querySelectorAll('a').forEach(function(x){x.addEventListener('click',function(){m.classList.remove('acik');b.setAttribute('aria-expanded','false')})});}
var y=d.getElementById('yil');if(y)y.textContent=new Date().getFullYear();

/* bot işareti: formdaki bal küpünü dolduran / çok hızlı gönderen cihaz bir daha dönüşüm göndermez */
function bot(){try{return localStorage.getItem('cf_trap')==='1'}catch(e){return false}}
/* dönüşüm: dataLayer olayı + Google Ads (gtag) + GA4 olayı */
function olay(ad,ek){(w.dataLayer=w.dataLayer||[]).push(Object.assign({event:ad},ek||{}));
 if(w.gtag){var s=w.__ads&&w.__ads[ad];if(s)gtag('event','conversion',{send_to:s});gtag('event',ad,ek||{})}}

/* dönüşüm olayları: yalnız gerçek düğmeler (data-olay): arama_tiklama, whatsapp_tiklama, form_gonderim */
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-olay]');if(!a)return;
 if(/^#/.test(a.getAttribute('href')||'')){return}
 w.__gtmY&&w.__gtmY();
 if(!bot())olay(a.getAttribute('data-olay'),{konum:a.getAttribute('data-konum')||''})},true);

/* WhatsApp servis formu: bal küpü + süre kontrolü */
var f=d.getElementById('servis-formu');
if(f){var t0=Date.now();
 f.addEventListener('submit',function(e){e.preventDefault();
  var g=function(n){var el=f.elements[n];return el?String(el.value||'').trim():''};
  var no=f.getAttribute('data-wa');
  if(g('web_sitesi')||Date.now()-t0<2500){try{localStorage.setItem('cf_trap','1')}catch(x){}return}
  if(!g('ad')||!g('cihaz')){f.querySelector('[name=ad]').focus();return}
  var msg='Merhaba, servis talebim var.\nAd: '+g('ad')+'\nCihaz: '+g('cihaz')+(g('ariza')?'\nArıza: '+g('ariza'):'')+(g('semt')?'\nSemt: '+g('semt'):'');
  w.__gtmY&&w.__gtmY();
  if(!bot())olay('form_gonderim',{cihaz:g('cihaz')});
  if(!no){alert('Telefon numarası henüz eklenmedi.');return}
  w.open('https://wa.me/'+no+'?text='+encodeURIComponent(msg),'_blank','noopener');
 });}
})();
