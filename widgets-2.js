// Interactive tools for the primary health care and behavioural science lessons. Each function fills the element it receives.
Object.assign(window.WIDGETS, (() => {
  const pct = (x, y) => { if (!y) return '–'; const p = 100 * x / y; return `${p && p < 10 ? +p.toFixed(1) : Math.round(p)}%`; };

  // Screening: change the four cells of the 2×2 table and see every measure update.
  function screen(el) {
    const cell = (k, label, v) => `<label class="cell">${label}<input type="number" min="0" max="100000" value="${v}" data-k="${k}"></label>`;
    el.innerHTML = `<h3>Try it: a screening test</h3>
      <p class="note">Type the four numbers of a 2×2 table. The measures update as you type.</p>
      <div class="grid2">${cell('a', 'a: true positive', 90)}${cell('b', 'b: false positive', 40)}${cell('c', 'c: false negative', 10)}${cell('d', 'd: true negative', 860)}</div>
      <div class="pick" role="group" aria-label="Examples"><button data-ex="90,40,10,860">Common disease</button><button data-ex="9,99,1,9891">Rare disease, same test</button></div>
      <dl class="numbers out"></dl><div class="result" aria-live="polite"></div>`;
    const ins = [...el.querySelectorAll('input')];
    const run = () => {
      const [a, b, c, d] = ins.map(i => Math.max(0, +i.value || 0)), n = a + b + c + d;
      el.querySelector('.out').innerHTML = [['Sensitivity a/(a+c)', pct(a, a + c)], ['Specificity d/(b+d)', pct(d, b + d)], ['Positive predictive value a/(a+b)', pct(a, a + b)], ['Negative predictive value d/(c+d)', pct(d, c + d)], ['Prevalence (a+c)/total', pct(a + c, n)]]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
      el.querySelector('.result').innerHTML = a + b && a / (a + b) < .5 ? `<b>Most positive results are false alarms</b> (${b} of ${a + b}). Each positive needs a diagnostic test.` : 'Compare the two examples: sensitivity and specificity stay the same, but the predictive values change with prevalence.';
    };
    ins.forEach(i => i.addEventListener('input', run));
    el.querySelector('.pick').addEventListener('click', e => { const v = e.target.dataset.ex; if (!v) return; v.split(',').forEach((x, i) => ins[i].value = x); run(); });
    run();
  }

  // Substances: pick one and see the pupils and the main signs of intoxication and withdrawal.
  const DRUGS = {
    opioid: ['Opioids', 3, 8, 'Euphoria, sedation, slow breathing, constipation', 'Flu-like aches, runny nose, gooseflesh, cramps, diarrhoea; passes in 5–7 days'],
    stimulant: ['Cocaine, amphetamines', 8, 4, 'Euphoria, fast heart, high blood pressure, paranoia, "cocaine bugs"', 'Depression, fatigue, hunger'],
    sedative: ['Alcohol, benzodiazepines', 4.5, 5.5, 'Relaxed, disinhibited, sleepy; slow breathing with barbiturates', 'Anxiety, insomnia, delirium, seizures: can kill'],
    lsd: ['LSD, hallucinogens', 8, 4.5, 'Illusions, hallucinations, sweating, tremor', 'No significant withdrawal']
  };
  function pupils(el) {
    el.innerHTML = `<h3>Try it: read the pupils</h3><div class="pick" data-g="drug">${Object.entries(DRUGS).map(([k, d], i) => `<button data-v="${k}" aria-pressed="${!i}">${d[0]}</button>`).join('')}</div>
      <div class="two eyes"></div>`;
    const eye = (r, t, s) => `<figure><svg viewBox="0 0 120 70" role="img" aria-label="${t}: pupil ${r < 4 ? 'small' : r > 6 ? 'wide' : 'normal'}"><ellipse cx="60" cy="35" rx="55" ry="30" fill="#fff" stroke="currentColor"/><circle cx="60" cy="35" r="22" fill="#6b8fb3"/><circle cx="60" cy="35" r="${r * 2}" fill="#111"/></svg><figcaption><b>${t}</b><br>${s}</figcaption></figure>`;
    const run = k => { const d = DRUGS[k]; el.querySelector('.eyes').innerHTML = eye(d[1], 'Intoxication', d[3]) + eye(d[2], 'Withdrawal', d[4]); };
    el.querySelector('.pick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(b.dataset.v); });
    run('opioid');
  }
  return { screen, pupils };
})());
