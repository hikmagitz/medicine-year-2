// Interactive tools. Each function fills the element it receives.
Object.assign(window.WIDGETS, (() => {
  // A drawing whose parts (data-p) and matching buttons show an explanation.
  function picker(el, svg, items, start) {
    el.innerHTML = `${svg}<div class="pick">${Object.entries(items).map(([k, v]) => `<button data-b="${k}" aria-pressed="false">${v[0]}</button>`).join('')}</div><div class="result" aria-live="polite"></div>`;
    const show = k => {
      el.querySelectorAll('[data-p]').forEach(p => p.classList.toggle('sel', p.dataset.p === k));
      el.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === k));
      el.querySelector('.result').innerHTML = `<b>${items[k][0]}</b><br>${items[k][1]}`;
    };
    el.querySelectorAll('[data-p]').forEach(p => p.addEventListener('click', () => show(p.dataset.p)));
    el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => show(b.dataset.b)));
    show(start);
  }

  /* ---------- Nine regions ---------- */
  const REG = {
    rh: ['Right hypochondrium', 'Right lobe of the liver, gallbladder, right colic flexure, upper part of the right kidney.'],
    ep: ['Epigastrium', 'Left lobe of the liver, stomach, first part of the duodenum, pancreas, coeliac trunk.'],
    lh: ['Left hypochondrium', 'Spleen, gastric fundus, tail of the pancreas, left colic flexure, upper part of the left kidney.'],
    rl: ['Right lumbar region (flank)', 'Ascending colon, right kidney.'],
    um: ['Umbilical region', 'Jejunum and ileum, transverse colon, third part of the duodenum, aorta and inferior vena cava.'],
    ll: ['Left lumbar region (flank)', 'Descending colon, left kidney.'],
    ri: ['Right iliac fossa', 'Caecum, appendix, end of the ileum. Tender in appendicitis.'],
    hy: ['Hypogastrium (pubic region)', 'Ileum, full bladder, sigmoid colon, pregnant uterus.'],
    li: ['Left iliac fossa', 'Sigmoid colon.']
  };
  function regions(el) {
    const X = [130, 250, 350, 470], Y = [60, 160, 270, 370];
    picker(el, `<svg viewBox="0 0 600 420" role="img" aria-label="Abdomen divided into nine regions"><defs><clipPath id="torso"><path d="M165 60Q300 -10 435 60C460 130 435 190 440 240C445 290 460 320 455 350Q380 365 300 405Q220 365 145 350C140 320 155 290 160 240C165 190 140 130 165 60z"/></clipPath></defs>
      <g clip-path="url(#torso)">${Object.keys(REG).map((k, i) => { const c = i % 3, r = Math.floor(i / 3), y = r ? Y[r] : 0, b = r === 2 ? 420 : Y[r + 1]; return `<g data-p="${k}"><rect class="area" x="${X[c]}" y="${y}" width="${X[c + 1] - X[c]}" height="${b - y}"/><text x="${(Math.max(X[c], 160) + Math.min(X[c + 1], 440)) / 2}" y="${[110, 215, 322][r]}" text-anchor="middle">${i + 1}</text></g>`; }).join('')}</g>
      <path d="M165 60Q300 -10 435 60C460 130 435 190 440 240C445 290 460 320 455 350Q380 365 300 405Q220 365 145 350C140 320 155 290 160 240C165 190 140 130 165 60z" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="300" cy="240" r="5" fill="var(--ink)"/>
      <text x="10" y="164">Subcostal</text><text x="10" y="274">Transtubercular</text><text x="75" y="30" text-anchor="middle">Patient's right</text><text x="530" y="30" text-anchor="middle">Patient's left</text></svg>`, REG, 'ep');
  }

  /* ---------- Gut arteries ---------- */
  const ART = {
    coeliac: ['Coeliac trunk, T12', 'Foregut. Branches: <b>left gastric</b>, <b>splenic</b> (short gastric, left gastro-omental, pancreatic), <b>common hepatic</b> (gastroduodenal, proper hepatic with right and left hepatic; the cystic artery usually comes from the right hepatic).'],
    sma: ['Superior mesenteric artery, L1', 'Midgut. Branches: <b>inferior pancreaticoduodenal</b>, <b>jejunal and ileal</b>, <b>ileocolic</b> (appendicular), <b>right colic</b>, <b>middle colic</b>.'],
    ima: ['Inferior mesenteric artery, L3', 'Hindgut. Branches: <b>left colic</b>, <b>sigmoid</b>, <b>superior rectal</b>.']
  };
  function arteries(el) {
    const tree = (k, y, side, names) => `<g data-p="${k}"><path class="vessel" d="M300 ${y}H${side > 0 ? 350 : 250}${names.map((_, i) => `M${side > 0 ? 350 : 250} ${y}L${side > 0 ? 390 : 210} ${y + (i - (names.length - 1) / 2) * 24}`).join('')}"/>${names.map((n, i) => `<text x="${side > 0 ? 396 : 204}" y="${y + 4 + (i - (names.length - 1) / 2) * 24}" text-anchor="${side > 0 ? 'start' : 'end'}">${n}</text>`).join('')}</g>`;
    picker(el, `<svg viewBox="0 0 600 340" role="img" aria-label="Aorta with the coeliac trunk and the superior and inferior mesenteric arteries"><path d="M300 10V310L265 336M300 310L335 336" fill="none" stroke="var(--line)" stroke-width="16"/>
      ${tree('coeliac', 60, 1, ['Left gastric', 'Splenic', 'Common hepatic'])}${tree('sma', 140, -1, ['Inf. pancreaticoduodenal', 'Jejunal and ileal', 'Ileocolic', 'Right colic', 'Middle colic'])}${tree('ima', 235, 1, ['Left colic', 'Sigmoid', 'Superior rectal'])}
      <text x="312" y="24">Aorta</text><text x="350" y="332">Common iliac arteries, L4</text></svg>`, ART, 'coeliac');
  }

  /* ---------- Nephron ---------- */
  const NEPH = {
    glom: ['Renal corpuscle', 'Glomerulus inside Bowman\'s capsule. Filters plasma: about 125 ml/min. Cells and large proteins stay in blood.'],
    pct: ['Proximal convoluted tubule', 'Reabsorbs about two thirds of sodium and water, and normally all glucose and amino acids. Brush border.'],
    desc: ['Descending limb of Henle', 'Lets water out but little salt, so the fluid becomes concentrated.'],
    asc: ['Ascending limb of Henle', 'Moves salt out but is impermeable to water, so the fluid becomes dilute. This builds the gradient of the medulla.'],
    dct: ['Distal convoluted tubule', 'Fine control of sodium and calcium. In the body its start lies against the arterioles of its own glomerulus. That spot is the macula densa, part of the juxtaglomerular apparatus. The drawing is stretched out, so it does not show this contact.'],
    cd: ['Collecting duct', 'Vasopressin opens it to water; aldosterone increases sodium reabsorption. It comes from the ureteric bud, not from the nephron.']
  };
  function nephron(el) {
    const t = (k, d) => `<path data-p="${k}" class="tube" d="${d}"/>`;
    picker(el, `<svg viewBox="0 0 600 360" role="img" aria-label="Parts of a nephron"><line x1="0" x2="600" y1="175" y2="175" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 5"/><text x="8" y="168">Cortex</text><text x="8" y="194">Medulla</text>
      ${t('cd', 'M470 40V345')}${t('dct', 'M345 150V128C345 88 385 130 385 88S430 60 430 88S445 96 470 96')}${t('asc', 'M300 320Q345 320 345 290V150')}${t('desc', 'M255 150V290Q255 320 300 320')}${t('pct', 'M160 84C200 84 185 40 215 40S225 110 250 80S255 120 255 150')}
      <g data-p="glom"><circle class="area" cx="125" cy="84" r="38" stroke="var(--ink)" stroke-width="2"/><path d="M98 72q14 -22 24 0t20 -4t4 22t-22 8t-22 2t-4 -28" fill="none" stroke="var(--upper)" stroke-width="4"/></g></svg>`, NEPH, 'glom');
  }
  return { regions, arteries, nephron, _test: { REG, ART, NEPH } };
})());
