// Interactive tools for the primary health care and behavioural science lessons. Each function fills the element it receives.
import { T } from '../lang.js';
export default (() => {
  const pct = (x, y) => { if (!y) return '–'; const p = 100 * x / y; return `${p && p < 10 ? +p.toFixed(1) : Math.round(p)}${T('', ' ')}%`; };

  // Screening: change the four cells of the 2×2 table and see every measure update.
  function screen(el) {
    const cell = (k, label, v) => `<label class="cell">${label}<input type="number" min="0" max="100000" value="${v}" data-k="${k}"></label>`;
    el.innerHTML = `<h3>${T('Try it: a screening test', 'À essayer : un test de dépistage')}</h3>
      <p class="note">${T('Type the four numbers of a 2×2 table. The measures update as you type.', 'Saisissez les quatre nombres d’un tableau 2×2. Les mesures se mettent à jour pendant la saisie.')}</p>
      <div class="grid2">${cell('a', T('a: true positive', 'a : vrais positifs'), 90)}${cell('b', T('b: false positive', 'b : faux positifs'), 40)}${cell('c', T('c: false negative', 'c : faux négatifs'), 10)}${cell('d', T('d: true negative', 'd : vrais négatifs'), 860)}</div>
      <div class="pick" role="group" aria-label="${T('Examples', 'Exemples')}"><button data-ex="90,40,10,860">${T('Common disease', 'Maladie fréquente')}</button><button data-ex="9,99,1,9891">${T('Rare disease, same test', 'Maladie rare, même test')}</button></div>
      <dl class="numbers out"></dl><div class="result" aria-live="polite"></div>`;
    const ins = [...el.querySelectorAll('input')];
    const run = () => {
      const [a, b, c, d] = ins.map(i => Math.max(0, +i.value || 0)), n = a + b + c + d;
      el.querySelector('.out').innerHTML = [[T('Sensitivity a/(a+c)', 'Sensibilité a/(a+c)'), pct(a, a + c)], [T('Specificity d/(b+d)', 'Spécificité d/(b+d)'), pct(d, b + d)], [T('Positive predictive value a/(a+b)', 'Valeur prédictive positive a/(a+b)'), pct(a, a + b)], [T('Negative predictive value d/(c+d)', 'Valeur prédictive négative d/(c+d)'), pct(d, c + d)], [T('Prevalence (a+c)/total', 'Prévalence (a+c)/total'), pct(a + c, n)]]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
      el.querySelector('.result').innerHTML = a + b && a / (a + b) < .5 ? T(`<b>Most positive results are false alarms</b> (${b} of ${a + b}). Each positive needs a diagnostic test.`, `<b>La plupart des résultats positifs sont de fausses alertes</b> (${b} sur ${a + b}). Chaque positif doit être confirmé par un test diagnostique.`) : T('Compare the two examples: sensitivity and specificity stay the same, but the predictive values change with prevalence.', 'Comparez les deux exemples : sensibilité et spécificité ne changent pas, mais les valeurs prédictives varient avec la prévalence.');
    };
    ins.forEach(i => i.addEventListener('input', run));
    el.querySelector('.pick').addEventListener('click', e => { const v = e.target.dataset.ex; if (!v) return; v.split(',').forEach((x, i) => ins[i].value = x); run(); });
    run();
  }

  // Substances: pick one and see the pupils and the main signs of intoxication and withdrawal.
  const DRUGS = {
    opioid: [T('Opioids', 'Opioïdes'), 3, 8, T('Euphoria, sedation, slow breathing, constipation', 'Euphorie, sédation, respiration lente, constipation'), T('Flu-like aches, runny nose, gooseflesh, cramps, diarrhoea; passes in 5–7 days', 'Courbatures pseudo-grippales, rhinorrhée, chair de poule, crampes, diarrhée ; disparaît en 5–7 jours')],
    stimulant: [T('Cocaine, amphetamines', 'Cocaïne, amphétamines'), 8, 4, T('Euphoria, fast heart, high blood pressure, paranoia, "cocaine bugs"', 'Euphorie, tachycardie, hypertension, paranoïa, « insectes de la cocaïne » (formication)'), T('Depression, fatigue, hunger', 'Dépression, fatigue, faim')],
    sedative: [T('Alcohol, benzodiazepines', 'Alcool, benzodiazépines'), 4.5, 5.5, T('Relaxed, disinhibited, sleepy; slow breathing with barbiturates', 'Détendu, désinhibé, somnolent ; respiration lente avec les barbituriques'), T('Anxiety, insomnia, delirium, seizures: can kill', 'Anxiété, insomnie, délire, convulsions : peut tuer')],
    lsd: [T('LSD, hallucinogens', 'LSD, hallucinogènes'), 8, 4.5, T('Illusions, hallucinations, sweating, tremor', 'Illusions, hallucinations, sueurs, tremblements'), T('No significant withdrawal', 'Pas de sevrage notable')]
  };
  function pupils(el) {
    el.innerHTML = `<h3>${T('Try it: read the pupils', 'À essayer : lire les pupilles')}</h3><div class="pick" data-g="drug">${Object.entries(DRUGS).map(([k, d], i) => `<button data-v="${k}" aria-pressed="${!i}">${d[0]}</button>`).join('')}</div>
      <div class="two eyes"></div>`;
    const eye = (r, t, s) => `<figure><svg viewBox="0 0 120 70" role="img" aria-label="${t} : ${T('pupil', 'pupille')} ${r < 4 ? T('small', 'petite') : r > 6 ? T('wide', 'dilatée') : 'normale'}"><ellipse cx="60" cy="35" rx="55" ry="30" fill="#fff" stroke="currentColor"/><circle cx="60" cy="35" r="22" fill="#6b8fb3"/><circle cx="60" cy="35" r="${r * 2}" fill="#111"/></svg><figcaption><b>${t}</b><br>${s}</figcaption></figure>`;
    const run = k => { const d = DRUGS[k]; el.querySelector('.eyes').innerHTML = eye(d[1], 'Intoxication', d[3]) + eye(d[2], T('Withdrawal', 'Sevrage'), d[4]); };
    el.querySelector('.pick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(b.dataset.v); });
    run('opioid');
  }
  return { screen, pupils };
})();
