document.getElementById('year').textContent=new Date().getFullYear();
(function(){
  var root=document.documentElement,btn=document.getElementById('theme-toggle');
  function label(){var d=root.getAttribute('data-theme')==='dark';btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');btn.setAttribute('aria-pressed',d)}
  label();
  btn.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('upleaf-theme',n)}catch(e){}label()});
})();
// Header menus: close after a choice, an outside click, opening the other menu, or Escape.
(function(){
  document.querySelectorAll('details.menu').forEach(function(m){
  document.addEventListener('click',function(e){if(!m.contains(e.target)||e.target.closest('.menu-list a'))m.open=false});
  m.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
  });
})();
// Onboarding dashboard: the video loops while it is on screen. A feature button shows that page instead.
(function(){
  if(!document.getElementById('ob-vid'))return;
  var $=function(i){return document.getElementById(i)},im=$('ob-img'),ln=$('ob-link'),v=$('ob-vid'),pb=$('ob-play'),fs=document.querySelectorAll('.ob-f'),home=ln.href;
  var want=!matchMedia('(prefers-reduced-motion: reduce)').matches,seen=false;
  v.muted=true;
  function sync(){
    var on=want&&!v.hidden;
    if(on&&seen){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause();
    pb.textContent=v.hidden?'Back to video':on?'Pause video':'Play video';
  }
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;sync()},{threshold:.25}).observe(ln);else seen=true;
  document.addEventListener('visibilitychange',function(){if(!document.hidden)sync()});
  pb.addEventListener('click',function(){
    if(v.hidden){v.hidden=false;im.hidden=true;want=true;ln.href=home;ln.setAttribute('aria-label','Open the live demo');fs.forEach(function(x){x.setAttribute('aria-pressed','false')})}else want=!want;
    sync();
  });
  fs.forEach(function(b){b.addEventListener('click',function(){
    fs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    im.src=b.dataset.img;im.alt=b.dataset.alt;im.hidden=false;v.hidden=true;sync();
    ln.href=b.dataset.href;ln.setAttribute('aria-label','Open the live demo: '+b.querySelector('b').textContent);
    if(ln.getBoundingClientRect().top<70)ln.scrollIntoView({block:'center'});
  })});
  sync();
})();
// Request form: composes an email in the visitor's own email app (no data is stored on this site).
// "Register" links open the request form with the right option already chosen.
(function(){
  if(!document.getElementById('req'))return;
  function pick(k){var f=document.getElementById('req'),o=k&&f.querySelector('option[data-key="'+k.replace(/[^a-z]/g,'')+'"]');if(o){f.elements.need.value=o.value;return true}}
  document.querySelectorAll('[data-need]').forEach(function(a){a.addEventListener('click',function(){pick(a.getAttribute('data-need'))})});
  pick(new URLSearchParams(location.search).get('need'));
})();
var reqForm=document.getElementById('req');
if(reqForm)reqForm.addEventListener('submit',function(e){
  e.preventDefault();
  var f=new FormData(e.target);
  var subject='UpLeaf request: '+f.get('need');
  var body='Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\nOrganisation: '+(f.get('org')||'-')+'\nInterested in: '+f.get('need')+'\n\n'+(f.get('message')||'');
  window.location.href='mailto:deepika@upleaf.org?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  document.getElementById('done').style.display='block';
});
// Phone and tablet menu.
(function(){
  var b=document.getElementById('nav-btn'),n=document.getElementById('nav-links');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(){set(!n.classList.contains('open'))});
  n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('click',function(e){if(!n.contains(e.target)&&!b.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
})();
// Free tools page: show the adults' or the children's tools, not both, to keep scrolling short.
(function(){
  var gs=[].slice.call(document.querySelectorAll('[data-group]'));if(!gs.length)return;
  function go(jump){
    var id=location.hash.slice(1),el=id&&document.getElementById(id),g=el&&el.closest('[data-group]')||gs[0];
    gs.forEach(function(x){x.hidden=x!==g});
    document.querySelectorAll('.path').forEach(function(p){if(p.getAttribute('href')==='#'+g.id)p.setAttribute('aria-current','true');else p.removeAttribute('aria-current')});
    if(jump&&el)el.scrollIntoView();
  }
  addEventListener('hashchange',function(){go(true)});go(true);addEventListener('load',function(){if(location.hash)go(true)});
})();
