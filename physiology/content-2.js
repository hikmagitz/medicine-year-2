// Lessons added in December. Same format as content.js: in a quiz, the first option is the correct one.
window.LESSONS.push(
 {
  "id": "ecg",
  "system": "heart",
  "title": "Reading an ECG: blocks, hypertrophy, infarction",
  "deck": "EKG 3",
  "new": true,
  "goal": "Read a tracing in a fixed order and name the common blocks, enlarged chambers and infarct sites.",
  "sections": [
   {
    "h": "A fixed reading order",
    "html": "<ol><li><b>Rhythm</b>: is there a P wave before every QRS?</li><li><b>Rate</b>: regular or not?</li><li><b>PR interval</b>: 0.12–0.20 s.</li><li><b>QRS</b>: narrow (under 0.12 s) or wide? Axis?</li><li><b>Voltage</b>: hypertrophy?</li><li><b>ST, T and Q</b>: ischemia, lesion, necrosis?</li></ol><p class=\"key\">Always look at the P wave first. Most rhythm questions are answered there.</p>"
   },
   {
    "h": "Blocks above the ventricles",
    "html": "<table><thead><tr><th>Block</th><th>What you see</th></tr></thead><tbody><tr><td>Sinoatrial block</td><td>A whole P–QRS–T is missing</td></tr><tr><td>Interatrial block</td><td>P wave with two humps, longer than 0.12 s</td></tr><tr><td>First-degree AV</td><td>Every P conducts, PR longer than 0.20 s</td></tr><tr><td>Mobitz I (Wenckebach)</td><td>PR grows until one P is blocked</td></tr><tr><td>Mobitz II</td><td>PR constant, then a P is suddenly blocked</td></tr><tr><td>Third degree (complete)</td><td>P waves and QRS have no relation; ventricles at 30–40/min</td></tr></tbody></table><p>When a complete block starts, the heart may pause before an escape rhythm appears. The patient faints: this is an <b>Adams–Stokes attack</b>.</p><p>First-degree block can be normal in trained people with high vagal tone. Ischemia, fibrosis (Lenègre disease), infections such as Lyme disease, surgery, digitalis, beta blockers and calcium blockers cause the higher degrees.</p>",
    "widget": "rhythm",
    "figs": [
     {
      "f": "ekg/image14.png",
      "c": "Second-degree AV blocks: Mobitz I, Mobitz II and 2:1"
     }
    ]
   },
   {
    "h": "Enlarged atria",
    "html": "<table><thead><tr><th></th><th>Right atrium</th><th>Left atrium</th></tr></thead><tbody><tr><td>P wave</td><td>Tall and sharp, over 2.5 mm</td><td>Wide and bifid</td></tr><tr><td>Name</td><td>P pulmonale</td><td>P mitrale</td></tr><tr><td>Typical cause</td><td>Lung disease, pulmonary hypertension</td><td>Mitral stenosis</td></tr></tbody></table><p>Best leads: II, aVF and V1.</p>"
   },
   {
    "h": "Thick ventricles",
    "html": "<p><b>Sokolov–Lyon index:</b></p><ul><li>Left: S in V1 + R in V5 or V6 <b>over 35 mm</b>.</li><li>Right: R in V1 + S in V5 or V6 <b>over 10.5 mm</b>.</li></ul><p>The ECG is not specific here; ultrasound confirms. Causes on the left: hypertension, aortic stenosis or regurgitation, coarctation. On the right: pulmonary stenosis or hypertension, embolism, tetralogy of Fallot.</p>",
    "figs": [
     {
      "f": "ekg/image22.png",
      "c": "QRS in left and right ventricular hypertrophy"
     }
    ]
   },
   {
    "h": "Bundle branch blocks",
    "html": "<table><thead><tr><th></th><th>Right</th><th>Left</th></tr></thead><tbody><tr><td>QRS</td><td>0.12 s or more</td><td>0.12 s or more</td></tr><tr><td>V1</td><td>M shape (rSR′)</td><td>Wide and negative</td></tr><tr><td>V6</td><td>Wide S</td><td>Wide, notched R</td></tr><tr><td>Secondary T inversion</td><td>V1–V2</td><td>V5–V6</td></tr></tbody></table><p><b>Hemiblocks</b> change the axis: left anterior about −45° to −90°, left posterior beyond +90° to the right.</p>"
   },
   {
    "h": "Ischemia, lesion, necrosis",
    "html": "<table><thead><tr><th>Level</th><th>Sign</th></tr></thead><tbody><tr><td>Ischemia</td><td>T wave: tall and symmetrical, or inverted</td></tr><tr><td>Lesion</td><td>ST: raised in STEMI, lowered or normal in NSTEMI</td></tr><tr><td>Necrosis</td><td>Q wave: over ¼ of R and over 0.04 s</td></tr></tbody></table><table><thead><tr><th>Stage</th><th>Time</th><th>Tracing</th></tr></thead><tbody><tr><td>Hyperacute</td><td>0–6 h</td><td>Tall T, ST rising</td></tr><tr><td>Acute</td><td>6 h–2 weeks</td><td>Q appears, ST falls, T inverts</td></tr><tr><td>Subacute</td><td>2 weeks–2 months</td><td>Q and negative T</td></tr><tr><td>Chronic</td><td>Over 2 months</td><td>Q scar remains in about 80%</td></tr></tbody></table>",
    "figs": [
     {
      "f": "ekg/image34.png",
      "c": "How the tracing changes after an infarct"
     }
    ]
   },
   {
    "h": "Where is the infarct?",
    "html": "<p>Two neighbouring leads with ST elevation locate the area. Posterior infarcts show a mirror image (ST depression) in V1–V4; confirm with V7–V9.</p>",
    "widget": "leads"
   }
  ],
  "numbers": [
   [
    "PR interval",
    "0.12–0.20 s"
   ],
   [
    "Wide QRS",
    "0.12 s or more"
   ],
   [
    "Sokolov–Lyon, left",
    "over 35 mm"
   ],
   [
    "Sokolov–Lyon, right",
    "over 10.5 mm"
   ],
   [
    "Complete block, ventricular rate",
    "30–40/min"
   ]
  ],
  "cards": [
   [
    "What is the PR interval in first-degree AV block?",
    "Longer than 0.20 s, and every P wave conducts."
   ],
   [
    "How do Mobitz I and II differ?",
    "In Mobitz I the PR grows before the dropped beat; in Mobitz II it stays constant."
   ],
   [
    "What marks complete AV block?",
    "P waves and QRS complexes are independent of each other."
   ],
   [
    "What does P pulmonale look like, and what does it mean?",
    "A tall sharp P over 2.5 mm: right atrial enlargement."
   ],
   [
    "What does P mitrale look like, and what does it mean?",
    "A wide bifid P: left atrial enlargement."
   ],
   [
    "Which leads show an inferior infarct?",
    "II, III and aVF."
   ],
   [
    "Which wave shows necrosis?",
    "A pathological Q wave."
   ],
   [
    "Give the Sokolov–Lyon rule for the left ventricle.",
    "S in V1 plus R in V5 or V6 over 35 mm."
   ]
  ],
  "quiz": [
   {
    "q": "The PR interval lengthens beat by beat until one P wave is blocked. This is:",
    "o": [
     "Mobitz I",
     "Mobitz II",
     "First-degree block",
     "Complete block"
    ],
    "e": "This is the Wenckebach period."
   },
   {
    "q": "ST elevation in II, III and aVF means:",
    "o": [
     "Inferior infarct",
     "Anterior infarct",
     "Lateral infarct",
     "Pericarditis only"
    ],
    "e": "The inferior wall is usually supplied by the right coronary artery."
   },
   {
    "q": "An M-shaped QRS in V1 of 0.14 s suggests:",
    "o": [
     "Right bundle branch block",
     "Left bundle branch block",
     "First-degree AV block",
     "Left atrial enlargement"
    ],
    "e": "The right ventricle is activated late, which gives the second R."
   },
   {
    "q": "Which finding suggests left atrial enlargement?",
    "o": [
     "Wide bifid P wave",
     "Tall pointed P wave",
     "Absent P wave",
     "Short PR interval"
    ],
    "e": "The left atrium finishes late."
   },
   {
    "q": "A patient in new complete AV block suddenly faints. The cause is:",
    "o": [
     "A pause before the escape rhythm starts",
     "A blood clot in the brain",
     "A rise in arterial pressure",
     "Hyperventilation"
    ],
    "e": "No ventricular beat means no blood flow to the brain."
   },
   {
    "q": "Which sign means a lesion rather than ischemia or necrosis?",
    "o": [
     "ST elevation",
     "Deep Q wave",
     "Symmetrical T inversion",
     "Wide P wave"
    ],
    "e": "T shows ischemia, ST lesion and Q necrosis."
   }
  ],
  "checks": [
   [
    "Right atrial P wave",
    "calls the P wave “wide, more than 2.5 mm”.",
    "the 2.5 mm limit is a height. A wide P belongs to the left atrium."
   ],
   [
    "Left posterior hemiblock",
    "gives an axis of 120–160°.",
    "most books give any right axis beyond +90°, after excluding other causes."
   ]
  ]
 },
 {
  "id": "flow",
  "system": "circulation",
  "title": "Blood flow and resistance",
  "deck": "Hemodynamics",
  "new": true,
  "goal": "Predict how flow changes when pressure, radius, length or viscosity changes.",
  "sections": [
   {
    "h": "One law for everything",
    "html": "<p><b>Darcy's law</b> copies Ohm's law: flow = pressure difference ÷ resistance. For the whole body:</p><p class=\"key\">Arterial pressure = cardiac output × total peripheral resistance.</p><p>Cardiac output = heart rate × stroke volume = 70 × 70 ≈ <b>5 L/min</b>.</p>"
   },
   {
    "h": "Radius wins",
    "html": "<p><b>Poiseuille's law:</b> resistance = 8 × viscosity × length ÷ (π × radius⁴).</p><ul><li>Double the radius and flow rises <b>16 times</b>.</li><li>Vasoconstriction (more sympathetic tone) raises resistance; vasodilation lowers it.</li><li>Body weight gain adds vessel length, so resistance rises a little.</li></ul><p>The law assumes a straight rigid tube, steady laminar flow and constant viscosity. Real vessels only come close.</p>",
    "widget": "poiseuille"
   },
   {
    "h": "Viscosity",
    "html": "<p>Blood is about 3 centipoise. It rises with a higher <b>hematocrit</b>, rigid or round red cells, more plasma proteins, cold and slow flow. It falls in very small vessels, where red cells line up in single file.</p>"
   },
   {
    "h": "Four properties of the wall",
    "html": "<table><thead><tr><th>Property</th><th>Meaning</th><th>Who has most</th></tr></thead><tbody><tr><td>Distensibility</td><td>Volume gain per pressure, relative to starting volume</td><td>Veins, 8 times arteries</td></tr><tr><td>Compliance</td><td>Volume gain per pressure</td><td>Veins, 24 times arteries</td></tr><tr><td>Elasticity</td><td>Recoil, the opposite of compliance</td><td>Arteries</td></tr><tr><td>Contractility</td><td>Smooth muscle changes the radius</td><td>Arterioles</td></tr></tbody></table><p>Veins hold 3 times more blood and are 8 times more distensible, so 3 × 8 = <b>24 times</b> more compliant. They are the reservoir; arteries keep the pressure. Ageing and atherosclerosis stiffen arteries and lower compliance.</p>",
    "figs": [
     {
      "f": "hemo/image3.png",
      "c": "Wall of an artery, a capillary and a vein"
     }
    ]
   },
   {
    "h": "Where the blood is, and how fast",
    "html": "<table><thead><tr><th>Place</th><th>Share of blood</th></tr></thead><tbody><tr><td>Systemic veins</td><td>64%</td></tr><tr><td>Systemic arteries</td><td>13%</td></tr><tr><td>Arterioles and capillaries</td><td>7%</td></tr><tr><td>Heart</td><td>7%</td></tr><tr><td>Pulmonary vessels</td><td>9%</td></tr></tbody></table><p><b>Velocity = flow ÷ cross-sectional area.</b> Capillaries together have the largest area, so blood slows from 33 cm/s in the aorta to about 0.3 mm/s. It stays there 1–3 seconds, enough for exchange.</p>",
    "draw": [
     "pressures"
    ]
   },
   {
    "h": "Laminar or turbulent",
    "html": "<p>Laminar flow is layered, silent and fastest in the centre. Turbulent flow makes eddies and <b>murmurs</b>.</p><p><b>Reynolds number</b> = density × velocity × diameter ÷ viscosity. Turbulence is favoured by high speed, a wide vessel, a sudden change of diameter and low viscosity (anemia).</p><p>Atherosclerosis prefers branches and curves, where the <b>shear stress</b> on the wall is disturbed.</p>",
    "figs": [
     {
      "f": "hemo/image15.png",
      "c": "Laminar flow has a parabolic speed profile"
     },
     {
      "f": "hemo/image16.png",
      "c": "Turbulent flow: more pressure brings less extra flow"
     }
    ]
   },
   {
    "h": "Laplace's law",
    "html": "<p>Wall tension = pressure × radius ÷ wall thickness. A wide thin vessel carries more tension at the same pressure. That is why an aneurysm tends to grow, and why a thin capillary with its tiny radius does not burst.</p>"
   },
   {
    "h": "Gravity",
    "html": "<p>Each centimetre below the heart adds <b>0.77 mmHg</b>, each centimetre above removes it. Lying down, the differences almost vanish.</p>"
   }
  ],
  "numbers": [
   [
    "Blood viscosity",
    "about 3 cP"
   ],
   [
    "Flow when radius doubles",
    "× 16"
   ],
   [
    "Velocity in aorta",
    "33 cm/s"
   ],
   [
    "Velocity in capillaries",
    "0.3 mm/s"
   ],
   [
    "Blood in systemic veins",
    "64%"
   ],
   [
    "Gravity effect",
    "0.77 mmHg per cm"
   ]
  ],
  "cards": [
   [
    "State Darcy's law for the circulation.",
    "Flow = pressure difference ÷ resistance."
   ],
   [
    "The radius halves. What happens to flow?",
    "It falls to one sixteenth."
   ],
   [
    "Why is blood slow in capillaries?",
    "Their total cross-sectional area is the largest."
   ],
   [
    "How much more compliant are veins than arteries?",
    "24 times."
   ],
   [
    "Which conditions favour turbulence?",
    "High velocity, large diameter, low viscosity, sudden change of diameter."
   ],
   [
    "State Laplace's law for a vessel.",
    "Wall tension = pressure × radius ÷ wall thickness."
   ],
   [
    "Where is most of the blood at rest?",
    "In the systemic veins, about 64%."
   ]
  ],
  "quiz": [
   {
    "q": "Which change raises flow the most?",
    "o": [
     "Doubling the radius",
     "Doubling the pressure difference",
     "Halving the length",
     "Halving the viscosity"
    ],
    "e": "Radius acts to the fourth power; the others only double the flow."
   },
   {
    "q": "A patient with severe anemia has a systolic murmur. Why?",
    "o": [
     "Low viscosity and fast flow favour turbulence",
     "High viscosity slows the blood",
     "Vessels become longer",
     "The Reynolds number falls"
    ],
    "e": "Viscosity is below the line in the Reynolds formula."
   },
   {
    "q": "Total peripheral resistance doubles while cardiac output stays the same. Arterial pressure:",
    "o": [
     "Doubles",
     "Halves",
     "Does not change",
     "Rises 16 times"
    ],
    "e": "Pressure is cardiac output times resistance."
   },
   {
    "q": "Which vessels have the greatest compliance?",
    "o": [
     "Veins",
     "Aorta",
     "Arterioles",
     "Capillaries"
    ],
    "e": "They store blood with small pressure changes."
   },
   {
    "q": "Why do small vessels offer less viscosity to blood?",
    "o": [
     "Red cells travel in single file in plasma",
     "Blood is colder there",
     "Hematocrit rises",
     "Flow is turbulent"
    ],
    "e": "The plasma layer at the wall acts as a lubricant."
   },
   {
    "q": "A normal hematocrit rises from 45% to 60%. Resistance to flow:",
    "o": [
     "Rises",
     "Falls",
     "Stays the same",
     "Becomes zero"
    ],
    "e": "More cells mean more viscosity."
   }
  ],
  "checks": [
   [
    "Blood in the veins",
    "says about one third of the blood volume on one slide and 64% on another.",
    "about two thirds (60–70%)."
   ],
   [
    "Laplace's law",
    "writes P = w·r·T.",
    "wall stress = P·r ÷ w, which matches the slide's own sentence that pressure falls as radius grows."
   ],
   [
    "Reynolds number",
    "gives “normal value 1600 g/cm³”.",
    "the number has no unit. Flow is laminar below about 2000."
   ]
  ]
 },
 {
  "id": "pressure",
  "system": "circulation",
  "title": "Arterial pressure and its control",
  "deck": "Arterial blood pressure",
  "new": true,
  "goal": "Define the four pressures and explain how the body corrects them in seconds, hours and days.",
  "sections": [
   {
    "h": "Four terms",
    "html": "<table><thead><tr><th>Term</th><th>Meaning</th><th>Usual value</th></tr></thead><tbody><tr><td>Systolic</td><td>Maximum in systole</td><td>120 mmHg</td></tr><tr><td>Diastolic</td><td>Minimum in diastole</td><td>80 mmHg</td></tr><tr><td>Pulse pressure</td><td>Systolic − diastolic</td><td>40 mmHg</td></tr><tr><td>Mean arterial pressure</td><td>Diastolic + ⅓ of pulse pressure</td><td>93 mmHg</td></tr></tbody></table><p class=\"key\">Cardiac output mainly sets the systolic pressure. Peripheral resistance mainly sets the diastolic pressure.</p>",
    "figs": [
     {
      "f": "hemo/image20.png",
      "c": "Systolic, diastolic, mean and pulse pressure"
     }
    ]
   },
   {
    "h": "Normal variations",
    "html": "<p>Higher with age, obesity, emotion, meals and exercise (systolic +20 to 30 mmHg). Lower in deep sleep (by 15–20 mmHg), in the early morning, and by about 5 mmHg in women before menopause.</p>"
   },
   {
    "h": "Seconds: the baroreflex",
    "html": "<ul><li><b>Sensors:</b> carotid sinus (glossopharyngeal nerve, 50–200 mmHg) and aortic arch (vagus nerve, 100–200 mmHg). They answer best to <i>rapid changes</i>.</li><li><b>Centre:</b> nucleus of the solitary tract, which controls the vasomotor centre in the medulla.</li><li><b>Output:</b> sympathetic and vagal nerves.</li></ul><table><thead><tr><th></th><th>Pressure rises</th><th>Pressure falls</th></tr></thead><tbody><tr><td>Baroreceptors</td><td>Fire more</td><td>Fire less</td></tr><tr><td>Sympathetic</td><td>Falls</td><td>Rises</td></tr><tr><td>Vagus</td><td>Rises</td><td>Falls</td></tr><tr><td>Heart rate</td><td>Slower</td><td>Faster</td></tr><tr><td>Vessels</td><td>Dilate</td><td>Constrict</td></tr></tbody></table><p><b>Chemoreceptors</b> in the carotid and aortic bodies sense low O₂, high CO₂ and H⁺. When pressure is low they excite the vasoconstrictor centre, but their main job is breathing. Emotion (cortex), the hypothalamus and breathing also act on the centre.</p>",
    "draw": [
     "baro"
    ],
    "figs": [
     {
      "f": "art/image5.jpeg",
      "c": "Nerves between the baroreceptors, the medulla and the heart"
     }
    ]
   },
   {
    "h": "Hours and days: the kidney",
    "html": "<ul><li>High pressure → <b>pressure diuresis and natriuresis</b> → less blood volume.</li><li>Low pressure → <b>renin</b> → angiotensin I → angiotensin II.</li></ul><p><b>Angiotensin II</b> constricts arterioles, releases aldosterone (sodium and water kept) and releases ADH (water kept).</p>",
    "draw": [
     "raas"
    ]
   },
   {
    "h": "Hormones",
    "html": "<table><thead><tr><th>Raise pressure</th><th>Lower pressure</th></tr></thead><tbody><tr><td>Noradrenaline: mainly vessels, diastolic rises</td><td>ANP, BNP, CNP</td></tr><tr><td>Adrenaline: systolic rises, diastolic falls</td><td>Bradykinin, histamine</td></tr><tr><td>Thyroxine: systolic rises, diastolic falls</td><td>Prostaglandin E₂</td></tr><tr><td>Aldosterone, ADH, angiotensin II</td><td>VIP, acetylcholine</td></tr></tbody></table>"
   },
   {
    "h": "Local control",
    "html": "<p><b>Constrictors</b> from the endothelium: endothelins. <b>Dilators:</b> CO₂, lactate, H⁺, adenosine from working tissue, and <b>nitric oxide</b> from the endothelium (made from arginine). Too little nitric oxide favours hypertension.</p>"
   },
   {
    "h": "When it goes wrong",
    "html": "<table><thead><tr><th></th><th>Primary</th><th>Secondary</th></tr></thead><tbody><tr><td>Hypertension</td><td>95%, no known cause; age, salt, weight, smoking, family</td><td>5%: renal artery stenosis, pheochromocytoma, hyperaldosteronism, Cushing, coarctation, sleep apnea, pregnancy</td></tr><tr><td>Hypotension</td><td>No known cause</td><td>Infarction, pituitary or adrenal failure</td></tr></tbody></table><p><b>Orthostatic hypotension</b> is a sudden fall on standing.</p>"
   }
  ],
  "numbers": [
   [
    "Mean arterial pressure",
    "about 93 mmHg"
   ],
   [
    "Carotid baroreceptors",
    "50–200 mmHg"
   ],
   [
    "Aortic baroreceptors",
    "100–200 mmHg"
   ],
   [
    "Fall in deep sleep",
    "15–20 mmHg"
   ],
   [
    "Primary hypertension",
    "95%"
   ]
  ],
  "cards": [
   [
    "How do you calculate mean arterial pressure?",
    "Diastolic pressure plus one third of the pulse pressure."
   ],
   [
    "Which nerve carries signals from the carotid sinus?",
    "The glossopharyngeal nerve."
   ],
   [
    "Which nerve carries signals from the aortic arch?",
    "The vagus nerve."
   ],
   [
    "What does peripheral resistance mainly set?",
    "Diastolic pressure."
   ],
   [
    "Name three actions of angiotensin II.",
    "Vasoconstriction, aldosterone release, ADH release."
   ],
   [
    "What is pressure natriuresis?",
    "More sodium in the urine when arterial pressure rises."
   ],
   [
    "From what is nitric oxide made?",
    "Arginine."
   ]
  ],
  "quiz": [
   {
    "q": "Blood pressure is 150/90. The mean pressure is about:",
    "o": [
     "110 mmHg",
     "120 mmHg",
     "100 mmHg",
     "130 mmHg"
    ],
    "e": "90 + 60 ÷ 3 = 110."
   },
   {
    "q": "You stand up quickly. The first correction comes from:",
    "o": [
     "Baroreceptors",
     "Aldosterone",
     "Renin",
     "Pressure diuresis"
    ],
    "e": "Nerves act in seconds, hormones and kidneys much later."
   },
   {
    "q": "Pressing on the carotid sinus causes:",
    "o": [
     "Slower heart rate",
     "Faster heart rate",
     "Vasoconstriction",
     "Renin release"
    ],
    "e": "The receptors read the stretch as high pressure."
   },
   {
    "q": "Why does adrenaline lower diastolic pressure?",
    "o": [
     "It lowers total peripheral resistance",
     "It slows the heart",
     "It removes sodium",
     "It blocks renin"
    ],
    "e": "At usual levels beta-2 receptors dilate muscle vessels."
   },
   {
    "q": "Which mechanism controls pressure in the long term?",
    "o": [
     "The kidney and body fluid volume",
     "Baroreceptors",
     "Chemoreceptors",
     "The cerebral cortex"
    ],
    "e": "Baroreceptors adapt to a lasting change."
   },
   {
    "q": "Which substance is a vasodilator made by the endothelium?",
    "o": [
     "Nitric oxide",
     "Endothelin",
     "Angiotensin II",
     "Noradrenaline"
    ],
    "e": "Endothelin is the opposite."
   }
  ],
  "checks": [
   [
    "Angiotensin II in the kidney",
    "says it constricts afferent arterioles and reduces filtration.",
    "it mainly constricts the efferent arteriole, which protects filtration when pressure is low."
   ],
   [
    "Endothelins",
    "says they act through prostacyclin and thromboxane, both constrictors.",
    "prostacyclin is a vasodilator. Endothelin acts mainly on ET-A receptors that raise calcium."
   ],
   [
    "Source of BNP",
    "says the atrial muscle.",
    "mainly the ventricles, as the heart hormone lecture also says."
   ]
  ]
 },
 {
  "id": "venous",
  "system": "circulation",
  "title": "Venous pressure and venous return",
  "deck": "Venous blood pressure",
  "new": true,
  "goal": "Explain what brings blood back to the heart and read a Valsalva maneuver.",
  "sections": [
   {
    "h": "Central and peripheral",
    "html": "<p><b>Central venous pressure</b> is the pressure in the right atrium and great veins, normally about <b>0 mmHg</b>. It balances what the heart pumps out against what comes in.</p><table><thead><tr><th>Rises (to 20–30 mmHg)</th><th>Falls (below 0)</th></tr></thead><tbody><tr><td>Severe heart failure</td><td>Severe hemorrhage</td></tr><tr><td>Massive transfusion</td><td>Very strong heart pumping</td></tr></tbody></table><p>Lying down, small peripheral veins are only 4–6 mmHg above the right atrium, because large veins are compressed at the first rib, in the neck and in the abdomen.</p>"
   },
   {
    "h": "Veins are the reservoir",
    "html": "<p>Arteries hold about 700 mL at 100 mmHg; at 400 mL the pressure is zero. Veins hold 2000–3500 mL, and several hundred millilitres change their pressure by only 3–5 mmHg. So half a litre can be transfused with little effect.</p>",
    "figs": [
     {
      "f": "ven/image2.png",
      "c": "Volume–pressure curves of arteries and veins"
     }
    ]
   },
   {
    "h": "What pushes and pulls the blood back",
    "html": "<table><thead><tr><th>Force</th><th>How</th></tr></thead><tbody><tr><td>From behind (<i>vis a tergo</i>)</td><td>Left ventricle pushes through the capillaries</td></tr><tr><td>From the front (<i>vis a fronte</i>)</td><td>Right heart sucks</td></tr><tr><td>From the side</td><td>Compression of veins by ribs, organs, muscles</td></tr><tr><td>Respiratory pump</td><td>Inspiration lowers chest pressure and raises abdominal pressure</td></tr><tr><td>Muscle pump</td><td>Calf muscles squeeze deep veins; valves stop backflow</td></tr><tr><td>Venomotor tone</td><td>Constriction acts like a transfusion</td></tr><tr><td>Blood volume</td><td>More volume, more filling (Starling)</td></tr></tbody></table>"
   },
   {
    "h": "Standing still",
    "html": "<p>Foot vein pressure reaches about <b>+90 mmHg</b>, only from the weight of the blood. Walking lowers it with each step. Neck veins collapse in the upright position. Broken valves or long standing lead to <b>varicose veins</b> and edema.</p>"
   },
   {
    "h": "Valsalva: forced expiration against a closed glottis",
    "html": "<table><thead><tr><th>Phase</th><th>Arterial pressure</th><th>Why</th></tr></thead><tbody><tr><td>I</td><td>Brief rise</td><td>Chest pressure squeezes the vessels</td></tr><tr><td>II early</td><td>Falls</td><td>Venous return is blocked</td></tr><tr><td>II late</td><td>Recovers a little, pulse fast</td><td>Baroreflex, sympathetic</td></tr><tr><td>III</td><td>Brief fall</td><td>Chest pressure is released</td></tr><tr><td>IV</td><td>Overshoot, pulse slow</td><td>Return is restored into constricted vessels</td></tr></tbody></table><p>It tests the autonomic nerves in about 12 seconds.</p><p><b>Müller maneuver</b> is the reverse: forced <i>inspiration</i> against a closed airway. Chest pressure falls to about −70 mmHg and the right atrium and central veins widen. This is also what happens in obstructive sleep apnea.</p>",
    "draw": [
     "valsalva"
    ]
   },
   {
    "h": "Venous pulse",
    "html": "<p>It is a <b>volume</b> pulse, seen and not felt. It reflects right atrial pressure. Pressing on the jugular vein makes it vanish; an arterial pulse would stay.</p>"
   }
  ],
  "numbers": [
   [
    "Right atrial pressure",
    "about 0 mmHg"
   ],
   [
    "Foot veins, standing still",
    "about 90 mmHg"
   ],
   [
    "Venous volume",
    "2000–3500 mL"
   ],
   [
    "Valsalva test",
    "12 s"
   ],
   [
    "Müller chest pressure",
    "about −70 mmHg"
   ]
  ],
  "cards": [
   [
    "What is the normal right atrial pressure?",
    "About 0 mmHg, equal to atmospheric pressure."
   ],
   [
    "How does inspiration help venous return?",
    "Chest pressure falls and abdominal pressure rises."
   ],
   [
    "What does the calf muscle pump need to work?",
    "Healthy venous valves."
   ],
   [
    "Venoconstriction has the same effect as what?",
    "A blood transfusion."
   ],
   [
    "Which Valsalva phase shows the slow pulse?",
    "Phase IV, after the overshoot."
   ],
   [
    "How do you tell a venous from an arterial neck pulse?",
    "The venous pulse is seen, not felt, and disappears with pressure."
   ]
  ],
  "quiz": [
   {
    "q": "Why does arterial pressure fall in early phase II of Valsalva?",
    "o": [
     "Venous return is blocked",
     "The vagus stops the heart",
     "Vessels dilate",
     "Blood volume is lost"
    ],
    "e": "High chest pressure keeps blood out, so stroke volume falls."
   },
   {
    "q": "Standing motionless for a long time, foot vein pressure is about:",
    "o": [
     "90 mmHg",
     "10 mmHg",
     "25 mmHg",
     "0 mmHg"
    ],
    "e": "It is the weight of the column of blood up to the heart."
   },
   {
    "q": "Central venous pressure is high in:",
    "o": [
     "Right heart failure",
     "Hemorrhage",
     "Dehydration",
     "Venodilation"
    ],
    "e": "The right heart cannot clear the returning blood."
   },
   {
    "q": "Why can 500 mL be given quickly to a healthy person?",
    "o": [
     "Veins are very compliant",
     "The kidney removes it at once",
     "Arteries store it",
     "The heart stops filling"
    ],
    "e": "Several hundred millilitres change venous pressure by only 3–5 mmHg."
   },
   {
    "q": "Which factor lowers venous return?",
    "o": [
     "Positive chest pressure",
     "Walking",
     "Deep inspiration",
     "Venoconstriction"
    ],
    "e": "It compresses the great veins."
   }
  ],
  "checks": [
   [
    "Müller maneuver",
    "says central venous pressure increases.",
    "pressure inside the chest veins falls with chest pressure; it is the <i>distending</i> (transmural) pressure and the filling that increase."
   ],
   [
    "Standing and venous return",
    "says standing favours return from the upper body.",
    "true for the head and neck, but total return falls because blood pools in the legs."
   ]
  ]
 },
 {
  "id": "capillary",
  "system": "circulation",
  "title": "Microcirculation and capillary exchange",
  "deck": "Venous blood pressure, second part",
  "new": true,
  "goal": "Calculate net filtration and explain edema.",
  "sections": [
   {
    "h": "The unit",
    "html": "<p>Arteriole → metarteriole → <b>precapillary sphincter</b> → true capillaries → venule. An <b>arteriovenous shunt</b> lets blood skip the capillaries, for example in skin to save heat. Low oxygen in the tissue opens the sphincters.</p><p>About 10 billion capillaries give 500–700 m² of surface. Blood moves 1000 times slower than in the aorta, red cells in single file.</p>",
    "figs": [
     {
      "f": "ven/image15.png",
      "c": "A microcirculatory unit, from arteriole to venule"
     }
    ]
   },
   {
    "h": "Three types of capillary",
    "html": "<table><thead><tr><th>Type</th><th>Wall</th><th>Place</th></tr></thead><tbody><tr><td>Continuous</td><td>Small clefts; none in the brain</td><td>Muscle, lung, skin, brain</td></tr><tr><td>Fenestrated</td><td>Pores</td><td>Intestine, kidney, glands</td></tr><tr><td>Discontinuous</td><td>Large gaps</td><td>Liver, spleen, bone marrow</td></tr></tbody></table>",
    "figs": [
     {
      "f": "ven/image18.png",
      "c": "Capillary walls from tight to leaky"
     }
    ]
   },
   {
    "h": "Four ways across",
    "html": "<ol><li><b>Diffusion</b>: the main way. Gases and lipids cross the cells; ions, glucose and urea use clefts and pores. Fick's law: flow = permeability × surface × concentration difference.</li><li><b>Vesicles</b>: large molecules (endocytosis, then exocytosis).</li><li><b>Diapedesis</b>: white cells in inflammation.</li><li><b>Filtration and reabsorption</b>: water and ions.</li></ol>"
   },
   {
    "h": "Starling forces",
    "html": "<p class=\"key\">Net pressure = (capillary − interstitial hydrostatic) − (plasma − interstitial oncotic).</p><table><thead><tr><th>Force (mmHg)</th><th>Arteriolar end</th><th>Venular end</th><th>Pushes water</th></tr></thead><tbody><tr><td>Capillary hydrostatic</td><td>35</td><td>15</td><td>Out</td></tr><tr><td>Interstitial hydrostatic</td><td>−2</td><td>−2</td><td>Out, because it is negative</td></tr><tr><td>Plasma oncotic</td><td>25</td><td>25</td><td>In</td></tr><tr><td>Interstitial oncotic</td><td>0.1</td><td>3</td><td>Out</td></tr><tr><td><b>Net</b></td><td><b>+12, filtration</b></td><td><b>−5, reabsorption</b></td><td></td></tr></tbody></table><p>Albumin gives most of the plasma oncotic pressure. Venous pressure affects capillary pressure more than arterial pressure does, because the precapillary sphincter protects the capillary.</p><p>About 20 L is filtered each day, 16–18 L returns to the venules and <b>2–4 L</b> returns by the lymph.</p>",
    "widget": "starling"
   },
   {
    "h": "Pressure fits the organ",
    "html": "<table><thead><tr><th>Capillary</th><th>Pressure</th><th>Effect</th></tr></thead><tbody><tr><td>Glomerulus</td><td>60 mmHg</td><td>Strong filtration</td></tr><tr><td>Muscle</td><td>17–25 mmHg</td><td>Balanced</td></tr><tr><td>Lung</td><td>7 mmHg</td><td>Alveoli stay dry</td></tr></tbody></table>"
   },
   {
    "h": "Edema",
    "html": "<table><thead><tr><th>Cause</th><th>Example</th></tr></thead><tbody><tr><td>Capillary pressure up</td><td>Heart failure, venous thrombosis</td></tr><tr><td>Plasma proteins down</td><td>Nephrotic syndrome, liver cirrhosis, malnutrition</td></tr><tr><td>Leaky wall</td><td>Inflammation, burns, allergy</td></tr><tr><td>Lymph blocked</td><td>After removal of lymph nodes</td></tr></tbody></table>"
   }
  ],
  "numbers": [
   [
    "Plasma oncotic pressure",
    "25 mmHg"
   ],
   [
    "Interstitial hydrostatic",
    "−2 mmHg"
   ],
   [
    "Glomerular capillary",
    "60 mmHg"
   ],
   [
    "Pulmonary capillary",
    "7 mmHg"
   ],
   [
    "Lymph per day",
    "2–4 L"
   ]
  ],
  "cards": [
   [
    "Which force keeps water in the capillary?",
    "Plasma oncotic pressure, mainly from albumin."
   ],
   [
    "Net pressure at the arteriolar and venular ends?",
    "About +12 and −5 mmHg on the slides."
   ],
   [
    "Where are fenestrated capillaries found?",
    "Intestine, kidney and glands."
   ],
   [
    "Where are discontinuous capillaries found?",
    "Liver, spleen and bone marrow."
   ],
   [
    "How much fluid returns by the lymph each day?",
    "2–4 litres."
   ],
   [
    "Give four mechanisms of edema.",
    "High capillary pressure, low plasma protein, leaky wall, blocked lymph."
   ]
  ],
  "quiz": [
   {
    "q": "A patient loses albumin in the urine. Edema appears because:",
    "o": [
     "Plasma oncotic pressure falls",
     "Capillary pressure falls",
     "Lymph flow stops",
     "Interstitial pressure becomes more negative"
    ],
    "e": "Less force holds water in the plasma."
   },
   {
    "q": "Which capillary pressure is highest?",
    "o": [
     "Glomerular",
     "Pulmonary",
     "Muscular",
     "Skin"
    ],
    "e": "About 60 mmHg, for filtration."
   },
   {
    "q": "Which capillaries have no clefts between cells?",
    "o": [
     "Brain",
     "Liver",
     "Kidney",
     "Skeletal muscle"
    ],
    "e": "They form the blood–brain barrier."
   },
   {
    "q": "Capillary hydrostatic 30, interstitial −2, plasma oncotic 25, interstitial oncotic 3. Net pressure is:",
    "o": [
     "+10 mmHg",
     "−10 mmHg",
     "+4 mmHg",
     "0 mmHg"
    ],
    "e": "30 − (−2) − 25 + 3 = +10, so water leaves."
   },
   {
    "q": "Oxygen crosses the capillary wall mainly by:",
    "o": [
     "Diffusion through the cells",
     "Vesicles",
     "Filtration",
     "Diapedesis"
    ],
    "e": "It is lipid-soluble."
   }
  ],
  "checks": [
   [
    "Albumin's share of oncotic pressure",
    "gives 80% on one slide and 70% on another.",
    "usually 75–80%."
   ],
   [
    "Reabsorption at the venular end",
    "says most filtered water returns there.",
    "newer work (revised Starling principle) shows little steady reabsorption in most tissues; lymph returns much more than 2–4 L before the nodes. Exams usually use the classic version."
   ],
   [
    "Water channels in capillaries",
    "names aquaporin 2.",
    "aquaporin 1. Aquaporin 2 is in the collecting duct of the kidney."
   ]
  ]
 },
 {
  "id": "peptides",
  "system": "circulation",
  "title": "The heart as a hormone gland",
  "deck": "Endocrine function of the heart",
  "new": true,
  "goal": "Explain when ANP and BNP are released, what they do, and how BNP is used in clinic.",
  "sections": [
   {
    "h": "Three peptides",
    "html": "<table><thead><tr><th></th><th>ANP</th><th>BNP</th><th>CNP</th></tr></thead><tbody><tr><td>Amino acids</td><td>28</td><td>32</td><td>22</td></tr><tr><td>Main source</td><td>Atria</td><td>Ventricles</td><td>Endothelium, brain</td></tr><tr><td>Main trigger</td><td>Atrial stretch</td><td>Ventricular stretch</td><td>Cytokines, endothelial damage</td></tr><tr><td>Receptor</td><td>NPR-A</td><td>NPR-A</td><td>NPR-B</td></tr><tr><td>Effect</td><td>Natriuresis, dilation</td><td>Same</td><td>Dilation, weak natriuresis</td></tr></tbody></table><p>Adolfo de Bold found the first one in 1981: atrial extract made rats lose sodium and water. The kidney makes a similar peptide, <b>urodilatin</b>.</p>"
   },
   {
    "h": "Making the hormone",
    "html": "<p>Pre-pro-ANP (151) → pro-ANP (126), stored in atrial granules (<b>Palade bodies</b>). The enzyme <b>corin</b> cuts it at release into active ANP (28) and an inactive fragment (98). Pro-BNP (108) is cut into <b>BNP</b> (32) and <b>NT-proBNP</b> (76).</p>",
    "figs": [
     {
      "f": "endo/image4.png",
      "c": "ProBNP is cut into active BNP and inactive NT-proBNP"
     }
    ]
   },
   {
    "h": "Receptors",
    "html": "<p>NPR-A and NPR-B contain a guanylyl cyclase: they make <b>cGMP</b>. In smooth muscle cGMP activates protein kinase G, myosin loses its phosphate and the vessel relaxes. <b>NPR-C</b> only clears the peptides.</p>",
    "figs": [
     {
      "f": "endo/image6.jpeg",
      "c": "The three natriuretic peptide receptors"
     }
    ]
   },
   {
    "h": "Effects",
    "html": "<p class=\"key\">The peptides are the natural opponent of the renin–angiotensin–aldosterone system.</p><table><thead><tr><th>Target</th><th>Effect</th></tr></thead><tbody><tr><td>Veins</td><td>Dilate: lower preload</td></tr><tr><td>Arteries</td><td>Dilate: lower resistance</td></tr><tr><td>Kidney</td><td>Filtration up, sodium and water out</td></tr><tr><td>Renin, aldosterone, ADH</td><td>Down</td></tr><tr><td>Heart</td><td>Less hypertrophy and fibrosis</td></tr><tr><td>Fat</td><td>Lipolysis, “browning” of white fat</td></tr></tbody></table><p>Filling the atria also starts a reflex through the vagus: faster heart rate, less sympathetic tone to the kidney and less ADH. All three increase urine.</p>"
   },
   {
    "h": "BNP in the clinic",
    "html": "<p>Levels rise with the severity of heart failure (NYHA class). <b>BNP over 35 pg/mL or NT-proBNP over 125 pg/mL</b> is abnormal outside an emergency; a low value makes heart failure unlikely.</p><p>Also raised in: infarction (peak at 12–24 h), left ventricular hypertrophy, valve disease, pulmonary embolism, pulmonary hypertension, sepsis and cirrhosis. It is high in restrictive cardiomyopathy but much lower in constrictive pericarditis.</p><p><b>Nesiritide</b> is synthetic BNP for acute heart failure; <b>carperitide</b> is synthetic ANP.</p>",
    "figs": [
     {
      "f": "endo/image14.png",
      "c": "BNP levels in a patient with acute breathlessness"
     }
    ]
   }
  ],
  "numbers": [
   [
    "ANP",
    "28 amino acids"
   ],
   [
    "BNP",
    "32 amino acids"
   ],
   [
    "BNP limit",
    "35 pg/mL"
   ],
   [
    "NT-proBNP limit",
    "125 pg/mL"
   ],
   [
    "BNP peak after infarct",
    "12–24 h"
   ]
  ],
  "cards": [
   [
    "What releases ANP?",
    "Stretch of the atria."
   ],
   [
    "Where is BNP mainly made?",
    "In the ventricles."
   ],
   [
    "Which second messenger do ANP and BNP use?",
    "cGMP."
   ],
   [
    "What does NPR-C do?",
    "It clears the peptides from blood."
   ],
   [
    "Which enzyme activates pro-ANP?",
    "Corin."
   ],
   [
    "How do ANP and BNP change renin and aldosterone?",
    "They lower both."
   ]
  ],
  "quiz": [
   {
    "q": "A breathless patient has a very low BNP. This makes which diagnosis unlikely?",
    "o": [
     "Heart failure",
     "Asthma",
     "Pneumonia",
     "Anemia"
    ],
    "e": "A normal value has high negative predictive value."
   },
   {
    "q": "ANP lowers blood pressure by:",
    "o": [
     "Vasodilation and sodium loss",
     "Raising aldosterone",
     "Raising renin",
     "Constricting veins"
    ],
    "e": "It opposes the renin system."
   },
   {
    "q": "Which peptide is not mainly a heart hormone?",
    "o": [
     "CNP",
     "ANP",
     "BNP",
     "NT-proBNP"
    ],
    "e": "It comes from endothelium and brain."
   },
   {
    "q": "ANP receptors act through:",
    "o": [
     "Guanylyl cyclase",
     "Adenylyl cyclase",
     "Phospholipase C",
     "A sodium channel"
    ],
    "e": "They produce cGMP."
   },
   {
    "q": "Which form is inactive?",
    "o": [
     "NT-proBNP",
     "BNP",
     "ANP",
     "CNP"
    ],
    "e": "It is measured because it stays longer in blood."
   }
  ],
  "checks": [
   [
    "BNP above 35 pg/mL",
    "says patients “most likely have mild systolic dysfunction”.",
    "the limit only means heart failure is possible; an echocardiogram must confirm."
   ]
  ]
 },
 {
  "id": "rhythm",
  "system": "rest",
  "title": "Why we sleep: pressure, clock and melatonin",
  "deck": "Sleep physiology C1 and The biology of sleep C2",
  "new": true,
  "goal": "Explain what makes us fall asleep and what wakes us up.",
  "sections": [
   {
    "h": "How much sleep",
    "html": "<p>Newborns need 14–17 hours, adults 7–8, older people sleep less and in fragments. Sleep supports memory, concentration, mood, immunity and hormones. Information moves from short-term to long-term memory during sleep.</p>"
   },
   {
    "h": "Two processes",
    "html": "<table><thead><tr><th></th><th>Process S</th><th>Process C</th></tr></thead><tbody><tr><td>Name</td><td>Sleep pressure (homeostatic)</td><td>Circadian rhythm</td></tr><tr><td>Depends on</td><td>Time awake</td><td>The clock, about 24 h</td></tr><tr><td>Signal</td><td><b>Adenosine</b> from used ATP</td><td>Suprachiasmatic nucleus</td></tr><tr><td>Lowest</td><td>After a good night</td><td>In the biological night</td></tr></tbody></table><p>Caffeine keeps us awake because it <b>blocks adenosine receptors</b>.</p><p class=\"key\">We fall asleep when sleep pressure is high and the clock's waking signal drops.</p>",
    "draw": [
     "twoproc"
    ]
   },
   {
    "h": "The clock",
    "html": "<p>The <b>suprachiasmatic nucleus</b> (SCN) of the hypothalamus keeps its own rhythm. Light on the retina adjusts it each day. A circadian rhythm repeats daily, continues without outside signals, can be shifted by light, and keeps its period when temperature changes.</p>"
   },
   {
    "h": "The sleep switch",
    "html": "<table><thead><tr><th>Wake side</th><th>Sleep side</th></tr></thead><tbody><tr><td>Tuberomammillary nucleus (histamine) and other arousal nuclei</td><td>Ventrolateral preoptic nucleus (VLPO)</td></tr><tr><td>Supported by <b>orexin (hypocretin)</b></td><td>Activated by adenosine</td></tr><tr><td>Inhibits VLPO</td><td>Inhibits wake centres with <b>GABA</b> and galanin</td></tr></tbody></table><p>The two sides inhibit each other, so the brain is either awake or asleep and rarely in between. Loss of orexin neurons causes <b>narcolepsy</b>.</p>",
    "draw": [
     "switch"
    ]
   },
   {
    "h": "Melatonin",
    "html": "<p>Path: retina → SCN → spinal cord → <b>superior cervical ganglion</b> → noradrenaline → <b>pineal gland</b>.</p><p>Tryptophan → serotonin → (N-acetyltransferase) → <b>melatonin</b>. Light stops this enzyme. Secretion starts at dusk, peaks in the middle of the night and falls in the morning.</p><ul><li>Receptors <b>MT1</b> (sleep) and <b>MT2</b> (shifts the clock); both are G-protein coupled.</li><li>Also an antioxidant, and it holds back GnRH: it falls before puberty.</li><li>Highest in childhood, low after 60; the pineal gland calcifies with age.</li></ul>",
    "figs": [
     {
      "f": "slp2/image10.png",
      "c": "From light on the retina to melatonin in the pineal gland"
     },
     {
      "f": "slp2/image26.png",
      "c": "Melatonin over one night"
     }
    ]
   },
   {
    "h": "When rhythm and life disagree",
    "html": "<p>Jet lag, shift work and ageing separate the clock from the day. Long-term misalignment raises the risk of sleep, mood and metabolic disease. Road accidents from sleepiness cluster at <b>2–3 a.m.</b> and around <b>3 p.m.</b></p>"
   }
  ],
  "numbers": [
   [
    "Adult sleep need",
    "7–8 h"
   ],
   [
    "Newborn sleep need",
    "14–17 h"
   ],
   [
    "Circadian period",
    "about 24 h"
   ],
   [
    "Pineal gland weight",
    "about 150 mg"
   ]
  ],
  "cards": [
   [
    "Which molecule builds sleep pressure?",
    "Adenosine."
   ],
   [
    "How does caffeine keep us awake?",
    "It blocks adenosine receptors."
   ],
   [
    "Where is the master clock?",
    "In the suprachiasmatic nucleus of the hypothalamus."
   ],
   [
    "Which nucleus promotes sleep, and with which transmitter?",
    "The ventrolateral preoptic nucleus, with GABA."
   ],
   [
    "Loss of which neurons causes narcolepsy?",
    "Orexin (hypocretin) neurons."
   ],
   [
    "How does light stop melatonin?",
    "It stops N-acetyltransferase in the pineal gland, through the SCN."
   ],
   [
    "Which ganglion drives the pineal gland?",
    "The superior cervical ganglion."
   ]
  ],
  "quiz": [
   {
    "q": "You stay awake for 30 hours. What has risen?",
    "o": [
     "Adenosine",
     "Orexin",
     "Cortisol only",
     "GABA in the retina"
    ],
    "e": "It comes from the breakdown of ATP."
   },
   {
    "q": "Phone light late in the evening delays sleep mainly because it:",
    "o": [
     "Suppresses melatonin",
     "Raises adenosine",
     "Destroys orexin",
     "Activates the VLPO"
    ],
    "e": "Melanopsin cells respond best to blue light."
   },
   {
    "q": "What does orexin do?",
    "o": [
     "Stabilises wakefulness",
     "Starts deep sleep",
     "Produces melatonin",
     "Relaxes muscles in REM"
    ],
    "e": "Without it, the switch becomes unstable."
   },
   {
    "q": "Melatonin is made from:",
    "o": [
     "Tryptophan",
     "Tyrosine",
     "Arginine",
     "Cholesterol"
    ],
    "e": "Serotonin is the step between."
   },
   {
    "q": "A circadian rhythm in constant darkness will:",
    "o": [
     "Continue at about 24 h",
     "Stop at once",
     "Become 12 h",
     "Follow meals only"
    ],
    "e": "It is generated inside the SCN."
   }
  ],
  "checks": [
   [
    "Wake signal of the tuberomammillary nucleus",
    "says it produces GABA and inhibits the VLPO.",
    "its main transmitter is histamine (it also contains GABA)."
   ],
   [
    "SCN and the VLPO",
    "says the SCN inhibits the VLPO directly.",
    "the effect is mostly indirect, through other hypothalamic nuclei."
   ]
  ]
 },
 {
  "id": "stages",
  "system": "rest",
  "title": "Sleep stages and polysomnography",
  "deck": "Diagnostic assessment methods C3 and The biology of sleep C2",
  "new": true,
  "goal": "Recognise each stage by its EEG, eye and muscle signals.",
  "sections": [
   {
    "h": "The night",
    "html": "<p>Four to five cycles of <b>90–100 minutes</b>. Deep sleep fills the first part of the night, REM the last part. That is why we often wake from a dream.</p><table><thead><tr><th>Stage</th><th>Share of the night</th></tr></thead><tbody><tr><td>N1 + N2</td><td>50–60%</td></tr><tr><td>N3 (deep)</td><td>15–25%</td></tr><tr><td>REM</td><td>15–25%</td></tr></tbody></table>",
    "draw": [
     "hypno"
    ]
   },
   {
    "h": "Read the signals",
    "html": "<table><thead><tr><th>Wave</th><th>Frequency</th><th>Seen in</th></tr></thead><tbody><tr><td>Beta</td><td>Over 13 Hz</td><td>Active wake</td></tr><tr><td>Alpha</td><td>8–13 Hz</td><td>Relaxed, eyes closed</td></tr><tr><td>Theta</td><td>4–7 Hz</td><td>N1, REM</td></tr><tr><td>Delta</td><td>0.5–4 Hz</td><td>N3</td></tr></tbody></table>",
    "widget": "stage",
    "figs": [
     {
      "f": "slp3/image21.png",
      "c": "EEG of each stage"
     }
    ]
   },
   {
    "h": "What polysomnography records",
    "html": "<table><thead><tr><th>Signal</th><th>Tells you</th></tr></thead><tbody><tr><td>EEG (C3, C4, O1, O2, F3, F4)</td><td>Sleep stage</td></tr><tr><td>EOG</td><td>Eye movements; the cornea is positive, the retina negative</td></tr><tr><td>Chin EMG</td><td>Muscle tone, lowest in REM</td></tr><tr><td>Leg EMG</td><td>Leg movements, restless legs</td></tr><tr><td>Nasal and oral airflow</td><td>Apnea or hypopnea</td></tr><tr><td>Chest and abdominal belts</td><td>Effort: central or obstructive</td></tr><tr><td>Finger oximeter</td><td>Desaturation</td></tr><tr><td>ECG, snoring, position, video</td><td>Context</td></tr></tbody></table><p>Sleep is scored in <b>30-second epochs</b>.</p>"
   },
   {
    "h": "The 10–20 system",
    "html": "<p>Electrodes sit at 10% and 20% steps between nasion, inion and the two ear points. Letters name the lobe; <b>odd numbers are left, even numbers are right</b>. Mastoids (A1, A2) are the reference. The electrode–skin contact is the weakest link, so clean the skin well.</p>",
    "figs": [
     {
      "f": "slp3/image9.png",
      "c": "Electrode positions seen from above"
     }
    ]
   },
   {
    "h": "Sleep through life",
    "html": "<p>With age: longer to fall asleep, more awakenings, more N1–N2, less deep sleep and less REM, more naps.</p>",
    "figs": [
     {
      "f": "slp2/image83.png",
      "c": "Time in each stage from childhood to old age"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Sleep cycle",
    "90–100 min"
   ],
   [
    "Cycles per night",
    "4–5"
   ],
   [
    "N3 share",
    "15–25%"
   ],
   [
    "REM share",
    "15–25%"
   ],
   [
    "One epoch",
    "30 s"
   ]
  ],
  "cards": [
   [
    "Which waves define deep sleep?",
    "Delta waves, 0.5–4 Hz."
   ],
   [
    "Which two signs mark N2?",
    "Sleep spindles and K-complexes."
   ],
   [
    "How do you recognise REM?",
    "Low mixed EEG, rapid eye movements, almost no muscle tone."
   ],
   [
    "When in the night is deep sleep most common?",
    "In the first third."
   ],
   [
    "What do odd EEG electrode numbers mean?",
    "Left side."
   ],
   [
    "Which three signals are needed to score sleep stages?",
    "EEG, EOG and chin EMG."
   ]
  ],
  "quiz": [
   {
    "q": "Fast EEG, rapid eye movements, flat chin EMG. Which stage?",
    "o": [
     "REM",
     "N1",
     "N3",
     "Wake"
    ],
    "e": "Wake has muscle tone."
   },
   {
    "q": "Airflow stops but chest and belly belts keep moving. This is:",
    "o": [
     "Obstructive apnea",
     "Central apnea",
     "Normal REM",
     "A loose electrode"
    ],
    "e": "Effort continues against a closed airway."
   },
   {
    "q": "Which stage decreases most with age?",
    "o": [
     "N3",
     "N1",
     "Wake",
     "N2"
    ],
    "e": "Older people also wake more often."
   },
   {
    "q": "Spindles of 12–14 Hz appear in:",
    "o": [
     "N2",
     "REM",
     "Wake",
     "N3 only"
    ],
    "e": "Together with K-complexes they define N2."
   },
   {
    "q": "Why does the EOG work?",
    "o": [
     "The cornea is positive compared with the retina",
     "Eye muscles make heat",
     "The lens changes shape",
     "The eyelids generate current"
    ],
    "e": "Each eye movement turns this small battery."
   }
  ],
  "checks": [
   [
    "Slow-wave sleep",
    "places N1 and N2 under “slow wave sleep”.",
    "slow-wave sleep means N3. N1 and N2 are light sleep."
   ],
   [
    "Stages 3 and 4",
    "still shows stage 4.",
    "since 2007 both are scored together as N3."
   ],
   [
    "Where REM starts",
    "says removing the locus coeruleus abolishes REM.",
    "REM is driven by cholinergic and glutamatergic cells in the pons; the locus coeruleus is silent in REM."
   ]
  ]
 },
 {
  "id": "parasomnia",
  "system": "rest",
  "title": "Parasomnias",
  "deck": "Parasomnias",
  "new": true,
  "goal": "Tell NREM parasomnias, REM sleep behaviour disorder, nightmares and epilepsy apart.",
  "sections": [
   {
    "h": "Two mechanisms",
    "html": "<p>Parasomnias are unwanted events in sleep. Wake and sleep states mix.</p><table><thead><tr><th></th><th>NREM arousal disorders</th><th>REM-related</th></tr></thead><tbody><tr><td>Mechanism</td><td>Partial awakening from N3</td><td>Muscle atonia is lost, or continues into waking</td></tr><tr><td>Time</td><td>First third of the night</td><td>Later in the night</td></tr><tr><td>Afterwards</td><td>Confused, little memory</td><td>Alert, remembers a dream</td></tr><tr><td>Examples</td><td>Confusional arousal, sleepwalking, sleep terror, sleep-related eating</td><td>REM behaviour disorder, nightmares, sleep paralysis</td></tr></tbody></table><p class=\"key\">Ask three questions: when in the night, how awake afterwards, and is a dream remembered?</p>"
   },
   {
    "h": "NREM disorders",
    "html": "<ul><li><b>Confusional arousal</b>: sits up, mumbles, disoriented.</li><li><b>Sleepwalking</b>: complex actions, eyes may be open. Safety first.</li><li><b>Sleep terror</b>: sudden scream, fast heart, sweating; common in children.</li><li><b>Sleep-related eating</b>: check medicines.</li></ul><p><b>Three Ps:</b> <i>predisposing</i> (family history), <i>priming</i> (sleep loss, apnea, fever, stress), <i>precipitating</i> (noise, touch, alcohol).</p>"
   },
   {
    "h": "REM sleep behaviour disorder",
    "html": "<p>The person acts out dreams: punching, kicking, shouting. Diagnosis needs dream enactment <b>plus REM sleep without atonia</b> on video-polysomnography.</p><p>It can be the first sign of Parkinson disease, Lewy body dementia or multiple system atrophy. In a large selected cohort the 12-year estimate was <b>73.5%</b>. It is not a prediction for one person.</p>"
   },
   {
    "h": "Nightmare or terror?",
    "html": "<table><thead><tr><th></th><th>Nightmare</th><th>Sleep terror</th></tr></thead><tbody><tr><td>Stage</td><td>REM</td><td>N3</td></tr><tr><td>Time</td><td>Late</td><td>Early</td></tr><tr><td>On waking</td><td>Alert</td><td>Confused, hard to wake</td></tr><tr><td>Memory</td><td>Detailed dream</td><td>Little or none</td></tr><tr><td>Autonomic signs</td><td>Variable</td><td>Strong</td></tr></tbody></table>"
   },
   {
    "h": "Between sleep and waking",
    "html": "<p><b>Sleep paralysis:</b> awake, but REM atonia continues. <b>Hallucinations</b> at sleep onset or waking. <b>Exploding head syndrome:</b> a loud painless bang.</p>"
   },
   {
    "h": "Is it epilepsy?",
    "html": "<p>Seizures are <b>brief, very stereotyped, in clusters, at any time of night</b>. Use video-EEG or polysomnography with more EEG channels. Adult onset, injury, very frequent or unclear events are red flags.</p>"
   },
   {
    "h": "Management",
    "html": "<table><thead><tr><th>Problem</th><th>Steps</th></tr></thead><tbody><tr><td>All</td><td>Make the bedroom safe; regular, sufficient sleep; treat apnea; avoid alcohol and trigger drugs</td></tr><tr><td>REM behaviour disorder</td><td>Melatonin or clonazepam are options; follow neurologic signs</td></tr><tr><td>Nightmare disorder</td><td><b>Imagery rehearsal therapy</b>: rewrite the dream and rehearse the new ending</td></tr></tbody></table>"
   }
  ],
  "numbers": [
   [
    "NREM parasomnias",
    "first third of the night"
   ],
   [
    "RBD conversion estimate",
    "73.5% at 12 years"
   ]
  ],
  "cards": [
   [
    "From which stage do sleepwalking and terrors arise?",
    "N3."
   ],
   [
    "What is missing in REM sleep behaviour disorder?",
    "Normal REM muscle atonia."
   ],
   [
    "Which diseases can follow REM sleep behaviour disorder?",
    "Parkinson disease, Lewy body dementia, multiple system atrophy."
   ],
   [
    "What is sleep paralysis?",
    "Waking while REM atonia continues."
   ],
   [
    "What suggests nocturnal epilepsy?",
    "Brief, stereotyped events in clusters, at any time."
   ],
   [
    "Which therapy is recommended for recurrent nightmares?",
    "Imagery rehearsal therapy."
   ]
  ],
  "quiz": [
   {
    "q": "A child screams one hour after falling asleep, sweats, cannot be comforted and remembers nothing. This is:",
    "o": [
     "Sleep terror",
     "Nightmare",
     "Sleep paralysis",
     "REM behaviour disorder"
    ],
    "e": "Early night, confusion and no memory point to N3."
   },
   {
    "q": "A 65-year-old man kicks at 5 a.m. and describes a fight in his dream. The key test is:",
    "o": [
     "Video-polysomnography",
     "Brain CT",
     "Lumbar puncture",
     "Holter ECG"
    ],
    "e": "It shows REM sleep without atonia."
   },
   {
    "q": "What is the first step in sleepwalking?",
    "o": [
     "Make the environment safe",
     "Start clonazepam",
     "Wake the person each time",
     "Order a brain scan"
    ],
    "e": "Injury is the main danger."
   },
   {
    "q": "Which factor is “priming”?",
    "o": [
     "Sleep deprivation",
     "A loud noise",
     "Family history",
     "A touch"
    ],
    "e": "It makes N3 deeper and arousal less complete."
   },
   {
    "q": "Detailed dream recall after waking suggests:",
    "o": [
     "A REM phenomenon",
     "An N3 arousal",
     "A seizure",
     "Confusional arousal"
    ],
    "e": "NREM events leave little memory."
   }
  ],
  "checks": []
 },
 {
  "id": "smoking",
  "system": "rest",
  "title": "Smoking and sleep",
  "deck": "Smoking and sleep disorders C6",
  "new": true,
  "goal": "Explain how active and passive smoking disturb sleep, especially in children.",
  "sections": [
   {
    "h": "Smoking is a disease",
    "html": "<p>Nicotine dependence is a medical condition that needs treatment. Smoke contains over 4000 substances, more than 40 of them carcinogenic.</p><table><thead><tr><th>Stream</th><th>What it is</th></tr></thead><tbody><tr><td>First-hand (main)</td><td>Inhaled by the smoker</td></tr><tr><td>Second-hand</td><td>Breathed by others nearby</td></tr><tr><td>Third-hand</td><td>Residue on clothes, hair, sofas and cars; stays long after airing</td></tr></tbody></table><p>After one cigarette indoors, air needs about <b>2 hours</b> to become acceptable again. In a car smoke persists for up to 4 hours.</p>"
   },
   {
    "h": "Active smoking and sleep",
    "html": "<p>Sleep problems are about <b>twice as common</b> in smokers.</p><table><thead><tr><th>Mechanism</th><th>Result</th></tr></thead><tbody><tr><td>Nicotine releases dopamine, noradrenaline, acetylcholine</td><td>Alert: hard to fall asleep</td></tr><tr><td>Withdrawal at night</td><td>Fragmented sleep</td></tr><tr><td>Inflamed, swollen upper airway</td><td>Snoring, obstructive apnea</td></tr><tr><td>Asthma, COPD, cancer</td><td>Cough, dyspnea, low oxygen</td></tr></tbody></table><p>On the slides 35% of smokers and 18% of non-smokers had sleep apnea. Insomnia in the first week of quitting is a common reason for relapse, so warn the patient. COPD with apnea is the <b>overlap syndrome</b>: deeper night hypoxemia and pulmonary hypertension.</p>",
    "draw": [
     "smoke"
    ]
   },
   {
    "h": "Before birth",
    "html": "<ul><li><b>Carbon monoxide</b> takes the place of oxygen on hemoglobin.</li><li><b>Nicotine</b> crosses the placenta and constricts uterine vessels.</li><li>Result: chronic fetal hypoxia, low birth weight, altered lung growth.</li></ul><table><thead><tr><th>Mother smokes</th><th>Birth weight loss</th></tr></thead><tbody><tr><td>Passive smoking</td><td>Under 100 g</td></tr><tr><td>Under 5 a day</td><td>About 100 g</td></tr><tr><td>Medium</td><td>150–300 g</td></tr><tr><td>Over 20 a day</td><td>Over 450 g</td></tr></tbody></table>"
   },
   {
    "h": "Children",
    "html": "<p>Passive smoking is linked to trouble falling asleep, snoring, apnea, asthma attacks, parasomnias, bruxism and daytime sleepiness. The baby wakes less easily when CO₂ rises or O₂ falls, one reason for <b>sudden infant death</b>. Babies should sleep on their back in a smoke-free home.</p><table><thead><tr><th>Parent who smokes</th><th>Risk of snoring, ages 5–7</th></tr></thead><tbody><tr><td>Father</td><td>1.8 times</td></tr><tr><td>Mother</td><td>2.9 times</td></tr><tr><td>Both</td><td>4.4 times</td></tr></tbody></table><p class=\"key\">Smoking outdoors lowers the child's exposure but does not remove it.</p>"
   }
  ],
  "numbers": [
   [
    "Substances in smoke",
    "over 4000"
   ],
   [
    "Indoor air recovery",
    "about 2 h"
   ],
   [
    "Sleep problems in smokers",
    "about 2 times"
   ],
   [
    "Snoring risk, both parents",
    "4.35 times"
   ]
  ],
  "cards": [
   [
    "What is third-hand smoke?",
    "Residue on surfaces, clothes and hair that stays after smoking."
   ],
   [
    "Why does an evening cigarette delay sleep?",
    "Nicotine stimulates attention through dopamine and noradrenaline."
   ],
   [
    "How does smoking favour sleep apnea?",
    "The upper airway is inflamed and swollen, so it collapses more easily."
   ],
   [
    "What is the overlap syndrome?",
    "COPD together with obstructive sleep apnea."
   ],
   [
    "How does carbon monoxide harm the fetus?",
    "It lowers oxygen transport across the placenta."
   ],
   [
    "Which biomarker shows passive smoking?",
    "Cotinine."
   ]
  ],
  "quiz": [
   {
    "q": "A patient quits and cannot sleep for a week. What do you say?",
    "o": [
     "Withdrawal insomnia is expected and passes",
     "Start smoking again",
     "It proves sleep apnea",
     "It is unrelated"
    ],
    "e": "It is strongest in the first week and a cause of relapse."
   },
   {
    "q": "Why are babies exposed to smoke at higher risk of sudden death?",
    "o": [
     "They wake less easily when oxygen falls",
     "They sleep too little",
     "They have more REM",
     "They have a fast metabolism"
    ],
    "e": "The arousal threshold is raised."
   },
   {
    "q": "Smoking only on the balcony:",
    "o": [
     "Reduces but does not remove exposure",
     "Removes all exposure",
     "Raises exposure",
     "Affects only the smoker"
    ],
    "e": "Third-hand residue comes back inside."
   },
   {
    "q": "Which effect of nicotine reduces placental blood flow?",
    "o": [
     "Vasoconstriction",
     "Vasodilation",
     "Hemolysis",
     "Bradycardia"
    ],
    "e": "It constricts the uterine vessels."
   }
  ],
  "checks": [
   [
    "Very low birth weight",
    "writes “less than 1500 mg”.",
    "1500 g."
   ],
   [
    "Bruxism in children",
    "gives a prevalence of 88% and then 38%.",
    "estimates vary widely, often between about 5% and 50%."
   ]
  ]
 },
 {
  "id": "eye",
  "system": "senses",
  "title": "The eye: optics and reflexes",
  "deck": "The eye",
  "new": true,
  "goal": "Follow light through the eye and correct each refractive error.",
  "sections": [
   {
    "h": "Three coats and an optical system",
    "html": "<table><thead><tr><th>Coat</th><th>Parts</th></tr></thead><tbody><tr><td>Outer</td><td>Sclera, cornea</td></tr><tr><td>Middle</td><td>Choroid, ciliary body, iris</td></tr><tr><td>Inner</td><td>Retina</td></tr></tbody></table><p>The eye is about 2.5 cm wide. <b>Aqueous humour</b> is made by the ciliary processes, passes through the pupil and leaves through <b>Schlemm's canal</b>. If it cannot leave, pressure rises: <b>glaucoma</b>. Normal pressure is about 15 mmHg. <b>Tears</b> wet, clean and defend the cornea (lysozyme, antibodies).</p>",
    "draw": [
     "eyeball"
    ]
   },
   {
    "h": "Refraction",
    "html": "<p>Total power is about <b>59 dioptres</b>: two thirds from the cornea, one third from the lens. The cornea is fixed; only the lens can adjust. The image is <b>real, inverted and smaller</b>.</p>"
   },
   {
    "h": "Accommodation",
    "html": "<p>For a near object:</p><ol><li>The ciliary muscle <b>contracts</b> (parasympathetic, CN III).</li><li>The zonular fibres <b>slacken</b>.</li><li>The lens <b>bulges</b> and its power rises.</li><li>The pupils constrict and the eyes converge.</li></ol><p>Beyond about 6 m no accommodation is needed. With age the lens stiffens: 2 dioptres at 40–50 years, none at 70. This is <b>presbyopia</b>.</p><p class=\"key\">Near vision: muscle tight, ligaments loose, lens round.</p>"
   },
   {
    "h": "Refractive errors",
    "html": "<table><thead><tr><th>Error</th><th>Image forms</th><th>Correction</th></tr></thead><tbody><tr><td>Myopia (long eye)</td><td>In front of the retina</td><td>Concave, diverging lens</td></tr><tr><td>Hyperopia (short eye)</td><td>Behind the retina</td><td>Convex, converging lens</td></tr><tr><td>Astigmatism</td><td>In different planes</td><td>Cylindrical lens</td></tr></tbody></table>",
    "widget": "focus"
   },
   {
    "h": "Pupil reflexes",
    "html": "<p><b>Light:</b> retina → optic nerve → pretectal nucleus → <i>both</i> Edinger–Westphal nuclei → CN III → ciliary ganglion → sphincter. So light in one eye constricts both pupils: <b>direct</b> and <b>consensual</b> reflex.</p><p><b>Dilation:</b> hypothalamus → spinal cord T1 → superior cervical ganglion → along the carotid artery → dilator muscle.</p><p><b>Horner syndrome</b> (sympathetic damage, for example a tumour at the lung apex): ptosis, miosis and dry skin on that side.</p>"
   },
   {
    "h": "Eye movements",
    "html": "<table><thead><tr><th>Nerve</th><th>Muscles</th></tr></thead><tbody><tr><td>III</td><td>Superior, inferior and medial rectus, inferior oblique</td></tr><tr><td>IV</td><td>Superior oblique</td></tr><tr><td>VI</td><td>Lateral rectus</td></tr></tbody></table><p>When the two images do not fuse, the result is <b>strabismus</b>. In a child, covering the strong eye trains the weak one; in an adult it is too late.</p>"
   }
  ],
  "numbers": [
   [
    "Total refraction",
    "59 dioptres"
   ],
   [
    "Share of the cornea",
    "two thirds"
   ],
   [
    "Eye pressure",
    "about 15 mmHg"
   ],
   [
    "Axial length",
    "24 mm"
   ],
   [
    "Accommodation at 70",
    "0 dioptres"
   ]
  ],
  "cards": [
   [
    "What happens to the ciliary muscle in near vision?",
    "It contracts, the zonular fibres slacken and the lens bulges."
   ],
   [
    "Which lens corrects myopia?",
    "A concave (diverging) lens."
   ],
   [
    "Which lens corrects hyperopia?",
    "A convex (converging) lens."
   ],
   [
    "Which part of the eye refracts most?",
    "The front surface of the cornea."
   ],
   [
    "Where does aqueous humour leave the eye?",
    "Through Schlemm's canal."
   ],
   [
    "Which nerve moves the lateral rectus?",
    "CN VI, the abducens."
   ],
   [
    "What are the signs of Horner syndrome?",
    "Ptosis, miosis, anhidrosis, with an apparently sunken eye."
   ]
  ],
  "quiz": [
   {
    "q": "You shine light in the right eye. Only the left pupil constricts. The lesion is in the:",
    "o": [
     "Right oculomotor nerve",
     "Right optic nerve",
     "Left optic nerve",
     "Left oculomotor nerve"
    ],
    "e": "The light was seen, since the left pupil reacted, so the right motor path fails."
   },
   {
    "q": "Presbyopia is caused by:",
    "o": [
     "A stiff lens",
     "A long eyeball",
     "A cloudy cornea",
     "High pressure"
    ],
    "e": "The lens no longer bulges."
   },
   {
    "q": "Which drug action would dilate the pupil and blur near vision?",
    "o": [
     "Blocking muscarinic receptors",
     "Stimulating muscarinic receptors",
     "Blocking alpha receptors",
     "Blocking histamine"
    ],
    "e": "Atropine paralyses the sphincter and the ciliary muscle."
   },
   {
    "q": "In a long eyeball the image forms:",
    "o": [
     "In front of the retina",
     "Behind the retina",
     "On the blind spot",
     "On the cornea"
    ],
    "e": "This is myopia."
   },
   {
    "q": "A patient cannot turn the left eye outwards. Which nerve?",
    "o": [
     "Left VI",
     "Left III",
     "Left IV",
     "Right VI"
    ],
    "e": "The lateral rectus abducts the eye."
   }
  ],
  "checks": [
   [
    "Shape of the lens",
    "calls the crystalline lens “biconcave”.",
    "it is biconvex, so it converges light."
   ],
   [
    "Myopia and hyperopia",
    "calls hyperopia a distance defect and myopia a near defect.",
    "in myopia <i>distance</i> vision is blurred; in hyperopia <i>near</i> vision suffers first."
   ],
   [
    "Path of the light reflex",
    "sends the fibres through the lateral geniculate nucleus.",
    "they leave the optic tract before it and go directly to the pretectal nucleus."
   ]
  ]
 },
 {
  "id": "retina",
  "system": "senses",
  "title": "The retina and the visual pathway",
  "deck": "The eye",
  "new": true,
  "goal": "Explain phototransduction and locate a lesion from the visual field.",
  "sections": [
   {
    "h": "Rods and cones",
    "html": "<table><thead><tr><th></th><th>Rods</th><th>Cones</th></tr></thead><tbody><tr><td>Light</td><td>Dim (scotopic)</td><td>Bright (photopic)</td></tr><tr><td>Colour</td><td>No</td><td>Yes: blue, green, red</td></tr><tr><td>Detail</td><td>Poor</td><td>Sharp</td></tr><tr><td>Place</td><td>Periphery</td><td>Fovea</td></tr><tr><td>Wiring</td><td>Many rods to one ganglion cell</td><td>One cone to one ganglion cell</td></tr><tr><td>Pigment</td><td>Rhodopsin</td><td>Photopsins</td></tr></tbody></table><p>The <b>fovea</b> has only cones. The <b>blind spot</b>, where the optic nerve leaves, has no receptors.</p>",
    "figs": [
     {
      "f": "eye/image7.jpeg",
      "c": "Structure of a rod and a cone"
     }
    ]
   },
   {
    "h": "Layers",
    "html": "<p>Light crosses the whole retina before it reaches the receptors. Signal: receptor → bipolar cell → ganglion cell → optic nerve. <b>Horizontal</b> cells (GABA) and <b>amacrine</b> cells adjust the signal sideways.</p>",
    "draw": [
     "retinalayers"
    ],
    "figs": [
     {
      "f": "eye/image29.jpeg",
      "c": "Convergence of receptors onto ganglion cells"
     }
    ]
   },
   {
    "h": "Phototransduction",
    "html": "<p class=\"key\">Receptors are depolarised in the dark and hyperpolarised by light.</p><ol><li>Light changes retinal from <i>cis</i> to <i>trans</i>.</li><li>Rhodopsin activates <b>transducin</b>.</li><li>Transducin activates <b>phosphodiesterase</b>.</li><li><b>cGMP falls</b>, so sodium and calcium channels close.</li><li>The cell hyperpolarises and releases <b>less glutamate</b>.</li><li>ON bipolar cells depolarise and the ganglion cell fires.</li></ol>",
    "figs": [
     {
      "f": "eye/image9.png",
      "c": "The rod membrane in the dark and in light"
     }
    ]
   },
   {
    "h": "Adaptation",
    "html": "<table><thead><tr><th></th><th>To light</th><th>To dark</th></tr></thead><tbody><tr><td>Time</td><td>5–10 min</td><td>20–30 min (cones about 10, rods 30)</td></tr><tr><td>Pupil</td><td>Constricts</td><td>Dilates</td></tr><tr><td>Rhodopsin</td><td>Bleached</td><td>Rebuilt from vitamin A</td></tr><tr><td>Active cells</td><td>Cones</td><td>Rods</td></tr></tbody></table><p>Lack of <b>vitamin A</b> causes night blindness.</p>"
   },
   {
    "h": "Colour vision",
    "html": "<p>Three cone types are compared (trichromatic theory), then in pairs: red–green, blue–yellow, white–black. Red–green blindness is <b>X-linked recessive</b>, so mostly in men. Protanopia: no red cones. Deuteranopia: no green. Tritanopia: no blue, very rare.</p>",
    "figs": [
     {
      "f": "eye/image14.png",
      "c": "Absorption of the three cone types"
     }
    ]
   },
   {
    "h": "Ganglion cells",
    "html": "<p><b>X</b> cells (55%): detail and colour. <b>Y</b> cells (5%): fast, movement. <b>W</b> cells (40%): slow, from rods. A few contain <b>melanopsin</b>: they respond to blue light themselves and drive the clock, the pupil and the stop of melatonin.</p>"
   },
   {
    "h": "Pathway and lesions",
    "html": "<p>Nasal fibres cross in the <b>optic chiasm</b>. The left visual field therefore reaches the <b>right</b> brain. Stations: optic nerve → chiasm → optic tract → <b>lateral geniculate nucleus</b> → optic radiation → occipital cortex. In the geniculate nucleus, layers 1, 4, 6 are crossed fibres; 2, 3, 5 are uncrossed.</p>",
    "widget": "fields",
    "figs": [
     {
      "f": "eye/image16.png",
      "c": "From the visual fields to the visual cortex"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Light adaptation",
    "5–10 min"
   ],
   [
    "Dark adaptation",
    "20–30 min"
   ],
   [
    "X, Y, W cells",
    "55%, 5%, 40%"
   ],
   [
    "Crossed layers of the geniculate",
    "1, 4, 6"
   ]
  ],
  "cards": [
   [
    "What does light do to a photoreceptor?",
    "It hyperpolarises it, and glutamate release falls."
   ],
   [
    "Which enzyme does transducin activate?",
    "Phosphodiesterase, which breaks down cGMP."
   ],
   [
    "What is special about the fovea?",
    "Only cones, one cone per ganglion cell, sharpest vision."
   ],
   [
    "What causes the blind spot?",
    "The optic nerve leaves there; no receptors."
   ],
   [
    "Which field defect comes from the optic chiasm?",
    "Bitemporal hemianopia."
   ],
   [
    "Which vitamin is needed for rhodopsin?",
    "Vitamin A."
   ],
   [
    "What do melanopsin ganglion cells control?",
    "The circadian clock, the pupil and melatonin."
   ]
  ],
  "quiz": [
   {
    "q": "A pituitary tumour presses on the chiasm. The patient loses:",
    "o": [
     "Both temporal fields",
     "Both nasal fields",
     "The whole left field",
     "One eye"
    ],
    "e": "The crossing nasal fibres carry the temporal fields."
   },
   {
    "q": "Lesion of the right optic tract causes:",
    "o": [
     "Left homonymous hemianopia",
     "Right homonymous hemianopia",
     "Blind right eye",
     "Bitemporal hemianopia"
    ],
    "e": "The right tract carries the left field of both eyes."
   },
   {
    "q": "In light, cGMP in the rod:",
    "o": [
     "Falls and channels close",
     "Rises and channels open",
     "Does not change",
     "Becomes ATP"
    ],
    "e": "Phosphodiesterase breaks it down."
   },
   {
    "q": "A man confuses red and green. His condition is usually inherited:",
    "o": [
     "X-linked recessive",
     "Autosomal dominant",
     "Autosomal recessive",
     "Mitochondrial"
    ],
    "e": "Men have only one X."
   },
   {
    "q": "Damage to the lower fibres of the optic radiation (temporal lobe) causes loss of the:",
    "o": [
     "Upper quadrant of the opposite field",
     "Lower quadrant of the opposite field",
     "Whole field of one eye",
     "Central vision only"
    ],
    "e": "The lower retina sees the upper field."
   },
   {
    "q": "Macular sparing with homonymous hemianopia suggests damage to the:",
    "o": [
     "Occipital cortex",
     "Optic nerve",
     "Chiasm",
     "Retina"
    ],
    "e": "The macula has a large area and a double blood supply."
   }
  ],
  "checks": [
   [
    "Phosphodiesterase",
    "says it “converts GTP in cGMP”.",
    "guanylate cyclase does that. Phosphodiesterase breaks cGMP down to GMP."
   ],
   [
    "How common colour blindness is",
    "says 10% of men.",
    "about 8% of men of European origin and 0.5% of women."
   ]
  ]
 },
 {
  "id": "hearing",
  "system": "senses",
  "title": "Hearing",
  "deck": "Acoustic and vestibular analyser",
  "new": true,
  "goal": "Follow a sound from the auricle to the cortex and tell the types of deafness apart.",
  "sections": [
   {
    "h": "Outer and middle ear",
    "html": "<table><thead><tr><th>Part</th><th>Job</th></tr></thead><tbody><tr><td>Auricle and canal</td><td>Collect and guide sound</td></tr><tr><td>Eardrum (pars tensa, pars flaccida)</td><td>Turns sound into vibration</td></tr><tr><td>Malleus, incus, stapes</td><td>Carry it to the oval window</td></tr><tr><td>Eustachian tube</td><td>Equalises pressure with the pharynx</td></tr></tbody></table>",
    "draw": [
     "eardraw"
    ],
    "figs": [
     {
      "f": "ear/image7.png",
      "c": "The eardrum seen from outside"
     }
    ]
   },
   {
    "h": "Why we need the ossicles",
    "html": "<p>Sound passes badly from air to fluid. The eardrum is about <b>17 times</b> larger than the oval window and the ossicles act as a lever (<b>1.3</b>): 17 × 1.3 ≈ <b>22 times</b> more pressure.</p><p><b>Attenuation reflex:</b> loud sound contracts the <b>stapedius</b> (CN VII) and <b>tensor tympani</b> (CN V). The chain stiffens and protects the inner ear, mostly from low tones. It is too slow for a gunshot. Paralysis of the stapedius makes sounds painfully loud: <b>hyperacusis</b>.</p>"
   },
   {
    "h": "The cochlea",
    "html": "<p>The canal makes about 2.5 turns and holds three spaces.</p><table><thead><tr><th>Space</th><th>Fluid</th><th>Rich in</th></tr></thead><tbody><tr><td>Scala vestibuli</td><td>Perilymph</td><td>Sodium</td></tr><tr><td>Scala media</td><td>Endolymph</td><td><b>Potassium</b></td></tr><tr><td>Scala tympani</td><td>Perilymph</td><td>Sodium</td></tr></tbody></table><p>The <b>organ of Corti</b> sits on the basilar membrane under the tectorial membrane. Inner hair cells send the signal; outer hair cells amplify it.</p>",
    "draw": [
     "cochlea"
    ]
   },
   {
    "h": "From vibration to nerve signal",
    "html": "<ol><li>The stapes pushes the oval window; perilymph moves.</li><li>The basilar membrane vibrates.</li><li>Stereocilia bend against the tectorial membrane and tip links open channels.</li><li><b>Potassium enters</b> and the hair cell depolarises.</li><li>Calcium enters and glutamate is released onto the cochlear nerve.</li></ol><p class=\"key\">In hair cells potassium flows <i>in</i>, because endolymph is full of it.</p>"
   },
   {
    "h": "Pitch and loudness",
    "html": "<p><b>Place code:</b> high tones move the <b>base</b>, low tones the <b>apex</b>. Loudness depends on how many fibres fire and how often. The ear hears 20–20 000 Hz. Two cues locate a sound: the difference in <b>time</b> (low tones) and in <b>intensity</b> (high tones).</p>"
   },
   {
    "h": "Pathway",
    "html": "<p>Spiral ganglion → cochlear nuclei → superior olive → lateral lemniscus → inferior colliculus → medial geniculate nucleus → temporal cortex. Above the cochlear nuclei signals run on both sides, so a lesion in one hemisphere does not cause deafness in one ear.</p>"
   },
   {
    "h": "Deafness",
    "html": "<table><thead><tr><th></th><th>Conductive</th><th>Sensorineural</th></tr></thead><tbody><tr><td>Site</td><td>Outer or middle ear</td><td>Cochlea or nerve</td></tr><tr><td>Examples</td><td>Wax, otitis, otosclerosis</td><td>Noise, age, ototoxic drugs</td></tr><tr><td>Rinne</td><td>Bone better than air</td><td>Air better than bone</td></tr><tr><td>Weber</td><td>Louder in the <b>bad</b> ear</td><td>Louder in the <b>good</b> ear</td></tr></tbody></table>",
    "figs": [
     {
      "f": "ear/image25.png",
      "c": "Weber test: fork on the midline"
     },
     {
      "f": "ear/image26.png",
      "c": "Rinne test: bone, then air"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Pressure gain",
    "about 22 times"
   ],
   [
    "Cochlear turns",
    "about 2.5"
   ],
   [
    "Range of hearing",
    "20–20 000 Hz"
   ]
  ],
  "cards": [
   [
    "Which fluid is rich in potassium?",
    "Endolymph, in the scala media."
   ],
   [
    "Which ion depolarises the hair cell?",
    "Potassium, flowing in."
   ],
   [
    "Where are high tones detected?",
    "At the base of the cochlea."
   ],
   [
    "Which nerve supplies the stapedius?",
    "CN VII, the facial nerve."
   ],
   [
    "Which relay of hearing is in the thalamus?",
    "The medial geniculate nucleus."
   ],
   [
    "Weber louder in the bad ear means what?",
    "Conductive hearing loss on that side."
   ],
   [
    "How much do the ossicles and eardrum raise pressure?",
    "About 22 times."
   ]
  ],
  "quiz": [
   {
    "q": "Facial nerve palsy with painful loud sounds is due to loss of the:",
    "o": [
     "Stapedius",
     "Tensor tympani",
     "Levator veli palatini",
     "Outer hair cells"
    ],
    "e": "The stapes is no longer held back."
   },
   {
    "q": "A worker loses high tones first. The damage is at the:",
    "o": [
     "Base of the cochlea",
     "Apex of the cochlea",
     "Eardrum",
     "Eustachian tube"
    ],
    "e": "Noise and age damage the base first."
   },
   {
    "q": "Right ear: bone better than air. Weber goes to the right. Diagnosis:",
    "o": [
     "Right conductive loss",
     "Right sensorineural loss",
     "Left conductive loss",
     "Normal hearing"
    ],
    "e": "Both tests agree."
   },
   {
    "q": "Which structure equalises middle ear pressure?",
    "o": [
     "Eustachian tube",
     "Round window",
     "Helicotrema",
     "Semicircular canal"
    ],
    "e": "It opens when you swallow."
   },
   {
    "q": "A lesion of the left auditory cortex causes:",
    "o": [
     "No deafness in one ear",
     "Deaf left ear",
     "Deaf right ear",
     "Total deafness"
    ],
    "e": "Each cortex receives both ears."
   }
  ],
  "checks": [
   [
    "What depolarises the hair cell",
    "names calcium channels.",
    "potassium enters first through the tip-link channels; calcium then releases the transmitter."
   ],
   [
    "Helicotrema",
    "says perilymph and endolymph meet there.",
    "scala vestibuli and scala tympani meet there, both perilymph. Endolymph stays separate."
   ],
   [
    "Axis of the cochlea",
    "calls it “columella”.",
    "modiolus."
   ]
  ]
 },
 {
  "id": "balance",
  "system": "senses",
  "title": "Balance",
  "deck": "Acoustic and vestibular analyser",
  "new": true,
  "goal": "Explain which organ senses each head movement, and recognise nystagmus and vertigo.",
  "sections": [
   {
    "h": "Five sensors in each ear",
    "html": "<table><thead><tr><th>Organ</th><th>Senses</th><th>Structure</th></tr></thead><tbody><tr><td>Utricle</td><td>Horizontal linear acceleration, head tilt</td><td>Macula with otoliths</td></tr><tr><td>Saccule</td><td>Vertical linear acceleration</td><td>Macula with otoliths</td></tr><tr><td>Three semicircular canals</td><td>Rotation in three planes</td><td>Ampullary crest with cupula</td></tr></tbody></table><p class=\"key\">Otoliths: straight lines and gravity. Canals: turning.</p>",
    "figs": [
     {
      "f": "ear/image31.jpeg",
      "c": "The maculae lie in two planes"
     }
    ]
   },
   {
    "h": "The hair cell has a direction",
    "html": "<ul><li>Towards the <b>kinocilium</b>: depolarises, fires more.</li><li>Away from it: hyperpolarises, fires less.</li></ul><p>At rest each cell fires at a steady rate, so it can signal both directions.</p>",
    "draw": [
     "haircell"
    ],
    "figs": [
     {
      "f": "ear/image29.jpeg",
      "c": "Bending towards or away from the kinocilium"
     }
    ]
   },
   {
    "h": "Turning the head",
    "html": "<p>When the head turns, endolymph lags behind because of inertia and bends the cupula. After some seconds of steady turning the fluid catches up and the feeling stops. On stopping, the fluid keeps moving and you feel you turn the other way.</p><p>When one side is excited, the matching canal on the other side is inhibited. The brain compares the two.</p>"
   },
   {
    "h": "Pathway",
    "html": "<p>Vestibular (Scarpa's) ganglion → vestibular nuclei → five targets:</p><table><thead><tr><th>Target</th><th>Use</th></tr></thead><tbody><tr><td>Cerebellum</td><td>Coordination</td></tr><tr><td>Spinal cord</td><td>Posture</td></tr><tr><td>Nuclei of III, IV, VI</td><td><b>Vestibulo-ocular reflex</b>: eyes stay on target while the head moves</td></tr><tr><td>Thalamus and cortex</td><td>Awareness of position</td></tr><tr><td>Reticular formation</td><td>Nausea, sweating</td></tr></tbody></table>"
   },
   {
    "h": "Nystagmus and vertigo",
    "html": "<p><b>Nystagmus:</b> slow drift of the eyes, then a fast return. It is named after the <b>fast</b> phase. <b>Vertigo</b> is a false sense of turning.</p><table><thead><tr><th></th><th>Peripheral (ear or nerve)</th><th>Central (brainstem, cerebellum)</th></tr></thead><tbody><tr><td>Vertigo</td><td>Strong, sudden</td><td>Milder, longer</td></tr><tr><td>Hearing loss, tinnitus</td><td>Often</td><td>Rare</td></tr><tr><td>Other neurologic signs</td><td>No</td><td>Often</td></tr></tbody></table><p>Balance uses three inputs: vestibular, vision and proprioception. <b>Romberg test:</b> standing with feet together, the patient closes the eyes. Falling means that the vestibular or proprioceptive input is weak.</p>"
   }
  ],
  "numbers": [
   [
    "Semicircular canals",
    "3 per ear"
   ],
   [
    "Otolith organs",
    "2 per ear"
   ]
  ],
  "cards": [
   [
    "Which organ senses rotation?",
    "The semicircular canals."
   ],
   [
    "Which organ senses vertical acceleration?",
    "The saccule."
   ],
   [
    "Which way must stereocilia bend to excite the cell?",
    "Towards the kinocilium."
   ],
   [
    "What is the vestibulo-ocular reflex for?",
    "It keeps the image still while the head moves."
   ],
   [
    "How is nystagmus named?",
    "After its fast phase."
   ],
   [
    "Where is Scarpa's ganglion?",
    "On the vestibular nerve, in the internal acoustic meatus."
   ]
  ],
  "quiz": [
   {
    "q": "A lift starts to rise. Which organ senses it best?",
    "o": [
     "Saccule",
     "Utricle",
     "Horizontal canal",
     "Cochlea"
    ],
    "e": "Its macula is vertical."
   },
   {
    "q": "A spinning chair stops suddenly. You feel:",
    "o": [
     "Turning in the opposite direction",
     "Turning in the same direction",
     "Nothing",
     "Falling forwards"
    ],
    "e": "The endolymph keeps moving and bends the cupula the other way."
   },
   {
    "q": "The patient falls only when closing the eyes. This suggests a problem of:",
    "o": [
     "Proprioception or the vestibular system",
     "Vision",
     "The motor cortex",
     "Hearing"
    ],
    "e": "Vision was compensating."
   },
   {
    "q": "Strong sudden vertigo with tinnitus and hearing loss points to:",
    "o": [
     "A peripheral cause",
     "A cerebellar cause",
     "A cortical cause",
     "A spinal cause"
    ],
    "e": "Hearing and balance share the inner ear."
   },
   {
    "q": "Otoliths make the macula sensitive to:",
    "o": [
     "Gravity",
     "Sound",
     "Temperature",
     "Rotation"
    ],
    "e": "They are heavier than endolymph."
   }
  ],
  "checks": [
   [
    "Romberg test",
    "describes the patient as sitting.",
    "the classic test is done standing with feet together."
   ]
  ]
 }
);
