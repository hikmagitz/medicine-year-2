// Labelled drawings made for this site. They are simplified and not to scale.
// Each entry: title, the lesson sections that show it ("lesson-section", for lessons written before the drawings), and the SVG.
export let DRAWKIT; // helpers used by drawings-2.js and drawings-3.js
export const DRAWINGS = (() => {
  const W = 640;
  // A label with a line to the part it names. a: 's' text starts at x, 'e' text ends at x, 'm' centred.
  // The line leaves from the side of the text that faces the part.
  const L = (t, x, y, tx, ty, a = 's') => {
    const w = t.replace(/&\w+;/g, '-').length * 7.7 + 4, over = a === 's' ? tx > x && tx < x + w : a === 'e' ? tx < x && tx > x - w : true;
    const lx = over ? (a === 'm' ? x : tx) : a === 'e' ? (tx < x ? x - w : x + 5) : (tx > x ? x + w : x - 5), ly = over ? (ty > y ? y + 5 : y - 16) : y - 5;
    return `<g class="lb">${tx == null ? '' : `<path d="M${lx} ${ly}L${tx} ${ty}"/><circle cx="${tx}" cy="${ty}" r="3"/>`}<text x="${x}" y="${y}" text-anchor="${{ s: 'start', e: 'end', m: 'middle' }[a]}">${t}</text></g>`;
  };
  const T = (t, x, y, c = '', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
  const A = (d, c = '') => `<path class="ar ${c}" d="${d}" marker-end="url(#arrow)"/>`;
  const B = (x, y, w, h, t, c = 'w') => `<g class="lb box"><rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${t.split('|').map((s, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + 6 + (i - (a.length - 1) / 2) * 20}" text-anchor="middle">${s}</text>`).join('')}</g>`;
  const svg = (h, body, alt) => `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${alt}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${body}</svg>`;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const D = {};
  const add = (id, t, h, body, at) => { if (D[id]) throw Error('Drawing name used twice: ' + id); D[id] = { t, at, svg: svg(h, body, t) }; };

  /* ---------- Heart and circulation ---------- */
  add('heartcond', 'Conduction system of the heart', 400,
    `<path class="r" d="M322 88C270 40 176 66 168 150C160 238 236 330 330 372C430 330 486 236 474 148C464 70 376 44 322 88z"/>
     <path class="w" d="M220 112Q262 84 304 112L304 176Q258 196 212 172z"/><path class="w" d="M340 112Q386 84 430 112L432 172Q386 196 340 176z"/>
     <path class="w" d="M210 196Q258 214 302 200L310 336Q232 290 210 196z"/><path class="w" d="M348 200Q390 214 428 196Q424 276 346 340z"/>
     <path class="line y" d="M236 112Q268 126 296 168M236 112Q300 82 376 112M300 172L322 212M322 212L318 300Q300 324 262 268Q244 246 234 220M322 212L334 300Q352 324 388 270Q408 246 416 220M322 212L336 250Q360 262 392 250"/>
     <circle class="y" cx="236" cy="112" r="10"/><circle class="y" cx="300" cy="172" r="9"/>
     ${L('Sinoatrial node: 60–100/min', 12, 60, 230, 106)}${L('Atrioventricular node:', 12, 196, 294, 173)}${T('40–60/min, short delay', 12, 216, 'dim', 'start')}${L('His bundle', 628, 60, 318, 200, 'e')}${L('Right branch', 12, 300, 300, 310)}${L('Left branch', 628, 300, 352, 308, 'e')}${L('Purkinje fibres', 628, 208, 412, 230, 'e')}`, 'myocardium-3');

  const PX = [70, 165, 255, 345, 430, 515, 600];
  add('pressures', 'Pressure, area and speed along the circulation', 400,
    `${many(6, i => `<rect class="${['r', 'r', 'r', 'v', 'b', 'b'][i]} soft" x="${PX[i]}" y="30" width="${PX[i + 1] - PX[i]}" height="300"/>`)}
     <path class="line rs" d="M70 70q8 70 16 70t16 -70q8 70 16 70t16 -70q8 74 16 74t15 -70q10 70 18 70t18 -66q9 60 18 64t18 -46q10 40 18 52Q290 200 345 240Q400 268 430 274L600 304"/>
     <path class="line vs" d="M70 318L165 314Q255 310 300 270Q345 110 388 90Q430 104 460 200Q500 262 600 276"/>
     <path class="line gs dash" d="M70 64Q165 70 210 110Q290 270 345 312L430 314Q500 290 600 226"/>
     ${['Aorta', 'Arteries', 'Arterioles', 'Capillaries', 'Venules', 'Veins'].map((t, i) => T(t, (PX[i] + PX[i + 1]) / 2, 352, i % 2 ? 'small' : 'small')).join('')}
     ${L('Pressure', 96, 24, 88, 136)}${L('Total area', 300, 24, 380, 92)}${L('Speed', 628, 190, 560, 254, 'e')}${T('The biggest pressure drop is in the arterioles.', 320, 386, 'dim')}`);

  add('baro', 'The baroreflex when pressure falls', 400,
    `${B(225, 14, 190, 48, 'Arterial pressure falls', 'r')}${B(20, 100, 220, 62, 'Carotid sinus (IX) and|aortic arch (X) fire less', 'y')}${B(20, 210, 220, 62, 'Medulla: nucleus of the|solitary tract', 'v')}
     ${B(290, 184, 150, 48, 'Sympathetic up', 'r')}${B(290, 256, 150, 48, 'Vagus down', 'b')}${B(490, 130, 136, 62, 'Vessels|constrict', 'r')}${B(490, 232, 136, 62, 'Heart faster,|stronger', 'r')}${B(225, 336, 190, 48, 'Pressure returns', 'g')}
     ${A('M225 42Q140 46 130 98')}${A('M130 162V208')}${A('M240 232L288 212')}${A('M240 250L288 276')}${A('M440 202L488 168')}${A('M440 212L488 252')}${A('M440 280L488 272')}${A('M560 294Q540 360 417 362')}${A('M626 160Q650 350 417 372')}`);

  add('raas', 'Renin–angiotensin–aldosterone, and its opponent ANP', 420,
    `${B(20, 20, 180, 48, 'Low blood pressure', 'r')}${B(20, 100, 180, 48, 'Kidney: renin', 'v')}${B(20, 180, 180, 62, 'Angiotensinogen →|angiotensin I', 'w')}${B(20, 274, 180, 62, 'Lung enzyme (ACE):|angiotensin II', 'y')}
     ${B(260, 196, 160, 48, 'Arterioles constrict', 'r')}${B(260, 264, 160, 62, 'Aldosterone:|keeps sodium', 'y')}${B(260, 346, 160, 48, 'ADH: keeps water', 'b')}${B(470, 264, 156, 62, 'Pressure|rises', 'g')}
     ${B(420, 20, 206, 48, 'Full atria release ANP', 'g')}${B(420, 100, 206, 62, 'Less renin, aldosterone|and ADH; vessels dilate', 'g')}
     ${A('M110 68V98')}${A('M110 148V178')}${A('M110 242V272')}${A('M200 294L258 224')}${A('M200 304H258')}${A('M200 318L258 366')}${A('M420 222L490 262')}${A('M420 296H468')}${A('M420 370L492 328')}${A('M523 68V98')}${A('M420 126H204', 'dash')}${T('blocks', 312, 118, 'dim')}`);

  add('valsalva', 'Arterial pressure and heart rate during Valsalva', 380,
    `<rect class="y soft" x="150" y="30" width="270" height="300"/><path class="axis" d="M60 330H620M60 30V330"/>
     <path class="line rs" d="M60 150H148L162 96L180 140Q220 226 280 222Q350 206 412 176L424 220L446 204Q474 78 510 84Q570 120 620 148"/>
     <path class="line bs" d="M60 290H180Q240 284 290 262Q360 240 420 238Q450 250 480 306Q540 312 620 290"/>
     ${L('I', 164, 60, 162, 94, 'm')}${L('II early', 236, 130, 226, 200, 'm')}${L('II late', 350, 150, 346, 204, 'm')}${L('III', 428, 150, 426, 216, 'm')}${L('IV: overshoot', 560, 56, 508, 84, 'm')}
     ${L('Arterial pressure', 66, 186)}${L('Heart rate', 70, 278)}${T('Breath held against a closed glottis', 285, 354, 'dim')}${T('Release', 450, 354, 'dim', 'start')}`);

  /* ---------- Lungs ---------- */
  const tidal = 'M50 222q14 -52 28 0q14 -52 28 0q14 -52 28 0q14 -52 28 0C190 222 190 60 218 60C250 60 254 290 292 290C316 290 310 222 330 222q14 -52 28 0q14 -52 28 0';
  add('volumes', 'Lung volumes and capacities', 390,
    `<path class="axis" d="M50 350H400M50 60H400M50 290H400"/><path class="line bs" d="${tidal}"/><path class="line bs thin" d="M400 196H420M400 222H420"/>
     ${[[430, 60, 196, 'IRV', 'y', '3000 mL'], [430, 196, 222, 'TV', 'g', '500'], [430, 222, 290, 'ERV', 'b', '1100'], [430, 290, 350, 'RV', 'v', '1200']].map(([x, a, b, t, c, v]) => `<rect class="${c}" x="${x}" y="${a}" width="76" height="${b - a}"/>${L(t, x + 38, (a + b) / 2 + 6, null, null, 'm')}`).join('')}
     <path class="brace" d="M516 60V290M510 60H522M510 290H522M572 222V350M566 222H578M566 350H578M616 60V350M610 60H622M610 350H622"/>
     ${L('VC', 522, 120, null, null)}${L('FRC', 548, 214, null, null)}${L('TLC', 590, 50, null, null)}
     ${T('A spirometer cannot measure the residual volume, so it cannot give FRC or TLC.', 320, 380, 'dim')}${T('Maximum inspiration', 60, 50, 'small', 'start')}${T('Maximum expiration', 60, 310, 'small', 'start')}`, 'mechanics-4');

  /* ---------- Sleep ---------- */
  add('twoproc', 'Two processes decide when we sleep', 370,
    `<rect class="v soft" x="270" y="30" width="110" height="270"/><rect class="v soft" x="540" y="30" width="80" height="270"/><path class="axis" d="M40 300H620"/>
     <path class="line rs" d="M40 262Q160 160 270 92Q300 210 380 262Q460 160 540 92Q560 190 620 250"/><path class="line bs dash" d="M40 200Q110 110 190 130Q250 150 300 222Q350 262 400 180Q470 100 520 140Q570 190 600 240"/>
     ${L('Process S: sleep pressure (adenosine)', 46, 46, 236, 117)}${L('Process C: the clock', 396, 60, 470, 122)}${T('Awake', 150, 326)}${T('Asleep', 325, 326)}${T('Awake', 460, 326)}${T('Asleep', 580, 326)}${T('Sleep starts where pressure is high and the clock signal drops.', 320, 358, 'dim')}`);

  add('switch', 'The sleep–wake switch', 390,
    `${B(24, 150, 220, 82, 'Wake centres|histamine, noradrenaline,|serotonin, acetylcholine', 'y')}${B(396, 150, 220, 82, 'Sleep centre: VLPO|GABA, galanin', 'v')}
     ${A('M244 176H392', 'rs')}${A('M396 206H248', 'bs')}${T('inhibits', 320, 168, 'small')}${T('inhibits', 320, 226, 'small')}
     ${B(34, 30, 200, 48, 'Orexin neurons', 'r')}${B(406, 30, 200, 48, 'Adenosine', 'g')}${A('M134 78V148')}${A('M506 78V148')}${T('stabilise', 146, 118, 'small', 'start')}${T('activates', 518, 118, 'small', 'start')}
     ${B(210, 296, 220, 62, 'Suprachiasmatic nucleus:|the clock', 'b')}${A('M240 296L160 236')}${A('M400 296L480 236')}${L('Light', 130, 334, 206, 328, 'e')}`);

  const ST = { W: 60, R: 104, N1: 150, N2: 196, N3: 242 }, hyp = [['W', 12], ['N1', 8], ['N2', 22], ['N3', 48], ['N2', 10], ['R', 10], ['N2', 34], ['N3', 34], ['N2', 10], ['R', 20], ['N2', 46], ['N3', 12], ['N2', 10], ['R', 32], ['N1', 6], ['N2', 46], ['R', 44], ['N1', 6], ['N2', 22], ['R', 40], ['W', 8]];
  let hx = 80, hd = '', rem = '';
  const hs = 530 / hyp.reduce((s, x) => s + x[1], 0);
  hyp.forEach(([s, n], i) => { const w = n * hs; hd += `${i ? 'V' : `M${hx} `}${ST[s]}H${hx + w}`; if (s === 'R') rem += `<rect class="rf" x="${hx}" y="${ST.R - 4}" width="${w}" height="8"/>`; hx += w; });
  add('hypno', 'A normal night', 340,
    `<rect class="b soft" x="80" y="36" width="200" height="230"/><rect class="r soft" x="440" y="36" width="170" height="230"/><path class="line ink" d="${hd}"/>${rem}<path class="axis" d="M80 270H612"/>
     ${Object.entries({ Wake: 60, REM: 104, N1: 150, N2: 196, N3: 242 }).map(([t, y]) => T(t, 68, y + 6, '', 'end')).join('')}${many(9, i => T(i, 80 + i * 66, 292, 'small'))}${T('Hours of sleep', 345, 314, 'small')}
     ${L('Early night: deep sleep (N3)', 180, 26, null, null, 'm')}${L('Late night: long REM', 526, 26, null, null, 'm')}`);

  add('smoke', 'Four ways smoking disturbs sleep', 380,
    `${B(240, 160, 160, 56, 'Smoking', 'r')}${B(16, 24, 240, 62, 'Nicotine: alert brain,|hard to fall asleep', 'y')}${B(384, 24, 240, 62, 'Withdrawal at night:|broken sleep', 'v')}${B(16, 290, 240, 62, 'Swollen airway:|snoring, apnea', 'b')}${B(384, 290, 240, 62, 'Asthma, COPD:|cough, low oxygen', 'g')}
     ${A('M270 160L200 90')}${A('M370 160L440 90')}${A('M270 216L200 286')}${A('M370 216L440 286')}`);

  /* ---------- Senses ---------- */
  add('eyeball', 'Horizontal section of the eye', 400,
    `<path class="w" d="M211 108A150 150 0 1 1 211 292z" style="stroke:none"/><path class="line thin" d="M211 108A150 150 0 1 1 211 292"/><path class="line rs" d="M242 90A141 141 0 1 1 242 310"/><path class="line ys" d="M262 90A130 130 0 1 1 262 310"/>
     <path class="b soft" d="M211 108Q120 200 211 292Q222 200 211 108z"/><path class="line ink" d="M211 108Q120 200 211 292"/>
     <path class="b" d="M236 138Q196 200 236 262Q276 200 236 138z"/><path class="line thin" d="M236 138L242 92M236 262L242 308"/>
     <path class="line ink thick" d="M212 116L214 176M212 284L214 224"/><ellipse class="r" cx="240" cy="84" rx="16" ry="11"/><ellipse class="r" cx="240" cy="316" rx="16" ry="11"/>
     <path class="y" d="M462 262L560 318L546 344L444 288z"/><circle class="rf" cx="460" cy="200" r="7"/>
     ${L('Cornea', 20, 130, 167, 182)}${L('Aqueous humour', 20, 206, 194, 206)}${L('Iris', 20, 282, 212, 262)}${L('Pupil', 20, 320, 212, 206)}${L('Lens', 20, 54, 232, 168)}${L('Ciliary body', 120, 24, 240, 84)}
     ${L('Vitreous body', 330, 206, null, null, 'm')}${L('Sclera', 620, 54, 428, 86, 'e')}${L('Choroid', 620, 90, 438, 110, 'e')}${L('Retina', 620, 128, 444, 142, 'e')}${L('Fovea', 620, 204, 466, 200, 'e')}${L('Optic nerve', 620, 384, 526, 320, 'e')}${L('Blind spot', 400, 384, 452, 272, 'e')}`);

  add('retinalayers', 'Cells of the retina', 420,
    `<rect class="v" x="170" y="24" width="300" height="34"/>${many(9, i => `<circle class="dk" cx="${188 + i * 33}" cy="41" r="4"/>`)}
     ${[0, 1, 3, 4].map(i => `<rect class="b" x="${196 + i * 56}" y="68" width="16" height="66" rx="5"/><circle class="b" cx="${204 + i * 56}" cy="150" r="13"/><path class="line thin" d="M${204 + i * 56} 163V190"/>`).join('')}
     <path class="g" d="M308 134L316 74L324 134z"/><circle class="g" cx="316" cy="150" r="13"/><path class="line thin" d="M316 163V190"/>
     <path class="line rs" d="M190 190H450"/><ellipse class="r" cx="400" cy="200" rx="18" ry="11"/>
     ${[220, 316, 412].map(x => `<path class="line thin" d="M${x} 190V286"/><circle class="y" cx="${x}" cy="236" r="14"/>`).join('')}
     <path class="line rs" d="M190 288H450"/><ellipse class="r" cx="268" cy="278" rx="18" ry="11"/>
     ${[220, 316, 412].map(x => `<path class="line" d="M${x} 288V366H450"/><circle class="s" cx="${x}" cy="322" r="20"/>`).join('')}${A('M420 366H486')}${A('M100 400V90', 'ys')}
     ${L('Pigment epithelium', 628, 46, 466, 41, 'e')}${L('Rod', 166, 100, 196, 100, 'e')}${L('Cone', 628, 100, 324, 108, 'e')}${L('Horizontal cell', 628, 190, 416, 200, 'e')}${L('Bipolar cell', 628, 240, 428, 236, 'e')}${L('Amacrine cell', 160, 270, 252, 278, 'e')}${L('Ganglion cell', 628, 318, 434, 322, 'e')}${L('Optic nerve fibres', 628, 392, 470, 368, 'e')}${T('Light', 100, 416)}`);

  add('eardraw', 'The ear', 390,
    `<path class="s" d="M98 70Q30 60 34 160Q40 250 92 290Q122 296 112 250Q104 216 130 208L130 150Q96 120 122 98Q126 74 98 70z"/>
     <path class="w" d="M126 158H270V206H126z"/><path class="line rs thick" d="M272 150L286 214"/>
     <path class="b soft" d="M282 140H366V218Q330 226 288 216z"/><path class="b soft" d="M334 216L410 350L440 338L366 208z"/>
     <path class="y" d="M284 168L304 150L314 160L296 186z"/><path class="y" d="M308 152L332 152L336 174L326 176L322 164L308 164z"/><path class="y" d="M334 172L360 164V188L338 180z"/>
     <path class="v" d="M366 160Q396 140 420 164L424 200Q396 212 366 196z"/><path class="line vs thick" d="M392 152Q370 70 420 72Q452 84 416 158M410 156Q440 90 478 110Q494 142 420 170M404 160Q470 150 480 178Q470 200 418 188"/>
     <path class="line vs xthick" d="M420 198Q500 196 502 248Q496 292 452 284Q424 270 440 246Q456 234 466 250"/><path class="y" d="M500 214L626 190V214L504 240z"/>
     ${L('Auricle', 20, 330, 60, 240)}${L('Ear canal', 130, 130, 190, 176)}${L('Eardrum', 170, 270, 280, 200)}${L('Malleus', 190, 60, 296, 164)}${L('Incus', 262, 36, 322, 154)}${L('Stapes', 330, 60, 348, 174)}${L('Semicircular canals', 628, 60, 462, 104, 'e')}${L('Nerve VIII', 628, 170, 580, 200, 'e')}${L('Cochlea', 628, 300, 494, 270, 'e')}${L('Eustachian tube', 250, 350, 394, 316)}
     ${T('OUTER', 150, 380, 'small')}${T('MIDDLE', 330, 380, 'small')}${T('INNER', 500, 380, 'small')}`);

  add('cochlea', 'Cross-section of the cochlea', 400,
    `<ellipse class="b" cx="320" cy="200" rx="200" ry="180"/><path class="y" d="M128 168L500 74Q524 190 500 262L318 250L130 236z"/><path class="line ink" d="M128 168L500 74"/><path class="line ink thick" d="M130 236L318 250L500 262"/>
     <path class="r" d="M492 88Q516 190 496 256L484 254Q500 190 480 92z"/>
     ${[252, 340, 366, 392].map((x, i) => `<rect class="${i ? 'g' : 'v'}" x="${x}" y="${204 + i * 1.5}" width="20" height="40" rx="8"/><path class="line thin" d="M${x + 5} 204v-12M${x + 10} 204v-14M${x + 15} 204v-12"/>`).join('')}
     <path class="s" d="M300 246L312 206L324 248z"/><path class="line ink" d="M170 190Q290 160 420 184Q360 196 270 190z"/><path class="line ys xthick" d="M262 246Q200 270 60 250"/>
     ${L('Scala vestibuli: perilymph', 320, 64, null, null, 'm')}${L('Scala media: endolymph, K⁺', 380, 146, null, null, 'm')}${L('Scala tympani: perilymph', 320, 326, null, null, 'm')}${L('Reissner membrane', 12, 60, 210, 147)}${L('Tectorial membrane', 12, 130, 196, 186)}${L('Cochlear nerve', 12, 300, 110, 256)}${L('Inner hair cell', 12, 352, 260, 238)}${L('Outer hair cells', 628, 330, 384, 244, 'e')}${L('Basilar membrane', 628, 380, 452, 260, 'e')}${L('Stria vascularis', 628, 40, 496, 130, 'e')}`);

  const hair = (x, a, c, rate, lab) => `<g transform="translate(${x} 0)"><path class="y" d="M-26 150H26V262Q0 296 -26 262z"/><circle class="dk" cx="0" cy="226" r="11"/><g transform="rotate(${a} 0 150)">${[0, 1, 2, 3].map(i => `<path class="line thick vs" d="M${-18 + i * 9} 150V${124 - i * 12}"/>`).join('')}<path class="line xthick rs" d="M20 150V74"/></g><path class="axis" d="M-74 346H74"/>${rate.map(p => `<path class="line thin" d="M${p} 346v-28"/>`).join('')}${T(lab, 0, 376)}${T(c, 0, 36)}</g>`;
  add('haircell', 'One hair cell, two directions', 400,
    hair(110, -24, 'Away', [-50, 20], 'Fires less') + hair(320, 0, 'At rest', [-60, -30, 0, 30, 60], 'Steady firing') + hair(530, 24, 'Towards', many(12, i => `${-66 + i * 12},`).split(',').filter(Boolean).map(Number), 'Fires more') +
    L('Kinocilium', 418, 66, 342, 82) + L('Stereocilia', 222, 66, 302, 120, 'e') + T('Nerve signals', 215, 336, 'small'));

  /* ---------- Histology ---------- */
  add('wrap', 'Wrapping of skeletal muscle', 380,
    `<ellipse class="r" cx="290" cy="190" rx="190" ry="160"/><ellipse class="line ys xthick" cx="290" cy="190" rx="190" ry="160"/>
     ${[[220, 120], [350, 112], [160, 212], [285, 230], [405, 214], [225, 300], [348, 306]].map(([x, y]) => `<circle class="w" cx="${x}" cy="${y}" r="52"/>${[[0, 0], [24, 8], [-24, 8], [12, -24], [-12, -24], [14, 30], [-12, 30]].map(([a, b]) => `<circle class="rs2" cx="${x + a}" cy="${y + b}" r="11"/>`).join('')}<circle class="line gs thick" cx="${x}" cy="${y}" r="50"/>`).join('')}
     ${L('Epimysium: whole muscle', 628, 40, 408, 64, 'e')}${L('Perimysium: one fascicle', 628, 130, 452, 190, 'e')}${L('Endomysium: one fibre', 628, 300, 420, 226, 'e')}${L('Muscle fibre', 628, 350, 362, 336, 'e')}${L('Vessels and nerves', 16, 30, 284, 168)}<circle class="rf" cx="284" cy="168" r="6"/><circle class="bf" cx="298" cy="170" r="6"/>`);

  add('disc', 'An intercalated disc', 360,
    `<path class="r" d="M20 70H290V150H340V250H20z"/><path class="r" d="M620 70H302V138H352V250H620z"/>
     ${many(5, i => `<path class="line thin" d="M30 ${92 + i * 34}H${i < 2 ? 288 : 338}M${i < 2 ? 304 : 354} ${92 + i * 34}H610"/>`)}
     <ellipse class="v" cx="120" cy="160" rx="38" ry="20"/><ellipse class="v" cx="520" cy="160" rx="38" ry="20"/>
     <rect class="y" x="286" y="78" width="20" height="26"/><rect class="g" x="286" y="112" width="20" height="18" rx="6"/><rect class="b" x="300" y="138" width="38" height="13"/><rect class="y" x="336" y="164" width="20" height="34"/><rect class="g" x="336" y="212" width="20" height="20" rx="6"/>
     ${L('Fascia adherens: force (actin)', 12, 34, 292, 88)}${L('Desmosome: strength (desmin)', 628, 34, 302, 120, 'e')}${L('Gap junction: signal', 30, 300, 318, 146)}${L('One central nucleus', 628, 300, 520, 168, 'e')}${T('Transverse parts carry force; gap junctions lie mostly on the longitudinal parts.', 320, 344, 'dim')}`);

  add('neuron', 'A motor neuron', 380,
    `<path class="y" d="M110 190Q70 160 40 90Q84 130 120 150Q116 90 90 30Q136 80 146 138Q176 100 216 60Q196 110 182 148Q210 160 230 182L230 198Q210 214 184 222Q190 280 214 330Q160 290 152 234Q120 270 60 300Q96 250 110 190z"/>
     <circle class="w" cx="156" cy="186" r="25"/><circle class="dk" cx="156" cy="186" r="7"/>${[[118, 172], [130, 218], [176, 216], [190, 170], [142, 150], [172, 152]].map(([x, y]) => `<ellipse class="vf" cx="${x}" cy="${y}" rx="8" ry="4"/>`).join('')}
     <path class="line ys thick" d="M228 190H560M560 190L600 130M560 190L610 176M560 190L606 236M560 190L590 280"/>${[[600, 130], [610, 176], [606, 236], [590, 280]].map(([x, y]) => `<circle class="y" cx="${x}" cy="${y}" r="8"/>`).join('')}
     ${many(4, i => `<rect class="b" x="${282 + i * 68}" y="176" width="56" height="28" rx="13"/>`)}
     ${L('Dendrites', 250, 40, 206, 76)}${L('Nucleus', 250, 84, 164, 170)}${L('Nissl bodies', 250, 330, 178, 218)}${L('Axon hillock', 250, 128, 226, 180)}${L('Myelin sheath', 400, 250, 372, 202)}${L('Node of Ranvier', 400, 128, 344, 186)}${L('Synaptic knobs', 628, 90, 602, 124, 'e')}
     ${A('M262 290H540')}${T('Anterograde: kinesin', 400, 310, 'small')}${A('M540 340H262')}${T('Retrograde: dynein', 400, 360, 'small')}`);

  add('synapsed', 'A chemical synapse', 400,
    `<path class="y" d="M280 10H360V110Q480 130 470 200Q320 226 170 200Q160 130 280 110z"/><path class="b" d="M130 262Q320 284 510 262Q560 340 480 390H160Q80 340 130 262z"/>
     ${[[230, 150], [270, 170], [310, 144], [350, 172], [400, 152], [250, 190], [330, 198], [380, 192]].map(([x, y]) => `<circle class="w" cx="${x}" cy="${y}" r="13"/><circle class="rf" cx="${x - 3}" cy="${y}" r="3"/><circle class="rf" cx="${x + 4}" cy="${y + 3}" r="3"/>`).join('')}
     ${[260, 290, 325, 350, 385].map((x, i) => `<circle class="rf" cx="${x}" cy="${226 + i % 2 * 14}" r="4"/>`).join('')}${[220, 300, 380].map(x => `<rect class="g" x="${x}" y="258" width="11" height="28" rx="4"/><rect class="g" x="${x + 15}" y="258" width="11" height="28" rx="4"/>`).join('')}
     <ellipse class="r" cx="320" cy="66" rx="14" ry="30"/>${A('M80 130L168 168', 'bs')}${T('1. Ca²⁺ enters', 14, 118, '', 'start')}
     ${L('Mitochondrion', 440, 60, 332, 66)}${L('Vesicles with transmitter', 628, 130, 412, 150, 'e')}${L('2. Transmitter released', 628, 236, 390, 238, 'e')}${L('Synaptic cleft', 14, 236, 180, 236)}${L('3. Receptors bind it', 628, 330, 400, 280, 'e')}${T('4. Ion channels open', 320, 350)}${A('M232 250V310', 'bs')}`);

  add('gliad', 'Glial cells of the central nervous system', 400,
    `<path class="b soft" d="M0 0H60V400H0z"/>${many(9, i => `<rect class="b" x="60" y="${4 + i * 44}" width="34" height="42" rx="5"/><circle class="dk" cx="80" cy="${25 + i * 44}" r="6"/><path class="line thin" d="M60 ${14 + i * 44}h-12M60 ${22 + i * 44}h-14M60 ${30 + i * 44}h-12"/>`)}
     <path class="r soft" d="M560 0H620V400H560z"/><path class="line rs" d="M560 0V400M620 0V400"/>
     <path class="y" d="M330 150Q300 110 310 60Q340 100 360 136Q400 120 420 84Q416 130 392 160Q410 200 396 236Q370 210 352 206Q330 226 290 232Q312 190 330 150z"/><circle class="w" cx="358" cy="168" r="15"/><circle class="dk" cx="358" cy="168" r="5"/>
     <path class="g" d="M470 150L440 100L484 130L490 70L504 130L558 96L520 148L558 176L510 168L500 226L486 170L436 190z"/><circle class="dk" cx="494" cy="148" r="8"/><path class="g" d="M552 80h10v36h-10zM552 160h10v34h-10z"/>
     <path class="line ys thick" d="M352 206V300H180M150 356H430"/><rect class="v" x="200" y="288" width="54" height="24" rx="11"/><rect class="v" x="268" y="288" width="54" height="24" rx="11"/><rect class="v" x="214" y="344" width="54" height="24" rx="11"/><rect class="v" x="290" y="344" width="54" height="24" rx="11"/><circle class="v" cx="282" cy="328" r="13"/><path class="line vs" d="M276 318L232 312M286 316L296 312M274 338L244 344M290 338L312 344"/>
     <path class="line rs thick" d="M470 300l-22 -14M470 300l-24 10M470 300l20 -20M470 300l26 8M470 300l4 26M448 286l-8 -12M490 280l2 -14"/><ellipse class="rs2" cx="470" cy="300" rx="13" ry="8"/>
     ${L('Ependymal cells', 110, 40, 92, 68)}${L('CSF', 12, 390)}${L('Neuron', 250, 90, 316, 116, 'e')}${L('Astrocyte', 440, 40, 486, 96)}${L('End-feet on a capillary', 552, 236, 556, 184, 'e')}${L('Oligodendrocyte', 110, 250, 274, 322)}${L('Myelin', 110, 390, 232, 360)}${L('Microglia', 480, 356, 472, 310)}`);

  add('cellorg', 'A cell and its organelles', 400,
    `<path class="b soft" d="M150 60Q320 0 480 60Q560 200 480 340Q320 400 160 340Q80 200 150 60z"/><circle class="v" cx="300" cy="200" r="72"/><circle class="dk" cx="316" cy="190" r="17"/>
     ${[92, 106, 120].map(r => `<path class="line vs" d="M${300 - r * .7} ${200 - r * .72}A${r} ${r} 0 0 0 ${300 - r * .7} ${200 + r * .72}"/>`).join('')}${many(9, i => `<circle class="dk" cx="${172 + (i % 3) * 4}" cy="${150 + i * 12}" r="2.5"/>`)}
     ${many(4, i => `<path class="line ys thick" d="M${404 + i * 12} ${150 + i * 4}Q${430 + i * 12} 190 ${404 + i * 12} ${230 - i * 4}"/>`)}<circle class="y" cx="466" cy="160" r="8"/><circle class="y" cx="470" cy="216" r="8"/>
     <ellipse class="r" cx="390" cy="310" rx="38" ry="19"/><path class="line rs" d="M360 310q8 -22 14 0t14 0t14 0t14 0"/><ellipse class="r" cx="250" cy="72" rx="34" ry="17"/><path class="line rs" d="M224 72q7 -20 12 0t12 0t12 0t12 0"/>
     <circle class="g" cx="448" cy="276" r="15"/><circle class="g" cx="230" cy="330" r="13"/><path class="line thin" d="M384 88l24 -10M388 96l24 -10M396 76l12 26"/><path class="line gs" d="M350 92q20 -24 40 0"/>
     ${L('Nucleus', 12, 60, 250, 160)}${L('Nucleolus', 12, 100, 306, 190)}${L('Rough ER, ribosomes', 12, 380, 196, 260)}${L('Golgi apparatus', 628, 190, 450, 190, 'e')}${L('Mitochondrion', 628, 380, 400, 314, 'e')}${L('Lysosome', 628, 290, 452, 278, 'e')}${L('Centrioles', 628, 60, 406, 88, 'e')}${L('Cell membrane', 628, 24, 452, 50, 'e')}`, 'cell-0');

  add('osteon', 'An osteon of compact bone', 390,
    `<rect class="y soft" x="40" y="20" width="560" height="340"/>${[150, 122, 94, 66].map((r, i) => `<circle class="${i % 2 ? 'y' : 'w'}" cx="300" cy="190" r="${r}"/>`).join('')}<circle class="r" cx="300" cy="190" r="36"/><circle class="rf" cx="290" cy="184" r="10"/><circle class="bf" cx="312" cy="192" r="11"/>
     ${many(26, i => { const r = [80, 108, 136][i % 3], a = i * 41 * Math.PI / 180, x = 300 + r * Math.cos(a), y = 190 + r * Math.sin(a); return `<path class="line thin" d="M${x} ${y}L${300 + (r - 24) * Math.cos(a)} ${190 + (r - 24) * Math.sin(a)}"/><ellipse class="dk" cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(${i * 41 + 90} ${x} ${y})"/>`; })}
     <path class="line ink thick" d="M40 18H600M40 362H600"/><path class="r" d="M336 182H600V198H336z"/>
     ${L('Haversian canal', 52, 60, 280, 170)}${L('Osteocyte in a lacuna', 52, 344, 220, 190)}${L('Canaliculi', 52, 206, 182, 206)}${L('Lamella', 588, 60, 400, 100, 'e')}${L('Volkmann canal', 588, 240, 540, 192, 'e')}${L('Periosteum', 588, 340, 560, 22, 'e')}`, 'skeleton-4');

  const gran = (x, y, c) => many(24, i => { const r = 12 + (i * 17) % 34, a = i * 2.4; return `<circle class="${c}" cx="${x + r * Math.cos(a)}" cy="${y + r * Math.sin(a)}" r="3.6"/>`; });
  add('whitecells', 'The five white blood cells', 360,
    `${[[110, 110], [320, 110], [530, 110]].map(([x, y]) => `<circle class="s" cx="${x}" cy="${y}" r="56"/>`).join('')}${gran(320, 110, 'rf')}${gran(530, 110, 'vf')}
     <path class="line dkline" d="M84 92Q100 76 108 98T132 92T134 124T104 136"/><circle class="dk" cx="86" cy="92" r="13"/><circle class="dk" cx="112" cy="94" r="12"/><circle class="dk" cx="136" cy="108" r="13"/><circle class="dk" cx="106" cy="136" r="12"/>
     <circle class="dk" cx="300" cy="104" r="17"/><circle class="dk" cx="342" cy="114" r="17"/><path class="line dkline" d="M300 104L342 114"/><path class="vs2" d="M506 96Q530 72 552 98Q556 130 526 136Q500 130 506 96z"/>
     <circle class="b" cx="210" cy="270" r="42"/><circle class="dk" cx="210" cy="268" r="34"/><circle class="b" cx="430" cy="268" r="62"/><path class="dk" d="M398 240Q430 206 464 240Q484 280 452 298Q458 268 432 262Q400 270 398 240z"/>
     ${L('Neutrophil 60–70%', 110, 190, null, null, 'm')}${L('Eosinophil 1–4%', 320, 190, null, null, 'm')}${L('Basophil under 1%', 530, 190, null, null, 'm')}${L('Lymphocyte 20–30%', 210, 350, null, null, 'm')}${L('Monocyte 3–8%', 430, 352, null, null, 'm')}`, 'blood-2');

  /* ---------- Anatomy ---------- */
  add('diaphragm', 'Openings of the diaphragm, seen from below', 400,
    `<path class="r" d="M320 34C150 34 44 110 44 208C44 290 120 330 214 320L286 380H354L426 320C520 330 596 290 596 208C596 110 490 34 320 34z"/><path class="w" d="M320 92Q400 66 480 128Q508 186 440 194Q360 170 320 182Q280 170 200 194Q132 186 160 128Q240 66 320 92z"/>
     <ellipse class="b" cx="248" cy="138" rx="25" ry="20"/><ellipse class="s" cx="348" cy="216" rx="24" ry="17"/><circle class="rs2" cx="320" cy="290" r="21"/><circle class="y" cx="346" cy="304" r="5"/>
     <path class="line thin" d="M300 380Q290 270 320 262Q350 270 340 380"/><path class="line thin" d="M196 320Q220 262 262 330M444 320Q420 262 378 330"/>
     ${L('Central tendon', 628, 36, 420, 130, 'e')}${L('Vena cava: T8', 12, 36, 240, 132)}${L('Oesophagus, vagus: T10', 628, 250, 366, 218, 'e')}${L('Aorta, thoracic duct: T12', 12, 300, 306, 290)}${L('Medial arcuate ligament: psoas', 12, 372, 224, 290)}${L('Lateral part: quadratus lumborum', 628, 372, 452, 322, 'e')}`, 'walls-1');

  add('stomachd', 'Stomach and duodenum', 400,
    `<path class="s" d="M290 20H326V92Q350 34 420 44Q492 70 484 170Q470 290 360 318Q300 326 250 296L204 272L206 226L258 246Q306 262 320 220Q330 160 292 110z"/>
     <path class="y" d="M206 222Q150 214 132 250L130 350Q150 384 250 378L380 372V342L250 348Q170 352 166 330V276Q172 256 204 272z"/><path class="line thin" d="M224 236V284"/>
     <path class="line thin" d="M316 108Q356 96 372 58M330 226Q380 260 372 316M262 250Q266 280 254 296"/>
     ${L('Oesophagus', 160, 40, 290, 50, 'e')}${L('Cardia', 160, 84, 310, 100, 'e')}${L('Fundus', 628, 50, 440, 70, 'e')}${L('Body', 628, 160, 420, 170, 'e')}${L('Greater curvature', 628, 250, 464, 238, 'e')}${L('Lesser curvature', 250, 170, 312, 170, 'e')}${L('Antrum', 628, 310, 320, 288, 'e')}${L('Pylorus', 200, 200, 222, 240, 'e')}${L('Superior part', 100, 220, 170, 238, 'e')}${L('Descending part', 118, 306, 140, 300, 'e')}${L('Horizontal part', 628, 360, 330, 360, 'e')}`, 'stomach-1');

  add('biliary', 'Bile ducts and pancreas', 400,
    `<path class="r" d="M60 30Q330 0 560 60Q470 110 360 104Q250 150 120 130Q50 100 60 30z"/><path class="g" d="M150 130Q130 220 176 240Q214 226 196 160L232 168L236 156L196 138z"/>
     <path class="line gs xthick" d="M262 106L290 150L330 104M290 150V196L232 162M290 196V318L246 338"/>
     <path class="y" d="M250 292Q300 250 360 268L590 206Q610 232 590 250L380 320Q300 360 246 354z"/><path class="line ink" d="M576 228L360 292L246 338"/>
     <path class="s" d="M196 250Q240 238 240 280L246 372Q236 396 200 388Q186 300 196 250z"/><circle class="rf" cx="246" cy="338" r="6"/>
     ${L('Right and left hepatic ducts', 628, 130, 318, 122, 'e')}${L('Common hepatic duct', 628, 170, 294, 172, 'e')}${L('Gallbladder', 20, 200, 150, 196)}${L('Cystic duct', 20, 164, 256, 176)}${L('Bile duct', 400, 216, 294, 226)}${L('Main pancreatic duct', 628, 330, 440, 270, 'e')}${L('Major duodenal papilla', 628, 380, 250, 340, 'e')}${L('Duodenum', 20, 330, 206, 320)}${L('Liver', 300, 66, null, null, 'm')}${L('Pancreas', 520, 244, null, null, 'm')}`, 'liver-2');

  add('portal', 'How the portal vein forms', 410,
    `<path class="r soft" d="M40 20H330Q300 110 60 116z"/><path class="line bs vein" d="M262 220L230 96M230 96L170 70M230 96L270 64"/><path class="line bs vein" d="M262 220Q400 190 540 150"/><path class="line bs vein" d="M262 220Q270 300 262 360"/><path class="line bs vein2" d="M400 188Q420 270 440 350"/>
     <path class="v" d="M530 100Q600 110 596 170Q580 210 540 190Q550 150 530 100z"/><path class="line bs vein2" d="M244 150Q330 120 400 90"/>
     ${L('Liver', 90, 60)}${L('Portal vein', 30, 180, 244, 160)}${L('Splenic vein', 350, 160, 470, 172)}${L('Spleen', 628, 90, 572, 140, 'e')}${L('Superior mesenteric vein', 30, 320, 262, 310)}${L('Inferior mesenteric vein', 628, 310, 430, 300, 'e')}${L('Left gastric vein', 420, 60, 360, 108)}${T('The union lies behind the neck of the pancreas, at L2.', 320, 398, 'dim')}`, 'liver-5');

  add('colon', 'The colon frame', 410,
    `<path class="line colon" d="M150 320V120Q152 84 190 92Q320 170 460 84Q500 76 498 120V270Q496 320 440 316Q390 320 400 350Q392 372 330 366V396"/><path class="line colon in" d="M150 320V120Q152 84 190 92Q320 170 460 84Q500 76 498 120V270Q496 320 440 316Q390 320 400 350Q392 372 330 366V396"/><path class="line appendix" d="M146 344Q120 380 160 392"/><path class="line ileum" d="M260 300Q210 330 172 302"/>
     ${many(8, i => `<path class="line thin" d="M134 ${140 + i * 22}h14M482 ${130 + i * 18}h14"/>`)}
     ${L('Right flexure', 12, 60, 160, 96)}${L('Left flexure', 628, 50, 492, 92, 'e')}${L('Transverse colon: mobile', 320, 180, 320, 142, 'm')}${L('Ascending: fixed', 184, 216, 152, 216)}${L('Descending: fixed', 466, 246, 496, 246, 'e')}${L('Caecum', 12, 320, 144, 316)}${L('Appendix', 12, 390, 134, 372)}${L('Ileum', 270, 296)}${L('Sigmoid colon: mobile', 628, 350, 410, 330, 'e')}${L('Rectum', 400, 398, 336, 386)}`, 'intestine-4');

  add('kidneyd', 'Section of a kidney', 410,
    `<path class="r" d="M300 20C190 20 130 110 132 206C134 310 200 392 300 388C372 382 388 320 356 276C334 240 334 170 356 134C386 84 370 24 300 20z"/><path class="w" d="M298 44C210 44 158 120 158 206C160 298 214 366 298 364C350 358 356 316 336 284C310 240 310 168 336 124C356 88 350 46 298 44z"/>
     ${[[262, 88, 205], [212, 136, 165], [196, 206, 180], [214, 276, 198], [266, 324, 155]].map(([x, y], i) => { const a = Math.atan2(206 - y, 345 - x), p = 46, dx = Math.cos(a), dy = Math.sin(a), bx = x - dx * 14, by = y - dy * 14; return `<path class="v" d="M${bx - dy * 24} ${by + dx * 24}L${bx + dy * 24} ${by - dx * 24}L${x + dx * p} ${y + dy * p}z"/>`; }).join('')}
     <path class="y" d="M300 124L318 116Q330 160 340 176L430 196V216L346 236Q330 250 320 300L300 290Q310 250 306 236L262 222V192L306 178Q310 150 300 124z"/><path class="line ys xthick" d="M426 206Q456 230 452 396"/><path class="line rs xthick" d="M620 170L370 178"/><path class="line bs xthick" d="M620 140L372 152"/>
     ${L('Capsule', 12, 50, 190, 66)}${L('Cortex', 12, 120, 148, 150)}${L('Medulla: pyramid', 12, 206, 196, 206)}${L('Renal column', 12, 280, 186, 244)}${L('Papilla', 12, 350, 250, 260)}${L('Renal vein', 628, 124, 560, 144, 'e')}${L('Renal artery', 628, 196, 560, 172, 'e')}${L('Renal pelvis', 628, 250, 400, 206, 'e')}${L('Major calyx', 628, 300, 324, 264, 'e')}${L('Minor calyx', 628, 350, 308, 292, 'e')}${L('Ureter', 628, 396, 454, 340, 'e')}`, 'kidney-4');

  add('ureterd', 'Where a stone stops: three narrow points of the ureter', 410,
    `${[[200, 1], [440, -1]].map(([x, s]) => `<path class="r" d="M${x} 30C${x - 60 * s} 20 ${x - 84 * s} 80 ${x - 56 * s} 130C${x - 36 * s} 160 ${x} 150 ${x - 4 * s} 112Q${x - 20 * s} 90 ${x} 70z"/><path class="line ys thick" d="M${x - 16 * s} 92L${x + 16 * s} 104Q${x + 34 * s} 180 ${x + 30 * s} 236Q${x + 20 * s} 290 ${x + 44 * s} 330L${x + 80 * s} 346"/>`).join('')}
     <path class="line rs xthick" d="M320 20V206L202 296M320 206L438 296"/><path class="b soft" d="M270 340Q320 318 370 340Q384 396 320 402Q256 396 270 340z"/>
     ${[[218, 108], [231, 274], [272, 344]].map(([x, y], i) => `<circle class="line rs thick" cx="${x}" cy="${y}" r="13"/>`).join('')}
     ${L('1. Pelvis to ureter', 12, 190, 208, 116)}${L('2. Crossing the iliac vessels', 12, 262, 217, 270)}${L('3. Entering the bladder wall', 12, 372, 260, 348)}${L('Aorta', 350, 40, 326, 50)}${L('Bladder', 628, 390, 362, 372, 'e')}${L('Left kidney', 628, 60, 486, 80, 'e')}`, 'bladder-0');

  add('spermpath', 'The path of sperm', 400,
    `<ellipse class="s" cx="150" cy="310" rx="54" ry="66"/><path class="line thin" d="M120 280q20 12 0 24q20 12 0 24M150 270q20 14 0 28q20 14 0 28M176 290q14 10 0 20q14 10 0 20"/><path class="y" d="M190 250Q226 290 206 372Q196 384 190 368Q204 300 178 262z"/>
     <path class="line ys thick" d="M200 372Q240 360 226 250Q220 100 330 96Q420 96 424 150"/><path class="b soft" d="M300 110Q400 100 408 160Q404 214 350 216Q300 210 300 110z"/><path class="v" d="M420 150Q470 110 480 156Q474 190 434 196z"/><path class="g" d="M326 216H440Q452 262 384 272Q330 264 326 216z"/>
     <path class="line ys thick" d="M428 188L384 248"/><path class="line bs xthick" d="M352 214L384 248V300Q380 330 300 336L270 390"/><circle class="r" cx="408" cy="298" r="9"/>
     ${L('1. Testis: made here', 12, 226, 136, 262)}${L('2. Epididymis: matures', 12, 392, 198, 366)}${L('3. Ductus deferens', 12, 130, 224, 180)}${L('4. Ejaculatory duct', 628, 230, 412, 212, 'e')}${L('5. Urethra', 420, 366, 340, 332)}${L('Bladder', 352, 164, null, null, 'm')}${L('Seminal vesicle', 628, 130, 464, 150, 'e')}${L('Prostate', 628, 270, 430, 244, 'e')}${L('Bulbourethral gland', 628, 316, 416, 300, 'e')}`, 'male-0');

  add('uterusd', 'Uterus, tubes and ovaries, seen from behind', 410,
    `<path class="y soft" d="M80 110Q200 70 320 100Q440 70 560 110Q520 220 380 270H260Q120 220 80 110z"/><path class="r" d="M240 90Q320 50 400 90Q404 180 360 240L356 310H284L280 240Q236 180 240 90z"/><path class="w" d="M276 112Q320 130 364 112Q340 180 326 230V310H314V230Q300 180 276 112z"/>
     <path class="line rs xthick" d="M250 98Q170 60 110 104M390 98Q470 60 530 104"/><path class="line rs" d="M110 104l-22 10M110 104l-14 20M110 104l2 24M530 104l22 10M530 104l14 20M530 104l-2 24"/>
     <ellipse class="v" cx="150" cy="156" rx="34" ry="20"/><ellipse class="v" cx="490" cy="156" rx="34" ry="20"/><path class="line gs thick" d="M184 156L242 130M456 156L398 130"/><path class="line gs xthick" d="M284 280L120 300M356 280L520 300"/>
     <path class="s" d="M268 300L284 310Q320 330 356 310L372 300V396H268z"/><path class="line rs thick" d="M520 330Q430 250 376 264Q392 180 406 110"/><circle class="y" cx="440" cy="300" r="8"/>
     ${L('Fundus', 320, 34, 320, 72, 'm')}${L('Uterine tube', 60, 50, 180, 84)}${L('Fimbriae', 10, 170, 94, 122)}${L('Ovary', 10, 220, 140, 168)}${L('Ligament of the ovary', 630, 210, 430, 146, 'e')}${L('Cardinal ligament', 10, 340, 170, 296)}${L('Broad ligament', 630, 60, 540, 130, 'e')}${L('Uterine artery', 630, 260, 480, 296, 'e')}${L('Ureter, below it', 630, 360, 446, 306, 'e')}${L('Cervix', 10, 380, 290, 300)}${L('Vagina', 320, 384, null, null, 'm')}${L('Body', 260, 200)}`, 'female-2');
  DRAWKIT = { L, T, A, B, many, add }; // used by drawings-2.js
  return D;
})();
