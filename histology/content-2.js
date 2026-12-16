// Lessons added in December. Same format as content.js: in a quiz, the first option is the correct one.
window.LESSONS.push(
 {
  "id": "contraction",
  "system": "special",
  "title": "How muscle contracts: skeletal, cardiac, smooth",
  "deck": "Lecture 7: Muscle tissue",
  "new": true,
  "goal": "Explain contraction step by step and compare the fine structure of the three muscles.",
  "sections": [
   {
    "h": "What muscle does",
    "html": "<p>Movement, posture, closing hollow organs (smooth muscle sphincters), heat, heartbeat, facial expression, and a store of glycogen. Its properties are <b>contractility, excitability and elasticity</b>.</p>"
   },
   {
    "h": "Skeletal fibre and its wrapping",
    "html": "<p>Fibres form when <b>myoblasts fuse</b>, so each has many nuclei. Their number then stays constant. The cell membrane is the <b>sarcolemma</b>, the cytoplasm the <b>sarcoplasm</b>; it holds glycogen, lipids and red <b>myoglobin</b>, which stores oxygen.</p><p><b>Deep fascia</b> separates groups of muscles; <b>superficial fascia</b> separates muscle from skin.</p>",
    "draw": [
     "wrap"
    ],
    "figs": [
     {
      "f": "l7-21",
      "c": "Skeletal muscle in cross-section"
     }
    ]
   },
   {
    "h": "Filaments",
    "html": "<table><thead><tr><th>Filament</th><th>Proteins</th></tr></thead><tbody><tr><td>Thick</td><td>About 300 <b>myosin</b> molecules</td></tr><tr><td>Thin</td><td><b>Actin</b>, tropomyosin, troponin</td></tr></tbody></table><table><thead><tr><th>Troponin</th><th>Job</th></tr></thead><tbody><tr><td>T</td><td>Binds tropomyosin</td></tr><tr><td>C</td><td>Binds calcium</td></tr><tr><td>I</td><td>Inhibits actin–myosin contact</td></tr></tbody></table>"
   },
   {
    "h": "Neuromuscular junction",
    "html": "<p>The motor axon ends on the <b>motor end plate</b>, a folded part of the sarcolemma. The transmitter is <b>acetylcholine</b>.</p>",
    "figs": [
     {
      "f": "l7-23",
      "c": "Motor nerve endings on skeletal fibres"
     }
    ]
   },
   {
    "h": "Sliding, step by step",
    "html": "<ol><li>The nerve signal releases calcium inside the fibre.</li><li>Calcium binds troponin C; tropomyosin moves and frees the sites on actin.</li><li>Myosin heads attach: <b>cross-bridge</b>.</li><li>The heads pivot: <b>power stroke</b>.</li><li>New <b>ATP</b> binds and the heads let go. The cycle repeats while calcium and ATP last.</li></ol><p class=\"key\">ATP is needed to let go. Without it the muscle stays locked: rigor mortis.</p>"
   },
   {
    "h": "Cardiac muscle",
    "html": "<table><thead><tr><th>Cells</th><th>Job</th></tr></thead><tbody><tr><td>Contractile (99%)</td><td>Pump</td></tr><tr><td>Autorhythmic (1%)</td><td>Start and conduct the beat</td></tr><tr><td>Secretory (atria)</td><td>Release natriuretic peptide</td></tr></tbody></table><table><thead><tr><th>Junction in the intercalated disc</th><th>Links</th><th>Job</th></tr></thead><tbody><tr><td>Fascia adherens</td><td>Actin</td><td>Passes on the force</td></tr><tr><td>Desmosome</td><td>Intermediate filaments</td><td>Holds cells together</td></tr><tr><td>Gap junction</td><td>Cytoplasm</td><td>Passes on the signal</td></tr></tbody></table><p>Gap junctions make the heart a <b>functional syncytium</b>. There are no satellite cells, so dead cells are not replaced. Epimysium is replaced by epicardium.</p>",
    "draw": [
     "disc"
    ],
    "figs": [
     {
      "f": "l7-34",
      "c": "Cardiac muscle, along and across"
     },
     {
      "f": "l7-35",
      "c": "Intercalated discs"
     }
    ]
   },
   {
    "h": "Smooth muscle",
    "html": "<ul><li>Spindle cell, one central nucleus, <b>no sarcomeres and no troponin</b>.</li><li><b>Dense bodies</b> (α-actinin) replace Z discs; desmin and vimentin form a net.</li><li><b>Caveolae</b> let calcium in; the sarcoplasmic reticulum is small.</li><li>Slow, about 10 times slower than striated muscle, and it can still <b>divide</b>.</li></ul><table><thead><tr><th></th><th>Unitary (visceral)</th><th>Multi-unit</th></tr></thead><tbody><tr><td>Gap junctions</td><td>Many</td><td>Few</td></tr><tr><td>Works as</td><td>One sheet</td><td>Single cells</td></tr><tr><td>Place</td><td>Gut, bile ducts, ureter, uterus</td><td>Iris, ciliary muscle, arrector pili</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l7-48",
      "c": "Smooth muscle, longitudinal section"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Troponin subunits",
    "3 (T, C, I)"
   ],
   [
    "Myosin per thick filament",
    "about 300"
   ],
   [
    "Contractile heart cells",
    "99%"
   ],
   [
    "Sarcomere at rest",
    "2.5 µm"
   ]
  ],
  "cards": [
   [
    "Which troponin binds calcium?",
    "Troponin C."
   ],
   [
    "What lets the myosin head detach?",
    "A new ATP molecule."
   ],
   [
    "Name the three junctions of the intercalated disc.",
    "Fascia adherens, desmosome, gap junction."
   ],
   [
    "What replaces Z discs in smooth muscle?",
    "Dense bodies, which contain α-actinin."
   ],
   [
    "Which muscle has no satellite cells?",
    "Cardiac muscle."
   ],
   [
    "Where is multi-unit smooth muscle found?",
    "Iris, ciliary muscle and arrector pili."
   ],
   [
    "What covers the actin sites at rest?",
    "Tropomyosin."
   ]
  ],
  "quiz": [
   {
    "q": "Which junction spreads the electrical signal between heart cells?",
    "o": [
     "Gap junction",
     "Desmosome",
     "Fascia adherens",
     "Tight junction"
    ],
    "e": "Ions pass directly through it."
   },
   {
    "q": "Which protein is absent from smooth muscle?",
    "o": [
     "Troponin",
     "Actin",
     "Myosin",
     "Tropomyosin"
    ],
    "e": "Calmodulin takes its place as the calcium sensor."
   },
   {
    "q": "Why are skeletal fibres multinucleated?",
    "o": [
     "Myoblasts fuse",
     "Nuclei divide without the cell",
     "Cells absorb fibroblasts",
     "Satellite cells stay attached"
    ],
    "e": "Each myoblast brings one nucleus."
   },
   {
    "q": "A scar replaces heart muscle after an infarct because:",
    "o": [
     "Cardiac muscle has no satellite cells",
     "The heart lacks blood vessels",
     "Fibroblasts are absent",
     "Gap junctions prevent repair"
    ],
    "e": "Lost cells are not replaced."
   },
   {
    "q": "Which muscle can divide in the pregnant uterus?",
    "o": [
     "Smooth",
     "Skeletal",
     "Cardiac",
     "None"
    ],
    "e": "Smooth muscle cells keep this ability."
   },
   {
    "q": "Calcium binds to which protein in skeletal muscle?",
    "o": [
     "Troponin C",
     "Tropomyosin",
     "Myosin",
     "Titin"
    ],
    "e": "This moves tropomyosin away."
   }
  ],
  "checks": [
   [
    "Calcium in smooth muscle",
    "says calcium activates contraction but not how.",
    "calcium binds <b>calmodulin</b>, which activates myosin light-chain kinase."
   ]
  ]
 },
 {
  "id": "synapse",
  "system": "special",
  "title": "Neurons, synapses and glia",
  "deck": "Lecture 8: Nervous tissue",
  "new": true,
  "goal": "Describe the parts of a neuron, how signals cross a synapse, and what each glial cell does.",
  "sections": [
   {
    "h": "Parts of a neuron",
    "html": "<table><thead><tr><th>Part</th><th>Contents and role</th></tr></thead><tbody><tr><td>Cell body</td><td>Large pale nucleus, clear nucleolus, Nissl bodies, Golgi, many mitochondria; no division</td></tr><tr><td>Dendrites</td><td>Many, short; <b>graded potentials</b>; spines enlarge the contact area</td></tr><tr><td>Axon hillock</td><td>No Nissl bodies</td></tr><tr><td>Trigger zone</td><td>Adds up all signals and starts the <b>action potential</b></td></tr><tr><td>Axon</td><td>One, up to 100 cm; ends in synaptic knobs</td></tr></tbody></table><p>Neurons need oxygen and glucose all the time: the brain uses about 25% of the oxygen in adults and 50% in children. Nervous tissue of the CNS has no lymphatic vessels of the usual kind.</p><table><thead><tr><th>Cell bodies together</th><th>Name</th></tr></thead><tbody><tr><td>Inside the CNS</td><td>Nucleus</td></tr><tr><td>Outside the CNS</td><td>Ganglion</td></tr></tbody></table><table><thead><tr><th>Myelinated axons together</th><th>Name</th></tr></thead><tbody><tr><td>In the CNS</td><td>Tract</td></tr><tr><td>In the PNS</td><td>Nerve</td></tr></tbody></table>",
    "draw": [
     "neuron"
    ],
    "figs": [
     {
      "f": "l8-8",
      "c": "Nerve cell bodies with Nissl bodies"
     }
    ]
   },
   {
    "h": "Transport along the axon",
    "html": "<table><thead><tr><th>Direction</th><th>Motor</th><th>Cargo</th></tr></thead><tbody><tr><td>Anterograde, to the ending</td><td><b>Kinesin</b></td><td>Vesicles, new proteins</td></tr><tr><td>Retrograde, to the body</td><td><b>Dynein</b></td><td>Growth factors, old membrane, some viruses and toxins</td></tr></tbody></table><p class=\"key\">Kinesin kicks out, dynein drags in.</p>"
   },
   {
    "h": "Kinds of neuron",
    "html": "<p>By function: <b>sensory</b> (afferent), <b>motor</b> (efferent), <b>interneurons</b> (between them). Size goes from 7 µm (cerebellar granule cells) to the large Betz cells of the motor cortex.</p>"
   },
   {
    "h": "Synapses",
    "html": "<table><thead><tr><th></th><th>Electrical</th><th>Chemical</th></tr></thead><tbody><tr><td>Link</td><td>Gap junction</td><td>Cleft and transmitter</td></tr><tr><td>Speed</td><td>Immediate</td><td>Short delay</td></tr><tr><td>Direction</td><td>Both ways</td><td>One way</td></tr></tbody></table><p>By place: axodendritic, axosomatic, axoaxonic. By effect: excitatory or inhibitory.</p><ol><li>The action potential arrives and <b>calcium enters</b> the ending.</li><li>Vesicles release the transmitter.</li><li>It binds receptors on the next cell.</li><li>Ion channels open.</li></ol>",
    "draw": [
     "synapsed"
    ]
   },
   {
    "h": "Glia",
    "html": "<table><thead><tr><th>Cell</th><th>Key facts</th></tr></thead><tbody><tr><td>Astrocyte</td><td>Largest glia, <b>GFAP</b>; end-feet on capillaries; balances K⁺ and removes transmitter; repairs</td></tr><tr><td>Oligodendrocyte</td><td>Most common; myelin for <b>several</b> axons of the CNS</td></tr><tr><td>Microglia</td><td>Small, dark nucleus; phagocytes; present antigens; marker CD68</td></tr><tr><td>Ependymal cell</td><td>Lines ventricles; cilia move CSF; no basal lamina</td></tr><tr><td>Tanycyte</td><td>Special ependymal cell of the third ventricle; carries substances from CSF to blood</td></tr><tr><td>Schwann cell</td><td>Myelin for <b>one</b> segment of one axon of the PNS</td></tr><tr><td>Satellite cell</td><td>Surrounds cell bodies in ganglia</td></tr></tbody></table><p>Glia can divide, so most brain tumours start from glia (<b>gliomas</b>).</p>",
    "draw": [
     "gliad"
    ],
    "figs": [
     {
      "f": "l8-32",
      "c": "Protoplasmic and fibrous astrocytes"
     },
     {
      "f": "l8-33",
      "c": "Astrocytes stained for GFAP"
     },
     {
      "f": "l8-38",
      "c": "Microglia"
     },
     {
      "f": "l8-40",
      "c": "Ependymal cells"
     }
    ]
   },
   {
    "h": "Myelin",
    "html": "<p>Made of wrapped cell membrane: about <b>80% lipid, 20% protein</b>. It insulates and speeds up the signal, which jumps between <b>nodes of Ranvier</b>. <b>Schmidt–Lanterman clefts</b> are bits of Schwann cell cytoplasm left inside the myelin.</p>"
   }
  ],
  "numbers": [
   [
    "Myelin",
    "80% lipid, 20% protein"
   ],
   [
    "Longest axons",
    "about 100 cm"
   ],
   [
    "Smallest neurons",
    "7 µm"
   ]
  ],
  "cards": [
   [
    "Which motor protein carries cargo to the axon ending?",
    "Kinesin."
   ],
   [
    "Which motor protein carries cargo back to the cell body?",
    "Dynein."
   ],
   [
    "Which marker identifies astrocytes?",
    "GFAP."
   ],
   [
    "Which ion triggers transmitter release?",
    "Calcium."
   ],
   [
    "What are Schmidt–Lanterman clefts?",
    "Schwann cell cytoplasm trapped in the myelin."
   ],
   [
    "What is a cluster of nerve cell bodies in the CNS called?",
    "A nucleus; outside the CNS, a ganglion."
   ],
   [
    "Where is the decision to fire made?",
    "In the trigger zone, at the start of the axon."
   ]
  ],
  "quiz": [
   {
    "q": "Rabies virus travels from the muscle to the cell body using:",
    "o": [
     "Dynein",
     "Kinesin",
     "Myosin",
     "Calcium"
    ],
    "e": "Retrograde transport runs towards the cell body."
   },
   {
    "q": "Multiple sclerosis destroys CNS myelin. Which cell made it?",
    "o": [
     "Oligodendrocyte",
     "Schwann cell",
     "Astrocyte",
     "Satellite cell"
    ],
    "e": "Schwann cells work in the PNS."
   },
   {
    "q": "Where are Nissl bodies absent?",
    "o": [
     "Axon hillock",
     "Dendrites",
     "Cell body",
     "Around the nucleus"
    ],
    "e": "This helps to find the start of the axon."
   },
   {
    "q": "Which glial cell has cilia?",
    "o": [
     "Ependymal cell",
     "Microglia",
     "Oligodendrocyte",
     "Satellite cell"
    ],
    "e": "They move cerebrospinal fluid."
   },
   {
    "q": "Which synapse can conduct in both directions?",
    "o": [
     "Electrical",
     "Chemical",
     "Axodendritic chemical",
     "Inhibitory chemical"
    ],
    "e": "Gap junctions are open channels."
   },
   {
    "q": "Most primary brain tumours come from glia because:",
    "o": [
     "Glia can divide",
     "Glia are larger",
     "Neurons have no nucleus",
     "Glia have no membrane"
    ],
    "e": "Mature neurons do not divide."
   }
  ],
  "checks": [
   [
    "Number of neurons",
    "says about one trillion.",
    "about 86 billion in the human brain."
   ],
   [
    "Origin of microglia",
    "says they come from bone marrow monocytes.",
    "they come from yolk sac cells that enter the brain early in the embryo."
   ],
   [
    "Purkinje and Betz cells",
    "lists them as interneurons.",
    "both are projection neurons with long axons; Betz cells are upper motor neurons."
   ]
  ]
 }
);
