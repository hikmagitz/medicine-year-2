// Interactive tools. Each function fills the element it receives.
Object.assign(window.WIDGETS, (() => {
  const range = (id, label, min, max, val, step = 1) =>
    `<label>${label} <output data-o="${id}"></output><input type="range" data-i="${id}" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;

  function bind(el, draw) {
    const inputs = [...el.querySelectorAll('[data-i]')];
    const run = () => draw(Object.fromEntries(inputs.map(i => [i.dataset.i, +i.value])));
    inputs.forEach(i => i.addEventListener('input', run));
    run();
  }
  const out = (el, id, text) => { el.querySelector(`[data-o="${id}"]`).textContent = text; };

  // Smooth curve that never overshoots its points (monotone cubic).
  function curve(pts) {
    const n = pts.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
    let s = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h = (pts[i + 1][0] - pts[i][0]) / 3;
      s += `C${pts[i][0] + h} ${pts[i][1] + m[i] * h} ${pts[i + 1][0] - h} ${pts[i + 1][1] - m[i + 1] * h} ${pts[i + 1][0]} ${pts[i + 1][1]}`;
    }
    return s;
  }

  /* ---------- Cardiac cycle ---------- */
  const PH = [
    ['Atrial systole', 0, .11, 1, 0, 'The atria contract after the P wave and add the last 20–30% of filling.'],
    ['Isovolumetric contraction', .11, .16, 0, 0, 'S1: the AV valves have just closed. Pressure climbs but no blood moves, because every valve is shut.'],
    ['Rapid ejection', .16, .25, 0, 1, 'LV pressure passes aortic pressure, the aortic valve opens and most of the stroke volume leaves.'],
    ['Slow ejection', .25, .38, 0, 1, 'Pressure starts to fall. Blood keeps moving forward by inertia while the ventricles repolarize (T wave).'],
    ['Protodiastole', .38, .42, 0, 1, 'Ventricular pressure drops below aortic pressure. This phase ends when the semilunar valves close: S2.'],
    ['Isovolumetric relaxation', .42, .50, 0, 0, 'All valves are shut again. Pressure falls at constant volume, which equals ESV.'],
    ['Rapid filling', .50, .61, 1, 0, 'Ventricular pressure falls below atrial pressure, the mitral valve opens and stored blood rushes in.'],
    ['Slow filling (diastasis)', .61, .80, 1, 0, 'Atria and ventricles are both relaxed. Filling is slow and the ECG is flat.']
  ];
  const LV = [[0,6],[.05,10],[.11,9],[.13,32],[.16,80],[.2,110],[.25,120],[.32,112],[.38,98],[.42,86],[.46,35],[.5,6],[.55,3],[.61,4],[.7,5],[.8,6]];
  const AO = [[0,84],[.11,81],[.16,80],[.2,108],[.25,118],[.32,111],[.38,100],[.42,91],[.44,96],[.5,93],[.61,89],[.8,84]];
  const LA = [[0,6],[.05,12],[.11,8],[.13,11],[.18,4],[.3,7],[.42,10],[.5,11],[.55,5],[.61,5],[.8,6]];
  const VO = [[0,105],[.05,113],[.11,120],[.16,120],[.2,97],[.25,72],[.32,57],[.38,51],[.42,50],[.5,50],[.55,74],[.61,93],[.7,101],[.8,105]];
  function cycle(el) {
    const X = t => 56 + t / .8 * 600, P = p => 190 - p / 130 * 170, V = v => 300 - (v - 40) / 90 * 80;
    const path = (a, f, c, dash = '') => `<path d="${curve(a.map(([t, y]) => [X(t), f(y)]))}" fill="none" stroke="${c}" stroke-width="2.5" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
    const ecg = `M${X(0)} 350C${X(.015)} 334 ${X(.035)} 334 ${X(.05)} 350H${X(.085)}L${X(.092)} 355L${X(.105)} 318L${X(.118)} 360L${X(.126)} 350H${X(.25)}C${X(.29)} 328 ${X(.33)} 328 ${X(.37)} 350H${X(.8)}`;
    el.innerHTML = `
      <svg viewBox="0 0 680 400" role="img" aria-label="Pressure, volume and ECG during one cardiac cycle">
        <rect data-band y="12" height="356" fill="var(--accent)" opacity=".16"/>
        ${[0, 40, 80, 120].map(p => `<line x1="56" x2="656" y1="${P(p)}" y2="${P(p)}" stroke="var(--line)"/><text x="48" y="${P(p) + 4}" text-anchor="end">${p}</text>`).join('')}
        ${[50, 120].map(v => `<text x="48" y="${V(v) + 4}" text-anchor="end">${v}</text>`).join('')}
        ${path(AO, P, 'var(--soft)', '6 4')}${path(LV, P, 'var(--heart)')}${path(LA, P, 'var(--ok)')}${path(VO, V, 'var(--lungs)')}
        <path d="${ecg}" fill="none" stroke="var(--ink)" stroke-width="2"/>
        <text x="500" y="62">Aorta (mmHg)</text><text x="296" y="128">Left ventricle</text><text x="560" y="174">Left atrium</text><text x="505" y="222">LV volume (ml)</text><text x="520" y="342">ECG</text>
        <text x="${X(.11)}" y="388" text-anchor="middle">S1</text><text x="${X(.42)}" y="388" text-anchor="middle">S2</text>
      </svg>
      <div class="row"><button data-d="-1">Previous phase</button><button data-d="1" class="primary">Next phase</button><span data-n></span></div>
      <div aria-live="polite"><h3 data-t></h3><div class="valves"><span data-av></span><span data-sl></span></div><p data-x></p></div>`;
    let i = 0;
    const $ = s => el.querySelector(s);
    const show = () => {
      const [t, a, b, av, sl, x] = PH[i];
      $('[data-band]').setAttribute('x', X(a)); $('[data-band]').setAttribute('width', X(b) - X(a));
      $('[data-t]').textContent = t; $('[data-n]').textContent = `${i + 1} of ${PH.length}, ${(b - a).toFixed(2)} s`;
      $('[data-av]').innerHTML = `AV valves: <b>${av ? 'open' : 'closed'}</b>`; $('[data-sl]').innerHTML = `Semilunar valves: <b>${sl ? 'open' : 'closed'}</b>`;
      $('[data-x]').textContent = x;
    };
    el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { i = (i + +b.dataset.d + PH.length) % PH.length; show(); });
    show();
  }

  /* ---------- ECG axis ---------- */
  const LEADS = [['I', 0], ['II', 60], ['III', 120], ['aVR', -150], ['aVL', -30], ['aVF', 90]];
  const rad = d => d * Math.PI / 180;
  function classify(a) {
    if (a >= -30 && a <= 90) return 'Normal axis';
    if (a < -30 && a >= -90) return 'Left axis deviation';
    if (a > 90 && a <= 180) return 'Right axis deviation';
    return 'Extreme axis deviation';
  }
  function axis(el) {
    const C = 170, R = 118, pt = (d, r) => [C + r * Math.cos(rad(d)), C + r * Math.sin(rad(d))];
    const [x1, y1] = pt(-30, R), [x2, y2] = pt(90, R);
    el.innerHTML = `
      <div class="controls">${range('a', 'Heart axis', -179, 180, 60)}</div>
      <div class="wheel"><svg viewBox="0 0 340 340" role="img" aria-label="Hexaxial wheel">
        <path d="M${C} ${C}L${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}Z" fill="var(--okbg)"/><circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="var(--line)"/>
        ${LEADS.map(([n, d]) => { const [a, b] = pt(d, R), [c, e] = pt(d + 180, R), [tx, ty] = pt(d, R + 25); return `<line x1="${C}" y1="${C}" x2="${a}" y2="${b}" stroke="var(--soft)" stroke-width="1.5"/><line x1="${C}" y1="${C}" x2="${c}" y2="${e}" stroke="var(--soft)" stroke-dasharray="3 4"/><text x="${tx}" y="${ty}" text-anchor="middle">${n}<tspan x="${tx}" dy="14">${d}°</tspan></text>`; }).join('')}
        <line data-v x1="${C}" y1="${C}" stroke="var(--heart)" stroke-width="6" stroke-linecap="round"/><circle data-h r="9" fill="var(--heart)"/></svg>
      <svg data-q viewBox="0 0 330 270" role="img" aria-label="QRS direction in each limb lead"></svg></div>
      <p class="result" data-r aria-live="polite"></p>`;
    bind(el, ({ a }) => {
      out(el, 'a', `${a}°`);
      const [x, y] = pt(a, R - 14), v = el.querySelector('[data-v]'), h = el.querySelector('[data-h]');
      v.setAttribute('x2', x); v.setAttribute('y2', y); h.setAttribute('cx', x); h.setAttribute('cy', y);
      let up = [], down = [], iso = [];
      el.querySelector('[data-q]').innerHTML = LEADS.map(([n, d], i) => {
        const net = Math.cos(rad(a - d)), r = 8 + 32 * (1 + net) / 2, s = 8 + 32 * (1 - net) / 2;
        (Math.abs(net) < .09 ? iso : net > 0 ? up : down).push(n);
        const ox = 10 + (i % 3) * 110, oy = 70 + Math.floor(i / 3) * 135;
        return `<text x="${ox}" y="${oy - 48}" font-weight="600">${n}</text><path d="M${ox} ${oy}h30l8 ${-r}l9 ${r + s}l8 ${-s}h30" fill="none" stroke="var(--heart)" stroke-width="2.5" stroke-linejoin="round"/>`;
      }).join('');
      const list = (w, l) => l.length ? `${w}: ${l.join(', ')}. ` : '';
      el.querySelector('[data-r]').innerHTML = `<b>${classify(a)}.</b> ${list('Up', up)}${list('Down', down)}${list('Isoelectric', iso)}`;
    });
  }

  /* ---------- Oxygen dissociation ---------- */
  const p50 = (ph, t) => 26.6 * 10 ** (.48 * (7.4 - ph) + .024 * (t - 37));
  const sat = (p, h) => 100 * p ** 2.7 / (p ** 2.7 + h ** 2.7);
  function oxygen(el) {
    const X = p => 50 + p * 5, Y = s => 230 - s * 2.1;
    const line = h => 'M' + Array.from({ length: 121 }, (_, p) => `${X(p)} ${Y(sat(p, h)).toFixed(1)}`).join('L');
    el.innerHTML = `
      <div class="controls">${range('ph', 'Blood pH', 7.1, 7.6, 7.4, .01)}${range('t', 'Temperature', 33, 41, 37, .5)}${range('po', 'Tissue PO₂', 15, 60, 40)}</div>
      <svg viewBox="0 0 680 275" role="img" aria-label="Oxygen dissociation curve">
        ${[0, 25, 50, 75, 100].map(s => `<line x1="50" x2="650" y1="${Y(s)}" y2="${Y(s)}" stroke="var(--line)"/><text x="42" y="${Y(s) + 4}" text-anchor="end">${s}%</text>`).join('')}
        ${[20, 40, 60, 80, 100, 120].map(p => `<text x="${X(p)}" y="250" text-anchor="middle">${p}</text>`).join('')}
        <text x="350" y="270" text-anchor="middle">PO₂ (mmHg)</text>
        <path d="${line(26.6)}" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 5"/><path data-c fill="none" stroke="var(--heart)" stroke-width="3"/>
        <line data-l y2="230" stroke="var(--lungs)" stroke-width="2"/><circle data-p r="7" fill="var(--lungs)"/></svg>
      <p class="note">Dashed: normal curve (pH 7.40, 37 °C). Simplified model for learning.</p><p class="result" data-r aria-live="polite"></p>`;
    bind(el, ({ ph, t, po }) => {
      out(el, 'ph', ph.toFixed(2)); out(el, 't', `${t} °C`); out(el, 'po', `${po} mmHg`);
      const h = p50(ph, t), s = sat(po, h), load = sat(100, p50(7.4, 37)), q = n => el.querySelector(`[data-${n}]`);
      q('c').setAttribute('d', line(h));
      q('l').setAttribute('x1', X(po)); q('l').setAttribute('x2', X(po)); q('l').setAttribute('y1', Y(s)); q('p').setAttribute('cx', X(po)); q('p').setAttribute('cy', Y(s));
      const shift = h > 27.2 ? 'Right shift: hemoglobin lets go more easily.' : h < 26 ? 'Left shift: hemoglobin holds oxygen more tightly.' : 'Normal position.';
      q('r').innerHTML = `<b>${shift}</b> P50 is ${h.toFixed(1)} mmHg. Saturation falls from ${load.toFixed(0)}% in the lungs to ${s.toFixed(0)}% here, so about <b>${Math.max(0, load - s).toFixed(0)}%</b> is released.`;
    });
  }

  /* ---------- Spirometry ---------- */
  function interpret({ ratio, fvc, tlc, dlco }) {
    const low = dlco < 75, why = [];
    if (ratio < 70) {
      why.push(`FEV1/FVC is ${(ratio / 100).toFixed(2)}, below 0.70: obstruction.`);
      if (tlc < 80) return ['Mixed pattern', [...why, 'TLC is also low, so restriction is present too.'], 'obs'];
      why.push(tlc > 120 ? 'TLC is high: hyperinflation.' : 'TLC is not low, so there is no restriction.');
      return low ? ['Obstruction, suggests emphysema', [...why, 'DLCO is low: exchange surface is lost.'], 'obs'] : ['Obstruction, suggests asthma or chronic bronchitis', [...why, 'DLCO is preserved. A reversibility test is the next step.'], 'obs'];
    }
    why.push(`FEV1/FVC is ${(ratio / 100).toFixed(2)}: no obstruction.`);
    if (tlc < 80) {
      why.push(`TLC is below 80%: restriction${fvc >= 80 ? ', even though FVC is still in range' : ' confirmed'}.`);
      return low ? ['Restriction, suggests interstitial lung disease', [...why, 'DLCO is low: the membrane is affected.'], 'res'] : ['Restriction, suggests chest wall, neuromuscular disease or obesity', [...why, 'DLCO is preserved: the membrane is healthy.'], 'res'];
    }
    if (fvc < 80) return ['Low FVC without restriction', [...why, 'TLC is normal, so the low FVC is not restriction. Check effort, test quality and air trapping.'], 'nor'];
    return low ? ['Normal mechanics with low DLCO', [...why, 'Think of pulmonary vascular disease, anemia or early lung disease.'], 'nor'] : ['Normal', [...why, 'FVC, TLC and DLCO are within range.'], 'nor'];
  }
  function spirometry(el) {
    const shape = {
      nor: 'M90 130C92 20 112 14 124 22L330 130C310 208 120 214 90 130',
      obs: 'M60 130C62 84 72 76 82 84C100 118 180 122 300 130C280 196 90 200 60 130',
      res: 'M215 130C217 40 232 34 240 42L330 130C320 186 232 190 215 130'
    };
    el.innerHTML = `
      <div class="controls">${range('ratio', 'FEV1/FVC', 30, 95, 55)}${range('fvc', 'FVC, % predicted', 30, 130, 85)}${range('tlc', 'TLC, % predicted', 40, 160, 125)}${range('dlco', 'DLCO, % predicted', 20, 130, 45)}</div>
      <div class="wheel"><svg viewBox="0 0 390 240" role="img" aria-label="Typical flow volume loop for this pattern"><line x1="40" x2="370" y1="130" y2="130" stroke="var(--soft)"/><line x1="40" x2="40" y1="12" y2="222" stroke="var(--soft)"/><text x="46" y="20">Flow out</text><text x="46" y="220">Flow in</text><text x="368" y="148" text-anchor="end">Volume</text>
        <path d="${shape.nor}" fill="none" stroke="var(--soft)" stroke-dasharray="5 5" stroke-width="2"/><path data-s fill="none" stroke="var(--lungs)" stroke-width="3"/></svg>
      <div aria-live="polite"><h3 data-t></h3><ul data-w></ul></div></div><p class="note">The loop shows the typical shape of each pattern, not an exact drawing of your values. Dashed: normal.</p>`;
    bind(el, v => {
      out(el, 'ratio', (v.ratio / 100).toFixed(2)); ['fvc', 'tlc', 'dlco'].forEach(k => out(el, k, `${v[k]}%`));
      const [t, why, s] = interpret(v);
      el.querySelector('[data-t]').textContent = t; el.querySelector('[data-w]').innerHTML = why.map(w => `<li>${w}</li>`).join(''); el.querySelector('[data-s]').setAttribute('d', shape[s]);
    });
  }
  return { cycle, axis, oxygen, spirometry, _test: { classify, interpret, p50, sat } };
})());
