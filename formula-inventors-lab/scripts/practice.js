/* Practice engine for Formula Inventors Lab. Content lives in data/*.js */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.SEMI, KEY = 'fil.prac.semi';
  let store = {}; try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(',', '.');
  const same = (a, b) => { const x = parseFloat(norm(a)), y = parseFloat(norm(b)); return (isFinite(x) && isFinite(y) && /^[\d.\-]+$/.test(norm(a))) ? Math.abs(x - y) < 0.006 : norm(a) === norm(b); };
  const quill = '<svg viewBox="0 0 64 64" aria-hidden="true"><line x1="32" y1="6" x2="32" y2="14" stroke="#51428e" stroke-width="3"/><circle cx="32" cy="6" r="4" fill="#ffc93c"/><rect x="8" y="14" width="48" height="40" rx="14" fill="#fff" stroke="#51428e" stroke-width="3"/><circle cx="23" cy="32" r="5" fill="#7357d8"/><circle cx="41" cy="32" r="5" fill="#7357d8"/><path d="M22 44q10 8 20 0" fill="none" stroke="#51428e" stroke-width="3" stroke-linecap="round"/></svg>';
  const say = m => { $('#qsay').textContent = m; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const goTo = el => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });

  // ---------- Diagram: a semicircle with tappable parts
  function figure(o) {
    const g = (id, d, col, w, extra = '', fill = '') => `<g class="hs" data-id="${id}" tabindex="0" role="button" aria-label="${id === 'arc' ? 'curved edge' : id === 'diam' ? 'straight edge' : id === 'rad' ? 'radius' : 'space inside'}"><path class="hit" d="${d}"/><path class="v ${fill ? 'f' : ''}" d="${d}" stroke="${col}" stroke-width="7" fill="${fill || 'none'}" ${extra} stroke-linecap="round"/></g>`;
    return `<svg class="fig" viewBox="0 0 360 210" role="img" aria-label="${o.alt}">
      ${g('area', 'M60 170A120 120 0 0 1 300 170Z', 'transparent', 0, '', '#e3f6f1')}
      ${g('arc', 'M60 170A120 120 0 0 1 300 170', '#7357d8', 7)}
      ${g('diam', 'M60 170L300 170', '#e58a35', 7)}
      ${o.rad ? g('rad', 'M180 170L180 50', '#168b83', 5, 'stroke-dasharray="8 6"') : ''}
      <circle cx="180" cy="170" r="4.5" fill="#20243a"/>
      ${o.dText ? `<text x="180" y="196" text-anchor="middle" font-size="17" font-weight="700" fill="#b35f14">${o.dText}</text>` : ''}
      ${o.radText ? `<text x="190" y="118" font-size="17" font-weight="700" fill="#0f6e68">${o.radText}</text>` : ''}
      ${o.topText ? `<text x="180" y="28" text-anchor="middle" font-size="17" font-weight="700" fill="#51428e">${o.topText}</text>` : ''}</svg>`;
  }

  // ---------- Step bodies. Each returns {check, reveal}
  function bodyEq(s, box) {
    const slots = [];
    box.innerHTML = s.rows.map(r => `<div class="eqrow">${r.map(t => typeof t === 'string' ? `<span>${t}</span>` : (slots.push(t), t.o
      ? `<button class="slot pick" data-i="${slots.length - 1}" aria-label="blank ${slots.length}">▢</button>`
      : `<input class="slot" inputmode="decimal" data-i="${slots.length - 1}" style="width:${(t.w || 4) + 1.5}em" aria-label="blank ${slots.length}" autocomplete="off">`)).join('')}</div>`).join('') + '<div class="tray" hidden></div>';
    const tray = $('.tray', box); let active = null;
    $$('.pick', box).forEach(b => b.onclick = () => { active = b; const t = slots[b.dataset.i]; tray.hidden = false; tray.innerHTML = t.o.map(o => `<button class="chip">${o}</button>`).join(''); $$('.chip', tray).forEach(c => c.onclick = () => { b.textContent = c.textContent; b.dataset.v = c.textContent; tray.hidden = true; b.classList.remove('bad'); b.focus(); }); });
    const val = b => b.tagName === 'INPUT' ? b.value : (b.dataset.v || '');
    return {
      check() {
        let msg = '', ok = true, empty = false;
        $$('.slot', box).forEach(b => { const t = slots[b.dataset.i], v = val(b); if (!v.trim()) { empty = true; ok = false; return; }
          if (same(v, t.a)) { b.classList.remove('bad'); b.classList.add('ok'); } else { ok = false; b.classList.remove('ok'); b.classList.add('bad'); if (!msg) msg = (t.wrong && t.wrong[norm(v)]) || (t.wrong && Object.keys(t.wrong).length && t.wrong[v]) || 'Not quite. Read the step again, use a hint if you like, and try once more.'; } });
        if (empty && !msg) msg = 'Fill in every box first.';
        if (ok) $$('.slot', box).forEach(b => b.disabled = true);
        return { ok, msg };
      },
      reveal() { $$('.slot', box).forEach(b => { const t = slots[b.dataset.i]; if (b.tagName === 'INPUT') b.value = t.a; else { b.textContent = t.a; b.dataset.v = t.a; } }); }
    };
  }

  function bodySpot(s, box, fig) {
    const hs = $$('.hs', fig);
    const tog = e => { e.classList.toggle('sel'); e.setAttribute('aria-pressed', e.classList.contains('sel')); };
    hs.forEach(e => { e.classList.remove('sel'); e.onclick = () => { if (!box.closest('.step').classList.contains('done')) tog(e); }; e.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); e.onclick(); } }; });
    box.innerHTML = '<p class="small">👆 Tap the diagram above. Tap again to un-select.</p>';
    return {
      check() {
        const sel = hs.filter(e => e.classList.contains('sel')).map(e => e.dataset.id);
        const bad = sel.find(i => !s.ans.includes(i));
        if (bad) return { ok: false, msg: (s.msgs && s.msgs[bad]) || 'That one is not needed. Think again.' };
        if (!sel.length) return { ok: false, msg: 'Tap the diagram first, then press Check step.' };
        if (sel.length < s.ans.length) return { ok: false, msg: s.miss || 'Good so far. Is there anything else?' };
        return { ok: true, msg: '' };
      },
      reveal() { hs.forEach(e => e.classList.toggle('sel', s.ans.includes(e.dataset.id))); }
    };
  }

  function bodyMatch(s, box) {
    const place = {}; let pick = null;
    box.innerHTML = `<div class="tray" id="mt">${s.chips.map(c => `<button class="chip" draggable="true" data-c="${c}">${c}</button>`).join('')}</div>
      <div class="zones">${s.zones.map((z, i) => `<div class="zrow"><b>${z[0]}</b><button class="zone" data-z="${i}">drop here</button></div>`).join('')}</div>`;
    const redraw = () => { $$('.zone', box).forEach(z => { const c = place[z.dataset.z]; z.textContent = c || 'drop here'; z.classList.remove('ok', 'bad'); }); $$('.chip', box).forEach(ch => { ch.hidden = Object.values(place).includes(ch.dataset.c); ch.classList.toggle('sel', pick === ch.dataset.c); }); };
    const put = (zi, c) => { place[zi] = c; pick = null; redraw(); };
    box.onclick = e => { const ch = e.target.closest('.chip'), z = e.target.closest('.zone'); if (ch) { pick = ch.dataset.c; redraw(); } else if (z) { if (pick) put(z.dataset.z, pick); else if (place[z.dataset.z]) { delete place[z.dataset.z]; redraw(); } } };
    box.ondragstart = e => { const ch = e.target.closest('.chip'); if (ch) e.dataTransfer.setData('text/plain', ch.dataset.c); };
    box.ondragover = e => { if (e.target.closest('.zone')) e.preventDefault(); };
    box.ondrop = e => { const z = e.target.closest('.zone'); if (z) { e.preventDefault(); put(z.dataset.z, e.dataTransfer.getData('text/plain')); } };
    return {
      check() { let ok = true, empty = false; $$('.zone', box).forEach(z => { const c = place[z.dataset.z]; if (!c) { empty = true; ok = false; return; } const good = c === s.zones[z.dataset.z][1]; z.classList.add(good ? 'ok' : 'bad'); if (!good) ok = false; });
        return { ok, msg: ok ? '' : empty ? 'Place a fact in every box first.' : 'Some facts are in the wrong place. Ask: what am I given, and what is needed before the final answer?' }; },
      reveal() { s.zones.forEach((z, i) => place[i] = z[1]); redraw(); $$('.zone', box).forEach(z => z.classList.add('ok')); }
    };
  }

  function bodySlider(s, box) {
    box.innerHTML = `<label>r = <b id="sv">${s.start}</b> m <input class="sl" type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.start}" aria-label="radius in metres"></label>
      <p>Frame length = <b id="so"></b> m</p>`;
    const inp = $('input', box), up = () => { $('#sv').textContent = inp.value; $('#so').textContent = +(s.fn(+inp.value)).toFixed(2); }; inp.oninput = up; up();
    return { check() { const ok = Math.abs(s.fn(+inp.value) - s.target) < 0.02; return { ok, msg: ok ? '' : 'Not yet. Slide until the frame matches, then lock it in.' }; }, reveal() { inp.value = s.target / s.fn(1); up(); } };
  }

  // ---------- A question run
  let cur = null;
  function start(qi, variant) {
    const spec = D.questions[qi], v = variant % spec.sets.length, q = spec.make(spec.sets[v]);
    cur = { qi, v, q, hints: 0, stars: { done: 0, predict: 0, explain: 0 }, pred: null };
    const el = $('#stage');
    el.innerHTML = `<div class="card"><span class="tag">${q.level}</span> <b>${q.name}</b> <small>· ${q.time}, no timer</small>
      <p>${q.story}</p><div id="figbox">${figure(q.fig)}</div>
      <div id="pred"><p><b>🔮 ${q.predict.q}</b></p><div class="row">${q.predict.opts.map(o => `<button class="chip" data-p="${o}">${o}</button>`).join('')}<button class="btn sec" id="skip">Skip</button></div></div></div><div id="steps"></div><div id="after"></div>`;
    const begin = () => { $('#pred .row').innerHTML = cur.pred ? `<span>You predicted: <b>${cur.pred}</b></span>` : '<span>No prediction this time. That is okay.</span>'; renderStep(0); };
    $$('#pred [data-p]').forEach(b => b.onclick = () => { cur.pred = b.dataset.p; cur.stars.predict = 1; say(q.predict.say); begin(); });
    $('#skip').onclick = () => { say('No problem. Let us begin.'); begin(); };
    say('Read the story, make a prediction, then we will go step by step. Hints are free to use!');
    goTo(el);
  }

  function renderStep(k) {
    const q = cur.q, s = q.steps[k], n = q.steps.length, box = document.createElement('div');
    box.className = 'step';
    box.innerHTML = `<h3>${s.bonus ? '⭐ Bonus · ' : ''}Step ${k + 1} of ${n} · ${s.title}</h3><div class="dots" aria-hidden="true">${q.steps.map((_, i) => i < k ? '●' : i === k ? '◉' : '○').join(' ')}</div><p>${s.prompt}</p><div class="body"></div>
      <div class="row"><button class="btn chk">Check step</button><button class="btn sec hb">💡 Hint (${s.hints.length} available)</button></div><div class="hints"></div><div class="fb" role="status" aria-live="polite"></div>`;
    $('#steps').appendChild(box);
    const body = $('.body', box), type = s.t;
    const h = type === 'eq' ? bodyEq(s, body) : type === 'spot' ? bodySpot(s, body, $('#figbox')) : type === 'match' ? bodyMatch(s, body) : bodySlider(s, body);
    let hi = 0, tries = 0; const hb = $('.hb', box), fb = $('.fb', box);
    hb.onclick = () => { if (hi < s.hints.length) { $('.hints', box).insertAdjacentHTML('beforeend', `<div class="hint">💡 ${s.hints[hi++]}</div>`); cur.hints++; if (hi >= s.hints.length) { hb.disabled = true; hb.textContent = 'No more hints'; } } };
    $('.chk', box).onclick = () => {
      const r = h.check(); fb.className = 'fb ' + (r.ok ? 'ok' : 'no');
      if (r.ok) { box.classList.add('done'); fb.textContent = '✓ Yes!'; box.insertAdjacentHTML('beforeend', `<div class="why">${s.why}</div>`); $('.row', box).hidden = true; say(['Nice thinking!', 'You are getting it!', 'Great step!'][k % 3]);
        if (k + 1 < n) renderStep(k + 1); else finish(); }
      else { tries++; fb.textContent = '✗ ' + r.msg; say('Mistakes are clues. Try again.');
        if (tries >= 2 && !$('.show', box)) { const b = document.createElement('button'); b.className = 'btn sec show'; b.textContent = 'Show me this step'; b.onclick = () => { h.reveal(); fb.className = 'fb'; fb.textContent = 'Here it is. Read why, then press Check step.'; }; $('.row', box).appendChild(b); } }
    };
    goTo(box);
  }

  function finish() {
    cur.stars.done = 1; const q = cur.q, r = q.reflect;
    $('#after').innerHTML = `<div class="card"><p><b>🔍 ${q.reveal}</b></p><p><b>Explain it:</b> ${r.q}</p><div class="tray" id="rf">${r.opts.map((o, i) => `<button class="chip" data-i="${i}">${o}</button>`).join('')}</div><div class="fb" id="rfb" role="status" aria-live="polite"></div></div>`;
    $$('#rf .chip').forEach(b => b.onclick = () => { if (+b.dataset.i === r.a) { cur.stars.explain = 1; $('#rfb').className = 'fb ok'; $('#rfb').textContent = '✓ ' + r.why; $$('#rf .chip').forEach(x => x.disabled = true); results(); } else { $('#rfb').className = 'fb no'; $('#rfb').textContent = '✗ Not quite. Which reason fits what we did? Try another.'; } });
    goTo($('#after'));
  }

  function results() {
    const st = cur.stars, n = st.done + st.predict + st.explain, q = cur.q;
    const key = q.level; store[key] = { stars: Math.max(n, (store[key] || {}).stars || 0) }; save();
    const next = cur.qi < D.questions.length - 1;
    $('#after').insertAdjacentHTML('beforeend', `<div class="card res"><h3>🏅 Mission complete: ${q.badge}</h3><div class="stars" aria-label="${n} of 3 stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</div>
      <ul><li>${st.done ? '★' : '☆'} Finished every step</li><li>${st.predict ? '★' : '☆'} Made a prediction before solving</li><li>${st.explain ? '★' : '☆'} Explained why it works</li></ul>
      <p>Hints used: <b>${cur.hints}</b>. Using hints is part of learning, so there is no penalty.</p>
      <div class="row"><button class="btn" id="again">Try new numbers</button>${next ? '<button class="btn sec" id="nextq">Next level →</button>' : '<a class="btn sec" href="perimeter.html" style="text-decoration:none;display:inline-flex;align-items:center">Back to Perimeter</a>'}</div></div>`);
    $('#again').onclick = () => start(cur.qi, cur.v + 1);
    if (next) $('#nextq').onclick = () => { pickLevel(cur.qi + 1); };
    say('Mission complete! 🎉'); refreshTabs(); goTo($('#after').lastElementChild);
  }

  // ---------- Example + true/false
  function renderExample() {
    const e = D.example; let i = 0;
    $('#stage').innerHTML = `<div class="card ex"><span class="tag">Example</span> <b>Sofia’s flower bed</b><div>${figure(e.fig)}</div><ol id="exl"></ol>
      <div class="row"><button class="btn" id="exn">Show the next step →</button></div></div>
      <div class="card" id="tfc" hidden><b>Quick check: true or false?</b><div id="tfl"></div></div>`;
    $('#exn').onclick = () => { const s = e.steps[i++]; $('#exl').insertAdjacentHTML('beforeend', `<li><b>${s[0]}.</b> ${s[1]}<details><summary>Why this step?</summary><div class="why">${s[2]}</div></details></li>`); if (i >= e.steps.length) { $('#exn').hidden = true; $('#tfc').hidden = false; renderTF(); } };
    $('#exn').click(); say('Watch how Sofia thinks. Open “Why this step?” whenever you wonder.');
  }
  function renderTF() {
    $('#tfl').innerHTML = D.tf.map((t, i) => `<div class="step"><p>${t.s}</p><div class="row"><button class="chip" data-i="${i}" data-v="true">True</button><button class="chip" data-i="${i}" data-v="false">False</button></div><div class="fb" role="status" aria-live="polite"></div></div>`).join('');
    $$('#tfl .chip').forEach(b => b.onclick = () => { const t = D.tf[b.dataset.i], ok = (b.dataset.v === 'true') === t.a, fb = $('.fb', b.closest('.step')); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? '✓ ' : '✗ Not quite. ') + t.why; });
  }

  // ---------- Level tabs
  const tabs = [['Example', 'Start here']].concat(D.questions.map((q, i) => [['Beginner', 'Normal', 'Hard'][i], ['Boundary Spotter', 'Radius Finder', 'Equation Detective'][i]]));
  function refreshTabs() { $('#tabs').innerHTML = tabs.map((t, i) => { const s = i ? (store[t[0]] || {}).stars : null; return `<button class="tab" data-i="${i}" aria-pressed="${i === active}">${t[0]}<small>${s ? '★'.repeat(s) + '☆'.repeat(3 - s) : t[1]}</small></button>`; }).join(''); $$('#tabs .tab').forEach(b => b.onclick = () => pickLevel(+b.dataset.i)); }
  let active = 0;
  function pickLevel(i) { active = i; refreshTabs(); if (i === 0) renderExample(); else start(i - 1, 0); }

  document.addEventListener('DOMContentLoaded', () => { $('#quill').innerHTML = quill; refreshTabs(); renderExample(); });
  window.PRAC = { start, pickLevel };
})();
