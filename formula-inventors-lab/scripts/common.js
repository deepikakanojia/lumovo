/* Formula Inventors Lab: shared progress, pagination and helpers (no backend needed). Audience: ages 8-14. */
(function () {
  var KEY = 'fil.v1';
  /* To add a topic: add one entry to MODS (and to ORDER), then create the matching .html file. */
  var MODS = {
    units:         {file:'units.html',          name:'Units & Measuring',            icon:'📏', cls:'soft-pink',   total:2, blurb:'Why do we measure? Discover why length, area and volume use different units.'},
    perimeter:     {file:'perimeter.html',      name:'Perimeter',                    icon:'🧵', cls:'soft-purple', total:3, blurb:'Walk around shapes, fence a garden and find out why the same fence can enclose very different gardens.'},
    area:          {file:'area.html',           name:'Area',                         icon:'🟦', cls:'soft-teal',   total:4, blurb:'Cover rectangles with tiles, cut triangles, and turn a circle into a rectangle.'},
    quadrilaterals:{file:'quadrilaterals.html', name:'Parallelograms & Trapeziums',  icon:'🔷', cls:'soft-pink',   total:3, blurb:'Cut, slide, copy and flip shapes into rectangles to discover their area rules.'},
    circumference: {file:'circumference.html',  name:'Circumference',                icon:'🧵', cls:'soft-teal',   total:7, blurb:'Become a circle detective: find π with thread and invent C = 2πr.'},
    sectors:       {file:'sectors.html',        name:'Sectors & Quarter Circles',    icon:'🍕', cls:'soft-orange', total:3, blurb:'Slice a circle and find the area, arc and perimeter of any slice.'},
    volume:        {file:'volume.html',         name:'Volume',                       icon:'🧊', cls:'soft-orange', total:2, blurb:'Stack unit cubes into boxes and discover why three dimensions are multiplied.'},
    solids:        {file:'solids.html',         name:'Prisms, Cylinders & Pyramids', icon:'🥫', cls:'soft-teal',   total:3, blurb:'Stack layers, unroll a cylinder, and pour sand into a prism to find a pyramid’s fraction.'},
    challenges:    {file:'challenges.html',     name:'Invent & Solve',               icon:'🧠', cls:'soft-purple', total:1, blurb:'Meet shapes you have never seen and invent your own solution.'}
  };
  /* Page order used by the pagination bar on every page. */
  var ORDER = ['index','shape-scientist-lab','units','perimeter','area','quadrilaterals','circumference','sectors','practice-semicircle','volume','solids','challenges'];
  var EXTRA = {index:'Home', 'shape-scientist-lab':'Shape Scientist Lab', 'practice-semicircle':'Practice: semicircle'};
  var LV = [['Explorer',0],['Investigator',4],['Problem Solver',10],['Formula Inventor',17],['Master Mathematician',25]];
  var st = {done:{}, count:{}};
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) st = Object.assign(st, s); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  /* Starter lab: a child finishes missions 1 to 7 of shape-scientist-lab.html before the topics open.
     Children who already have topic stars, and browsers that cannot save, are never locked out. */
  var CORE = 7;
  function lab() { try { return JSON.parse(localStorage.getItem('ssl_done')) || {}; } catch (e) { return {}; } }
  function labCore() { var d = lab(), n = 0; for (var i = 0; i < CORE; i++) if (d[i]) n++; return n; }
  function canSave() { try { localStorage.setItem('fil.t', '1'); localStorage.removeItem('fil.t'); return true; } catch (e) { return false; } }
  function topicStars() { var n = 0; for (var m in MODS) n += got(m); return n; }
  function unlocked() { return !!st.open || labCore() >= CORE || topicStars() > 0 || !canSave(); }
  function mod() { return document.body.dataset.module; }
  function got(m) { return m === 'circumference' ? (st.count.circumference || 0) : Object.keys(st.done[m] || {}).length; }
  function stars() { return topicStars() + Object.keys(lab()).length; }
  function level() { var n = stars(), r = LV[0]; LV.forEach(function (l) { if (n >= l[1]) r = l; }); return r[0]; }
  function toast(t) { var e = document.getElementById('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 2600); }
  function paint() {
    var m = mod(); if (!m || !MODS[m]) return;
    var n = got(m), t = MODS[m].total, a = document.getElementById('progressText');
    if (a) { a.textContent = n + ' of ' + t + ' missions explored'; document.getElementById('progressFill').style.width = (n / t * 100) + '%'; document.getElementById('starCount').textContent = '⭐ ' + n + ' stars · ' + level(); }
  }
  window.FIL = {
    MODS: MODS, LV: LV, stars: stars, level: level, got: got, toast: toast,
    complete: function (id) {
      var m = mod(); st.done[m] = st.done[m] || {};
      var first = !st.done[m][id]; st.done[m][id] = 1; save(); paint();
      toast(first ? 'Mission saved! ⭐ ' + level() : 'Already saved. Keep exploring and explaining your thinking.');
    },
    report: function (m, n) { st.count[m] = n; save(); },
    unlocked: unlocked, labCore: labCore, CORE: CORE,
    unlock: function () { st.open = 1; save(); },
    reset: function () { st.done = {}; st.count = {}; st.open = 0; save(); try { localStorage.removeItem('ssl_done'); localStorage.removeItem('cdl'); } catch (e) {} }
  };
  window.complete = function (id) { FIL.complete(id); };

  /* ---------- pagination ---------- */
  function pageKey() { var seg = location.pathname.split('/').pop().replace(/\.html?$/, ''); return seg || 'index'; }
  if (pageKey() !== 'index' && ORDER.indexOf(pageKey()) > 0 && !unlocked()) location.replace('index.html#start');
  function title(k) { return EXTRA[k] || (MODS[k] && MODS[k].name) || k; }
  function href(k) { return k + '.html'; }
  var css = document.createElement('style');
  css.textContent = '.pager{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:36px auto 6px;max-width:1500px;padding:0 18px;font:600 15px system-ui,sans-serif}' +
    '.pager a,.secpager button{text-decoration:none;color:#51428e;background:#fff;border:2px solid #d8d0f7;border-radius:12px;padding:10px 16px;min-height:44px;display:inline-flex;align-items:center;font:600 15px system-ui,sans-serif;cursor:pointer}' +
    '.pager a:hover,.secpager button:hover{background:#7357d8;color:#fff;border-color:#7357d8}.pager a:focus-visible,.secpager button:focus-visible{outline:3px solid #ffb400;outline-offset:2px}' +
    '.pg-nums{list-style:none;display:flex;gap:6px;padding:0;margin:0;flex-wrap:wrap;justify-content:center}.pg-nums a{min-width:44px;justify-content:center;padding:8px}' +
    '.pg-nums a[aria-current=page]{background:#7357d8;color:#fff;border-color:#7357d8}.pg-count{text-align:center;color:#6b7194;font:14px system-ui,sans-serif;margin:4px 0 24px}' +
    '.secpager{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px;color:#6b7194;font:14px system-ui,sans-serif}' +
    '.card.wide{grid-column:1/-1!important}@media(max-width:700px){.pg-nums{display:none}.pager a{flex:1;justify-content:center}}';
  document.head.appendChild(css);
  function pager() {
    var i = ORDER.indexOf(pageKey()); if (i < 0 || (i === 0 && !unlocked())) return;
    var prev = ORDER[i - 1], next = ORDER[i + 1], nav = document.createElement('nav');
    nav.className = 'pager'; nav.setAttribute('aria-label', 'Page navigation');
    nav.innerHTML = (prev ? '<a rel="prev" href="' + href(prev) + '">← ' + title(prev) + '</a>' : '<span></span>') +
      '<ol class="pg-nums">' + ORDER.map(function (k, j) { return '<li><a href="' + href(k) + '" title="' + title(k) + '"' + (j === i ? ' aria-current="page"' : '') + '>' + (j + 1) + '</a></li>'; }).join('') + '</ol>' +
      (next ? '<a rel="next" href="' + href(next) + '">' + title(next) + ' →</a>' : '<span></span>');
    var count = document.createElement('p'); count.className = 'pg-count'; count.textContent = 'Page ' + (i + 1) + ' of ' + ORDER.length + ' · ' + title(ORDER[i]);
    var host = document.querySelector('footer');
    if (host) { host.parentNode.insertBefore(nav, host); host.parentNode.insertBefore(count, host); }
    else { (document.querySelector('.pw') || document.body).appendChild(nav); (document.querySelector('.pw') || document.body).appendChild(count); }
  }
  function sectionPager() {
    var tabs = [].slice.call(document.querySelectorAll('.tab')), lessons = [].slice.call(document.querySelectorAll('.lesson'));
    if (tabs.length < 2 || !lessons.length) return;
    var k = ORDER.indexOf(pageKey());
    lessons.forEach(function (l, i) {
      var d = document.createElement('div'); d.className = 'secpager';
      var first = i === 0, last = i === lessons.length - 1;
      d.innerHTML = '<button type="button" data-d="-1">← ' + (first ? (k > 0 ? 'Previous page' : 'Start') : 'Previous section') + '</button><span>Section ' + (i + 1) + ' of ' + lessons.length + '</span><button type="button" data-d="1">' + (last ? (k < ORDER.length - 1 ? 'Next page' : 'End') : 'Next section') + ' →</button>';
      d.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var j = i + (+b.dataset.d);
        if (j < 0) { if (k > 0) location.href = href(ORDER[k - 1]); return; }
        if (j >= lessons.length) { if (k < ORDER.length - 1) location.href = href(ORDER[k + 1]); return; }
        tabs[j].click(); window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
      });
      l.appendChild(d);
    });
  }
  function balance() {
    document.querySelectorAll('.lesson, main.w > section').forEach(function (c) {
      var cards = [].slice.call(c.children).filter(function (x) { return x.classList.contains('card'); });
      if (cards.length % 2 === 1) cards[cards.length - 1].classList.add('wide');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    paint(); balance(); sectionPager(); pager();
    document.querySelectorAll('[data-check]').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = b.closest('.chk'), i = box.querySelector('input'), v = parseFloat(i.value.replace(',', '.')), f = box.querySelector('.feedback');
        var ok = Math.abs(v - parseFloat(i.dataset.a)) < 0.01;
        f.textContent = ok ? '✓ Yes! ' + (i.dataset.why || '') : 'Not quite. ' + (i.dataset.hint || 'Check your working and try again. Mistakes help us learn.');
      });
    });
  });
})();
function toggleAnswer(id){document.getElementById(id).classList.toggle('show')}

document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.lesson').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById(b.dataset.tab).classList.add('active');window.scrollTo({top:document.querySelector('main').offsetTop-5,behavior:'smooth'})}));
document.querySelectorAll('.quiz-options').forEach(group=>{group.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{group.querySelectorAll('button').forEach(b=>b.classList.remove('correct','wrong'));let ok=btn.textContent===group.dataset.answer;btn.classList.add(ok?'correct':'wrong');let f=group.nextElementSibling;if(f&&f.classList.contains('feedback'))f.textContent=ok?'✓ Exactly! Explain why that choice makes sense.':'Not quite. Think about what is being measured and try again.'}))});
