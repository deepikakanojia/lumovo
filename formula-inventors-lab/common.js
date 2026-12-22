/* Formula Inventors Lab: shared progress, levels and helpers (no backend needed) */
(function () {
  var KEY = 'fil.v1';
  /* To add a topic: add one entry here and create the matching .html file. */
  var MODS = {
    units:         {file:'units.html',         name:'Units & Measuring', icon:'📏', cls:'soft-pink',   total:2, blurb:'Why do we measure? Discover why length, area and volume use different units.'},
    perimeter:     {file:'perimeter.html',     name:'Perimeter',         icon:'🧵', cls:'soft-purple', total:3, blurb:'Walk around shapes, fence a garden and find out why the same fence can enclose very different gardens.'},
    area:          {file:'area.html',          name:'Area',              icon:'🟦', cls:'soft-teal',   total:4, blurb:'Cover rectangles with tiles, cut triangles, and turn a circle into a rectangle.'},
    volume:        {file:'volume.html',        name:'Volume',            icon:'🧊', cls:'soft-orange', total:2, blurb:'Stack unit cubes into boxes and discover why three dimensions are multiplied.'},
    circumference: {file:'circumference.html', name:'Circumference',     icon:'🧵', cls:'soft-teal',   total:7, blurb:'Become a circle detective: find π with thread and invent C = 2πr.'},
    challenges:    {file:'challenges.html',    name:'Invent & Solve',    icon:'🧠', cls:'soft-purple', total:1, blurb:'Meet shapes you have never seen and invent your own solution.'}
  };
  var LV = [['Explorer',0],['Investigator',3],['Problem Solver',7],['Formula Inventor',12],['Master Mathematician',18]];
  var AGES = [['6-8','Ages 6–8','Explore and discover'],['9-11','Ages 9–11','Experiment and understand'],['12-14','Ages 12–14','Investigate and connect'],['15-16','Ages 15–16','Apply and master']];
  var st = {age:'9-11', done:{}, count:{}};
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) st = Object.assign(st, s); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function mod() { return document.body.dataset.module; }
  function got(m) { return m === 'circumference' ? (st.count.circumference || 0) : Object.keys(st.done[m] || {}).length; }
  function stars() { var n = 0; for (var m in MODS) n += got(m); return n; }
  function level() { var n = stars(), r = LV[0]; LV.forEach(function (l) { if (n >= l[1]) r = l; }); return r[0]; }
  function toast(t) { var e = document.getElementById('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 2600); }
  function paint() {
    var m = mod(); if (!m || !MODS[m]) return;
    var n = got(m), t = MODS[m].total, a = document.getElementById('progressText');
    if (a) { a.textContent = n + ' of ' + t + ' missions explored'; document.getElementById('progressFill').style.width = (n / t * 100) + '%'; document.getElementById('starCount').textContent = '⭐ ' + n + ' stars · ' + level(); }
  }
  function applyAge() {
    document.querySelectorAll('[data-age]').forEach(function (e) { e.classList.toggle('on', e.dataset.age.split(' ').indexOf(st.age) > -1); });
    var sel = document.getElementById('ageSel'); if (sel) sel.value = st.age;
    document.querySelectorAll('.lvl').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lvl === st.age); });
  }
  window.FIL = {
    MODS: MODS, LV: LV, AGES: AGES, stars: stars, level: level, got: got, toast: toast, applyAge: applyAge,
    age: function () { return st.age; },
    setAge: function (a) { st.age = a; save(); applyAge(); },
    complete: function (id) {
      var m = mod(); st.done[m] = st.done[m] || {};
      var first = !st.done[m][id]; st.done[m][id] = 1; save(); paint();
      toast(first ? 'Mission saved! ⭐ ' + level() : 'Already saved. Keep exploring and explaining your thinking.');
    },
    report: function (m, n) { st.count[m] = n; save(); },
    reset: function () { st.done = {}; st.count = {}; save(); }
  };
  window.complete = function (id) { FIL.complete(id); };
  document.addEventListener('DOMContentLoaded', function () {
    var sel = document.getElementById('ageSel');
    if (sel) { sel.innerHTML = AGES.map(function (a) { return '<option value="' + a[0] + '">' + a[1] + '</option>'; }).join(''); sel.onchange = function () { FIL.setAge(sel.value); }; }
    paint(); applyAge();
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
