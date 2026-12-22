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
// Free tools page: choose adults or children, then a topic. Only the chosen topic shows. Without JavaScript everything shows.
(function(){
  var all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},gs=all('[data-group]');if(!gs.length)return;
  function mark(links,id){links.forEach(function(a){if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  function go(jump){
    var id=location.hash.slice(1),el=id&&document.getElementById(id),g=el&&el.closest('[data-group]'),t=el&&el.closest('[data-topic]');
    gs.forEach(function(x){x.hidden=x!==g});
    all('[data-topic]').forEach(function(x){x.hidden=x!==t});
    mark(all('.path'),g?g.id:'');mark(all('.topic'),t?t.id:'');
    if(jump&&g)(el===t||el.closest('.book')?g.querySelector('.topics'):el).scrollIntoView({behavior:jump});
  }
  addEventListener('hashchange',function(){go('smooth')});go('instant');addEventListener('load',function(){if(location.hash)go('instant')});
})();
// Christmas page: a card turns over in place when it is clicked.
document.querySelectorAll('.flip').forEach(function(b){b.addEventListener('click',function(){
  var on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on);
  b.querySelector('.front').setAttribute('aria-hidden',on);b.querySelector('.back').setAttribute('aria-hidden',!on);
})});
// Maths book: turns the page by itself every 8 seconds while it is on screen. It waits while someone points at it or uses it, and stops once they turn a page. Every turn goes forward.
(function(){
  var b=document.querySelector('.book');if(!b)return;
  var pages=b.querySelector('.book-pages'),sp=[].slice.call(b.querySelectorAll('.spread')),tabs=[].slice.call(b.querySelectorAll('.book-tabs button')),pause=b.querySelector('.book-pause');
  var phone=matchMedia('(max-width: 760px)'),at=0,seen=false,over=false,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,auto=!calm,timer,turning;
  b.classList.add('on');
  function settle(){clearTimeout(turning);b.classList.remove('go');sp.forEach(function(s,i){s.classList.toggle('now',i===at)})}
  function show(n,quick){
    var from=at;settle();
    at=(n+sp.length)%sp.length;b.classList.toggle('turned',at===1);
    if(quick||calm||phone.matches||at===from)settle();
    else{void b.offsetWidth;b.classList.add('go');turning=setTimeout(settle,1150)}
    tabs.forEach(function(t,i){t.setAttribute('aria-pressed',i===at)});
    sp.forEach(function(s,i){[].forEach.call(s.children,function(p){p.inert=!phone.matches&&i!==at})});
    if(phone.matches&&quick!=='keep')pages.scrollTo({left:at*pages.clientWidth,behavior:quick||n>=sp.length||n<0?'instant':'smooth'});
  }
  function plan(){clearTimeout(timer);pause.textContent=auto?'Pause':'Play';if(auto&&seen&&!over&&!phone.matches)timer=setTimeout(function(){show(at+1);plan()},8000)}
  function pick(n){auto=false;show(n);plan()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)})});
  b.querySelectorAll('.book-arrow').forEach(function(a){a.addEventListener('click',function(){pick(at+Number(a.dataset.step))})});
  pause.addEventListener('click',function(){auto=!auto;over=false;plan()});
  var c=b.querySelector('.book-cover');
  c.addEventListener('mouseenter',function(){over=true;plan()});c.addEventListener('mouseleave',function(){over=false;plan()});
  c.addEventListener('focusin',function(){over=true;plan()});c.addEventListener('focusout',function(){over=false;plan()});
  c.addEventListener('touchstart',function(){auto=false;plan()},{passive:true});
  pages.addEventListener('scroll',function(){if(!phone.matches)return;var n=Math.round(pages.scrollLeft/pages.clientWidth);if(n!==at)show(n,'keep')},{passive:true});
  phone.addEventListener('change',function(){pages.scrollLeft=0;show(at,true);plan()});
  function hash(){var i=sp.map(function(s){return s.id}).indexOf(location.hash.slice(1));if(i>=0){auto=false;show(i,true);plan()}}
  addEventListener('hashchange',hash);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;plan()},{threshold:.4}).observe(c);
  show(0,true);hash();plan();
})();
// Maths Mastery growth line: draws itself once when it comes on screen.
(function(){
  var g=document.querySelector('.grow');
  if(!g||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  g.classList.add('wait');
  var o=new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting){g.classList.remove('wait');o.disconnect()}},{threshold:.6});o.observe(g);
})();
// Visit counting with Google Analytics. Nothing loads from Google unless the visitor chooses Allow.
// Only the pages that use this file are counted: the children's learning tools never are.
(function(){
  var ID='G-NC0YJP7L3X',KEY='upleaf-analytics',on=false;
  var live=/(^|\.)upleaf\.org$/.test(location.hostname);
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function gtag(){window.dataLayer.push(arguments)}
  function start(){
    if(on)return;on=true;if(!live)return;
    window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function stop(){
    on=false;window['ga-disable-'+ID]=true;
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n))['',';domain=.upleaf.org'].forEach(function(d){document.cookie=n+'=;max-age=0;path=/'+d})});
  }
  function send(name){if(!on)return;if(live)gtag('event',name);else console.log('Analytics test:',name)}
  // Each important click gets its own plain name, so it can be read directly in the Events report.
  function nameOf(a){
    var h=a.getAttribute('href')||'',need=a.getAttribute('data-need')||(h.match(/[?&]need=(\w+)/)||[])[1],m;
    if(need)return{demo:'click_book_a_demo',maths:'click_register_maths',pricing:'click_ask_pricing',redesign:'click_course_redesign'}[need]||'click_request';
    if(/calendly\.com/.test(h))return'click_book_free_session';
    if(/^mailto:/.test(h))return/Maths/.test(h)?'click_ask_maths_pricing':'click_email';
    if(/linkedin\.com/.test(h))return'click_linkedin';
    if(/onboarding-dashboard\//.test(h))return'open_onboarding_demo';
    if(/christmas-offer\//.test(h))return'click_christmas_offer';
    if(m=h.match(/leadership-lab\/([\w-]+)\.html/))return'open_leadership_'+(m[1]==='index'?'lab':m[1].replace(/-/g,'_'));
    if(m=h.match(/(ai-upskilling-game|english-adventure|finnish-course|formula-inventors-lab|fraction-explorers|hero-stories|maths-mastery-demo|uk-us-pronunciation|uk-hard-words)\//))return'open_'+m[1].replace(/-/g,'_');
  }
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]'),n=a&&nameOf(a);if(n)send(n)},true);
  if(reqForm)reqForm.addEventListener('submit',function(){send('request_form_sent')});
  function ask(){
    if(document.querySelector('.consent'))return;
    var up=document.querySelector('.brand[href^="../"],a[href^="../index.html"]')?'../':'',d=document.createElement('div');
    d.className='consent';d.setAttribute('role','region');d.setAttribute('aria-label','Visit counting');
    d.innerHTML='<p>May we count your visit? It shows us which pages help people. No names, no adverts. <a href="'+up+'privacy.html">Privacy notice</a></p><div><button type="button" class="button" data-v="no">No thanks</button><button type="button" class="button" data-v="yes">Allow</button></div>';
    d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-v');put(v);d.remove();if(v==='yes')start();else stop()});
    document.body.appendChild(d);
  }
  var saved=get();if(saved==='yes')start();else if(saved!=='no')ask();
})();
