// Cardiac lessons. Edit the text here; the page updates when you refresh it.
// f = slide image, c = caption. "checks" = places where a slide differs from standard textbooks.
window.LESSONS.push(
{
  id: 'myocardium', system: 'heart', title: 'Myocardium: structure and electricity',
  deck: 'myocardium anatomy and function',
  goal: 'Explain how a spark in the SA node becomes a contraction, and how the autonomic nerves change it.',
  sections: [
    { h: 'Two pumps, four layers', html: `
      <p>The right heart pumps to the lungs and the left heart pumps to the body. Each side has an atrium, a weak primer pump, and a ventricle, the main pump. The left ventricle is much thicker because it works against systemic pressure.</p>
      <p>From inside to outside: <b>endocardium</b>, <b>myocardium</b>, <b>epicardium</b> (visceral pericardium), then pericardial fluid, <b>parietal pericardium</b> and <b>fibrous pericardium</b>. The fibrous layer anchors the heart, protects it and prevents overfilling.</p>`,
      figs: [{ f: 'myo/image3.png', c: 'Layers of the heart wall' }] },
    { h: 'Why the heart contracts as one', html: `
      <p>Cardiac cells are joined by <b>intercalated discs</b>, which contain two kinds of junction:</p>
      <ul><li><b>Gap junctions</b> let ions flow from cell to cell, so excitation spreads.</li><li><b>Desmosomes</b> hold the cells together during contraction.</li></ul>
      <p>This makes the muscle a <b>functional syncytium</b>. There are two: atrial and ventricular. Fibrous tissue around the AV valves insulates them from each other, so the impulse can only cross through the AV bundle.</p>`,
      figs: [{ f: 'myo/image4.jpeg', c: 'Intercalated discs, gap junctions and desmosomes' }] },
    { h: 'Five properties of the myocardium', html: `
      <table><tr><th>Property</th><th>Name</th><th>Meaning</th></tr>
      <tr><td>Excitability</td><td>Bathmotropic</td><td>Responds to a threshold stimulus</td></tr>
      <tr><td>Automaticity</td><td>Chronotropic</td><td>Sets the rate</td></tr>
      <tr><td>Conductivity</td><td>Dromotropic</td><td>Carries the impulse</td></tr>
      <tr><td>Contractility</td><td>Inotropic</td><td>Generates force</td></tr>
      <tr><td>Relaxation</td><td>Lusitropic</td><td>Allows filling</td></tr></table>` },
    { h: 'The conduction pathway', html: `
      <ol><li><b>SA node</b>, 60–80/min. In the right atrium near the superior vena cava. It is the pacemaker because it is the fastest.</li>
      <li><b>Atria</b>. Bachmann's bundle carries the impulse to the left atrium; internodal pathways carry it to the AV node.</li>
      <li><b>AV node</b>, 40–60/min. Delays the impulse by about 0.1 s so the atria empty first. It is slow because it has fewer gap junctions and thinner fibres.</li>
      <li><b>Bundle of His</b>, below 40/min. Splits into right and left branches.</li>
      <li><b>Purkinje fibres</b>. Spread the impulse through the ventricles.</li></ol>`,
      figs: [{ f: 'myo/image8.png', c: 'Electrical system of the heart' }] },
    { h: 'Nodal action potential', html: `
      <p>Nodal cells have no stable resting potential. They drift upward on their own.</p>
      <ol><li><b>Pacemaker potential:</b> from −60 mV, funny channels let Na⁺ in. Near −55 mV, T-type Ca²⁺ channels open.</li>
      <li><b>Upstroke:</b> at the −40 mV threshold, <b>L-type Ca²⁺</b> channels open and the cell reaches about +10 mV.</li>
      <li><b>Repolarization:</b> Ca²⁺ channels close and K⁺ leaves, back to −60 mV.</li></ol>
      <p class="key">The nodal upstroke is carried by calcium. The ventricular upstroke is carried by sodium.</p>`,
      figs: [{ f: 'myo/image11.png', c: 'Nodal action potential' }] },
    { h: 'Ventricular action potential', html: `
      <table><tr><th>Phase (standard numbering)</th><th>Main movement</th><th>Result</th></tr>
      <tr><td>4 Rest</td><td>K⁺ permeability dominates</td><td>−80 to −90 mV</td></tr>
      <tr><td>0 Upstroke</td><td>Na⁺ in, fast</td><td>Depolarization from −70 mV threshold</td></tr>
      <tr><td>1 Early repolarization</td><td>Na⁺ channels inactivate, K⁺ out</td><td>Small drop</td></tr>
      <tr><td>2 Plateau</td><td>Ca²⁺ in balances K⁺ out</td><td>About 250 ms</td></tr>
      <tr><td>3 Repolarization</td><td>Ca²⁺ channels close, K⁺ out</td><td>Back to rest</td></tr></table>
      <p>The long plateau keeps the cell refractory for most of the contraction. That is why cardiac muscle cannot be tetanized.</p>`,
      figs: [{ f: 'myo/image14.png', c: 'Ventricular action potential' }] },
    { h: 'From calcium to contraction', html: `
      <ol><li>The action potential runs down the T-tubule and opens L-type Ca²⁺ channels.</li>
      <li>This small Ca²⁺ entry opens <b>RyR2</b> on the sarcoplasmic reticulum, which releases much more: <b>calcium-induced calcium release</b>.</li>
      <li>Ca²⁺ binds <b>troponin C</b>. Tropomyosin moves aside and myosin binds actin.</li>
      <li>To relax, <b>SERCA</b> pumps Ca²⁺ back into the reticulum using ATP, and the Na⁺/Ca²⁺ exchanger removes the rest.</li></ol>
      <p>Troponin <b>C</b> binds calcium, <b>T</b> binds tropomyosin, and <b>I</b> inhibits by binding actin.</p>
      <p class="key">Relaxation costs ATP. This is why an ischemic heart fails to relax before it fails to contract.</p>`,
      figs: [{ f: 'myo/image19.jpeg', c: 'Excitation, contraction and relaxation' }] },
    { h: 'Autonomic control', html: `
      <table><tr><th></th><th>Sympathetic</th><th>Parasympathetic (vagus)</th></tr>
      <tr><td>Messenger</td><td>Noradrenaline, adrenaline</td><td>Acetylcholine</td></tr>
      <tr><td>Receptor</td><td>β1, Gs</td><td>M2, Gi</td></tr>
      <tr><td>Inside the cell</td><td>↑ adenylate cyclase, ↑ cAMP, ↑ PKA</td><td>↓ cAMP, and βγ opens K⁺ channels</td></tr>
      <tr><td>Nodal cells</td><td>Faster rate</td><td>Hyperpolarized, slower rate</td></tr>
      <tr><td>Ventricular muscle</td><td>Stronger and faster-relaxing beat</td><td>Very little direct effect</td></tr></table>`,
      figs: [{ f: 'myo/image24.png', c: 'β1 and M2 pathways meet at adenylate cyclase' }] }
  ],
  numbers: [['SA node', '60–80/min'], ['AV node', '40–60/min'], ['His', '< 40/min'], ['AV delay', '≈ 0.1 s'], ['Nodal threshold', '−40 mV'], ['Ventricular rest', '−80 to −90 mV'], ['Plateau', '≈ 250 ms']],
  checks: [
    ['Slides 20–21', 'The ventricular phases are numbered differently: the Na⁺ upstroke is called phase 1 and the plateau phase 3.', 'Standard numbering: 0 upstroke, 1 early repolarization, 2 plateau, 3 repolarization, 4 rest.'],
    ['Slide 30', 'Phospholamban is described as a channel that releases calcium.', 'Phospholamban is a brake on SERCA. Phosphorylation removes the brake, so more Ca²⁺ is taken up, which speeds relaxation and loads more for the next beat.'],
    ['Slide 28', 'Sympathetic fibres are said to come from C1 and C5.', 'Preganglionic cardiac sympathetic fibres arise from about T1–T5, then relay in cervical and upper thoracic ganglia.']
  ],
  cards: [
    ['Which ion carries the upstroke in the SA node?', 'Calcium, through L-type channels.'],
    ['Which ion carries the upstroke in ventricular muscle?', 'Sodium, through fast voltage-gated channels.'],
    ['Why is the SA node the pacemaker?', 'It has the fastest spontaneous rate (60–80/min), so it fires before the others can.'],
    ['What does the AV nodal delay achieve?', 'About 0.1 s for the atria to empty into the ventricles before ventricular contraction.'],
    ['What is calcium-induced calcium release?', 'Ca²⁺ entering through L-type channels opens RyR2, releasing far more Ca²⁺ from the sarcoplasmic reticulum.'],
    ['What do troponin C, T and I bind?', 'C: calcium. T: tropomyosin. I: actin (inhibitory).'],
    ['What is the role of SERCA?', 'It uses ATP to pump Ca²⁺ back into the sarcoplasmic reticulum, causing relaxation.'],
    ['Describe the β1 pathway.', 'Gs → adenylate cyclase → cAMP → PKA → more Ca²⁺ entry and faster SERCA uptake.'],
    ['Two ways M2 receptors slow the heart?', 'βγ opens K⁺ channels (hyperpolarization); αi inhibits adenylate cyclase (less cAMP).'],
    ['Why can cardiac muscle not be tetanized?', 'The plateau makes the refractory period last almost as long as the contraction.'],
    ['Inotropic, chronotropic, dromotropic, lusitropic, bathmotropic?', 'Force, rate, conduction, relaxation, excitability.']
  ],
  quiz: [
    { q: 'A drug blocks L-type calcium channels. What happens first in the SA node?', o: ['The upstroke becomes slower and the rate falls', 'The fast sodium upstroke disappears', 'Potassium channels stop opening', 'The resting potential moves to −90 mV'], e: 'The nodal upstroke depends on L-type Ca²⁺ channels, so blocking them slows firing. Verapamil works this way.' },
    { q: 'What prevents the atrial impulse from entering the ventricles directly through the muscle?', o: ['Fibrous tissue around the AV valves', 'The intercalated discs', 'The fibrous pericardium', 'Bachmann\'s bundle'], e: 'The fibrous ring insulates the two syncytia, leaving the AV bundle as the only route.' },
    { q: 'Which structure releases most of the calcium used for contraction?', o: ['Sarcoplasmic reticulum, through RyR2', 'Extracellular fluid, through L-type channels', 'Mitochondria', 'T-tubules, through the Na⁺/Ca²⁺ exchanger'], e: 'L-type entry is only the trigger. Most calcium comes from the reticulum.' },
    { q: 'The SA node fails. Which rate would you expect if the AV node takes over?', o: ['40–60/min', '60–80/min', 'Below 40/min', '100–120/min'], e: 'The next fastest pacemaker takes over. The AV node fires at 40–60/min.' },
    { q: 'Phosphorylated phospholamban causes:', o: ['Faster calcium uptake by SERCA', 'Slower calcium uptake by SERCA', 'Closure of L-type channels', 'Opening of M2-linked K⁺ channels'], e: 'Phosphorylation releases the brake on SERCA. This is how β1 stimulation speeds relaxation.' },
    { q: 'What balances calcium entry during the plateau?', o: ['Potassium leaving the cell', 'Sodium entering the cell', 'Chloride leaving the cell', 'Potassium entering the cell'], e: 'Ca²⁺ in and K⁺ out roughly cancel, keeping the potential near 0 mV.' },
    { q: 'Vagal stimulation acts mainly on:', o: ['Nodal cells', 'Ventricular muscle cells', 'Purkinje fibres', 'The epicardium'], e: 'The vagus lowers rate and AV conduction. It has little direct effect on ventricular force.' },
    { q: 'Which junction lets the action potential pass between cardiac cells?', o: ['Gap junction', 'Desmosome', 'Tight junction', 'Z line'], e: 'Gap junctions pass ions. Desmosomes are mechanical.' }
  ]
},
{
  id: 'cycle', system: 'heart', title: 'Cardiac cycle, output and heart failure',
  deck: 'Cardiac cycle + cardiac performance',
  goal: 'At any moment of the beat, say which valves are open, which way blood moves, and what the ECG shows.',
  sections: [
    { h: 'One rule for the whole cycle', html: `
      <p>Valves open and close because of <b>pressure differences</b>. Blood flows from high to low pressure, and valves stop it going back. At 72 beats/min one cycle lasts about <b>0.8 s</b>: about 0.3 s of ventricular systole and 0.5 s of diastole.</p>
      <p>Step through the phases below and check the valves each time.</p>`, widget: 'cycle' },
    { h: 'The phases in order', html: `
      <table><tr><th>Phase</th><th>AV valves</th><th>Semilunar</th><th>What happens</th></tr>
      <tr><td>Slow filling (diastasis), 0.19 s</td><td>Open</td><td>Closed</td><td>Passive filling. Flat ECG baseline.</td></tr>
      <tr><td>Atrial systole, 0.11 s</td><td>Open</td><td>Closed</td><td>Adds the last 20–30%. Follows the P wave.</td></tr>
      <tr><td>Isovolumetric contraction, 0.05 s</td><td>Closed</td><td>Closed</td><td>Pressure rises, volume fixed. <b>S1</b>.</td></tr>
      <tr><td>Rapid ejection, 0.09 s</td><td>Closed</td><td>Open</td><td>About 70% of the ejected blood leaves. LV reaches 120 mmHg, RV 25.</td></tr>
      <tr><td>Slow ejection, 0.13 s</td><td>Closed</td><td>Open</td><td>Flow continues by inertia. T wave.</td></tr>
      <tr><td>Protodiastole, 0.04 s</td><td>Closed</td><td>Closing</td><td>Ventricular pressure falls. Ends with <b>S2</b>.</td></tr>
      <tr><td>Isovolumetric relaxation, 0.08 s</td><td>Closed</td><td>Closed</td><td>Pressure falls, volume fixed.</td></tr>
      <tr><td>Rapid filling, 0.11 s</td><td>Open</td><td>Closed</td><td>Blood stored in the atria rushes in.</td></tr></table>
      <p class="key">70–80% of filling is passive. The atrial kick matters most when diastole is short or the ventricle is stiff.</p>`,
      figs: [{ f: 'cycle/image16.jpeg', c: 'Valve states through the cycle' }, { f: 'cycle/image17.png', c: 'Pressure, volume, ECG and heart sounds together' }] },
    { h: 'Heart sounds and the ECG', html: `
      <ul><li><b>S1</b>: AV valves close, at the start of systole.</li><li><b>S2</b>: semilunar valves close, at the end of systole.</li></ul>
      <p>S2 splits normally during inspiration. More blood returns to the right heart, so right ventricular ejection lasts longer and the pulmonary valve closes later.</p>
      <table><tr><th>ECG</th><th>Meaning</th></tr><tr><td>P wave</td><td>Atrial depolarization</td></tr><tr><td>PR interval</td><td>Includes the AV nodal delay</td></tr><tr><td>QRS (&lt; 0.12 s)</td><td>Ventricular depolarization</td></tr><tr><td>ST segment</td><td>Ventricles fully depolarized, so no net current</td></tr><tr><td>T wave</td><td>Ventricular repolarization</td></tr></table>`,
      figs: [{ f: 'cycle/image15.jpeg', c: 'ECG waves and intervals' }] },
    { h: 'The hexaxial system: finding the ECG axis', html: `
      <p>The six limb leads look at the heart from six directions in the frontal plane. Crossed at one point, they form a wheel with a line every 30°.</p>
      <ul><li>Current <b>toward</b> a lead's positive end: QRS points up.</li><li>Current <b>away</b>: QRS points down.</li><li>Current at <b>90°</b>: QRS is equally up and down (isoelectric).</li></ul>
      <p>Turn the axis and watch the six leads change.</p>
      <p class="note">This topic is not in your slides. It was added from standard ECG teaching.</p>`, widget: 'axis' },
    { h: 'Cardiac output', html: `
      <p class="formula">CO = HR × SV &nbsp;&nbsp;|&nbsp;&nbsp; SV = EDV − ESV</p>
      <p>At rest: 120 − 50 = 70 ml per beat, × 70 beats/min ≈ <b>5 L/min</b>.</p>
      <table><tr><th>Determinant</th><th>Meaning</th><th>Effect on stroke volume</th></tr>
      <tr><td>Preload</td><td>Stretch at the end of filling (EDV)</td><td>↑ preload, ↑ SV</td></tr>
      <tr><td>Contractility</td><td>Force at a given stretch</td><td>↑ contractility, ↑ SV</td></tr>
      <tr><td>Afterload</td><td>Resistance to ejection</td><td>↑ afterload, ↓ SV</td></tr></table>
      <p><b>Raise contractility:</b> sympathetic drive, thyroid hormones, glucagon, digoxin, dobutamine. <b>Lower it:</b> beta blockers, verapamil, low calcium, high potassium, acidosis.</p>`,
      figs: [{ f: 'cycle/image30.png', c: 'What determines cardiac output' }] },
    { h: 'How the heart regulates itself', html: `
      <table><tr><th>Effect</th><th>Trigger</th><th>Why force rises</th></tr>
      <tr><td><b>Frank–Starling</b></td><td>More filling</td><td>Better filament overlap and higher troponin C sensitivity to Ca²⁺</td></tr>
      <tr><td><b>Anrep</b></td><td>Sudden rise in afterload</td><td>Force rises with no lasting change in EDV</td></tr>
      <tr><td><b>Gregg</b></td><td>Higher coronary perfusion pressure</td><td>Distended vessels stretch nearby fibres</td></tr>
      <tr><td><b>Bowditch (treppe)</b></td><td>Faster rate</td><td>Ca²⁺ accumulates in the cell and reticulum</td></tr></table>
      <p>Frank–Starling is <b>heterometric</b> (fibre length changes). The others are <b>homeometric</b>. At very high rates Bowditch reverses: diastole is too short to recover calcium, and force falls.</p>`,
      figs: [{ f: 'cycle/image26.png', c: 'Frank–Starling as a chain of events' }, { f: 'cycle/image25.png', c: 'Cardiac length–tension curve' }] },
    { h: 'Heart failure', html: `
      <table><tr><th></th><th>Systolic</th><th>Diastolic</th></tr>
      <tr><td>Problem</td><td>Cannot eject</td><td>Cannot fill</td></tr>
      <tr><td>Typical causes</td><td>Myocardial infarction, dilated cardiomyopathy, valve regurgitation</td><td>Hypertrophy from hypertension or aortic stenosis, fibrosis, amyloidosis, tamponade</td></tr></table>
      <p><b>Right-sided failure</b> often follows lung disease such as COPD, which raises pulmonary resistance.</p>
      <p>Compensation starts when output falls:</p>
      <ol><li>Baroreceptors sense low pressure and raise sympathetic drive: faster rate, stronger beat, vasoconstriction.</li><li>Low renal flow releases <b>renin</b>, leading to <b>angiotensin II</b>: vasoconstriction, aldosterone and ADH.</li><li>Salt and water retention raise volume and preload.</li></ol>
      <p class="key">Compensation helps for a short time. Later, higher afterload causes hypertrophy and higher preload causes dilatation and oedema.</p>`,
      figs: [{ f: 'cycle/image33.png', c: 'The vicious circle of heart failure' }] }
  ],
  numbers: [['Cycle', '0.8 s'], ['Systole / diastole', '0.3 / 0.5 s'], ['EDV', '120–140 ml'], ['ESV', '50–70 ml'], ['Stroke volume', '70 ml'], ['Cardiac output', '≈ 5 L/min'], ['LV / RV peak', '120 / 25 mmHg'], ['QRS', '< 0.12 s']],
  checks: [
    ['Slide 15', 'Isovolumetric contraction is described with the AV valves open.', 'By definition all four valves are closed. If the AV valves were open, volume could change.'],
    ['Slide 30', 'Rapid filling is written as the same thing as atrial systole.', 'Rapid filling is early and passive. Atrial systole is the last event before ventricular systole.'],
    ['Slides 12–16', 'The ECG picture shows an inverted T wave.', 'A normal T wave is upright in most leads, such as I and II. T inversion in those leads can be a sign of ischemia.'],
    ['Slide 91', 'Cardiac output is said to equal blood pressure.', 'Mean arterial pressure ≈ cardiac output × total peripheral resistance.']
  ],
  cards: [
    ['Which valves are open in isovolumetric contraction?', 'None. All four are closed, so pressure rises at constant volume.'],
    ['What causes S1 and S2?', 'S1: AV valves closing. S2: semilunar valves closing.'],
    ['Why does S2 split in inspiration?', 'More venous return prolongs right ventricular ejection, so the pulmonary valve closes later.'],
    ['What share of ventricular filling is passive?', '70–80%. Atrial systole adds the last 20–30%.'],
    ['Stroke volume formula and normal value?', 'EDV − ESV = 120 − 50 = 70 ml.'],
    ['State the Frank–Starling law.', 'Within limits, the more the ventricle fills, the more forcefully it ejects.'],
    ['What is the Anrep effect?', 'Contractile force rises after a sudden increase in afterload.'],
    ['What is the Bowditch effect?', 'Force rises with heart rate because intracellular calcium accumulates.'],
    ['Systolic versus diastolic heart failure?', 'Systolic: cannot eject. Diastolic: cannot fill.'],
    ['Lead I up, aVF down: what next?', 'Check lead II. Up: still normal (0 to −30°). Down: left axis deviation.'],
    ['Which lead pairs are perpendicular?', 'I and aVF, II and aVL, III and aVR.'],
    ['What does angiotensin II do in heart failure?', 'Vasoconstriction, aldosterone release and ADH release. Afterload and preload both rise.']
  ],
  quiz: [
    { q: 'Ventricular pressure is rising quickly but ventricular volume is constant. Which phase is this?', o: ['Isovolumetric contraction', 'Rapid ejection', 'Isovolumetric relaxation', 'Atrial systole'], e: 'Constant volume means all valves are closed. Rising pressure means contraction.' },
    { q: 'EDV is 130 ml, ESV is 60 ml and heart rate is 80/min. What is the cardiac output?', o: ['5.6 L/min', '4.8 L/min', '10.4 L/min', '7.0 L/min'], e: 'SV = 130 − 60 = 70 ml. 70 × 80 = 5600 ml/min.' },
    { q: 'QRS is positive in lead I and in aVF. The axis is:', o: ['Normal', 'Left deviation', 'Right deviation', 'Extreme deviation'], e: 'Both positive places the axis between 0° and +90°.' },
    { q: 'aVL is isoelectric and lead II is strongly positive. The axis is about:', o: ['+60°', '−30°', '+90°', '0°'], e: 'The axis is perpendicular to aVL, which is the line of lead II. II is positive, so +60°.' },
    { q: 'The aortic valve opens when:', o: ['Left ventricular pressure exceeds aortic pressure', 'Left atrial pressure exceeds ventricular pressure', 'The QRS complex starts', 'Ventricular volume reaches its minimum'], e: 'Valves respond to pressure. The valve opens once the LV exceeds aortic diastolic pressure, about 80 mmHg.' },
    { q: 'Which change lowers stroke volume?', o: ['Aortic stenosis', 'More venous return', 'Dobutamine', 'Sympathetic stimulation'], e: 'Aortic stenosis raises afterload, so less blood is ejected.' },
    { q: 'Which effect is heterometric, meaning it depends on fibre length?', o: ['Frank–Starling', 'Anrep', 'Bowditch', 'Negative Bowditch'], e: 'Frank–Starling works through a change in end-diastolic fibre length.' },
    { q: 'A long history of hypertension gives a thick, stiff ventricle that fills poorly. This is:', o: ['Diastolic heart failure', 'Systolic heart failure from dilatation', 'Right-sided failure from COPD', 'Cardiac tamponade'], e: 'Hypertrophy reduces compliance, so filling is the main problem.' },
    { q: 'Which ECG feature corresponds to ventricular repolarization?', o: ['T wave', 'P wave', 'QRS complex', 'PR interval'], e: 'P is atrial depolarization, QRS is ventricular depolarization, T is ventricular repolarization.' }
  ]
},
{
  id: 'coronary', system: 'heart', title: 'Coronary perfusion and ischemia',
  deck: 'Coronary_Perfusion_and_the_Ischemic_Cascade 2026',
  goal: 'Follow ischemia from a blocked artery to an ECG change, naming each link.',
  sections: [
    { h: 'The left ventricle feeds itself in diastole', html: `
      <p>During systole the contracting wall squeezes its own vessels, so flow to the left ventricle almost stops. Most left coronary flow happens in <b>diastole</b>. The subendocardium is compressed the most, so it is the first region to suffer.</p>
      <p class="key">Tachycardia harms twice: it shortens diastole (less supply) and increases work (more demand).</p>`,
      figs: [{ f: 'cor/image2.png', c: 'Perfusion depends on diastole' }] },
    { h: 'Arteries and territories', html: `
      <ul><li><b>Left anterior descending (LAD):</b> anterior wall and septum. The artery most often blocked in infarction.</li>
      <li><b>Circumflex:</b> left atrium and the lateral and posterior left ventricle.</li>
      <li><b>Right coronary:</b> right atrium and right ventricle. It usually gives the <b>posterior interventricular artery</b>.</li></ul>
      <p>Most venous blood returns through the <b>coronary sinus</b> into the right atrium.</p>`,
      figs: [{ f: 'cor/image3.png', c: 'Coronary arteries and what they supply' }] },
    { h: 'Supply against demand', html: `
      <p class="formula">O₂ delivery = coronary blood flow × arterial O₂ content</p>
      <table><tr><th>Lowers supply</th><th>Raises demand</th></tr>
      <tr><td>Low perfusion pressure (hypotension)</td><td>Fast heart rate</td></tr>
      <tr><td>High resistance (plaque, spasm)</td><td>High afterload and wall tension</td></tr>
      <tr><td>Low O₂ content (anemia, hypoxemia)</td><td>High contractility</td></tr></table>
      <p>The heart already extracts most of the oxygen from its blood at rest. It can only meet extra demand by <b>increasing flow</b>.</p>`,
      figs: [{ f: 'cor/image6.png', c: 'Ischemia is an imbalance' }] },
    { h: 'What reduces coronary flow', html: `
      <table><tr><th>Cause</th><th>Mechanism</th></tr>
      <tr><td>Atherosclerosis (≈ 99% of obstructions)</td><td>Endothelial injury → oxidized LDL and foam cells → fibrous plaque → rupture and thrombosis</td></tr>
      <tr><td>Spasm (Prinzmetal)</td><td>Low NO and prostacyclin, high endothelin and thromboxane</td></tr>
      <tr><td>Vasculitis</td><td>Inflamed, narrowed artery wall</td></tr>
      <tr><td>Embolism</td><td>Clot from elsewhere, for example atrial fibrillation</td></tr>
      <tr><td>Myocardial causes</td><td>Hypertrophy outgrows its capillaries; dilatation or myocarditis compresses vessels</td></tr>
      <tr><td>Coronary steal</td><td>Vessels in the ischemic zone are already fully dilated. A vasodilator opens only healthy vessels and diverts flow to them.</td></tr></table>`,
      figs: [{ f: 'cor/image8.png', c: 'Stages of atherosclerosis' }, { f: 'cor/image15.png', c: 'Coronary steal' }] },
    { h: 'The metabolic shift', html: `
      <p>A healthy heart gets 60–90% of its energy from <b>fatty acid β-oxidation</b>. Without oxygen this stops and the cell switches to <b>anaerobic glycolysis</b>. The results are:</p>
      <ul><li>little ATP, so pumps fail</li><li>lactic acid, so pH falls</li><li>later, lysosomal proteases digest proteins</li></ul>`,
      figs: [{ f: 'cor/image17.png', c: 'From aerobic to anaerobic metabolism' }] },
    { h: 'Why the muscle fails', html: `
      <table><tr><th>Failure</th><th>Mechanism</th></tr>
      <tr><td><b>Relaxation</b> fails first</td><td>SERCA lacks ATP, so Ca²⁺ stays in the cytosol</td></tr>
      <tr><td><b>Contraction</b> fails next</td><td>H⁺ competes with Ca²⁺ on troponin C, and less Ca²⁺ is released</td></tr></table>`,
      figs: [{ f: 'cor/image18.png', c: 'Calcium, hydrogen ions and troponin C' }] },
    { h: 'Why the ECG changes', html: `
      <p>Without ATP the Na⁺/K⁺ pump slows, ion gradients fade and the cell becomes partly depolarized. Current then flows between healthy and ischemic tissue.</p>
      <ul><li><b>ST shift:</b> injury current between the two zones.</li><li><b>T wave flat or inverted:</b> abnormal repolarization.</li><li><b>Arrhythmia:</b> slow, uneven conduction allows re-entry.</li></ul>
      <p class="key">The cascade: ↓ flow → anaerobic metabolism → ↓ ATP and ↑ H⁺ → relaxation fails → contraction fails → ECG changes → pain.</p>`,
      figs: [{ f: 'cor/image19.png', c: 'The ischemic cascade' }, { f: 'cor/image21.png', c: 'How ischemia appears on the ECG' }] }
  ],
  numbers: [['Resting coronary flow', '≈ 80 ml/min/100 g'], ['Resting O₂ delivery', '≈ 16 ml/min/100 g'], ['Energy from fatty acids', '60–90%'], ['Atherosclerotic obstruction', '≈ 99%']],
  checks: [
    ['Slide 3', 'The open aortic valve leaflets are said to block the coronary openings in systole.', 'The main reason flow falls in systole is compression of vessels inside the contracting wall, not the leaflets.']
  ],
  cards: [
    ['When is the left ventricle mainly perfused?', 'In diastole, when the wall is relaxed and its vessels are not compressed.'],
    ['Which layer becomes ischemic first, and why?', 'The subendocardium: it is compressed the most and lies furthest along the supply.'],
    ['Which artery supplies the anterior wall and septum?', 'The left anterior descending artery (LAD).'],
    ['O₂ delivery formula?', 'Coronary blood flow × arterial O₂ content.'],
    ['How does the heart meet extra oxygen demand?', 'By raising coronary flow. Extraction is already near maximal at rest.'],
    ['Explain coronary steal.', 'Ischemic vessels are already maximally dilated; a vasodilator opens healthy vessels and diverts blood to them.'],
    ['Why does relaxation fail early in ischemia?', 'SERCA needs ATP to remove calcium from the cytosol.'],
    ['How does acidosis weaken contraction?', 'H⁺ competes with Ca²⁺ for troponin C.'],
    ['What is the chemical imbalance in Prinzmetal angina?', 'Low NO and prostacyclin; high endothelin-1 and thromboxane.'],
    ['The heart\'s main fuel at rest?', 'Fatty acids, through β-oxidation (60–90%).']
  ],
  quiz: [
    { q: 'Why does tachycardia provoke angina in a patient with narrowed coronaries?', o: ['Diastole shortens while oxygen demand rises', 'Systole becomes longer', 'Arterial oxygen content falls', 'Coronary veins collapse'], e: 'Supply time falls and demand rises at the same time.' },
    { q: 'An infarction involves the anterior left ventricular wall. Which artery is most likely blocked?', o: ['Left anterior descending', 'Right coronary', 'Posterior interventricular', 'Circumflex'], e: 'The LAD supplies the anterior wall and most of the septum.' },
    { q: 'What is the first mechanical problem in ischemia?', o: ['Impaired relaxation', 'Impaired ejection', 'Valve rupture', 'Wall thinning'], e: 'SERCA needs ATP, so diastolic dysfunction comes before systolic dysfunction.' },
    { q: 'A vasodilator worsens ischemia in one region. This is called:', o: ['Coronary steal', 'Prinzmetal angina', 'The Gregg effect', 'The Anrep effect'], e: 'Healthy vessels dilate and divert flow from vessels that were already fully dilated.' },
    { q: 'Which factor lowers oxygen content without changing coronary flow directly?', o: ['Anemia', 'Coronary spasm', 'Hypotension', 'Plaque rupture'], e: 'Less hemoglobin means less oxygen per ml of blood.' },
    { q: 'Partial depolarization of ischemic cells is caused mainly by:', o: ['Failure of the Na⁺/K⁺ pump', 'Excess SERCA activity', 'Increased β-oxidation', 'Opening of M2 channels'], e: 'Without ATP the pump slows and ion gradients fade.' },
    { q: 'Why can a severely hypertrophied ventricle be ischemic with open coronary arteries?', o: ['Muscle mass outgrows its capillary supply', 'Hemoglobin cannot bind oxygen', 'The coronary sinus is blocked', 'Diastole becomes longer'], e: 'More muscle with the same vessels means longer diffusion distances and higher demand.' },
    { q: 'Prinzmetal angina is caused by:', o: ['Spasm of a large epicardial artery', 'A fixed calcified plaque only', 'Inflammation of the pericardium', 'Low hematocrit'], e: 'It is a functional narrowing, often at rest or at night.' }
  ]
}
);

// Respiratory lessons.
window.LESSONS.push(
{
  id: 'mechanics', system: 'lungs', title: 'Mechanics of ventilation',
  deck: 'Mechanics_of_Pulmonary_Ventilation 2026',
  goal: 'Explain a quiet breath using only volume and pressure.',
  sections: [
    { h: 'Two zones and the alveolus', html: `
      <p>The <b>conducting zone</b> (nose to terminal bronchioles) only moves air. The <b>respiratory zone</b> (respiratory bronchioles, alveolar ducts, alveolar sacs) exchanges gas over about 75 m².</p>
      <ul><li><b>Type I pneumocytes:</b> flat, about 95% of the surface, the site of diffusion.</li><li><b>Type II pneumocytes:</b> cuboidal, secrete surfactant.</li></ul>`,
      figs: [{ f: 'mech/image6.png', c: 'Conducting and respiratory zones' }, { f: 'mech/image8.png', c: 'The alveolar unit' }] },
    { h: 'Boyle\'s law drives every breath', html: `
      <p class="formula">P₁V₁ = P₂V₂</p>
      <p>At constant temperature, when volume rises, pressure falls. The chest expands, alveolar pressure falls below atmospheric pressure, and air flows in.</p>`,
      figs: [{ f: 'mech/image11.png', c: 'Boyle\'s law' }] },
    { h: 'Three pressures and their gradients', html: `
      <p>All values are relative to the atmosphere, which is set at 0.</p>
      <table><tr><th>Pressure at rest</th><th>Value</th></tr><tr><td>Atmospheric</td><td>0</td></tr><tr><td>Alveolar (intrapulmonary)</td><td>0</td></tr><tr><td>Intrapleural</td><td>about −5 cmH₂O</td></tr></table>
      <p>Intrapleural pressure is negative because the lungs pull inward and the chest wall pulls outward.</p>
      <p class="formula">Transpulmonary pressure = alveolar − intrapleural = 0 − (−5) = +5 cmH₂O</p>
      <p class="key">Transpulmonary pressure keeps the lung open. If air enters the pleura (pneumothorax), it falls to zero and the lung collapses.</p>`,
      figs: [{ f: 'mech/image15.png', c: 'The three transmural gradients' }] },
    { h: 'A quiet breath, step by step', html: `
      <table><tr><th></th><th>Inspiration (active)</th><th>Expiration (passive)</th></tr>
      <tr><td>Nerve</td><td>Phrenic (C3–C5) and intercostal nerves fire</td><td>Nerves stop firing</td></tr>
      <tr><td>Muscle</td><td>Diaphragm descends, external intercostals lift the ribs</td><td>Muscles relax, lungs recoil</td></tr>
      <tr><td>Intrapleural</td><td>−5 → about −6 cmH₂O or lower</td><td>Returns toward −5</td></tr>
      <tr><td>Alveolar</td><td>0 → −1 → 0</td><td>0 → +1 → 0</td></tr>
      <tr><td>Air</td><td>Flows in</td><td>Flows out</td></tr></table>
      <p><b>Forced breathing</b> adds sternocleidomastoid, scalenes and pectoralis minor for inspiration, and the abdominal muscles and internal intercostals for expiration.</p>`,
      figs: [{ f: 'mech/image16.png', c: 'Sequence of quiet inspiration' }, { f: 'mech/image22.png', c: 'Quiet and forced breathing' }] },
    { h: 'Volumes and capacities', html: `
      <p>A <b>volume</b> is a single measurement. A <b>capacity</b> is the sum of two or more volumes.</p>
      <table><tr><th>Volume</th><th>ml</th><th>Capacity</th><th>Made of</th></tr>
      <tr><td>Inspiratory reserve (IRV)</td><td>3100</td><td>Inspiratory (IC)</td><td>TV + IRV</td></tr>
      <tr><td>Tidal (TV)</td><td>500</td><td>Functional residual (FRC)</td><td>ERV + RV</td></tr>
      <tr><td>Expiratory reserve (ERV)</td><td>1200</td><td>Vital (VC)</td><td>IRV + TV + ERV</td></tr>
      <tr><td>Residual (RV)</td><td>1200</td><td>Total lung (TLC)</td><td>All four</td></tr></table>
      <p class="key">Spirometry cannot measure RV, so it cannot measure FRC or TLC either.</p>`,
      figs: [{ f: 'mech/image26.png', c: 'Lung volumes and capacities' }] },
    { h: 'Dead space and alveolar ventilation', html: `
      <p>Of a 500 ml breath, about 150 ml stays in the conducting airways (<b>anatomical dead space</b>, about 1 ml per lb of ideal weight). Only 350 ml reaches the alveoli.</p>
      <p class="formula">Alveolar ventilation = rate × (TV − dead space) = 12 × (500 − 150) = 4200 ml/min</p>
      <p><b>Physiological dead space</b> adds alveoli that are ventilated but not perfused. It is calculated with the <b>Bohr equation</b> from arterial and expired CO₂. Emphysema and pulmonary embolism increase it.</p>
      <p class="key">Slow deep breathing ventilates alveoli better than fast shallow breathing at the same minute volume.</p>`,
      figs: [{ f: 'mech/image29.png', c: 'Alveolar ventilation and dead space' }, { f: 'mech/image33.png', c: 'How COPD breaks the pump' }] }
  ],
  numbers: [['Adult rate', '12–18/min'], ['Newborn rate', '30–45/min'], ['Tidal volume', '500 ml'], ['Dead space', '150 ml'], ['Alveolar ventilation', '4200 ml/min'], ['Intrapleural at rest', '≈ −5 cmH₂O'], ['Surface', '≈ 75 m²']],
  checks: [
    ['Slides 10–17', 'Pressures appear as −4 mmHg on some slides and −5 cmH₂O on others.', '1 mmHg ≈ 1.36 cmH₂O, so −4 mmHg ≈ −5 cmH₂O. Always check the unit.'],
    ['Slide 18', 'Forced breathing is shown with intrapleural pressures of only −7 to −3 cmH₂O.', 'Maximal efforts are far larger: around −30 cmH₂O or lower in deep inspiration, and positive in forced expiration.'],
    ['Slides 21–22', 'The listed volumes do not add up: 3100 + 500 + 1200 = 4800, but VC is given as 4900.', 'An ERV near 1300 ml (the figure given in the Spirometry guide) fixes the totals. Learn the values your exam uses.']
  ],
  cards: [
    ['State Boyle\'s law for breathing.', 'At constant temperature P × V is constant: chest volume rises, so alveolar pressure falls.'],
    ['Why is intrapleural pressure negative?', 'The lungs recoil inward while the chest wall pulls outward.'],
    ['Transpulmonary pressure formula and role?', 'Alveolar − intrapleural. It keeps the lungs inflated.'],
    ['Which muscles act in quiet expiration?', 'None. It is passive elastic recoil.'],
    ['Innervation of the diaphragm?', 'Phrenic nerve, C3–C5.'],
    ['Which volumes make up FRC?', 'ERV + RV.'],
    ['Which values can spirometry not measure?', 'RV, and therefore FRC and TLC.'],
    ['Alveolar ventilation formula?', 'Rate × (tidal volume − dead space).'],
    ['Anatomical versus physiological dead space?', 'Anatomical: conducting airways. Physiological: that plus ventilated but unperfused alveoli.'],
    ['Type I and type II pneumocytes?', 'Type I: thin, gas exchange. Type II: secrete surfactant.']
  ],
  quiz: [
    { q: 'At the end of a quiet inspiration, before expiration starts, alveolar pressure is:', o: ['0 (equal to atmospheric)', '−1 cmH₂O', '−6 cmH₂O', '+1 cmH₂O'], e: 'Airflow stops when alveolar pressure equals atmospheric pressure.' },
    { q: 'Alveolar pressure is −1 and intrapleural pressure is −6 cmH₂O. Transpulmonary pressure is:', o: ['+5 cmH₂O', '−7 cmH₂O', '−5 cmH₂O', '+7 cmH₂O'], e: '−1 − (−6) = +5.' },
    { q: 'A patient breathes 20 times/min with a tidal volume of 300 ml and dead space of 150 ml. Alveolar ventilation is:', o: ['3000 ml/min', '6000 ml/min', '4200 ml/min', '9000 ml/min'], e: '20 × (300 − 150) = 3000. Minute ventilation is 6000, but half is wasted.' },
    { q: 'Which is a capacity rather than a volume?', o: ['FRC', 'ERV', 'RV', 'Tidal volume'], e: 'FRC = ERV + RV.' },
    { q: 'What happens to the lung when air enters the pleural space?', o: ['It collapses because transpulmonary pressure falls', 'It expands because pleural pressure rises', 'Nothing changes', 'Surfactant production stops'], e: 'The negative pressure that held the lung open is lost.' },
    { q: 'Which muscle helps in forced expiration?', o: ['Abdominal wall muscles', 'Scalenes', 'Sternocleidomastoid', 'Diaphragm'], e: 'Abdominal muscles push the diaphragm up. The others are inspiratory.' },
    { q: 'A pulmonary embolism increases:', o: ['Physiological dead space', 'Anatomical dead space only', 'Vital capacity', 'Surfactant'], e: 'The alveoli are still ventilated but no longer perfused.' },
    { q: 'Where does gas exchange begin?', o: ['Respiratory bronchioles', 'Terminal bronchioles', 'Tertiary bronchi', 'Trachea'], e: 'Terminal bronchioles are the last part of the conducting zone.' }
  ]
},
{
  id: 'gas', system: 'lungs', title: 'Gas exchange, transport and control',
  deck: 'Gas_Exchange_Physiology curs 2',
  goal: 'Follow one oxygen molecule from the alveolus to a working muscle, and explain how the body adjusts the journey.',
  sections: [
    { h: 'Matching air and blood: V/Q', html: `
      <p class="formula">V/Q ≈ 4200 / 5000 ≈ 0.8</p>
      <table><tr><th>Problem</th><th>V/Q</th><th>Local response</th></tr>
      <tr><td>Poor ventilation (asthma, COPD)</td><td>Low</td><td>Low alveolar O₂ → <b>vasoconstriction</b>; blood moves to better-ventilated areas</td></tr>
      <tr><td>Poor perfusion (embolism)</td><td>High</td><td>Low alveolar CO₂ → <b>bronchoconstriction</b>; air moves elsewhere</td></tr></table>
      <p class="key">Hypoxia constricts vessels in the lung but dilates them in the rest of the body.</p>`,
      figs: [{ f: 'gas/image5.png', c: 'V/Q mismatch and compensation' }] },
    { h: 'Gravity and lung zones', html: `
      <table><tr><th>Zone</th><th>Pressures</th><th>Blood flow</th></tr>
      <tr><td>1, apex</td><td>PA &gt; Pa &gt; Pv</td><td>None. Seen in hypovolemia, not in healthy people at rest.</td></tr>
      <tr><td>2, middle</td><td>Pa &gt; PA &gt; Pv</td><td>Moderate</td></tr>
      <tr><td>3, base</td><td>Pa &gt; Pv &gt; PA</td><td>Greatest</td></tr></table>
      <p>PA is alveolar, Pa arterial and Pv venous pressure. Both ventilation and perfusion are greatest at the base, but perfusion increases more. So V/Q is <b>high at the apex and low at the base</b>.</p>`,
      figs: [{ f: 'gas/image8.png', c: 'Zones of the lung' }] },
    { h: 'Surfactant and Laplace\'s law', html: `
      <p class="formula">P = 2T / r</p>
      <p>Smaller alveoli have a smaller radius, so they need more pressure to stay open. Surfactant lowers surface tension and protects them from collapse. It is about 90% lipid and 10% protein. <b>SP-A and SP-D</b> help immunity; <b>SP-B and SP-C</b> help the film prevent collapse.</p>`,
      figs: [{ f: 'gas/image9.png', c: 'Laplace\'s law and surfactant' }] },
    { h: 'Crossing the membrane', html: `
      <p>Diffusion increases with <b>surface area</b> and <b>partial pressure gradient</b>, and decreases with <b>thickness</b> (Fick). Gas solubility matters too (Henry).</p>
      <table><tr><th></th><th>O₂</th><th>CO₂</th></tr><tr><td>Alveolus</td><td>104 mmHg</td><td>40 mmHg</td></tr><tr><td>Venous blood arriving</td><td>40 mmHg</td><td>45 mmHg</td></tr><tr><td>Gradient</td><td>64 mmHg</td><td>5 mmHg</td></tr></table>
      <p>CO₂ manages with a tiny gradient because it is about <b>20 times more soluble</b>. So when the membrane is damaged, oxygen suffers first.</p>
      <ul><li><b>Thicker membrane:</b> pulmonary oedema, pneumonia, fibrosis.</li><li><b>Less surface:</b> emphysema.</li></ul>`,
      figs: [{ f: 'gas/image12.png', c: 'Three states of the membrane' }, { f: 'gas/image14.png', c: 'Why CO₂ needs only a small gradient' }] },
    { h: 'Hemoglobin and the dissociation curve', html: `
      <p>Binding is <b>cooperative</b>: each O₂ makes the next easier to bind, giving an S-shaped curve. <b>T state</b> (tense) has low O₂ affinity; <b>R state</b> (relaxed) has high affinity.</p>
      <ul><li><b>Plateau, above 60 mmHg:</b> saturation barely changes. A safety margin for loading.</li><li><b>Steep part, below 60 mmHg:</b> small pressure drops release a lot of oxygen.</li></ul>
      <p>Change the conditions of a working muscle and watch how much oxygen is released.</p>`, widget: 'oxygen' },
    { h: 'Bohr, Haldane and CO₂ transport', html: `
      <table><tr><th></th><th>Where it matters</th><th>Statement</th></tr>
      <tr><td><b>Bohr</b></td><td>Tissues</td><td>High CO₂ and H⁺ make hemoglobin release O₂</td></tr>
      <tr><td><b>Haldane</b></td><td>Lungs</td><td>Binding O₂ makes hemoglobin release CO₂ and H⁺</td></tr></table>
      <p>CO₂ travels as <b>bicarbonate (about 70%)</b>, bound to hemoglobin (about 20%) and dissolved (about 10%).</p>
      <p class="formula">CO₂ + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻</p>
      <p>Carbonic anhydrase in the red cell speeds this up. In tissues HCO₃⁻ leaves the cell and Cl⁻ enters: the <b>chloride shift</b>. In the lungs everything runs in reverse.</p>`,
      figs: [{ f: 'gas/image22.png', c: 'Bohr and Haldane effects' }, { f: 'gas/image23.png', c: 'Three routes for CO₂' }] },
    { h: 'Control of breathing', html: `
      <table><tr><th>Centre</th><th>Role</th></tr>
      <tr><td>Dorsal respiratory group (medulla)</td><td>Receives sensory input and relays it</td></tr>
      <tr><td>Ventral respiratory group (medulla)</td><td>Contains the pre-Bötzinger pacemaker; drives respiratory muscles</td></tr>
      <tr><td>Pneumotaxic centre (pons)</td><td>Ends inspiration</td></tr>
      <tr><td>Apneustic centre (pons)</td><td>Prolongs inspiration</td></tr></table>
      <table><tr><th>Chemoreceptors</th><th>Location</th><th>Respond to</th></tr>
      <tr><td><b>Central</b></td><td>Medulla, bathed in CSF</td><td>CO₂, through the fall in CSF pH. The main drive at rest.</td></tr>
      <tr><td><b>Peripheral</b></td><td>Carotid (IX) and aortic (X) bodies</td><td>PaO₂ below 60 mmHg, also acidosis and CO₂</td></tr></table>
      <p><b>Reflexes:</b> stretch receptors stop over-inflation (Hering–Breuer), irritant receptors trigger cough, J receptors detect fluid and cause rapid shallow breathing.</p>`,
      figs: [{ f: 'gas/image30.png', c: 'Central and peripheral chemoreceptors' }, { f: 'gas/image32.png', c: 'Lung receptors and reflexes' }] },
    { h: 'Four types of hypoxia', html: `
      <table><tr><th>Type</th><th>What fails</th><th>Examples</th></tr>
      <tr><td>Hypoxemic</td><td>O₂ does not reach the blood</td><td>COPD, altitude, oedema, shunt</td></tr>
      <tr><td>Ischemic</td><td>Flow</td><td>Heart failure, arterial occlusion</td></tr>
      <tr><td>Anemic</td><td>Carrying capacity</td><td>Anemia, carbon monoxide</td></tr>
      <tr><td>Histotoxic</td><td>Use by the cell</td><td>Cyanide</td></tr></table>
      <p><b>Carbon monoxide</b> binds hemoglobin over 200 times more strongly than O₂ and shifts the curve left. PaO₂ is normal and a standard pulse oximeter can look normal, yet oxygen content is low. Treat with high-flow oxygen.</p>`,
      figs: [{ f: 'gas/image36.png', c: 'Carbon monoxide intoxication' }] }
  ],
  numbers: [['V/Q', '0.8'], ['Alveolar PO₂ / PCO₂', '104 / 40 mmHg'], ['Venous PO₂ / PCO₂', '40 / 45 mmHg'], ['P50', '26.6 mmHg'], ['SaO₂ at 40 mmHg', '75%'], ['CO₂ as bicarbonate', '≈ 70%'], ['Peripheral trigger', 'PaO₂ < 60 mmHg']],
  checks: [
    ['Slide 6', 'Bronchoconstriction in poorly perfused lung is linked to a fall in alveolar O₂.', 'The signal is a fall in alveolar CO₂. Slide 5 states it correctly.'],
    ['Slide 21', 'The Bohr effect is said to release 3 O₂ molecules.', 'At rest hemoglobin falls from about 98% to 75%, roughly 1 of its 4 oxygens. It approaches 3 only in hard-working muscle.'],
    ['Slide 33', 'Carbon monoxide is listed under histotoxic hypoxia.', 'It is usually classed as anemic hypoxia because it blocks hemoglobin. It also has a smaller toxic effect on mitochondria.'],
    ['Slide 32', 'Tachypnea is defined as increased rate and depth.', 'Tachypnea means increased rate. Increased depth is hyperpnea.']
  ],
  cards: [
    ['Normal V/Q ratio?', 'About 0.8 (4200 / 5000 ml/min).'],
    ['What does hypoxia do to pulmonary vessels?', 'It constricts them, diverting blood to better-ventilated alveoli.'],
    ['Where is V/Q highest?', 'At the apex, because perfusion falls more than ventilation.'],
    ['Laplace\'s law for an alveolus?', 'P = 2T / r. Small alveoli tend to collapse; surfactant lowers T.'],
    ['Why can CO₂ diffuse with a 5 mmHg gradient?', 'It is about 20 times more soluble than O₂.'],
    ['What is P50 and its normal value?', 'The PO₂ at which hemoglobin is 50% saturated: about 26.6 mmHg.'],
    ['What shifts the curve to the right?', 'Higher CO₂, H⁺, temperature and 2,3-BPG. More O₂ is released.'],
    ['Bohr versus Haldane?', 'Bohr: CO₂ and H⁺ push O₂ off. Haldane: O₂ pushes CO₂ and H⁺ off.'],
    ['What is the chloride shift?', 'HCO₃⁻ leaves the red cell in exchange for Cl⁻ in the tissues.'],
    ['What do central chemoreceptors detect?', 'CO₂, through the pH of the CSF.'],
    ['When do peripheral chemoreceptors respond strongly to oxygen?', 'When PaO₂ falls below about 60 mmHg.'],
    ['Name the four types of hypoxia.', 'Hypoxemic, ischemic, anemic, histotoxic.']
  ],
  quiz: [
    { q: 'A mucus plug blocks one bronchus. The vessels of that area will:', o: ['Constrict', 'Dilate', 'Stay the same', 'Rupture'], e: 'Hypoxic pulmonary vasoconstriction sends blood to better-ventilated areas.' },
    { q: 'Which change shifts the dissociation curve to the left?', o: ['Alkalosis', 'Fever', 'High 2,3-BPG', 'Hypercapnia'], e: 'Alkalosis raises affinity. The other three shift it right.' },
    { q: 'In early pulmonary oedema, why does PaO₂ fall before PaCO₂ rises?', o: ['CO₂ is far more soluble', 'CO₂ has a larger gradient', 'O₂ is bound to plasma proteins', 'Hemoglobin cannot carry CO₂'], e: 'High solubility lets CO₂ cross a thick membrane more easily. Hyperventilation also helps remove it.' },
    { q: 'Most carbon dioxide travels in blood as:', o: ['Bicarbonate', 'Carbaminohemoglobin', 'Dissolved gas', 'Carboxyhemoglobin'], e: 'About 70% is bicarbonate. Carboxyhemoglobin is hemoglobin bound to carbon monoxide.' },
    { q: 'A patient with carbon monoxide poisoning typically has:', o: ['Normal PaO₂ and low oxygen content', 'Low PaO₂ and normal content', 'High P50', 'A right-shifted curve'], e: 'Dissolved O₂ is normal, but hemoglobin sites are occupied. The curve shifts left.' },
    { q: 'The main stimulus to breathing in a healthy person at rest is:', o: ['CO₂ acting through CSF pH', 'Low PaO₂ at the carotid body', 'Lung stretch', 'Blood pressure'], e: 'Oxygen becomes a strong stimulus only below about 60 mmHg.' },
    { q: 'PA > Pa > Pv describes:', o: ['Zone 1', 'Zone 2', 'Zone 3', 'The normal lung base'], e: 'Alveolar pressure exceeds arterial pressure and closes the capillaries.' },
    { q: 'Cyanide causes hypoxia because:', o: ['Cells cannot use oxygen', 'Hemoglobin is destroyed', 'Ventilation stops first', 'Arteries are blocked'], e: 'It blocks cytochrome oxidase in the mitochondria: histotoxic hypoxia.' },
    { q: 'The reflex that prevents over-inflation uses:', o: ['Stretch receptors and the vagus nerve', 'J receptors', 'Irritant receptors', 'Central chemoreceptors'], e: 'This is the Hering–Breuer reflex.' }
  ]
},
{
  id: 'spirometry', system: 'lungs', title: 'Spirometry in the clinic',
  deck: 'Spirometry_Clinical_Guide',
  goal: 'Look at FEV1, FVC and a loop, and name the pattern.',
  sections: [
    { h: 'What the device measures', html: `
      <p>John Hutchinson invented the spirometer in the 19th century. Modern devices use a <b>pneumotachograph</b>: air passes a small resistance, the pressure drop is proportional to flow, and flow is integrated over time to give volume.</p>`,
      figs: [{ f: 'spiro/image4.png', c: 'From pressure drop to volume' }] },
    { h: 'The manoeuvre', html: `
      <ol><li>Seat the patient, clip the nose and seal the lips around the mouthpiece.</li><li>Two or three normal breaths.</li><li>Breathe out fully.</li><li>Breathe in as deeply as possible.</li><li><b>Blow out hard and fast</b>, for up to 6 seconds.</li><li>Breathe in quickly to close the loop.</li></ol>
      <p><b>Quality:</b> at least 3 acceptable curves, at most 8 attempts, with the best values close together.</p>`,
      figs: [{ f: 'spiro/image5.png', c: 'The patient manoeuvre' }] },
    { h: 'The three values that matter', html: `
      <table><tr><th>Value</th><th>Meaning</th></tr>
      <tr><td><b>FVC</b></td><td>All the air blown out after a full inspiration</td></tr>
      <tr><td><b>FEV1</b></td><td>The part blown out in the first second. Normal 80–120% of predicted.</td></tr>
      <tr><td><b>FEV1/FVC</b></td><td>Tiffeneau index. Below 0.7 means obstruction.</td></tr></table>` },
    { h: 'Reading the shapes', html: `
      <table><tr><th>Pattern</th><th>FEV1/FVC</th><th>Loop</th><th>Examples</th></tr>
      <tr><td>Obstructive</td><td>&lt; 0.7</td><td>Low peak, scooped descent</td><td>Asthma, COPD</td></tr>
      <tr><td>Restrictive</td><td>Normal or high</td><td>A small, narrow version of normal</td><td>Fibrosis, pleural or neuromuscular disease</td></tr>
      <tr><td>Fixed upper airway obstruction</td><td>Variable</td><td>Flat on both sides</td><td>Tracheal stenosis, tumour</td></tr></table>`,
      figs: [{ f: 'spiro/image7.png', c: 'Normal volume–time curve and flow–volume loop' }, { f: 'spiro/image8.png', c: 'Pathological patterns' }] },
    { h: 'Practise the interpretation', html: `<p>Set the values, predict the pattern, then read the reasoning. TLC and DLCO come from the next lecture, Lung function tests.</p>`, widget: 'spirometry' },
    { h: 'Reversibility test', html: `
      <p>Spirometry → 400 µg salbutamol (4 puffs) → wait 15 minutes → repeat.</p>
      <p class="formula">Positive: FEV1 or FVC rises by ≥ 12% and ≥ 200 ml</p>
      <p>A clear response supports asthma. A lack of response supports COPD. Neither result proves the diagnosis alone.</p>`,
      figs: [{ f: 'spiro/image10.png', c: 'The reversibility test' }] },
    { h: 'When to test, and when not to', html: `
      <table><tr><th>Indications</th><th>Contraindications</th></tr>
      <tr><td>Cough, dyspnea, wheeze</td><td>Hemoptysis, untreated pneumothorax</td></tr>
      <tr><td>Following asthma, COPD or fibrosis</td><td>Recent infarction or pulmonary embolism</td></tr>
      <tr><td>Before surgery, occupational screening</td><td>Recent eye, chest or abdominal surgery</td></tr></table>` }
  ],
  numbers: [['Obstruction', 'FEV1/FVC < 0.7'], ['Normal FEV1', '80–120% predicted'], ['Exhalation', 'up to 6 s'], ['Curves', '≥ 3, max 8'], ['Reversibility', '≥ 12% and ≥ 200 ml'], ['Salbutamol', '400 µg, wait 15 min']],
  checks: [
    ['Slide 6', 'FEV1/FVC above 0.7 is labelled "restriction".', 'A ratio above 0.7 is also normal. Restriction needs a low FVC and should be confirmed by a low TLC. Slide 12 shows this correctly.'],
    ['Slide 7', 'Airways stay open in inspiration because intrathoracic pressure increases.', 'Intrathoracic pressure becomes more negative in inspiration, and this pulls the airways open.'],
    ['Slide 9', 'Curves should agree within 5% or 0.2 L.', 'The 2019 ATS/ERS standard uses 0.15 L between the two best values in adults. Learn the slide value for your exam.'],
    ['Slide 10', 'Reversibility is ≥ 12% and ≥ 200 ml.', 'This is the classic rule and still widely taught. The 2022 ERS/ATS update uses a change above 10% of the predicted value.']
  ],
  cards: [
    ['Define FEV1.', 'The volume blown out in the first second of a forced expiration.'],
    ['What does FEV1/FVC < 0.7 mean?', 'Airway obstruction.'],
    ['Low FVC with a normal ratio suggests?', 'Restriction. Confirm with a low TLC.'],
    ['Describe the obstructive loop.', 'Low peak with a scooped expiratory curve.'],
    ['Describe the restrictive loop.', 'Normal shape but small and narrow.'],
    ['What gives a loop flattened on both sides?', 'Fixed upper airway obstruction, such as tracheal stenosis.'],
    ['Classic criterion for positive reversibility?', 'FEV1 or FVC up by at least 12% and 200 ml.'],
    ['How does a pneumotachograph work?', 'It measures a pressure drop proportional to flow and integrates flow to get volume.'],
    ['Three contraindications to spirometry?', 'Untreated pneumothorax, recent infarction, recent eye or chest surgery.']
  ],
  quiz: [
    { q: 'FEV1 1.5 L, FVC 3.0 L. Which pattern?', o: ['Obstructive', 'Restrictive', 'Normal', 'Cannot calculate'], e: '1.5 / 3.0 = 0.5, below 0.7.' },
    { q: 'FEV1/FVC 0.85 and FVC 55% of predicted. What is the best next test?', o: ['Measure TLC', 'Reversibility test', 'No further test', 'Electrocardiogram'], e: 'The pattern suggests restriction, which TLC confirms.' },
    { q: 'After salbutamol, FEV1 rises from 1.00 L to 1.15 L. By the classic rule this is:', o: ['Negative: 15% but only 150 ml', 'Positive: above 12%', 'Positive: above 100 ml', 'Invalid'], e: 'Both conditions are required: 12% and 200 ml.' },
    { q: 'A flow–volume loop is flat in both inspiration and expiration. Think of:', o: ['Tracheal stenosis', 'Asthma', 'Pulmonary fibrosis', 'Emphysema'], e: 'A fixed narrowing limits flow in both directions.' },
    { q: 'Why does fibrosis often give a normal or high FEV1/FVC?', o: ['FVC falls at least as much as FEV1', 'The airways are blocked', 'Residual volume rises', 'FEV1 rises above normal'], e: 'Both fall together, and strong recoil empties the small lungs quickly.' },
    { q: 'Which patient should not perform spirometry today?', o: ['Untreated pneumothorax', 'Stable COPD', 'Chronic cough', 'Pre-operative assessment'], e: 'High pressures could worsen the pneumothorax.' },
    { q: 'Minimum number of acceptable curves?', o: ['3', '1', '5', '8'], e: 'At least 3, with at most 8 attempts.' }
  ]
},
{
  id: 'function', system: 'lungs', title: 'Lung function tests',
  deck: 'Pulmonary_Function_Exploration_2026',
  goal: 'Choose the right test, then combine FEV1/FVC, TLC and DLCO into a diagnosis.',
  sections: [
    { h: 'Compliance and elasticity', html: `
      <p class="formula">Compliance = ΔV / ΔP &nbsp;&nbsp;|&nbsp;&nbsp; Elastance = ΔP / ΔV</p>
      <table><tr><th></th><th>High compliance</th><th>Low compliance</th></tr>
      <tr><td>Lung feels</td><td>Floppy</td><td>Stiff</td></tr>
      <tr><td>Problem</td><td>Emptying</td><td>Filling</td></tr>
      <tr><td>Disease</td><td>Emphysema</td><td>Fibrosis, respiratory distress syndrome</td></tr></table>
      <p>Surfactant raises compliance and lowers the work of breathing.</p>`,
      figs: [{ f: 'pft/image4.png', c: 'Pressure–volume curves in disease' }] },
    { h: 'Airway resistance', html: `
      <p class="formula">Raw = ΔP / flow &nbsp; (normal 0.6–2.4 cmH₂O/L/s)</p>
      <p>Resistance is highest in the larger, medium-sized bronchi. It is lowest in the small airways because millions of them work in parallel.</p>
      <ul><li><b>Constrict:</b> vagus, acetylcholine, irritants.</li><li><b>Dilate:</b> sympathetic β2 stimulation, atropine.</li></ul>`,
      figs: [{ f: 'pft/image5.png', c: 'Airway resistance' }] },
    { h: 'Body plethysmography', html: `
      <p>The reference method for TLC, RV and airway resistance. It relies on Boyle's law.</p>
      <ol><li>The patient sits in a sealed cabin and breathes quietly.</li><li>A shutter closes at the end of expiration (FRC).</li><li>The patient tries to breathe in. The chest expands, lung gas decompresses and cabin pressure rises.</li><li>These pressure changes give the gas volume in the chest, including <b>trapped air</b>.</li></ol>`,
      figs: [{ f: 'pft/image9.png', c: 'Principle of plethysmography' }] },
    { h: 'Reading lung volumes', html: `
      <ul><li><b>Obstructive:</b> air trapping, so RV and FRC rise, and TLC may rise.</li><li><b>Restrictive:</b> everything shrinks. TLC below 80% of predicted.</li></ul>
      <table><tr><th>% predicted</th><th>Normal</th><th>Mild</th><th>Moderate</th><th>Severe</th></tr>
      <tr><td>TLC, restrictive</td><td>80–120</td><td>80–70</td><td>70–60</td><td>&lt; 60</td></tr>
      <tr><td>TLC, obstructive</td><td>80–120</td><td>120–130</td><td>130–150</td><td>&gt; 150</td></tr>
      <tr><td>RV, obstructive</td><td>65–135</td><td>135–150</td><td>150–250</td><td>&gt; 250</td></tr>
      <tr><td>FRC, obstructive</td><td>65–135</td><td>135–150</td><td>150–200</td><td>&gt; 200</td></tr></table>`,
      figs: [{ f: 'pft/image13.png', c: 'Volumes in normal, obstructive and restrictive lungs' }] },
    { h: 'Uneven ventilation', html: `
      <p class="formula">Time constant τ = resistance × compliance</p>
      <p>Units with a high τ fill and empty slowly. Air can then swing from slow units to fast units without leaving the lung: the <b>pendelluft effect</b>. It becomes worse at high breathing rates, so exercise tolerance falls.</p>
      <p>Gravity also matters. Upright, alveoli at the base are less stretched at rest, so they are more compliant and receive <b>more of each breath</b>.</p>`,
      figs: [{ f: 'pft/image19.png', c: 'Time constants and pendelluft' }] },
    { h: 'DLCO: testing the membrane', html: `
      <p>The patient inhales a trace of carbon monoxide and holds the breath for 10 seconds. The CO that disappears shows how well gas crosses into blood.</p>
      <p class="formula">DLCO = VA × KCO</p>
      <table><tr><th>Low DLCO</th><th>High DLCO</th></tr><tr><td>Emphysema (less surface)</td><td>Exercise, lying down</td></tr><tr><td>Interstitial disease (thicker membrane)</td><td>Pulmonary hemorrhage</td></tr><tr><td>Pulmonary hypertension</td><td>Polycythemia</td></tr><tr><td>Anemia (less hemoglobin)</td><td>Asthma, sometimes</td></tr></table>
      <p><b>Severity:</b> normal above 75%, mild 60–74%, moderate 40–59%, severe below 40% of predicted.</p>`,
      figs: [{ f: 'pft/image27.png', c: 'What changes DLCO' }] },
    { h: 'Putting the tests together', html: `
      <table><tr><th>FEV1/FVC</th><th>TLC</th><th>DLCO</th><th>Think of</th></tr>
      <tr><td>Low</td><td>Normal or high</td><td>Low</td><td>Emphysema</td></tr>
      <tr><td>Low</td><td>Normal or high</td><td>Normal</td><td>Asthma, chronic bronchitis</td></tr>
      <tr><td>Low</td><td>Low</td><td>Any</td><td>Mixed disorder</td></tr>
      <tr><td>Normal</td><td>Low</td><td>Low</td><td>Interstitial lung disease</td></tr>
      <tr><td>Normal</td><td>Low</td><td>Normal</td><td>Chest wall, neuromuscular disease, obesity</td></tr></table>`,
      figs: [{ f: 'pft/image28.png', c: 'Diagnostic algorithm' }] }
  ],
  numbers: [['Normal TLC', '80–120%'], ['Normal RV, FRC', '65–135%'], ['RV/TLC, young adult', '20–35%'], ['Raw', '0.6–2.4 cmH₂O/L/s'], ['DLCO breath hold', '10 s'], ['Normal DLCO', '> 75%']],
  checks: [
    ['Slide 19', 'Pleural pressure is said to be higher at the apex and lower at the base.', 'Upright, it is more negative (lower) at the apex. The Mechanics lecture, slide 11, states this correctly.'],
    ['Slide 20', 'Membrane thickness is given as 0.2–0.4 µm, but the Gas exchange lecture says 0.5–1 µm.', 'Textbooks quote an average near 0.6 µm, with the thinnest points near 0.2 µm. Learn the value from the lecture being examined.'],
    ['Slide 7', 'The abbreviation "CPT" appears without explanation.', 'It is the Romanian abbreviation for total lung capacity (TLC).'],
    ['Slide 27', 'The bullet points on the blood gas slide are garbled and unreadable.', 'Pulse oximetry screens SaO₂ without a needle. Arterial blood gas, usually from the radial artery, measures PaO₂, PaCO₂ and pH. Ask your lecturer for the intended text.']
  ],
  cards: [
    ['Compliance formula?', 'ΔV / ΔP.'],
    ['Compliance in emphysema and fibrosis?', 'High in emphysema, low in fibrosis.'],
    ['Why do small airways contribute little resistance?', 'There are millions in parallel, so total cross-section is huge.'],
    ['Which law is plethysmography based on?', 'Boyle–Mariotte: P × V is constant.'],
    ['What can plethysmography measure that spirometry cannot?', 'RV, FRC, TLC and trapped air; also airway resistance.'],
    ['RV and TLC in obstruction?', 'RV rises from air trapping. TLC is normal or high.'],
    ['What is pendelluft?', 'Air moving between lung units with different time constants without leaving the lung.'],
    ['What does DLCO measure?', 'How well gas crosses from alveoli to hemoglobin.'],
    ['Obstruction with low DLCO?', 'Emphysema.'],
    ['Restriction with normal DLCO?', 'Chest wall or neuromuscular disease, or obesity.']
  ],
  quiz: [
    { q: 'FEV1/FVC 0.55, TLC 125%, DLCO 45%. Most likely diagnosis?', o: ['Emphysema', 'Asthma', 'Pulmonary fibrosis', 'Obesity'], e: 'Obstruction, hyperinflation and lost exchange surface point to emphysema.' },
    { q: 'FEV1/FVC 0.82, TLC 62%, DLCO 40%. Most likely diagnosis?', o: ['Interstitial lung disease', 'Neuromuscular weakness', 'Chronic bronchitis', 'Normal'], e: 'Restriction with a damaged membrane.' },
    { q: 'Which test shows trapped air?', o: ['Body plethysmography', 'Spirometry', 'Pulse oximetry', 'Peak flow meter'], e: 'It measures all gas in the chest, including air that cannot be exhaled.' },
    { q: 'A lung needs a much higher pressure to reach the same volume. Its compliance is:', o: ['Low', 'High', 'Normal', 'Zero'], e: 'Compliance = ΔV / ΔP. A larger ΔP for the same ΔV means low compliance.' },
    { q: 'Which condition can raise DLCO?', o: ['Polycythemia', 'Anemia', 'Emphysema', 'Pulmonary hypertension'], e: 'More hemoglobin takes up more carbon monoxide.' },
    { q: 'An RV of 180% of predicted is:', o: ['Moderately increased', 'Normal', 'Mildly increased', 'Severely increased'], e: 'In the lecture table, 150–250% is moderate.' },
    { q: 'In an upright person, which region receives more of a normal breath?', o: ['The base', 'The apex', 'Both equally', 'The middle only'], e: 'Alveoli at the base are less stretched and more compliant.' },
    { q: 'Vagal stimulation of the bronchi causes:', o: ['Constriction and higher resistance', 'Dilation and lower resistance', 'Higher compliance', 'No change'], e: 'Acetylcholine contracts bronchial smooth muscle. Atropine blocks this.' }
  ]
},
{
  id: 'sleep', system: 'lungs', title: 'Breathing disorders in sleep',
  deck: 'respiratory sleep disturbances  –C4',
  goal: 'Recognize obstructive and central apnea, grade severity, and link apnea to the heart.',
  sections: [
    { h: 'Definitions', html: `
      <table><tr><th>Event</th><th>Meaning</th></tr>
      <tr><td><b>Apnea</b></td><td>No airflow for at least 10 seconds</td></tr>
      <tr><td><b>Hypopnea</b></td><td>Reduced airflow for at least 10 seconds, with desaturation or arousal</td></tr>
      <tr><td><b>RERA</b></td><td>Breathing effort that causes an arousal without meeting the criteria above</td></tr></table>
      <p>The difference between types is <b>effort</b>:</p>
      <ul><li><b>Obstructive:</b> no airflow, but the chest keeps trying.</li><li><b>Central:</b> no airflow and no effort.</li><li><b>Mixed:</b> starts central, ends obstructive.</li></ul>`,
      figs: [{ f: 'sleep/image23.png', c: 'Airflow and effort in central and obstructive apnea' }] },
    { h: 'The obstructive cycle', html: `
      <ol><li>Sleep reduces pharyngeal muscle tone.</li><li>The tongue and soft palate fall back and the airway closes.</li><li>O₂ falls, CO₂ rises and effort increases.</li><li>A <b>microarousal</b> restores muscle tone and the airway opens.</li><li>Hyperventilation corrects the gases, sleep returns, and the cycle restarts.</li></ol>
      <p class="key">The patient may not remember waking, but sleep is fragmented and deep sleep is lost.</p>`,
      figs: [{ f: 'sleep/image14.jpeg', c: 'Pathophysiological cycle of obstructive apnea' }, { f: 'sleep/image9.png', c: 'Closed upper airway in apnea' }] },
    { h: 'Who is at risk', html: `
      <ul><li><b>Obesity:</b> the most frequent factor, with 10–14 times the risk.</li><li><b>Neck circumference:</b> above 43 cm in men, 37 cm in women.</li><li>Male sex and increasing age.</li><li>Small or receding jaw, large tongue.</li><li>Hypothyroidism, sedatives, sleeping on the back.</li></ul>` },
    { h: 'Why it damages the body', html: `
      <table><tr><th>Mechanism</th><th>Consequence</th></tr>
      <tr><td>Vagal tone at the start of apnea</td><td>Bradycardia, rhythm disorders</td></tr>
      <tr><td>Sympathetic surge at the end</td><td>Tachycardia, hypertension, cardiac ischemia</td></tr>
      <tr><td>Repeated hypoxia</td><td>Polycythemia, pulmonary hypertension, cor pulmonale</td></tr>
      <tr><td>Metabolic effects</td><td>Insulin resistance, diabetes, dyslipidemia</td></tr>
      <tr><td>Sleep fragmentation</td><td>Sleepiness, poor memory, road accidents</td></tr></table>`,
      figs: [{ f: 'sleep/image15.jpeg', c: 'From apnea to arrhythmia' }] },
    { h: 'Symptoms', html: `
      <p><b>Night:</b> snoring, witnessed apneas, waking short of breath, nocturia. <b>Day:</b> sleepiness, morning headache, poor concentration, low mood.</p>
      <p>Remember the <b>4 S</b>: <b>S</b>noring, <b>S</b>leepy, <b>S</b>top breathing, <b>S</b>econdary complications.</p>
      <p>The <b>Epworth scale</b> scores 8 situations from 0 to 3 (maximum 24). Above 10 is usually considered excessive sleepiness.</p>`,
      figs: [{ f: 'sleep/image22.png', c: 'Epworth sleepiness scale' }] },
    { h: 'Diagnosis and severity', html: `
      <table><tr><th></th><th>Polygraphy</th><th>Polysomnography</th></tr>
      <tr><td>Where</td><td>Home</td><td>Sleep laboratory</td></tr>
      <tr><td>Records</td><td>Airflow, effort, SpO₂, pulse, position, snoring</td><td>All of these plus EEG, EOG and EMG</td></tr>
      <tr><td>Best for</td><td>Clear-cut cases and follow-up</td><td>Complex cases and other sleep disorders</td></tr></table>
      <p>The <b>apnea–hypopnea index (AHI)</b> is the number of events per hour of sleep:</p>
      <table><tr><th>Normal</th><th>Mild</th><th>Moderate</th><th>Severe</th></tr><tr><td>&lt; 5</td><td>5–15</td><td>15–30</td><td>&gt; 30</td></tr></table>` },
    { h: 'Treatment of obstructive apnea', html: `
      <p><b>CPAP</b> is the main treatment for moderate to severe disease. Air pressure holds the airway open. Others: weight loss, side sleeping, oral devices and, in selected patients, surgery.</p>
      <p>Example from the lecture, a man with a BMI near 41:</p>
      <table><tr><th></th><th>Before</th><th>CPAP at 12 cmH₂O</th></tr><tr><td>AHI</td><td>82.9/h</td><td>4.7/h</td></tr><tr><td>Deep sleep (N3)</td><td>1.4%</td><td>22.4%</td></tr><tr><td>REM sleep</td><td>7.4%</td><td>26.6%</td></tr><tr><td>Mean SaO₂ (NREM)</td><td>82%</td><td>96%</td></tr></table>` },
    { h: 'Central apnea', html: `
      <p>The airway is open, but the brain sends no signal. There are two mechanisms:</p>
      <ul><li><b>Unstable control.</b> In heart failure, slow circulation delays the CO₂ signal. Breathing overshoots, CO₂ falls below the <b>apnea threshold</b>, and breathing stops. This gives <b>Cheyne–Stokes respiration</b>, mostly in light NREM sleep.</li><li><b>Depressed centres.</b> Opioids act on µ receptors in the medulla.</li></ul>
      <p><b>Treatment:</b> treat the heart failure first. Options then include oxygen, acetazolamide and positive pressure in selected patients.</p>` }
  ],
  numbers: [['Apnea', '≥ 10 s'], ['Normal AHI', '< 5/h'], ['Severe AHI', '> 30/h'], ['Neck, men / women', '> 43 / 37 cm'], ['Epworth maximum', '24'], ['Obesity', '10–14× risk']],
  checks: [
    ['Slide 11', 'Hypopnea: airflow down by more than 49%, or SaO₂ down by more than 4%.', 'Current AASM rule: airflow down by at least 30% for at least 10 s, with a 3% desaturation or an arousal. Learn the slide value if it is examined.'],
    ['Slide 37', 'Normal is written as "= 5" events per hour.', 'Normal is fewer than 5 per hour.'],
    ['Slide 87', 'Positive pressure therapy is listed generally for Cheyne–Stokes breathing.', 'One form, adaptive servo-ventilation, increased cardiovascular mortality in patients with reduced ejection fraction (SERVE-HF, 2015), so it is avoided in that group.']
  ],
  cards: [
    ['How do you separate obstructive from central apnea?', 'Effort. Present in obstructive, absent in central.'],
    ['Define apnea.', 'No airflow for at least 10 seconds.'],
    ['What ends an obstructive apnea?', 'A microarousal that restores pharyngeal muscle tone.'],
    ['Grade AHI values.', 'Normal < 5, mild 5–15, moderate 15–30, severe > 30 per hour.'],
    ['Most frequent risk factor for OSA?', 'Obesity.'],
    ['Neck circumference cut-offs?', 'Above 43 cm in men and 37 cm in women.'],
    ['How does CPAP work?', 'Air pressure splints the upper airway open.'],
    ['Why does heart failure cause central apnea?', 'Circulation delay makes ventilation overshoot and CO₂ falls below the apnea threshold.'],
    ['What does polysomnography add to polygraphy?', 'EEG, EOG and EMG, so sleep stages can be scored.'],
    ['How does OSA raise blood pressure?', 'Repeated sympathetic surges triggered by hypoxia and arousal.'],
    ['The 4 S of sleep apnea?', 'Snoring, Sleepy, Stop breathing, Secondary complications.']
  ],
  quiz: [
    { q: 'The recording shows no airflow for 15 s while chest and abdomen keep moving. This is:', o: ['Obstructive apnea', 'Central apnea', 'Hypopnea', 'Normal breathing'], e: 'Effort without airflow means the airway is blocked.' },
    { q: 'A patient has 90 apneas and 60 hypopneas in 5 hours of sleep. Severity?', o: ['Moderate to severe boundary (AHI 30)', 'Mild (AHI 12)', 'Severe (AHI 150)', 'Normal'], e: '150 events / 5 h = 30 per hour, at the boundary between moderate and severe.' },
    { q: 'Which disease is classically linked to Cheyne–Stokes respiration?', o: ['Heart failure', 'Asthma', 'Hypothyroidism', 'Anemia'], e: 'Slow circulation delays chemoreceptor feedback.' },
    { q: 'Why are patients with OSA sleepy in the day?', o: ['Repeated arousals fragment sleep', 'They sleep too deeply', 'Their CO₂ stays low all day', 'Their metabolism is slow'], e: 'Each apnea ends with an arousal, so deep and REM sleep are lost.' },
    { q: 'Which signal is found in polysomnography but not in standard polygraphy?', o: ['EEG', 'SpO₂', 'Airflow', 'Body position'], e: 'EEG is needed to stage sleep.' },
    { q: 'First-line treatment for symptomatic severe OSA?', o: ['CPAP', 'Opioids', 'Acetazolamide', 'Heart transplant'], e: 'CPAP keeps the airway open. Opioids would make breathing worse.' },
    { q: 'At the end of an obstructive apnea, heart rate usually:', o: ['Rises from a sympathetic surge', 'Falls from vagal tone', 'Stops', 'Does not change'], e: 'Vagal bradycardia is typical early, and sympathetic tachycardia follows at the end.' },
    { q: 'Opioids cause central apnea by acting on:', o: ['µ receptors in the medulla', 'β1 receptors in the heart', 'M2 receptors in the SA node', 'Stretch receptors in the lung'], e: 'They depress the respiratory centres.' }
  ]
}
);
