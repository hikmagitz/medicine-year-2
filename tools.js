// Interactive tools for the circulation, ECG, sleep, senses and pregnancy lessons. Each function fills the element it receives.
Object.assign(window.WIDGETS, (() => {
  const buttons = (group, items, on) => `<div class="pick" data-g="${group}">${Object.entries(items).map(([k, t]) => `<button data-v="${k}" aria-pressed="${k === on}">${t}</button>`).join('')}</div>`;
  const slider = (id, label, min, max, val, step = 1) => `<label>${label} <output data-o="${id}"></output><input type="range" data-i="${id}" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
  // Calls draw({slider and button values}) now and after every change. set(values) moves the sliders.
  function live(el, draw) {
    const v = {}, ins = [...el.querySelectorAll('[data-i]')], gs = [...el.querySelectorAll('[data-g]')];
    const run = () => { ins.forEach(i => v[i.dataset.i] = +i.value); gs.forEach(g => v[g.dataset.g] = g.querySelector('[aria-pressed=true]')?.dataset.v); draw(v); };
    ins.forEach(i => i.addEventListener('input', run));
    gs.forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }));
    run();
    return { set: o => { for (const k in o) el.querySelector(`[data-i="${k}"]`).value = o[k]; run(); } };
  }
  const out = (el, id, t) => { el.querySelector(`[data-o="${id}"]`).textContent = t; };
  const say = (el, t) => { el.querySelector('.result').innerHTML = t; };
  const result = '<div class="result" aria-live="polite"></div>';
  const path = (n, f) => 'M' + Array.from({ length: n }, (_, i) => f(i).map(x => x.toFixed(1)).join(' ')).join('L');
  const bell = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));

  /* ---------- ECG rhythm strips ---------- */
  const R = {
    normal: ['Normal rhythm', 'Every P is followed by a QRS. The PR interval is constant, 0.12–0.20 s.', [.3, 1.1, 1.9, 2.7, 3.5, 4.3, 5.1, 5.9], i => .16],
    sa: ['Sinoatrial block', 'One whole beat is missing: no P, no QRS, no T. The next beat arrives after about two normal cycles.', [.3, 1.1, 1.9, 3.5, 4.3, 5.1, 5.9], i => .16],
    first: ['First-degree AV block', 'Every P conducts, but the PR interval is longer than 0.20 s.', [.3, 1.2, 2.1, 3, 3.9, 4.8, 5.7], i => .34],
    m1: ['Mobitz I (Wenckebach)', 'The PR interval grows until one P has no QRS. Then the cycle starts again.', [.3, 1.1, 1.9, 2.7, 3.5, 4.3, 5.1, 5.9], i => [.16, .26, .36, null][i % 4]],
    m2: ['Mobitz II', 'The PR interval stays the same, then a P is suddenly blocked. It can become a complete block.', [.3, 1.1, 1.9, 2.7, 3.5, 4.3, 5.1, 5.9], i => i % 3 === 2 ? null : .16],
    third: ['Complete (third-degree) block', 'P waves and QRS complexes follow their own rhythm. The ventricles beat slowly, 30–40 per minute, often with wide complexes.', [.2, .95, 1.7, 2.45, 3.2, 3.95, 4.7, 5.45, 6.2], i => null, [.75, 2.5, 4.25, 6]]
  };
  function rhythm(el) {
    el.innerHTML = `${buttons('r', Object.fromEntries(Object.entries(R).map(([k, v]) => [k, v[0]])), 'normal')}<div class="scroll"><svg viewBox="0 0 640 190" role="img" aria-label="ECG strip"><path class="ecgrid" d="${Array.from({ length: 33 }, (_, i) => `M${i * 20} 0V190`).join('')}${Array.from({ length: 10 }, (_, i) => `M0 ${i * 20 + 5}H640`).join('')}"/><path class="ecg"/><g class="pm"></g></svg></div>${result}`;
    live(el, ({ r }) => {
      const [name, text, P, pr, own] = R[r], q = own || P.map((p, i) => pr(i) == null ? null : p + pr(i)).filter(x => x != null), w = own ? .045 : .017;
      el.querySelector('.ecg').setAttribute('d', path(1281, i => {
        const t = i / 200; let y = 0;
        for (const p of P) y += 11 * bell(t, p + .04, .025);
        for (const c of q) y += -8 * bell(t, c, w * .6) + 78 * bell(t, c + w * 2, w) - 20 * bell(t, c + w * 4.2, w) + (own ? -18 : 18) * bell(t, c + .3, .055);
        return [i / 2, 120 - y];
      }));
      el.querySelector('.pm').innerHTML = P.map(p => `<text x="${(p + .04) * 100}" y="176" text-anchor="middle">P</text>`).join('');
      say(el, `<b>${name}</b><br>${text}`);
    });
  }

  /* ---------- Infarct sites ---------- */
  const SITE = {
    septal: ['Septal', ['V1', 'V2'], 'Left anterior descending artery, septal branches.'],
    anterior: ['Anterior', ['V3', 'V4'], 'Left anterior descending artery. V1–V4 together are called anteroseptal.'],
    lateral: ['Lateral', ['I', 'aVL', 'V5', 'V6'], 'Circumflex artery or a diagonal branch.'],
    inferior: ['Inferior', ['II', 'III', 'aVF'], 'Usually the right coronary artery. Also record the right-sided leads.'],
    posterior: ['Posterior', ['V1', 'V2', 'V3'], 'Right coronary or circumflex artery. These leads show ST <b>depression</b>, the mirror image. V7–V9 show the elevation.']
  };
  function leads(el) {
    const N = ['I', 'aVR', 'V1', 'V4', 'II', 'aVL', 'V2', 'V5', 'III', 'aVF', 'V3', 'V6'];
    el.innerHTML = `${buttons('s', Object.fromEntries(Object.entries(SITE).map(([k, v]) => [k, v[0]])), 'inferior')}<svg viewBox="0 0 640 300" role="img" aria-label="Twelve ECG leads">${N.map((n, i) => `<g data-l="${n}" transform="translate(${(i % 4) * 160} ${Math.floor(i / 4) * 100})"><rect class="area" x="4" y="4" width="152" height="92" rx="6"/><text x="14" y="26">${n}</text><path class="ecg"/></g>`).join('')}</svg>${result}`;
    live(el, ({ s }) => {
      const [name, on, text] = SITE[s], dir = s === 'posterior' ? -1 : 1;
      el.querySelectorAll('[data-l]').forEach(g => {
        const hit = on.includes(g.dataset.l), neg = g.dataset.l === 'aVR' ? -1 : 1;
        g.classList.toggle('hit', hit);
        g.querySelector('path').setAttribute('d', path(121, i => {
          const t = i / 120, st = hit ? dir * 17 * (t > .5 && t < .78 ? Math.min(1, (t - .5) * 40, (.78 - t) * 9) : 0) : 0;
          return [30 + i, 66 - neg * (5 * bell(t, .24, .035) + 34 * bell(t, .46, .013) - 7 * bell(t, .5, .012) + 9 * bell(t, .76, .05)) - st];
        }));
      });
      say(el, `<b>${name} infarct: ${s === 'posterior' ? 'mirror image in ' : ''}${on.join(', ')}</b><br>${text}`);
    });
  }

  /* ---------- Poiseuille ---------- */
  function poiseuille(el) {
    el.innerHTML = `<div class="controls">${slider('r', 'Radius', 50, 150, 100, 5)}${slider('p', 'Pressure difference', 50, 200, 100, 10)}${slider('l', 'Length', 50, 200, 100, 10)}${slider('v', 'Viscosity', 50, 200, 100, 10)}</div>
      <svg viewBox="0 0 640 190" role="img" aria-label="Vessel and flow"><rect class="tubein" rx="8"/><path class="prof"/><rect class="bar0" x="20" y="150" width="600" height="18" rx="9"/><rect class="bar1" x="20" y="150" height="18" rx="9"/></svg>${result}`;
    live(el, ({ r, p, l, v }) => {
      const f = (r / 100) ** 4 * p / l * 100 / v * 100, h = r * .42, w = 160 + l * 1.5;
      for (const [k, x] of Object.entries({ r, p, l, v })) out(el, k, `${x}%`);
      const t = el.querySelector('.tubein'); for (const [k, x] of Object.entries({ x: 20, y: 66 - h, width: w, height: 2 * h })) t.setAttribute(k, x);
      const tip = Math.min(w - 60, 20 + Math.sqrt(f) * 9);
      el.querySelector('.prof').setAttribute('d', `M50 ${66 - h}Q${50 + 2 * tip} 66 50 ${66 + h}z`);
      el.querySelector('.bar1').setAttribute('width', Math.min(600, Math.max(4, f * 1.2)));
      say(el, `<b>Flow: ${Math.round(f)}% of normal</b><br>Resistance is ${(100 / f * p).toFixed(0)}% of normal. ${r !== 100 ? `The radius alone changes flow ${((r / 100) ** 4).toFixed(2)} times.` : 'Now move only the radius and compare it with the other three.'}`);
    });
  }

  /* ---------- Starling forces ---------- */
  const PRE = { art: ['Arteriolar end', [35, -2, 25, 0.1]], ven: ['Venular end', [15, -2, 25, 3]], hf: ['Heart failure', [28, -1, 25, 3]], alb: ['Low albumin', [22, -2, 12, 2]], bleed: ['Hemorrhage', [10, -2, 25, 3]], leak: ['Inflammation', [25, 0, 22, 12]] };
  function starling(el) {
    el.innerHTML = `<div class="pick">${Object.entries(PRE).map(([k, v]) => `<button data-pre="${k}">${v[0]}</button>`).join('')}</div><div class="controls">${slider('pc', 'Capillary hydrostatic', 5, 60, 35)}${slider('pi', 'Interstitial hydrostatic', -5, 10, -2)}${slider('oc', 'Plasma oncotic', 5, 35, 25)}${slider('oi', 'Interstitial oncotic', 0, 15, 0.1, 0.1)}</div>
      <svg viewBox="0 0 640 230" role="img" aria-label="Capillary with four pressures"><defs><marker id="sa" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs><rect class="tubein" x="10" y="20" width="620" height="90" rx="40"/><text x="40" y="70">Capillary</text><text x="40" y="215">Tissue</text><g class="arrows"></g></svg>${result}`;
    const api = live(el, ({ pc, pi, oc, oi }) => {
      const n = pc - pi - oc + oi, u = x => `${x} mmHg`;
      out(el, 'pc', u(pc)); out(el, 'pi', u(pi)); out(el, 'oc', u(oc)); out(el, 'oi', u(oi));
      const arrow = (x, v, t, c) => { const len = Math.min(82, Math.abs(v) * 1.6 + 12), dn = v > 0; return `<path class="${c}" marker-end="url(#sa)" d="M${x} ${dn ? 112 : 112 + len}V${dn ? 112 + len : 112}"/><text x="${x}" y="${t ? 48 : 0}" text-anchor="middle">${t}</text>`; };
      el.querySelector('.arrows').innerHTML = arrow(170, pc, 'P cap', 'out') + arrow(260, -pi || .01, 'P tissue', pi > 0 ? 'in' : 'out') + arrow(350, -oc, 'Oncotic cap', 'in') + arrow(450, oi, 'Oncotic tissue', 'out') + arrow(570, n, 'NET', (n > 0 ? 'out' : 'in') + ' net');
      say(el, `<b>${pc} − (${pi}) − ${oc} + ${oi} = ${n > 0 ? '+' : ''}${n.toFixed(1)} mmHg</b><br>${Math.abs(n) < 1 ? 'Almost balanced: little water moves.' : n > 0 ? `Water leaves the capillary: <b>filtration</b>.${n > 14 ? ' The lymph cannot remove this much for long, so edema forms.' : ''}` : 'Water enters the capillary: <b>reabsorption</b>.'}`);
    });
    el.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { const [pc, pi, oc, oi] = PRE[b.dataset.pre][1]; api.set({ pc, pi, oc, oi }); });
  }

  /* ---------- Sleep stages ---------- */
  const noise = (seed, f) => t => { let y = 0; for (let k = 0; k < 4; k++) y += Math.sin(6.283 * f * (.8 + k * .13) * t + seed * (k + 1) * 1.7); return y / 2.4; };
  const STG = {
    wake: ['Wake', 'EEG: alpha waves (8–13 Hz) with closed eyes, beta when active. Eyes move and blink. Chin muscles are tense.', [[10, 11]], 12, 'blink'],
    n1: ['N1', 'Alpha fades and theta waves (4–7 Hz) appear. Slow rolling eyes. Muscle tone falls a little.', [[5, 9], [14, 3]], 8, 'slow'],
    n2: ['N2', 'Theta background with <b>sleep spindles</b> (12–14 Hz) and <b>K-complexes</b>. Eyes are still.', [[5, 7], [16, 2]], 6, 'none'],
    n3: ['N3, deep sleep', 'High slow <b>delta waves</b> (0.5–4 Hz) fill at least 20% of the epoch. Hard to wake. Growth hormone peaks.', [[1.1, 26], [6, 4]], 5, 'none'],
    rem: ['REM', 'Fast low EEG like wake, <b>rapid eye movements</b>, almost <b>no muscle tone</b>. Vivid dreams.', [[6, 5], [17, 3]], 1, 'rapid']
  };
  function stage(el) {
    el.innerHTML = `${buttons('s', Object.fromEntries(Object.entries(STG).map(([k, v]) => [k, v[0]])), 'n2')}<div class="scroll"><svg viewBox="0 0 640 260" role="img" aria-label="EEG, eye and muscle signals">${['EEG', 'Eyes', 'Chin EMG'].map((t, i) => `<text x="6" y="${26 + i * 88}">${t}</text><path class="ecg t${i}"/>`).join('')}</svg></div>${result}`;
    live(el, ({ s }) => {
      const [name, text, waves, emg, eye] = STG[s], ws = waves.map(([f, a], i) => [noise(i + 2, f), a]);
      el.querySelector('.t0').setAttribute('d', path(1281, i => { const t = i / 160; let y = 0; for (const [f, a] of ws) y += a * f(t); if (s === 'n2') y += 15 * Math.sin(81.7 * t) * bell(t, 2, .28) + 15 * Math.sin(81.7 * t) * bell(t, 6.4, .25) - 34 * bell(t, 4.2, .07) + 26 * bell(t, 4.42, .13); return [i / 2, 62 - y]; }));
      const sac = [1, 1.35, 1.6, 2.4, 4.1, 4.4, 4.75, 5, 6.6, 6.9];
      el.querySelector('.t1').setAttribute('d', path(641, i => { const t = i / 80; return [i, 146 - (eye === 'rapid' ? sac.reduce((y, c, k) => y + (k % 2 ? -1 : 1) * 24 * bell(t, c, .08), 0) : eye === 'slow' ? 14 * Math.sin(t * 1.8) : eye === 'blink' ? 26 * (bell(t, 1.5, .09) + bell(t, 4.8, .09)) + 5 * Math.sin(t * 3) : Math.sin(t * 7))]; }));
      el.querySelector('.t2').setAttribute('d', path(1281, i => [i / 2, 232 + (i % 2 ? 1 : -1) * emg * (.45 + .55 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1))]));
      say(el, `<b>${name}</b><br>${text}`);
    });
  }

  /* ---------- Focus and glasses ---------- */
  function focus(el) {
    el.innerHTML = `<b>Eye</b>${buttons('e', { 0: 'Normal', 3: 'Myopia (long)', '-3': 'Hyperopia (short)' }, '3')}<b>Object</b>${buttons('d', { 0: 'Far', 3: 'Near' }, '0')}<b>Glasses</b>${buttons('g', { 0: 'None', '-3': 'Concave', 3: 'Convex' }, '0')}<b>Age</b>${buttons('a', { 3: '20 years', 0: '70 years' }, '3')}
      <svg viewBox="0 0 640 260" role="img" aria-label="Light rays in the eye"><ellipse class="eyeb" cx="420" cy="130" ry="104"/><path class="rays"/><ellipse class="lens" cx="336" cy="130" ry="40"/><path class="glass"/><circle class="fp" cy="130" r="6"/><text class="ret" y="252" text-anchor="middle">Retina</text></svg>${result}`;
    live(el, v => {
      const e = +v.e, near = +v.d, g = +v.g, tot = e + g - near, acc = Math.max(0, Math.min(+v.a, -tot)), err = tot + acc;
      const rx = 106 + e * 9, ret = 314 + 2 * rx, f = ret - err * 24, gx = 200, y0 = near ? 0 : 46, yg = near ? 34 : 46, yl = Math.max(16, Math.min(44, yg - (g ? g * 3.2 : 0)));
      const b = el.querySelector('.eyeb'); b.setAttribute('cx', 314 + rx); b.setAttribute('rx', rx);
      const ray = s => { const end = Math.min(f, ret), y = err < 0 ? yl * (1 - (ret - 336) / (f - 336)) : 0; return `M10 ${130 + s * y0}L${gx} ${130 + s * yg}L336 ${130 + s * yl}L${end} ${130 + s * y}` + (err > 0 ? `L${ret} ${130 - s * yl * (ret - f) / (f - 336)}` : ''); };
      el.querySelector('.rays').setAttribute('d', ray(1) + ray(-1) + `M10 130H${ret}`);
      el.querySelector('.lens').setAttribute('rx', 11 + acc * 4);
      el.querySelector('.glass').setAttribute('d', g < 0 ? 'M188 76H212Q202 130 212 184H188Q198 130 188 76z' : g > 0 ? 'M200 76Q222 130 200 184Q178 130 200 76z' : '');
      el.querySelector('.fp').setAttribute('cx', f); el.querySelector('.ret').setAttribute('x', ret);
      say(el, `<b>${err === 0 ? 'Sharp image on the retina' : err > 0 ? 'Blurred: the image forms in front of the retina' : 'Blurred: the image would form behind the retina'}</b><br>${acc ? `The ciliary muscle contracts and the lens adds ${acc} dioptres.` : near && err === 0 ? 'No accommodation is needed here.' : 'The ciliary muscle is relaxed.'} ${err > 0 ? 'Accommodation cannot help, since the eye is already too strong. Try a concave lens.' : err < 0 ? 'More converging power is needed. Try a convex lens.' : e < 0 && !g && !near ? 'A young person with hyperopia sees far objects clearly, but with constant effort and headaches.' : ''}`);
    });
  }

  /* ---------- Visual field defects ---------- */
  const F = { // dark quarters: L/R eye + u/d + l/r, as the patient sees them
    nerve: ['1. Left optic nerve', 'Lul Lur Ldl Ldr', 'The left eye is blind. The right eye is normal.', [226, 120]],
    chiasm: ['2. Optic chiasm, centre', 'Lul Ldl Rur Rdr', '<b>Bitemporal hemianopia.</b> Crossing nasal fibres are cut, typically by a pituitary tumour.', [320, 176]],
    side: ['3. Left side of the chiasm', 'Lur Ldr', '<b>Nasal hemianopia</b> of the left eye. Uncrossed fibres are pressed, for example by an aneurysm.', [276, 170]],
    tract: ['4. Left optic tract', 'Lur Ldr Rur Rdr', '<b>Right homonymous hemianopia.</b> Both eyes lose the right field.', [262, 224]],
    temporal: ['5. Left temporal radiation', 'Lur Rur', '<b>Right upper quadrantanopia.</b> These fibres come from the lower retina.', [196, 318]],
    parietal: ['6. Left parietal radiation', 'Ldr Rdr', '<b>Right lower quadrantanopia.</b> These fibres come from the upper retina.', [248, 316]],
    cortex: ['7. Left occipital cortex', 'Lur Ldr Rur Rdr macula', '<b>Right homonymous hemianopia with macular sparing.</b> Usually the posterior cerebral artery.', [268, 376]]
  };
  function fields(el) {
    const eye = (cx, e) => ['ul', 'ur', 'dl', 'dr'].map(q => { const r = 62, sx = q[1] === 'l' ? -1 : 1, sy = q[0] === 'u' ? -1 : 1; return `<path class="q" data-q="${e}${q}" d="M${cx} 150V${150 + sy * r}A${r} ${r} 0 0 ${sx * sy > 0 ? 0 : 1} ${cx + sx * r} 150z"/>`; }).join('') + `<circle class="mac" cx="${cx}" cy="150" r="13"/>`;
    el.innerHTML = `<div class="two"><svg viewBox="90 20 460 390" role="img" aria-label="Visual pathway"><circle class="eyeb" cx="220" cy="60" r="34"/><circle class="eyeb" cx="420" cy="60" r="34"/>
      <path class="fl" d="M200 88Q220 140 282 172Q268 210 254 240L236 262Q170 300 244 384"/><path class="fl" d="M400 88Q400 130 340 166Q280 196 262 240L246 262Q262 310 262 384"/><path class="fr" d="M440 88Q420 140 358 172Q372 210 386 240L404 262Q470 300 396 384"/><path class="fr" d="M240 88Q240 130 300 166Q360 196 378 240L394 262Q378 310 378 384"/>
      <ellipse class="lgn" cx="242" cy="254" rx="20" ry="12"/><ellipse class="lgn" cx="398" cy="254" rx="20" ry="12"/><text x="206" y="250" text-anchor="end">LGN</text><text x="220" y="66" text-anchor="middle">Left</text><text x="420" y="66" text-anchor="middle">Right</text>
      ${Object.entries(F).map(([k, v], i) => `<g class="les" data-k="${k}" tabindex="0" role="button" aria-label="${v[0]}"><circle cx="${v[3][0]}" cy="${v[3][1]}" r="15"/><text x="${v[3][0]}" y="${v[3][1] + 6}" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg>
      <svg viewBox="0 0 320 250" role="img" aria-label="What the patient sees"><text x="160" y="40" text-anchor="middle">What the patient sees</text>${eye(82, 'L')}${eye(238, 'R')}<text x="82" y="238" text-anchor="middle">Left eye</text><text x="238" y="238" text-anchor="middle">Right eye</text></svg></div>${buttons('k', Object.fromEntries(Object.entries(F).map(([k, v]) => [k, v[0]])), 'chiasm')}${result}`;
    live(el, ({ k }) => {
      const [name, dark, text] = F[k];
      el.querySelectorAll('[data-q]').forEach(q => q.classList.toggle('dark', dark.includes(q.dataset.q)));
      el.querySelectorAll('.mac').forEach(m => m.classList.toggle('show', dark.includes('macula')));
      el.querySelectorAll('.les').forEach(g => g.classList.toggle('on', g.dataset.k === k));
      say(el, `<b>${name.slice(3)}</b><br>${text}`);
    });
    el.querySelectorAll('.les').forEach(g => { const go = () => el.querySelector(`[data-v="${g.dataset.k}"]`).click(); g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  }

  /* ---------- Height of the uterus ---------- */
  const H = [[8, 352], [12, 332], [16, 271], [20, 210], [24, 186], [28, 170], [32, 146], [36, 90], [40, 124]];
  const WHERE = { 8: 'Still inside the pelvis, not felt from the abdomen.', 12: 'At the upper border of the symphysis.', 16: 'Halfway between symphysis and umbilicus.', 20: 'At the umbilicus.', 24: '2–3 fingers above the umbilicus.', 28: 'About 3 fingers above the umbilicus.', 32: 'Halfway between umbilicus and xiphoid.', 36: 'Near the xiphoid process, the highest point.', 40: 'Lower again: the head has entered the pelvis.' };
  function fundus(el) {
    el.innerHTML = `<div class="controls">${slider('w', 'Week of pregnancy', 8, 40, 20, 4)}</div><svg viewBox="0 0 640 420" role="img" aria-label="Height of the uterine fundus"><path class="torso" d="M190 20Q210 70 196 140Q160 220 150 300Q146 360 160 410H480Q494 360 490 300Q480 220 444 140Q430 70 450 20"/>
      ${H.map(([w, y]) => `<path class="lev" d="M${w === 40 ? 455 : 180} ${y}H${w === 40 ? 520 : 460}"/><text x="${w === 40 ? 526 : 470}" y="${y + 6}" data-w="${w}">${w} wk</text>`).join('')}<path class="ut"/><circle cx="320" cy="210" r="6" class="navel"/><path class="bone" d="M262 336Q320 322 378 336Q370 362 320 358Q270 362 262 336z"/><path class="bone" d="M314 40H326V76L320 88L314 76z"/><text x="12" y="90">Xiphoid</text><text x="12" y="216">Umbilicus</text><text x="12" y="350">Symphysis</text></svg>${result}`;
    live(el, ({ w }) => {
      const y = H.find(h => h[0] === w)[1], half = 20 + (w - 8) * 2.9;
      out(el, 'w', `${w}`);
      el.querySelector('.ut').setAttribute('d', `M306 396Q${320 - half * 1.35} ${(y + 396) / 2 + 20} ${320 - half * .8} ${y + (396 - y) * .28}Q${320 - half * .5} ${y} 320 ${y}Q${320 + half * .5} ${y} ${320 + half * .8} ${y + (396 - y) * .28}Q${320 + half * 1.35} ${(y + 396) / 2 + 20} 334 396z`);
      el.querySelectorAll('[data-w]').forEach(t => t.classList.toggle('now', +t.dataset.w === w));
      say(el, `<b>Week ${w}</b><br>${WHERE[w]}`);
    });
  }
  return { rhythm, leads, poiseuille, starling, stage, focus, fields, fundus };
})());
