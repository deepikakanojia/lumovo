/* Topics map on the home page: where each island sits (1600 x 940 scene) and its drawing.
   To add a topic: add it to MODS in common.js, then give it a place and a drawing here. */
(function () {
  var D = '#2b1f6b', W = '#fff';
  function lines(n, f) { var s = ''; for (var i = 1; i < n; i++) s += f(i / n); return s; }
  function L(x1, y1, x2, y2, c, w, d) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function cube(x, y, s) { var h = s * .5, w = s * .88;
    return '<path d="M' + x + ' ' + (y - h) + 'l' + w + ' ' + h * .8 + 'l' + -w + ' ' + h * .8 + 'l' + -w + ' ' + -h * .8 + 'z" fill="url(#cT)"/><path d="M' + (x - w) + ' ' + (y - h * .2) + 'l' + w + ' ' + h * .8 + 'v' + s * .86 + 'l' + -w + ' ' + -h * .8 + 'z" fill="url(#cL)"/><path d="M' + (x + w) + ' ' + (y - h * .2) + 'l' + -w + ' ' + h * .8 + 'v' + s * .86 + 'l' + w + ' ' + -h * .8 + 'z" fill="url(#cR)"/>'; }
  function post(x, y, h) { return '<path d="M' + (x - 5) + ' ' + y + 'v' + -h + 'l5 -6l5 6v' + h + 'z" fill="url(#wd)" stroke="#a85c1e" stroke-width="1.500"/>'; }
  var ruler = '', i;
  for (i = 0; i < 11; i++) ruler += L(18 + i * 11.6, 47, 18 + i * 11.6, i % 5 ? 56 : 63, '#7a4a00', 2.4);
  var fence = '';
  for (i = 0; i < 8; i++) fence += post(42 + i * 16.6, 38, 22);
  for (i = 1; i < 5; i++) fence += post(40 - i * 5.6, 38 + i * 16, 23) + post(160 + i * 5.6, 38 + i * 16, 23);
  var ART = {
    units: '<g transform="rotate(-22 80 60)"><rect x="8" y="46" width="134" height="35" rx="5" fill="url(#yl)" stroke="#c98a10" stroke-width="2"/>' + ruler + '</g><path d="M128 84v20a30 14 0 0 0 60 0v-20z" fill="#eda51f" stroke="#c98a10" stroke-width="2"/><ellipse cx="158" cy="84" rx="30" ry="14" fill="url(#yl)" stroke="#c98a10" stroke-width="2"/><ellipse cx="158" cy="84" rx="16" ry="7" fill="#b87412"/>' + [136, 147, 158, 169, 180].map(function (x) { return L(x, 108 + (x === 136 || x === 180 ? -5 : 0), x, 114 + (x === 136 || x === 180 ? -5 : 0), '#7a4a00', 2.2); }).join(''),
    perimeter: '<path d="M42 34H158L186 112H14Z" fill="url(#gr)"/><path d="M42 27H158M40 34H160" stroke="#c9762c" stroke-width="4"/>' + fence + '<path d="M54 50H146L160 98H40Z" fill="none" stroke="#fff" stroke-width="3.500" stroke-dasharray="9 7" stroke-linecap="round"/>',
    area: '<path d="M40 10H164Q169 10 170 15L188 106Q189 112 182 112H18Q11 112 12 106L34 15Q35 10 40 10Z" fill="url(#pu)" stroke="#7a4fd0" stroke-width="2.500"/>' + lines(4, function (t) { return L(36 + 132 * t, 11, 14 + 172 * t, 111, '#7a4fd0', 2.5); }) + lines(3, function (t) { var y = 10 + 102 * (t * .9 + t * t * .1); return L(36 - 22 * (y - 10) / 102, y, 168 + 19 * (y - 10) / 102, y, '#7a4fd0', 2.5); }),
    quadrilaterals: '<path d="M44 30H112L78 104H8Z" fill="url(#pd)" stroke="#5a35b8" stroke-width="3" stroke-linejoin="round"/><path d="M124 42H172L194 104H102Z" fill="url(#bl)" stroke="#2b6fc4" stroke-width="3" stroke-linejoin="round"/>',
    circumference: '<circle cx="100" cy="62" r="55" fill="url(#pl)"/><circle cx="100" cy="62" r="49" fill="none" stroke="' + D + '" stroke-width="3.500" stroke-dasharray="11 6"/>' + L(100, 62, 147, 56, D, 3) + '<circle cx="100" cy="62" r="5" fill="' + D + '"/><text x="119" y="51" font-size="25" font-style="italic" font-weight="800" font-family="Georgia,serif" fill="' + D + '">r</text>',
    sectors: '<path d="M96 62V8A54 54 0 1 0 150 62Z" fill="url(#cr)" stroke="#b9651a" stroke-width="2"/><path d="M96 62V17A45 45 0 1 0 141 62Z" fill="url(#ch)"/>' + [[72, 40], [66, 76], [98, 90], [122, 74], [84, 60]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#dc4b38" stroke="#a92f22" stroke-width="1.500"/>'; }).join('') + '<path d="M106 52V2A50 50 0 0 1 156 52Z" fill="#ffe9c4" stroke="#e0673f" stroke-width="3" stroke-dasharray="7 5"/>',
    volume: cube(100, 24, 31) + cube(68, 71, 31) + cube(132, 71, 31),
    solids: '<path d="M6 56L34 40L72 48L46 66Z" fill="#ffd766"/><path d="M6 56L46 66V108L6 96Z" fill="#f5ae2b"/><path d="M46 66L72 48V88L46 108Z" fill="#d98a14"/><path d="M80 28V92A26 11 0 0 0 132 92V28Z" fill="url(#cy)"/><ellipse cx="106" cy="28" rx="26" ry="11" fill="#a9d8ff"/><path d="M162 28L130 98L158 110Z" fill="#f07ab0"/><path d="M162 28L158 110L196 94Z" fill="#c94d88"/>',
    challenges: '<g stroke="#ffc83a" stroke-width="5" stroke-linecap="round"><path d="M100 -6v-12M56 10l-9-9M144 10l9-9M42 50H30M158 50h12"/></g><path d="M100 8a36 36 0 0 0-22 64c5 5 7 9 7 15h30c0-6 2-10 7-15a36 36 0 0 0-22-64z" fill="url(#bu)" stroke="#e5a21a" stroke-width="2.500"/><path d="M90 84l-5-26 9 6 6-6 6 6 9-6-5 26" fill="none" stroke="#d98a14" stroke-width="3" stroke-linejoin="round"/><path d="M85 90h30v7H85zM87 100h26v7H87zM93 110h14l-3 6h-8z" fill="#5b7fb0"/><path d="M82 32q4-10 13-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
  };
  function g(id, a, b, x) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x || 0) + '" y2="' + (x ? 0 : 1) + '"><stop stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  var defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + g('yl', '#ffdf6b', '#f7b92c') + g('wd', '#f3a657', '#c9702a') + g('gr', '#7fce4c', '#4ea832') + g('pu', '#cba9fb', '#a478ee') + g('pd', '#a680f2', '#7a4fd6') + g('bl', '#79bcff', '#3f8be6') + g('pl', '#ffffff', '#ddd6fb') + g('cr', '#f0a050', '#d47c28') + g('ch', '#ffd765', '#f8b93a') + g('cy', '#7cc0ff', '#2f78d2', 1) + g('bu', '#fff3a8', '#ffc52e') + g('cT', '#b8e0ff', '#8ecaff') + g('cL', '#63aefa', '#3f8ae6') + g('cR', '#3f8ae6', '#2766c0') +
    g('fA', '#ffffff', '#e2daf9') + g('sA', '#b9a9ea', '#7d6cc4') + g('fB', '#fffaf0', '#fde3bd') + g('sB', '#efc08a', '#c98a52') + '</defs></svg>';
  function isle(p) { var f = p ? 'B' : 'A';
    return '<svg class="isle" viewBox="0 0 340 190" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="170" cy="164" rx="138" ry="22" fill="#06263f" opacity=".38"/><path d="M34 128q8 34 26 26q10 22 34 14q14 20 40 10q26 16 48 0q28 10 40-10q26 8 36-14q20 4 28-26z" fill="#4f9a43"/><path d="M4 84Q4 118 30 134L52 142L70 158L104 154L128 170L172 162L206 171L236 155L270 159L290 141L312 133Q336 116 336 84Z" fill="url(#s' + f + ')"/><path d="M70 158L78 128M128 170L132 138M206 171L204 138M270 159L262 128" stroke="#fff" stroke-opacity=".22" stroke-width="3"/><ellipse cx="170" cy="82" rx="166" ry="62" fill="url(#f' + f + ')"/><ellipse cx="170" cy="82" rx="163" ry="59" fill="none" stroke="#fff" stroke-width="5"/></svg>'; }
  window.TOPICS_MAP = {
    /* centre x and top y of each island */
    at: {units: [520, 190], perimeter: [885, 176], area: [1245, 190], quadrilaterals: [490, 432], circumference: [850, 418], sectors: [1215, 432], volume: [505, 676], solids: [868, 662], challenges: [1235, 676]},
    defs: defs,
    draw: function (k) { var a = ART[k] || ART.challenges; return isle(k === 'challenges') + '<svg class="art" viewBox="-6 -24 212 150" aria-hidden="true"><g class="rim">' + a + '</g>' + a + '</svg>'; }
  };
})();
