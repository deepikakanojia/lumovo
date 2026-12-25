/* Maths Mastery card: Quill walks round one garden after another, by itself, and the child sees where the perimeter rule comes from. */
(function () {
  var box = document.getElementById('fence'); if (!box) return;
  var SHAPES = [[5, 3], [3, 3], [6, 3]], turn = 0, L = 5, W = 3, n = 0, timer = 0, seen = false, held = false, U = 54, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return box.querySelector(s); };
  box.innerHTML =
    '<ol class="fw-steps"><li>Count</li><li>See the pattern</li><li>Find the rule</li></ol>' +
    '<svg class="fw-svg" viewBox="0 0 480 306" role="img" aria-label="A robot walks round a rectangular garden, one metre at a time"></svg>' +
    '<p class="fw-say"></p><div class="fw-eq"></div>' +
    (still ? '' : '<button type="button" class="fw-hold" aria-label="Pause the animation"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M8 5v14M16 5v14"/><path class="p2" d="M8 5l11 7-11 7z"/></svg></button>');
  var svg = $('.fw-svg'), say = $('.fw-say'), eq = $('.fw-eq'), steps = box.querySelectorAll('.fw-steps li');
  function total() { return 2 * (L + W); }
  function at(k) { var x = 240 - L * U / 2, y = 160 - W * U / 2; k = k % total();
    if (k <= L) return [x + k * U, y]; k -= L; if (k <= W) return [x + L * U, y + k * U]; k -= W;
    if (k <= L) return [x + (L - k) * U, y + W * U]; k -= L; return [x, y + (W - k) * U]; }
  function side(k) { return k < L ? 0 : k < L + W ? 1 : k < 2 * L + W ? 2 : 3; }
  function scene() {
    U = W > 3 ? 45 : 54;
    var x = 240 - L * U / 2, y = 160 - W * U / 2, s = '<rect width="480" height="306" rx="18" fill="#17324f"/><rect x="' + (x - 26) + '" y="' + (y - 26) + '" width="' + (L * U + 52) + '" height="' + (W * U + 52) + '" rx="22" fill="#d9b98a"/><rect x="' + x + '" y="' + y + '" width="' + L * U + '" height="' + W * U + '" fill="#6fbf5a"/>', i, j, p, q;
    for (i = 0; i < L; i++) for (j = 0; j < W; j++) { if ((i + j) % 2) s += '<rect x="' + (x + i * U) + '" y="' + (y + j * U) + '" width="' + U + '" height="' + U + '" fill="#7fcb68"/>';
      if ((i * 3 + j * 5) % 4 === 1) s += '<g transform="translate(' + (x + i * U + U / 2) + ' ' + (y + j * U + U / 2) + ')"><g fill="' + ['#ff8fb8', '#fff', '#c9a4ff'][(i + j) % 3] + '"><circle cy="-6" r="5"/><circle cx="6" r="5"/><circle cy="6" r="5"/><circle cx="-6" r="5"/></g><circle r="4" fill="#ffd45c"/></g>'; }
    for (i = 0; i < total(); i++) { p = at(i); q = at(i + 1); s += '<g class="seg ' + (side(i) % 2 ? 'b' : 'a') + '" data-i="' + i + '"><path class="off" d="M' + p + 'L' + q + '"/><path class="on" d="M' + p + 'L' + q + '"/><circle class="post" cx="' + p[0] + '" cy="' + p[1] + '" r="6"/></g>'; }
    s += '<g class="lab a"><text x="240" y="' + (y - 33) + '">' + L + ' m</text><text x="240" y="' + (y + W * U + 47) + '">' + L + ' m</text></g><g class="lab b"><text x="' + (x - 50) + '" y="166">' + W + ' m</text><text x="' + (x + L * U + 50) + '" y="166">' + W + ' m</text></g>';
    s += '<text class="count" x="240" y="' + 173 + '"></text>';
    s += '<g class="quill"><ellipse cy="13" rx="17" ry="5" fill="#0b1238" opacity=".35"/><g class="qb"><path d="M0-49v-9" stroke="#8fe9ff" stroke-width="3"/><circle cy="-60" r="4.500" fill="#ffd45c"/><rect class="leg" x="-10" y="2" width="7" height="11" rx="3" fill="#6b7fb0"/><rect class="leg l2" x="3" y="2" width="7" height="11" rx="3" fill="#6b7fb0"/><rect x="-13" y="-16" width="26" height="21" rx="8" fill="#e9f0ff"/><circle cy="-6" r="4" fill="#48d8ff"/><rect x="-20" y="-50" width="40" height="32" rx="13" fill="#fff"/><rect x="-15" y="-44" width="30" height="20" rx="9" fill="#17244f"/><path d="M-9-35q3-5 6 0M3-35q3-5 6 0M-4-30q4 4 8 0" stroke="#6ef0ff" stroke-width="2.600" fill="none" stroke-linecap="round"/></g></g>';
    svg.innerHTML = s;
  }
  function paint() {
    var T = total(), p = at(n), done = n === T, v = [L, W, L, W], left = n, h = '', i, c;
    svg.querySelectorAll('.seg').forEach(function (g) { g.classList.toggle('lit', +g.dataset.i < n); });
    $('.quill').style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    $('.count').textContent = n ? n + ' m' : '?';
    for (i = 0; i < 4; i++) { c = Math.max(0, Math.min(v[i], left)); left -= v[i]; h += (i ? '<i>+</i>' : '') + '<b class="' + (i % 2 ? 'b' : 'a') + (c === v[i] ? ' full' : '') + '">' + (c || '·') + '</b>'; }
    eq.className = 'fw-eq' + (done ? ' rule' : '');
    eq.innerHTML = '<p>' + h + (done ? '<i>=</i><strong>' + T + ' m</strong>' : '') + '</p>' + (done ? '<p class="fw-rule">' + (L === W ? '4 × <b class="a full">' + L + '</b>' : '2 × ( <b class="a full">' + L + '</b> + <b class="b full">' + W + '</b> )') + '<i>=</i><strong>' + T + ' m</strong></p>' : '');
    steps[0].className = n ? 'on' : ''; steps[1].className = n >= L + W ? 'on' : ''; steps[2].className = done ? 'on' : '';
    var msg = done ? (L === W ? 'All 4 sides match. That is the rule!' : 'Two yellow sides, two blue sides. That is the rule!') : n >= 2 * L + W ? 'One more blue side to go.' : n >= L + W ? 'Look! The same two numbers again.' : n >= L ? 'Turn the corner. Now the blue side.' : n ? 'Each step is 1 metre of fence.' : 'How much fence does the garden need?';
    if (L === W && !done && n >= L) msg = n >= L + W ? 'Look! Every side is the same.' : 'Turn the corner. Is this side the same?';
    if (say.textContent !== msg) say.textContent = msg;
  }
  function next() {
    timer = 0; if (!seen || held) { box.classList.remove('going'); return; }
    var wait = 480;
    if (n >= total()) { turn = (turn + 1) % SHAPES.length; L = SHAPES[turn][0]; W = SHAPES[turn][1]; n = 0; scene(); wait = 1700; }
    else { n++; if (n >= total()) wait = 5200; }
    paint(); box.classList.toggle('going', n > 0 && n < total()); timer = setTimeout(next, wait);
  }
  function run() { if (!timer && seen && !held) timer = setTimeout(next, n >= total() ? 2500 : 900); }
  scene(); if (still) { n = total(); paint(); return; }
  paint();
  var hold = $('.fw-hold');
  hold.onclick = function () { held = !held; box.classList.toggle('held', held); hold.setAttribute('aria-label', held ? 'Play the animation' : 'Pause the animation'); run(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }, { threshold: .4 }).observe(svg); else { seen = true; run(); }
})();

/* Growth line under the game: See it, Ask why, Find how, Use it. Repeats while it is on screen. */
(function () {
  var g = document.querySelector('.grow'); if (!g || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var li = g.querySelectorAll('li'), t = g.querySelector('svg').cloneNode(true), k = 0, timer = 0, seen = false, box = document.getElementById('fence');
  t.setAttribute('class', 'gtrack'); g.insertBefore(t, g.firstChild); g.classList.add('glow-run', 'gstep0');
  function show() { for (var i = 0; i < 5; i++) g.classList.toggle('gstep' + i, i === k); li.forEach(function (l, i) { l.classList.toggle('on', i < k); l.classList.toggle('now', i === k - 1); }); }
  function next() { timer = 0; if (!seen) return; if (!(box && box.classList.contains('held'))) { k = (k + 1) % 5; show(); } timer = setTimeout(next, k === 4 ? 5000 : k ? 1300 : 500); }
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen && !timer) timer = setTimeout(next, 400); }, { threshold: .5 }).observe(g);
})();
