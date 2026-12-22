// Interactive tools. Each function fills the element it receives.
import { T } from '../../lang.js';
export default (() => {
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

  /* ---------- Stain finder ---------- */
  const STAINS = {
    general: [T('General structure', 'Structure générale'), T('Use <b>hematoxylin-eosin</b>: nuclei blue-purple, cytoplasm pink.', 'Utilisez l’<b>hématoxyline-éosine</b> (HE) : noyaux bleu-violet, cytoplasme rose.'), '#6b3fa0', '#f0a3bd'],
    collagen: [T('Collagen', 'Collagène'), T('Use a <b>trichrome</b>: collagen is blue in Masson and green in Gömöri. Muscle is red in both.', 'Utilisez un <b>trichrome</b> : le collagène est bleu avec Masson et vert avec Gömöri. Le muscle est rouge dans les deux.'), '#2f6fb5', '#b9d4ee'],
    elastic: [T('Elastic fibres', 'Fibres élastiques'), T('Use <b>orcein</b>: elastic fibres are brown-red.', 'Utilisez l’<b>orcéine</b> : les fibres élastiques sont brun-rouge.'), '#7a2e1d', '#ecd0bd'],
    reticular: [T('Reticular fibres', 'Fibres de réticuline'), T('Use <b>silver impregnation</b>: the fibres are black. HE does not show them.', 'Utilisez l’<b>imprégnation argentique</b> : les fibres sont noires. L’HE ne les montre pas.'), '#1c1c1c', '#dccfae'],
    mucus: [T('Mucus', 'Mucus'), T('Use <b>Alcian blue</b> (blue), <b>PAS</b> (magenta) or <b>mucicarmine</b> (red).', 'Utilisez le <b>bleu Alcian</b> (bleu), le <b>PAS</b> (magenta) ou le <b>mucicarmin</b> (rouge).'), '#1f86b4', '#cfeaf4'],
    glycogen: [T('Glycogen, basement membrane', 'Glycogène, membrane basale'), T('Use <b>PAS</b>: magenta.', 'Utilisez le <b>PAS</b> : magenta.'), '#b01873', '#f6cfe4'],
    lipid: [T('Lipid', 'Lipides'), T('Use <b>Sudan III</b>: orange-red. Routine paraffin dissolves fat and leaves empty spaces.', 'Utilisez le <b>Soudan III</b> : rouge orangé. L’inclusion en paraffine dissout les graisses et laisse des espaces vides.'), '#d9541e', '#fbe0c8'],
    blood: [T('Blood cells', 'Cellules sanguines'), T('Use <b>May-Grünwald Giemsa</b>: red cells pink, nuclei purple, granules by type.', 'Utilisez le <b>May-Grünwald Giemsa</b> (MGG) : hématies roses, noyaux violets, granulations selon le type.'), '#5b2c91', '#f3c1c6'],
    myelin: [T('Myelin', 'Myéline'), T('Use <b>osmium tetroxide</b>: black.', 'Utilisez le <b>tétroxyde d’osmium</b> : noir.'), '#151515', '#d9d9d9'],
    protein: [T('One specific protein', 'Une protéine précise'), T('Use <b>immunohistochemistry</b>: an antibody finds the protein and DAB turns it brown.', 'Utilisez l’<b>immunohistochimie</b> : un anticorps reconnaît la protéine et la DAB la colore en brun.'), '#7b4a1e', '#d8e2f2']
  };
  function stain(el) {
    picker(el, `<svg viewBox="0 0 600 90" role="img" aria-label="${T('Colour of the chosen stain', 'Couleur de la coloration choisie')}"><rect data-bg width="600" height="90" rx="6"/><g data-fg></g></svg>`, STAINS, 'general');
    const paint = k => {
      const [, , dark, pale] = STAINS[k];
      el.querySelector('[data-bg]').setAttribute('fill', pale);
      el.querySelector('[data-fg]').innerHTML = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 72 - 20} ${62 - (i % 3) * 12}q36 -26 72 0t72 -6" fill="none" stroke="${dark}" stroke-width="${3 + i % 2 * 2}"/>`).join('');
    };
    el.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => paint(b.dataset.b)));
    paint('general');
  }

  /* ---------- Epithelium namer ---------- */
  const EPI = {
    'simple squamous': T('Endothelium, mesothelium, alveoli. One thin layer: easy diffusion.', 'Endothélium, mésothélium, alvéoles. Une seule couche mince : diffusion facile.'),
    'simple cuboidal': T('Kidney tubules, thyroid follicles, surface of the ovary. Secretion and absorption.', 'Tubules rénaux, follicules thyroïdiens, surface de l’ovaire. Sécrétion et absorption.'),
    'simple columnar': T('Stomach, intestine, gallbladder, uterine tube (ciliated). Absorption and secretion.', 'Estomac, intestin, vésicule biliaire, trompe utérine (cilié). Absorption et sécrétion.'),
    'pseudostratified': T('Trachea (cilia and goblet cells), epididymis (stereocilia). Every cell touches the basement membrane.', 'Trachée (cils et cellules caliciformes), épididyme (stéréocils). Toutes les cellules touchent la membrane basale.'),
    'stratified squamous': T('Keratinised: epidermis. Non-keratinised: mouth, oesophagus, vagina. Protection.', 'Kératinisé : épiderme. Non kératinisé : bouche, œsophage, vagin. Protection.'),
    'stratified cuboidal': T('Ducts of sweat glands.', 'Canaux des glandes sudoripares.'),
    'stratified columnar': T('Conjunctiva, large salivary ducts. Rare.', 'Conjonctive, gros canaux salivaires. Rare.'),
    'transitional': T('Renal pelvis, ureter, bladder. Dome-shaped surface cells flatten when the wall stretches.', 'Bassinet, uretère, vessie. Les cellules superficielles en dôme s’aplatissent quand la paroi se distend.')
  };
  // French names of the epithelia and of the buttons; the English keys stay the same.
  const FRN = { 'simple squamous': 'pavimenteux simple', 'simple cuboidal': 'cubique simple', 'simple columnar': 'prismatique (cylindrique) simple', 'pseudostratified': 'pseudostratifié', 'stratified squamous': 'pavimenteux stratifié', 'stratified cuboidal': 'cubique stratifié', 'stratified columnar': 'prismatique stratifié', 'transitional': 'transitionnel (urothélium)', simple: 'simple', stratified: 'stratifié', squamous: 'pavimenteux', cuboidal: 'cubique', columnar: 'prismatique' };
  const word = x => T(x, FRN[x]);
  const cap = x => x[0].toUpperCase() + x.slice(1);
  const epiName = (a, s) => a === 'simple' || a === 'stratified' ? `${a} ${s}` : a;
  function cells(a, s) {
    const base = 190, out = [];
    const cell = (x, y, w, h, r = 4) => out.push(`<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="${r}" class="cell"/><ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${Math.min(w * .28, 13)}" ry="${Math.min(h * .28, 13)}" class="nuc"/>`);
    const row = (y, w, h, r) => { for (let x = 0; x + w <= 601; x += w) cell(x, y, w, h, r); };
    const size = { squamous: [100, 20], cuboidal: [50, 50], columnar: [40, 100] }[s];
    if (a === 'simple') row(base - size[1], ...size);
    else if (a === 'pseudostratified') for (let x = 0; x < 600; x += 60) {
      // Tall cells narrow below the middle; short cells fill the space between their feet.
      const mid = base - 62, top = base - 125;
      out.push(`<path class="cell" d="M${x + 1} ${top}h58V${mid}L${x + 41} ${base - 1}H${x + 19}L${x + 1} ${mid}z"/><ellipse class="nuc" cx="${x + 30}" cy="${base - (x % 120 ? 88 : 66)}" rx="10" ry="14"/><path class="hair" d="M${x + 6} ${top}v-14m8 14v-14m8 14v-14m8 14v-14m8 14v-14m8 14v-14m8 14v-14"/>`);
      if (x) out.push(`<path class="cell" d="M${x - 18} ${base - 1}L${x} ${mid + 2}L${x + 18} ${base - 1}z"/><ellipse class="nuc" cx="${x}" cy="${base - 18}" rx="7" ry="9"/>`);
    } else if (a === 'transitional') { row(base - 34, 40, 34); row(base - 72, 50, 38, 12); row(base - 110, 60, 38, 14); row(base - 160, 100, 50, 24); }
    else { row(base - 34, 40, 34); row(base - 64, 50, 30, 8); if (s === 'squamous') { row(base - 90, 60, 26, 10); row(base - 110, 100, 20); row(base - 128, 120, 18); } else row(base - 64 - (s === 'cuboidal' ? 44 : 80), s === 'cuboidal' ? 50 : 40, s === 'cuboidal' ? 44 : 80); }
    return out.join('') + `<line x1="0" x2="600" y1="${base + 3}" y2="${base + 3}" class="bm"/><text x="0" y="${base + 24}">${T('Basement membrane', 'Membrane basale')}</text>`;
  }
  function epi(el) {
    let a = 'simple', s = 'squamous';
    const set = (n, l, v) => `<fieldset><legend>${l}</legend>${v.map(x => `<button data-${n}="${x}">${cap(word(x))}</button>`).join('')}</fieldset>`;
    el.innerHTML = set('a', T('Arrangement', 'Disposition'), ['simple', 'pseudostratified', 'stratified', 'transitional']) + set('s', T('Surface cells', 'Cellules de surface'), ['squamous', 'cuboidal', 'columnar']) + '<svg viewBox="0 0 600 220" role="img"></svg><div class="result" aria-live="polite"></div>';
    const draw = () => {
      const n = epiName(a, s), fixed = n === a;
      el.querySelectorAll('[data-a]').forEach(b => b.setAttribute('aria-pressed', b.dataset.a === a));
      el.querySelectorAll('[data-s]').forEach(b => { b.disabled = fixed; b.setAttribute('aria-pressed', !fixed && b.dataset.s === s); });
      const v = el.querySelector('svg'); v.innerHTML = cells(a, s); v.setAttribute('aria-label', T(`Drawing of ${n} epithelium`, `Dessin d’un épithélium ${word(n)}`));
      el.querySelector('.result').innerHTML = `<b>${T(`${cap(n)} epithelium`, `Épithélium ${word(n)}`)}</b><br>${EPI[n]}`;
    };
    el.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.dataset.a) a = b.dataset.a; else s = b.dataset.s; draw(); });
    draw();
  }

  /* ---------- Sarcomere ---------- */
  // Filament lengths in micrometres: myosin 1.6, actin 1.0 from each Z disc.
  const bands = L => ({ A: 1.6, I: +(L - 1.6).toFixed(2), H: +Math.max(0, L - 2).toFixed(2) });
  function sarcomere(el) {
    el.innerHTML = `<div class="controls"><label>${T('Sarcomere length', 'Longueur du sarcomère')} <output></output><input type="range" min="2" max="3.4" step="0.1" value="2.5"></label></div><svg viewBox="0 0 640 210" role="img" aria-label="${T('Actin and myosin filaments between two Z discs', 'Filaments d’actine et de myosine entre deux stries Z')}"></svg><div class="result" aria-live="polite"></div>`;
    const inp = el.querySelector('input'), draw = () => {
      const L = +inp.value, b = bands(L), U = 170, x0 = 320 - L * U / 2, x1 = 320 + L * U / 2, m0 = 320 - .8 * U, m1 = 320 + .8 * U;
      const thin = [40, 75, 110, 145], thick = [57, 92, 127];
      const bar = (a, c, y, t) => c - a < 3 ? '' : `<path d="M${a} ${y - 5}v10M${a} ${y}H${c}M${c} ${y - 5}v10" stroke="var(--soft)" fill="none"/><text x="${(a + c) / 2}" y="${y + 18}" text-anchor="middle">${t}</text>`;
      el.querySelector('output').textContent = `${L.toFixed(1)} µm`;
      el.querySelector('svg').innerHTML = thin.map(y => `<path d="M${x0} ${y}h${U}M${x1} ${y}h${-U}" stroke="var(--basics)" stroke-width="4"/>`).join('') + thick.map(y => `<path d="M${m0} ${y}H${m1}" stroke="var(--epi)" stroke-width="10" stroke-linecap="round"/>`).join('') +
        `<path d="M${x0} 25V160M${x1} 25V160" stroke="var(--ink)" stroke-width="5"/><path d="M320 40V145" stroke="var(--soft)" stroke-dasharray="4 4"/><text x="${x0}" y="16" text-anchor="middle">Z</text><text x="${x1}" y="16" text-anchor="middle">Z</text><text x="320" y="16" text-anchor="middle">M</text>` +
        bar(m0, m1, 178, T('A band', 'Bande A')) + (b.H ? `<rect x="${320 - b.H * U / 2}" y="28" width="${b.H * U}" height="130" fill="var(--accent)" opacity=".14"/>` : '');
      el.querySelector('.result').innerHTML = T(`A band <b>${b.A.toFixed(1)} µm</b> (never changes), I band <b>${b.I.toFixed(1)} µm</b>, H zone <b>${b.H.toFixed(1)} µm</b> (shaded).<br>${L <= 2 ? 'Contracted: the actin filaments meet and the H zone disappears.' : L >= 3 ? 'Stretched: little overlap, so little force.' : 'Near rest. Slide left to contract: the I band and H zone shorten together.'}`,
        `Bande A <b>${b.A.toFixed(1).replace('.', ',')} µm</b> (ne change jamais), bande I <b>${b.I.toFixed(1).replace('.', ',')} µm</b>, zone H <b>${b.H.toFixed(1).replace('.', ',')} µm</b> (en grisé).<br>${L <= 2 ? 'Contracté : les filaments d’actine se rejoignent et la zone H disparaît.' : L >= 3 ? 'Étiré : peu de chevauchement, donc peu de force.' : 'Proche du repos. Glissez vers la gauche pour contracter : la bande I et la zone H raccourcissent ensemble.'}`);
    };
    inp.oninput = draw; draw();
  }
  return { stain, epi, sarcomere, _test: { epiName, EPI, bands } };
})();
