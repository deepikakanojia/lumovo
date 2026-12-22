/* Practice content: perimeter of a semicircle. All questions are original.
   Each question is a function of its numbers, so "Try new numbers" gives a fresh version. */
(function () {
  const f = x => String(+x.toFixed(2));
  const PI = 3.14, PI7 = 22 / 7;

  // Mini true/false check that follows the example
  const tf = [
    { s: 'The straight edge of a semicircle is part of its perimeter.', a: true, why: 'The perimeter is the whole edge: the curve and the straight side.' },
    { s: 'The perimeter of a semicircle is π × r.', a: false, why: 'π × r is only the curved part. We must add the straight edge, 2 × r.' },
    { s: 'A semicircle with radius 5 cm has a straight edge of 10 cm.', a: true, why: 'The straight edge is a diameter, and a diameter is 2 × radius.' }
  ];

  const example = {
    fig: { dText: '12 m', alt: 'Sofia’s half-round flower bed with a straight side of 12 metres' },
    steps: [
      ['Read the question', 'Sofia plants a half-round flower bed. Its straight side is <b>12 m</b>. How long is the edging all the way round? (Use π = 3.14.)', 'Say what the question asks in your own words: “distance all the way round” means perimeter.'],
      ['What do I know?', 'The straight side goes through the centre, so it is the <b>diameter</b>: 12 m.', 'A line that goes edge to edge through the centre is a diameter. Check the picture.'],
      ['Make a plan', 'Perimeter = <b>curved edge</b> + <b>straight edge</b>.<br>Curved edge = π × r (half of 2 × π × r).', 'The curved edge is half of a whole circle’s circumference, so we halve 2πr.'],
      ['Do the sums', 'r = 12 ÷ 2 = <b>6 m</b><br>Curved edge = 3.14 × 6 = <b>18.84 m</b><br>Perimeter = 18.84 + 12 = <b>30.84 m</b>', 'We needed r first, because the curved-edge rule uses the radius.'],
      ['Check it makes sense', 'Twice the straight edge is 24 m. Our answer, 30.84 m, is a bit more. That is sensible.', 'Estimating first and checking afterwards catches silly mistakes.']
    ]
  };

  // ---------------- Beginner: Lukas's pond (radius given, π = 22/7)
  function q1(r) {
    const cur = PI7 * r, str = 2 * r, tot = cur + str;
    return {
      level: 'Beginner', badge: 'Boundary Spotter', name: 'Lukas’s pond', time: 'about 5 minutes',
      story: `Lukas digs a half-round pond. Its radius is <b>${r} m</b>. He wants a fence all the way round the edge. How long is the fence? (Use π = 22/7.)`,
      fig: { rad: true, radText: `r = ${r} m`, alt: `A half-round pond with radius ${r} metres` },
      predict: { q: 'Predict: compared with walking along the straight edge twice, will the fence be longer or shorter?', opts: ['longer', 'shorter', 'the same'], a: 'longer', say: 'Good thinking. We will test it at the end.' },
      steps: [
        { t: 'spot', title: 'Spot the boundary', prompt: 'Tap every part of the diagram that the fence must go along.', ans: ['arc', 'diam'], hints: ['A fence goes along edges, not across the space inside.', 'The curved line and the straight line together make the whole edge.'],
          msgs: { area: 'That is the space inside, which is area. A fence goes along the edge.', rad: 'The radius is inside the pond. A fence goes along the edge.' }, miss: 'You are missing part of the edge. Is anything straight?', why: 'The boundary is the curved edge plus the straight edge.' },
        { t: 'eq', title: 'Build the idea', prompt: 'Fill the blanks using the buttons.', hints: ['The fence goes along two edges. Which two?', 'First the curved one, then the straight one.'],
          rows: [['Perimeter = ', { a: 'curved edge', o: ['curved edge', 'straight edge', 'space inside', 'radius'] }, ' + ', { a: 'straight edge', o: ['curved edge', 'straight edge', 'space inside', 'radius'] }]], why: 'Perimeter of a semicircle = curved edge + straight edge.' },
        { t: 'eq', title: 'Find each part', prompt: 'Type the missing numbers. The curved edge is half of a circle’s distance round, so it is π × r.', hints: ['Half of 2 × π × r is π × r. Use 22/7 for π.', `22/7 × ${r} = ${f(cur)}. The straight edge is a diameter, which is 2 × r.`],
          rows: [[`Curved edge = π × r = 22/7 × ${r} = `, { a: f(cur), w: 4, wrong: { [f(2 * cur)]: 'That is the whole circle’s distance round. We only have half.' } }, ' m'],
                 [`Straight edge = 2 × r = 2 × ${r} = `, { a: f(str), w: 4, wrong: { [String(r)]: `${r} m is the radius. The straight edge is the whole diameter.` } }, ' m']], why: `Curved edge ${f(cur)} m and straight edge ${f(str)} m.` },
        { t: 'eq', title: 'Add and answer', prompt: 'Add the two parts, then pick the unit.', hints: ['Add the two lengths you just found.', `${f(cur)} + ${f(str)}. A fence is a length.`],
          rows: [['Perimeter = ', { a: f(cur), w: 4 }, ' + ', { a: f(str), w: 4 }, ' = ', { a: f(tot), w: 4, wrong: { [f(cur)]: 'That is only the curved edge. Add the straight edge too.' } }, ' ', { a: 'm', o: ['m', 'm²', 'm³'], wrong: { 'm²': 'Square metres measure space inside (area). A fence is a length.', 'm³': 'Cubic metres measure volume. A fence is a length.' } }]], why: `The fence is ${f(tot)} m long.` }
      ],
      reveal: `Twice the straight edge is ${f(2 * str)} m. The fence is ${f(tot)} m, so “longer” was right.`,
      reflect: { q: 'Why does the fence also go along the straight edge?', opts: ['The pond’s edge is all the way round, and the straight side is part of that edge.', 'Straight lines always count double.', 'Because the radius is straight.'], a: 0, why: 'Perimeter means all the way round, so every edge counts.' }
    };
  }

  // ---------------- Normal: Mei Ling's mirror (diameter given, π = 3.14)
  function q2(d) {
    const r = d / 2, cur = PI * r, tot = cur + d;
    return {
      level: 'Normal', badge: 'Radius Finder', name: 'Mei Ling’s mirror', time: 'about 8 minutes',
      story: `Mei Ling makes a half-round mirror. The straight edge across the bottom is <b>${d} cm</b>. She wants a strip of trim along the whole edge. How long must the trim be? (Use π = 3.14.)`,
      fig: { dText: `${d} cm`, alt: `A half-round mirror with a straight edge of ${d} centimetres` },
      predict: { q: `Predict: will the trim be more than double the straight edge (${2 * d} cm)?`, opts: ['more than double', 'less than double', 'exactly double'], a: 'more than double', say: 'Keep that prediction in mind.' },
      steps: [
        { t: 'spot', title: 'Spot what is given', prompt: 'Tap the edge whose length the question already tells you.', ans: ['diam'], hints: ['Which edge has a number written beside it?', 'That edge goes straight through the centre.'],
          msgs: { arc: 'The curved edge has no length given. We will have to work it out.', rad: 'No radius is drawn or given here.', area: 'That is the space inside, not an edge.' }, why: `The ${d} cm straight edge is the diameter.` },
        { t: 'match', title: 'Sort the facts', prompt: 'Tap a fact, then tap the box where it belongs (or drag it).', hints: ['What is the question handing you? What must you find before you can use π × r?', 'You cannot use π × r until you know the radius.'],
          zones: [['I am given…', `${d} cm`], ['I must find first…', 'the radius'], ['I want in the end…', 'the perimeter']], chips: [`${d} cm`, 'the radius', 'the perimeter', 'the area'], why: 'Given: the diameter. First find the radius. Then the perimeter.' },
        { t: 'eq', title: 'Find the radius and the curve', prompt: 'Work these out.', hints: ['The radius is half of the diameter.', 'Curved edge = π × r, with π = 3.14.'],
          rows: [[`r = ${d} ÷ `, { a: '2', w: 3 }, ' = ', { a: f(r), w: 4, wrong: { [String(2 * d)]: 'That doubles the diameter. The radius is half.', [String(d)]: 'That is the diameter. The radius is half of it.' } }, ' cm'],
                 [`Curved edge = 3.14 × `, { a: f(r), w: 4 }, ' = ', { a: f(cur), w: 5, wrong: { [f(PI * d)]: 'That uses the diameter in π × r. Use the radius.' } }, ' cm']], why: `r = ${f(r)} cm and the curved edge = ${f(cur)} cm.` },
        { t: 'eq', title: 'Add and answer', prompt: 'Add the curved edge and the straight edge.', hints: ['What two edges make the whole boundary?', 'The straight edge is the diameter you were given.'],
          rows: [['Perimeter = ', { a: f(cur), w: 5 }, ' + ', { a: String(d), w: 4 }, ' = ', { a: f(tot), w: 5, wrong: { [f(cur)]: 'That is only the curved edge. What is missing?' } }, ' ', { a: 'cm', o: ['cm', 'cm²', 'cm³'], wrong: { 'cm²': 'Square units measure area. Trim is a length.', 'cm³': 'Cubic units measure volume. Trim is a length.' } }]], why: `The trim is ${f(tot)} cm long.` }
      ],
      reveal: `Double the straight edge is ${2 * d} cm. The trim is ${f(tot)} cm, so “more than double” was right.`,
      reflect: { q: 'Why did we find the radius first?', opts: ['The curved-edge rule uses the radius, but we were given the diameter.', 'Radius is always easier.', 'The question never mentions a diameter.'], a: 0, why: 'Always check which measurement a rule needs, and which one you were given.' }
    };
  }

  // ---------------- Hard: Ines's window (perimeter given, find the radius)
  function q3(r) {
    const k = PI + 2, P = k * r;
    return {
      level: 'Hard', badge: 'Equation Detective', name: 'Ines’s window', time: 'about 12 minutes',
      story: `Ines is framing a half-round window. The frame goes all the way round the edge and measures <b>${f(P)} m</b>. Find the radius of the window. (Use π = 3.14.)`,
      fig: { rad: true, radText: 'r = ?', topText: `frame: ${f(P)} m`, alt: `A half-round window with a frame of ${f(P)} metres and an unknown radius` },
      predict: { q: `Predict: will the radius be more or less than half the frame (${f(P / 2)} m)?`, opts: ['more', 'less'], a: 'less', say: 'Interesting. Let us find out.' },
      steps: [
        { t: 'spot', title: 'What must I find?', prompt: 'Tap the length you must find.', ans: ['rad'], hints: ['Which length is unknown?'],
          msgs: { arc: 'That is part of the frame, whose total is given.', diam: 'That is part of the frame, whose total is given.', area: 'The space inside is not asked for.' }, why: 'The radius is the unknown.' },
        { t: 'eq', title: 'Write the frame in terms of r', prompt: 'Choose the two parts of the frame.', hints: ['Write each edge using r.'],
          rows: [['Frame = ', { a: 'π × r', o: ['π × r', 'π × r²', '2 × π × r', 'π × d'], wrong: { 'π × r²': 'r² is for area. This is a length.', '2 × π × r': 'That is the whole circle. We have half.' } }, ' + ', { a: '2 × r', o: ['2 × r', 'r ÷ 2', 'r²', 'd ÷ 2'], wrong: { 'r ÷ 2': 'The straight edge is the whole diameter, which is 2 × r.' } }]], why: 'Curved edge π × r, straight edge 2 × r.' },
        { t: 'eq', title: 'Group the r’s', prompt: 'Both parts contain r. Combine the numbers.', hints: ['r is a common factor.'],
          rows: [['π × r + 2 × r = ( ', { a: '3.14', w: 4 }, ' + ', { a: '2', w: 3 }, ' ) × r = ', { a: f(k), w: 4, wrong: { '3.14': 'That is just π. Add the 2 as well.' } }, ' × r']], why: `So the frame = ${f(k)} × r.` },
        { t: 'eq', title: 'Solve for r', prompt: 'Undo the multiplying.', hints: ['What is the opposite of × 5.14?'],
          rows: [[`${f(k)} × r = ${f(P)}`], ['r = ', { a: f(P), w: 5 }, ' ÷ ', { a: f(k), w: 4 }, ' = ', { a: f(r), w: 4, wrong: { [f(k)]: `${f(k)} multiplies r. It is not r itself.` } }, ' ', { a: 'm', o: ['m', 'm²', 'm³'], wrong: { 'm²': 'A radius is a length.', 'm³': 'A radius is a length.' } }]], why: `The radius is ${f(r)} m.` },
        { t: 'slider', title: 'Prove it (bonus)', prompt: `Slide r until the frame reads ${f(P)} m. Does it match your answer?`, hints: ['Use your answer from the last step.'], min: 0, max: 6, step: 0.5, start: 1, fn: v => k * v, target: P, why: `At r = ${f(r)} m the frame is ${f(P)} m. It works.`, bonus: true }
      ],
      reveal: `Half the frame is ${f(P / 2)} m. The radius is ${f(r)} m, so “less” was right.`,
      reflect: { q: 'Why could we write π × r + 2 × r as (π + 2) × r?', opts: ['r is in both parts, so we can group the numbers that multiply it.', 'We can always remove r.', 'Because π and 2 are equal.'], a: 0, why: 'Grouping like terms turns the problem into one multiplication that is easy to undo.' }
    };
  }

  window.SEMI = {
    tf, example,
    questions: [
      { make: q1, sets: [7, 14, 21] },
      { make: q2, sets: [18, 24, 30] },
      { make: q3, sets: [2, 3, 4] }
    ]
  };
})();
