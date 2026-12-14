// Lessons, quizzes and flashcards. In a quiz, the first option is the correct one; the site shuffles them.
window.LESSONS.push(
 {
  "id": "cell",
  "system": "basics",
  "title": "The cell",
  "deck": "Lecture 1: Introduction, cell biology",
  "goal": "Link each organelle to its job, so you can predict what a cell does from how it looks.",
  "sections": [
   {
    "h": "Organelles and what they do",
    "html": "<table><thead><tr><th>Structure</th><th>Main job</th></tr></thead><tbody><tr><td>Plasma membrane</td><td>Phospholipid bilayer with cholesterol and proteins (fluid mosaic); transport, signalling, adhesion</td></tr><tr><td>Nucleus</td><td>Stores DNA; the nucleolus makes ribosomal RNA</td></tr><tr><td>Free ribosomes</td><td>Proteins for the cytoplasm</td></tr><tr><td>Rough ER</td><td>Secretory, membrane and lysosomal proteins; first glycosylation</td></tr><tr><td>Smooth ER</td><td>Lipids and steroids, detoxification, calcium storage</td></tr><tr><td>Golgi</td><td>Modifies, sorts and packages proteins</td></tr><tr><td>Mitochondria</td><td>ATP; also apoptosis and reactive oxygen species</td></tr><tr><td>Lysosomes</td><td>Digestion with hydrolytic enzymes, autophagy</td></tr><tr><td>Peroxisomes</td><td>Fatty acid oxidation; catalase breaks down hydrogen peroxide</td></tr></tbody></table><p class=\"key\">Euchromatin is pale and active. Heterochromatin is dark and inactive. A pale nucleus with a clear nucleolus means a busy cell.</p>"
   },
   {
    "h": "Cytoskeleton",
    "html": "<table><thead><tr><th>Filament</th><th>Protein</th><th>Job</th></tr></thead><tbody><tr><td>Microfilaments</td><td>Actin</td><td>Movement, contraction, cytokinesis</td></tr><tr><td>Intermediate filaments</td><td>Keratin, vimentin, desmin, neurofilaments</td><td>Mechanical strength</td></tr><tr><td>Microtubules</td><td>Tubulin</td><td>Transport, mitotic spindle, cilia</td></tr></tbody></table><ul><li>Intermediate filaments identify a tissue: <b>cytokeratin</b> = epithelium, <b>vimentin</b> = connective tissue, <b>desmin</b> = muscle.</li></ul>"
   },
   {
    "h": "Cell cycle and cell death",
    "html": "<p>Interphase is G1 (growth), S (DNA replication) and G2 (preparation). M phase is mitosis and cytokinesis. Checkpoints sit at G1/S, G2/M and the spindle.</p><table><thead><tr><th>Type</th><th>Key feature</th></tr></thead><tbody><tr><td>Apoptosis</td><td>Programmed, caspases, no inflammation</td></tr><tr><td>Necrosis</td><td>Uncontrolled, with inflammation</td></tr><tr><td>Autophagy</td><td>Recycling under stress</td></tr><tr><td>Ferroptosis</td><td>Iron-dependent lipid peroxidation</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l1-25",
      "c": "Phases of the cell cycle"
     }
    ]
   },
   {
    "h": "The four basic tissues",
    "html": "<ul><li><b>Epithelium</b>: attached sheets that cover, line and form glands.</li><li><b>Connective tissue</b>: support and metabolism; mostly matrix.</li><li><b>Muscle</b>: contracts.</li><li><b>Nervous tissue</b>: receives, processes and sends signals.</li></ul>"
   }
  ],
  "numbers": [
   [
    "Basic tissues",
    "4"
   ],
   [
    "Cell cycle phases",
    "G1, S, G2, M"
   ],
   [
    "Peroxisome enzyme",
    "Catalase"
   ]
  ],
  "cards": [
   [
    "Which organelle makes secretory proteins?",
    "The rough endoplasmic reticulum."
   ],
   [
    "Which organelle stores calcium and makes steroids?",
    "The smooth endoplasmic reticulum."
   ],
   [
    "Which intermediate filament marks epithelium, connective tissue and muscle?",
    "Cytokeratin, vimentin and desmin."
   ],
   [
    "What happens in S phase?",
    "DNA replication."
   ],
   [
    "How do apoptosis and necrosis differ?",
    "Apoptosis is programmed, uses caspases and causes no inflammation. Necrosis is uncontrolled and inflammatory."
   ],
   [
    "What does the nucleolus make?",
    "Ribosomal RNA."
   ]
  ],
  "quiz": [
   {
    "q": "A cell has abundant rough ER and a large Golgi. What is it probably doing?",
    "o": [
     "Secreting proteins",
     "Storing fat",
     "Making steroids",
     "Contracting"
    ],
    "e": "Rough ER makes secretory proteins and the Golgi packages them."
   },
   {
    "q": "Which protein forms microtubules?",
    "o": [
     "Tubulin",
     "Actin",
     "Desmin",
     "Keratin"
    ],
    "e": "Actin forms microfilaments; desmin and keratin are intermediate filaments."
   },
   {
    "q": "Which type of cell death uses caspases and causes no inflammation?",
    "o": [
     "Apoptosis",
     "Necrosis",
     "Ferroptosis",
     "Autophagy"
    ],
    "e": "Apoptosis is the programmed, clean form."
   },
   {
    "q": "Vimentin is a marker of which tissue?",
    "o": [
     "Connective tissue",
     "Epithelium",
     "Skeletal muscle only",
     "Neurons"
    ],
    "e": "Epithelium expresses cytokeratin instead."
   },
   {
    "q": "Which chromatin is transcriptionally active?",
    "o": [
     "Euchromatin",
     "Heterochromatin",
     "Both equally",
     "Neither"
    ],
    "e": "Euchromatin is open and pale."
   }
  ],
  "checks": []
 },
 {
  "id": "stains",
  "system": "basics",
  "title": "Slides and stains",
  "deck": "Practical 1: Staining in histology",
  "goal": "Name the preparation steps in order and choose the right stain for a target.",
  "sections": [
   {
    "h": "From tissue to slide",
    "html": "<ol><li><b>Harvesting</b>: biopsy or necropsy.</li><li><b>Fixation</b>: formaldehyde stops autolysis and keeps the structure.</li><li><b>Washing</b>, with decalcification for bone and tooth.</li><li><b>Dehydration</b> in alcohols of increasing concentration.</li><li><b>Clearing</b> in xylene or toluene, which mixes with both alcohol and paraffin.</li><li><b>Paraffin embedding</b>.</li><li><b>Sectioning</b> on a microtome, about 5 µm.</li><li><b>Staining</b> and mounting.</li></ol><p class=\"key\">Alcohol replaces water, xylene replaces alcohol, paraffin replaces xylene.</p>"
   },
   {
    "h": "Reactions to dyes",
    "html": "<table><thead><tr><th>Term</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td>Basophilia</td><td>Binds basic dye (hematoxylin), blue-purple</td><td>Nucleus, rough ER, Nissl bodies</td></tr><tr><td>Acidophilia</td><td>Binds acidic dye (eosin), pink</td><td>Cytoplasm, collagen</td></tr><tr><td>Metachromasia</td><td>Changes the colour of the dye</td><td>Mast cell granules in toluidine blue</td></tr></tbody></table>",
    "figs": [
     {
      "f": "p1-18",
      "c": "Skin in hematoxylin-eosin"
     }
    ]
   },
   {
    "h": "Choose the stain",
    "html": "<p>Pick what you want to see.</p>",
    "widget": "stain",
    "figs": [
     {
      "f": "p1-19",
      "c": "Masson trichrome: muscle red, collagen blue"
     },
     {
      "f": "p1-21",
      "c": "PAS reaction"
     },
     {
      "f": "p1-26",
      "c": "Orcein shows elastic fibres"
     }
    ]
   },
   {
    "h": "Stain table",
    "html": "<table><thead><tr><th>Stain</th><th>Shows</th></tr></thead><tbody><tr><td>Hematoxylin-eosin</td><td>Nuclei blue-purple, cytoplasm pink</td></tr><tr><td>Masson trichrome</td><td>Muscle red, collagen blue</td></tr><tr><td>Gömöri trichrome</td><td>Muscle red, collagen green</td></tr><tr><td>PAS</td><td>Glycogen, glycoproteins, basement membrane: magenta</td></tr><tr><td>Alcian blue</td><td>Acidic mucins and glycosaminoglycans: blue</td></tr><tr><td>Mucicarmine</td><td>Mucus: red</td></tr><tr><td>Silver impregnation</td><td>Reticular fibres, neurofibrils: black</td></tr><tr><td>Orcein</td><td>Elastic fibres: brown-red</td></tr><tr><td>Sudan III</td><td>Lipid: orange-red</td></tr><tr><td>May-Grünwald Giemsa</td><td>Blood and marrow cells</td></tr><tr><td>Papanicolaou</td><td>Cytology smears</td></tr></tbody></table>"
   },
   {
    "h": "Antibody stains",
    "html": "<p>Immunohistochemistry uses antibodies, and the DAB product is <b>brown</b>. Cytokeratin marks epithelium, actin marks muscle and myoepithelial cells, collagen IV marks basement membranes, chromogranin A marks neuroendocrine cells and PSA marks prostate.</p>"
   }
  ],
  "numbers": [
   [
    "Section thickness",
    "about 5 µm"
   ],
   [
    "Usual fixative",
    "Formaldehyde"
   ],
   [
    "DAB colour",
    "Brown"
   ]
  ],
  "cards": [
   [
    "What are the three steps between fixation and a paraffin block?",
    "Dehydration in alcohol, clearing in xylene, embedding in paraffin."
   ],
   [
    "What does basophilic mean?",
    "It binds basic dyes such as hematoxylin and looks blue-purple."
   ],
   [
    "Which stain shows elastic fibres?",
    "Orcein."
   ],
   [
    "Which stain shows reticular fibres?",
    "Silver impregnation."
   ],
   [
    "What does PAS stain?",
    "Glycogen and glycoproteins, including basement membranes."
   ],
   [
    "What colour is collagen in Masson and in Gömöri trichrome?",
    "Blue in Masson, green in Gömöri."
   ]
  ],
  "quiz": [
   {
    "q": "Why is xylene used between alcohol and paraffin?",
    "o": [
     "It mixes with both",
     "It stains nuclei",
     "It removes calcium",
     "It fixes proteins"
    ],
    "e": "Paraffin does not mix with alcohol, so xylene bridges them."
   },
   {
    "q": "Which structure is basophilic?",
    "o": [
     "Nissl bodies",
     "Collagen fibres",
     "Red blood cells",
     "Eosinophil granules"
    ],
    "e": "Nissl bodies are rough ER, rich in RNA."
   },
   {
    "q": "Which stain would you choose for goblet cell mucus?",
    "o": [
     "Alcian blue",
     "Orcein",
     "Sudan III",
     "Silver"
    ],
    "e": "Mucins bind Alcian blue, PAS and mucicarmine."
   },
   {
    "q": "In immunohistochemistry with DAB, a positive cell is:",
    "o": [
     "Brown",
     "Green",
     "Blue",
     "Red"
    ],
    "e": "DAB gives a brown product."
   },
   {
    "q": "Bone must be treated with acid before cutting in order to:",
    "o": [
     "Remove calcium",
     "Stop autolysis",
     "Stain collagen",
     "Remove fat"
    ],
    "e": "This step is decalcification."
   }
  ],
  "checks": [
   [
    "Toluidine blue metachromasia",
    "lists non-sulphated mucins as metachromatic.",
    "metachromasia is typical of strongly acidic, mainly sulphated molecules, such as heparin in mast cells."
   ]
  ]
 },
 {
  "id": "epithelium",
  "system": "epi",
  "title": "Covering epithelium",
  "deck": "Lecture 1 and Practical 2: Epithelial tissue",
  "goal": "Name any covering epithelium from its layers and surface cell shape, and say where it is found.",
  "sections": [
   {
    "h": "Features shared by all epithelia",
    "html": "<ul><li>Cells packed closely with very little matrix.</li><li><b>Polarised</b>: apical, lateral and basal domains.</li><li>Rest on a <b>basement membrane</b>.</li><li><b>Avascular</b>, fed by diffusion from connective tissue, but innervated.</li><li>Renew quickly from stem cells near the base.</li></ul><p>They come from all three germ layers.</p>",
    "figs": [
     {
      "f": "l1-42",
      "c": "Polarity of epithelial cells"
     }
    ]
   },
   {
    "h": "Name the epithelium",
    "html": "<p>Choose the arrangement and the shape of the surface cells.</p>",
    "widget": "epi"
   },
   {
    "h": "Types and places",
    "html": "<table><thead><tr><th>Type</th><th>Where</th><th>Job</th></tr></thead><tbody><tr><td>Simple squamous</td><td>Endothelium, mesothelium, alveoli, parietal layer of Bowman's capsule</td><td>Diffusion, filtration</td></tr><tr><td>Simple cuboidal</td><td>Kidney tubules, ovary surface, small ducts, thyroid</td><td>Secretion, absorption</td></tr><tr><td>Simple columnar</td><td>Stomach, intestine, gallbladder; ciliated in uterine tube</td><td>Absorption, secretion</td></tr><tr><td>Pseudostratified ciliated</td><td>Trachea, upper airways</td><td>Moves mucus</td></tr><tr><td>Pseudostratified with stereocilia</td><td>Epididymis</td><td>Absorption</td></tr><tr><td>Stratified squamous, keratinised</td><td>Epidermis</td><td>Protection, dry</td></tr><tr><td>Stratified squamous, non-keratinised</td><td>Mouth, oesophagus, vagina</td><td>Protection, moist</td></tr><tr><td>Stratified cuboidal</td><td>Sweat gland ducts</td><td>Lining of ducts</td></tr><tr><td>Stratified columnar</td><td>Conjunctiva, large salivary ducts</td><td>Protection</td></tr><tr><td>Transitional (urothelium)</td><td>Renal pelvis, ureter, bladder</td><td>Stretch</td></tr></tbody></table><p class=\"key\">Name a stratified epithelium by its surface cells, never by its basal cells.</p><p><b>Epidermis, deep to superficial:</b> basale, spinosum, granulosum, lucidum, corneum.</p>",
    "figs": [
     {
      "f": "p2-11",
      "c": "Simple squamous epithelium: endothelium"
     },
     {
      "f": "p2-15",
      "c": "Simple cuboidal epithelium: surface of the ovary"
     },
     {
      "f": "l1-77",
      "c": "Simple columnar epithelium"
     },
     {
      "f": "p2-21",
      "c": "Layers of thick skin"
     },
     {
      "f": "p2-30",
      "c": "Transitional epithelium (urothelium)"
     },
     {
      "f": "p2-33",
      "c": "Pseudostratified epithelium of the airways"
     }
    ]
   },
   {
    "h": "Apical specialisations",
    "html": "<table><thead><tr><th>Structure</th><th>Core</th><th>Place</th></tr></thead><tbody><tr><td>Microvilli</td><td>Actin</td><td>Small intestine, proximal tubule</td></tr><tr><td>Stereocilia</td><td>Actin, long</td><td>Epididymis, hair cells of the inner ear</td></tr><tr><td>Cilia</td><td>Microtubules, with basal bodies</td><td>Airways, uterine tube</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l1-44",
      "c": "Microvilli, stereocilia and cilia"
     }
    ]
   },
   {
    "h": "Junctions",
    "html": "<table><thead><tr><th>Junction</th><th>Linked to</th><th>Job</th></tr></thead><tbody><tr><td>Tight (zonula occludens)</td><td>Most apical</td><td>Seals; controls the paracellular path</td></tr><tr><td>Zonula adherens</td><td>Actin</td><td>Adhesion belt</td></tr><tr><td>Desmosome (macula adherens)</td><td>Intermediate filaments</td><td>Spot strength</td></tr><tr><td>Gap junction</td><td>Channels</td><td>Passes ions and small molecules</td></tr><tr><td>Hemidesmosome, focal adhesion</td><td>Basal side</td><td>Anchors the cell to the matrix</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l1-57",
      "c": "Anchoring junctions"
     }
    ]
   },
   {
    "h": "Metaplasia",
    "html": "<p>One adult cell type is replaced by another. It is reversible, but if the stimulus persists it can progress to dysplasia and neoplasia.</p><table><thead><tr><th>Place</th><th>From</th><th>To</th><th>Cause</th></tr></thead><tbody><tr><td>Lower oesophagus</td><td>Stratified squamous</td><td>Columnar with goblet cells</td><td>Reflux</td></tr><tr><td>Airways</td><td>Pseudostratified ciliated</td><td>Stratified squamous</td><td>Smoking</td></tr><tr><td>Cervix</td><td>Glandular</td><td>Stratified squamous</td><td>Low pH</td></tr><tr><td>Bladder</td><td>Urothelium</td><td>Stratified squamous</td><td>Stones, parasites</td></tr></tbody></table>"
   }
  ],
  "numbers": [
   [
    "Basal lamina",
    "20–100 nm"
   ],
   [
    "Epidermal layers",
    "5"
   ],
   [
    "Main collagen of basement membrane",
    "Type IV"
   ]
  ],
  "cards": [
   [
    "How do you name an epithelium?",
    "Number of layers first, then the shape of the surface cells."
   ],
   [
    "Where is transitional epithelium found?",
    "The urinary tract: renal pelvis, ureter and bladder."
   ],
   [
    "Why is the tracheal epithelium called pseudostratified?",
    "Nuclei lie at different heights, but every cell touches the basement membrane."
   ],
   [
    "Which junction links to intermediate filaments?",
    "The desmosome."
   ],
   [
    "What is the core of a microvillus and of a cilium?",
    "Actin in a microvillus, microtubules in a cilium."
   ],
   [
    "List the epidermal layers from deep to superficial.",
    "Basale, spinosum, granulosum, lucidum, corneum."
   ],
   [
    "What metaplasia does smoking cause in the airways?",
    "Pseudostratified ciliated to stratified squamous."
   ]
  ],
  "quiz": [
   {
    "q": "What lines blood vessels?",
    "o": [
     "Simple squamous epithelium",
     "Simple cuboidal epithelium",
     "Transitional epithelium",
     "Stratified squamous epithelium"
    ],
    "e": "This lining is the endothelium."
   },
   {
    "q": "Which epithelium lines the oesophagus?",
    "o": [
     "Stratified squamous, non-keratinised",
     "Simple columnar",
     "Pseudostratified ciliated",
     "Stratified squamous, keratinised"
    ],
    "e": "It resists friction and stays moist."
   },
   {
    "q": "Which junction controls paracellular passage?",
    "o": [
     "Zonula occludens",
     "Desmosome",
     "Gap junction",
     "Hemidesmosome"
    ],
    "e": "Tight junctions seal the space between cells."
   },
   {
    "q": "How do epithelial cells get nutrients?",
    "o": [
     "Diffusion from connective tissue",
     "Their own capillaries",
     "Lymphatics",
     "Cilia"
    ],
    "e": "Epithelium is avascular."
   },
   {
    "q": "Pseudostratified epithelium with stereocilia is found in the:",
    "o": [
     "Epididymis",
     "Trachea",
     "Bladder",
     "Gallbladder"
    ],
    "e": "The trachea has true cilia."
   },
   {
    "q": "Reflux changes the lower oesophagus into:",
    "o": [
     "Columnar epithelium with goblet cells",
     "Transitional epithelium",
     "Keratinised squamous epithelium",
     "Simple cuboidal epithelium"
    ],
    "e": "This is Barrett's metaplasia."
   }
  ],
  "checks": [
   [
    "Size of cilia",
    "gives a diameter of 0.25 mm and a length of 5–10 mm.",
    "the unit is micrometres: 0.25 µm by 5–10 µm."
   ],
   [
    "Germ layer of the oesophagus",
    "places the oesophagus among ectodermal epithelia.",
    "the oesophageal lining comes from endoderm (foregut)."
   ],
   [
    "Basement membrane and the light microscope",
    "says it is visible only by electron microscopy.",
    "the basal lamina needs electron microscopy, but the whole basement membrane can be seen with PAS or silver."
   ]
  ]
 },
 {
  "id": "glands",
  "system": "epi",
  "title": "Glandular epithelium",
  "deck": "Lecture 2 and Practical 3: Glands",
  "goal": "Classify a gland by duct, secretory unit, product and way of secretion.",
  "sections": [
   {
    "h": "Exocrine or endocrine",
    "html": "<p><b>Exocrine</b> glands release onto a surface through a duct. <b>Endocrine</b> glands have no duct and release hormones into blood. Secretion has four phases: assimilation, synthesis, storage, secretion.</p>",
    "figs": [
     {
      "f": "l2-5",
      "c": "How exocrine and endocrine glands form"
     }
    ]
   },
   {
    "h": "Shape",
    "html": "<p>Simple = unbranched duct. Compound = branched duct.</p><table><thead><tr><th>Gland type</th><th>Example</th></tr></thead><tbody><tr><td>Unicellular</td><td>Goblet cell</td></tr><tr><td>Simple tubular</td><td>Lieberkühn glands</td></tr><tr><td>Simple coiled tubular</td><td>Sweat gland</td></tr><tr><td>Simple branched tubular</td><td>Gastric glands</td></tr><tr><td>Simple branched alveolar</td><td>Sebaceous gland</td></tr><tr><td>Compound tubular</td><td>Brunner glands</td></tr><tr><td>Compound acinar</td><td>Parotid, exocrine pancreas</td></tr><tr><td>Compound tubuloacinar</td><td>Submandibular, sublingual</td></tr><tr><td>Compound tubuloalveolar</td><td>Prostate</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l2-16",
      "c": "Simple tubular glands of the colon"
     },
     {
      "f": "l2-21",
      "c": "Simple branched tubular glands of the stomach"
     }
    ]
   },
   {
    "h": "Serous and mucous acini",
    "html": "<table><thead><tr><th></th><th>Serous</th><th>Mucous</th></tr></thead><tbody><tr><td>Nucleus</td><td>Round, basal</td><td>Flat, pushed to the base</td></tr><tr><td>Cytoplasm</td><td>Dark, granules at the apex</td><td>Pale</td></tr><tr><td>Lumen</td><td>Narrow</td><td>Wide</td></tr><tr><td>Product</td><td>Watery, enzymes</td><td>Thick, glycoproteins</td></tr><tr><td>Special stains</td><td>–</td><td>PAS and Alcian blue positive</td></tr><tr><td>Example</td><td>Parotid, pancreas</td><td>Brunner glands</td></tr></tbody></table><p><b>Mixed acini</b> have mucous cells in the centre and a crescent of serous cells, the <b>demilune of Gianuzzi</b>.</p>",
    "figs": [
     {
      "f": "l2-25",
      "c": "Serous acini of the pancreas"
     },
     {
      "f": "l2-39",
      "c": "Serous demilunes around mucous cells"
     }
    ]
   },
   {
    "h": "How the product leaves",
    "html": "<table><thead><tr><th>Type</th><th>What is lost</th><th>Example</th></tr></thead><tbody><tr><td>Merocrine</td><td>Nothing, exocytosis</td><td>Pancreas, most sweat glands</td></tr><tr><td>Apocrine</td><td>Part of the apical cytoplasm</td><td>Mammary gland</td></tr><tr><td>Holocrine</td><td>The whole cell</td><td>Sebaceous gland</td></tr></tbody></table><p class=\"key\">Mero = part of the product only, apo = the top, holo = the whole cell.</p>",
    "figs": [
     {
      "f": "l2-41",
      "c": "Apocrine secretion in the mammary gland"
     },
     {
      "f": "l2-42",
      "c": "Holocrine secretion in the sebaceous gland"
     }
    ]
   },
   {
    "h": "Endocrine patterns",
    "html": "<ul><li><b>Follicles</b>: thyroid, which stores its product outside the cells.</li><li><b>Cords</b>: adrenal cortex.</li><li><b>Nests</b>: anterior pituitary.</li><li><b>Islets</b>: endocrine pancreas.</li><li><b>Isolated cells</b>: diffuse neuroendocrine system.</li></ul>",
    "figs": [
     {
      "f": "p3-39",
      "c": "Thyroid follicles"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Phases of secretion",
    "4"
   ],
   [
    "Goblet cell product",
    "Mucin"
   ],
   [
    "Only extracellular hormone store",
    "Thyroid follicle"
   ]
  ],
  "cards": [
   [
    "How do simple and compound glands differ?",
    "A simple gland has an unbranched duct; a compound gland has a branched duct."
   ],
   [
    "What is a serous demilune?",
    "A crescent of serous cells around a mucous acinus in a mixed gland."
   ],
   [
    "Which gland secretes by destroying its cells?",
    "The sebaceous gland (holocrine)."
   ],
   [
    "Give an example of apocrine secretion.",
    "The mammary gland."
   ],
   [
    "Where is the nucleus in a mucous cell?",
    "Flattened against the base."
   ],
   [
    "Which endocrine gland is arranged in follicles?",
    "The thyroid."
   ]
  ],
  "quiz": [
   {
    "q": "A dark acinus with round basal nuclei and a narrow lumen is:",
    "o": [
     "Serous",
     "Mucous",
     "Mixed",
     "Sebaceous"
    ],
    "e": "Serous cells are rich in rough ER and enzyme granules."
   },
   {
    "q": "Which gland is purely serous?",
    "o": [
     "Parotid",
     "Submandibular",
     "Sublingual",
     "Brunner"
    ],
    "e": "The submandibular and sublingual glands are mixed; Brunner glands are mucous."
   },
   {
    "q": "The sweat gland is:",
    "o": [
     "Simple coiled tubular",
     "Compound acinar",
     "Simple branched alveolar",
     "Unicellular"
    ],
    "e": "Its single duct leads to a coiled tube."
   },
   {
    "q": "Merocrine secretion works by:",
    "o": [
     "Exocytosis",
     "Loss of the apex",
     "Cell death",
     "Diffusion through a gap junction"
    ],
    "e": "No cytoplasm is lost."
   },
   {
    "q": "The thyroid stores its product:",
    "o": [
     "Outside the cells, in follicles",
     "In serous demilunes",
     "In cell nuclei",
     "In a duct"
    ],
    "e": "It is the exception among endocrine glands."
   }
  ],
  "checks": [
   [
    "Lacrimal gland",
    "classifies it as simple acinar.",
    "most describe it as a compound tubuloacinar, serous gland."
   ],
   [
    "Submandibular gland",
    "one slide labels it as mucous secretion.",
    "it is mixed, with mainly serous acini."
   ]
  ]
 },
 {
  "id": "ctcells",
  "system": "ct",
  "title": "Connective tissue: cells",
  "deck": "Lecture 3 and Practical 4: Connective tissue",
  "goal": "Recognise each connective tissue cell and say whether it is resident or a visitor.",
  "sections": [
   {
    "h": "General features",
    "html": "<ul><li>Origin: <b>mesoderm</b>, through mesenchyme.</li><li>More matrix than cells, and no contact with a free surface.</li><li>Innervated and vascular. <b>Cartilage is the exception</b>: it has no vessels.</li><li>Components: cells, fibres and ground substance.</li></ul>",
    "figs": [
     {
      "f": "p4-5",
      "c": "Components of connective tissue"
     }
    ]
   },
   {
    "h": "Resident cells",
    "html": "<table><thead><tr><th>Cell</th><th>How it looks</th><th>Job</th></tr></thead><tbody><tr><td>Fibroblast</td><td>Spindle or star shape, pale nucleus, basophilic</td><td>Makes fibres and ground substance</td></tr><tr><td>Fibrocyte</td><td>Thin, dark nucleus, acidophilic</td><td>Resting fibroblast</td></tr><tr><td>White adipocyte</td><td>One large droplet, flat nucleus at the edge (signet ring)</td><td>Stores energy</td></tr><tr><td>Brown adipocyte</td><td>Many droplets, central nucleus, many mitochondria</td><td>Makes heat</td></tr><tr><td>Macrophage</td><td>Large, kidney-shaped nucleus, lysosomes</td><td>Phagocytosis</td></tr><tr><td>Mast cell</td><td>Central nucleus, metachromatic granules, near vessels</td><td>Histamine and heparin; type I allergy</td></tr><tr><td>Reticular cell</td><td>Star shape</td><td>Makes reticular fibres in lymphoid organs</td></tr><tr><td>Melanocyte</td><td>Branched, melanin granules</td><td>Pigment</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l3-19",
      "c": "Fibroblasts in the dermis"
     },
     {
      "f": "l3-24",
      "c": "White adipocytes look empty in HE"
     },
     {
      "f": "p4-26",
      "c": "Mast cells in toluidine blue"
     }
    ]
   },
   {
    "h": "Visiting cells",
    "html": "<p>Plasma cells, lymphocytes, granulocytes and monocytes arrive from blood. A <b>plasma cell</b> has a basophilic cytoplasm, a pale halo by the nucleus and an eccentric \"clock-face\" nucleus. It comes from a B lymphocyte and makes antibodies.</p>",
    "figs": [
     {
      "f": "p4-28",
      "c": "Plasma cells"
     }
    ]
   },
   {
    "h": "The macrophage family",
    "html": "<table><thead><tr><th>Place</th><th>Name</th></tr></thead><tbody><tr><td>Connective tissue</td><td>Histiocyte</td></tr><tr><td>Liver</td><td>Kupffer cell</td></tr><tr><td>Lung</td><td>Alveolar macrophage (dust cell)</td></tr><tr><td>Bone</td><td>Osteoclast</td></tr><tr><td>Brain</td><td>Microglia</td></tr><tr><td>Epidermis</td><td>Langerhans cell</td></tr></tbody></table><p>All are linked to the monocyte or to mononuclear precursors.</p>"
   },
   {
    "h": "Suffixes",
    "html": "<p><b>-blast</b> builds, <b>-cyte</b> maintains, <b>-clast</b> breaks down.</p>"
   }
  ],
  "numbers": [
   [
    "Most common cell",
    "Fibroblast"
   ],
   [
    "Fibroblast length",
    "about 20 µm"
   ],
   [
    "White adipocyte",
    "about 100 µm"
   ]
  ],
  "cards": [
   [
    "Which cell makes connective tissue fibres?",
    "The fibroblast."
   ],
   [
    "How do you recognise a plasma cell?",
    "Basophilic cytoplasm, pale halo and an eccentric clock-face nucleus."
   ],
   [
    "What do mast cell granules contain?",
    "Histamine and heparin."
   ],
   [
    "Why is brown fat brown?",
    "It has many mitochondria and a rich blood supply."
   ],
   [
    "What is the macrophage of the liver called?",
    "The Kupffer cell."
   ],
   [
    "What is the difference between a reticular cell and a reticulocyte?",
    "A reticular cell makes reticular fibres; a reticulocyte is an immature red blood cell."
   ]
  ],
  "quiz": [
   {
    "q": "Which cell comes from a B lymphocyte?",
    "o": [
     "Plasma cell",
     "Mast cell",
     "Macrophage",
     "Fibroblast"
    ],
    "e": "Plasma cells secrete antibodies."
   },
   {
    "q": "Metachromatic granules near a blood vessel suggest a:",
    "o": [
     "Mast cell",
     "Fibrocyte",
     "Adipocyte",
     "Neutrophil"
    ],
    "e": "Heparin causes the metachromasia."
   },
   {
    "q": "Which cell generates heat in the newborn?",
    "o": [
     "Brown adipocyte",
     "White adipocyte",
     "Reticular cell",
     "Histiocyte"
    ],
    "e": "Its mitochondria produce heat."
   },
   {
    "q": "A thin cell with a dark nucleus and little cytoplasm is most likely a:",
    "o": [
     "Fibrocyte",
     "Active fibroblast",
     "Macrophage",
     "Plasma cell"
    ],
    "e": "Dense chromatin means low activity."
   },
   {
    "q": "Which is the macrophage of the central nervous system?",
    "o": [
     "Microglia",
     "Astrocyte",
     "Kupffer cell",
     "Osteoclast"
    ],
    "e": "Astrocytes are not phagocytes of monocyte origin."
   }
  ],
  "checks": [
   [
    "Size of plasma and mast cells",
    "the practical gives 30 µm for a plasma cell; mast cells are 20–30 µm in the lecture but 7–20 µm in the practical.",
    "plasma cells are about 10–20 µm, and mast cells about 7–20 µm."
   ]
  ]
 },
 {
  "id": "ctmatrix",
  "system": "ct",
  "title": "Connective tissue: matrix and types",
  "deck": "Lecture 4 and Practical 4: Fibres and types",
  "goal": "Tell the three fibres apart and recognise each type of connective tissue.",
  "sections": [
   {
    "h": "Ground substance",
    "html": "<p>Water, glycosaminoglycans (GAGs), proteoglycans and adhesive glycoproteins.</p><table><thead><tr><th>Molecule</th><th>Role</th></tr></thead><tbody><tr><td>Hyaluronic acid</td><td>Gel and lubricant: synovial fluid, vitreous body</td></tr><tr><td>Chondroitin sulphate</td><td>Resists compression: cartilage, bone</td></tr><tr><td>Dermatan sulphate</td><td>Skin, tendon, vessels, heart valves</td></tr><tr><td>Keratan sulphate</td><td>Cornea, cartilage, bone</td></tr><tr><td>Heparin</td><td>Mast cell granules</td></tr><tr><td>Heparan sulphate</td><td>Cell surfaces</td></tr></tbody></table><p><b>Fibronectin</b> binds cells to collagen. <b>Laminin</b> fixes epithelial cells to the basal lamina. <b>Integrins</b> cross the membrane and link the matrix to actin. <b>Metalloproteinases</b> degrade the matrix.</p>"
   },
   {
    "h": "Three fibres",
    "html": "<table><thead><tr><th></th><th>Collagen</th><th>Elastic</th><th>Reticular</th></tr></thead><tbody><tr><td>Protein</td><td>Collagen, mainly type I</td><td>Elastin</td><td>Collagen, type III</td></tr><tr><td>Property</td><td>Tensile strength</td><td>Stretch to 150% and recoil</td><td>Fine supporting net</td></tr><tr><td>Stain</td><td>Pink in HE, blue in Masson</td><td>Orcein</td><td>Silver; not seen in HE</td></tr><tr><td>Place</td><td>Tendon, dermis, bone</td><td>Aorta, lung, yellow ligaments</td><td>Lymph node, spleen, marrow, liver</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l4-21",
      "c": "Collagen fibres"
     },
     {
      "f": "p4-33",
      "c": "Elastic fibres of the aorta, orcein"
     },
     {
      "f": "p4-35",
      "c": "Reticular fibres, silver"
     }
    ]
   },
   {
    "h": "Collagen types",
    "html": "<table><thead><tr><th>Type</th><th>Place</th></tr></thead><tbody><tr><td>I</td><td>Bone, tendon, skin (90%)</td></tr><tr><td>II</td><td>Cartilage</td></tr><tr><td>III</td><td>Reticular fibres</td></tr><tr><td>IV</td><td>Basement membrane</td></tr><tr><td>VII</td><td>Anchoring fibrils</td></tr></tbody></table><p class=\"key\">II for cartilage, IV for the floor of the epithelium.</p>"
   },
   {
    "h": "Types of connective tissue",
    "html": "<table><thead><tr><th>Type</th><th>Key feature</th><th>Place</th></tr></thead><tbody><tr><td>Loose</td><td>Cells, fibres and ground substance in equal parts</td><td>Papillary dermis, mucosae</td></tr><tr><td>Dense irregular</td><td>Collagen in all directions</td><td>Reticular dermis, organ capsules</td></tr><tr><td>Dense regular</td><td>Parallel collagen</td><td>Tendons, ligaments, aponeuroses</td></tr><tr><td>Elastic</td><td>Mostly elastic fibres</td><td>Aorta, yellow ligaments</td></tr><tr><td>Reticular</td><td>Reticular cells and fibres</td><td>Lymphoid organs, marrow</td></tr><tr><td>Mucous</td><td>Jelly rich in hyaluronic acid</td><td>Umbilical cord (Wharton's jelly)</td></tr><tr><td>Adipose</td><td>Fat cells</td><td>Hypodermis, around kidneys</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l4-28",
      "c": "Loose connective tissue"
     },
     {
      "f": "l4-32",
      "c": "Dense irregular connective tissue of the dermis"
     },
     {
      "f": "l4-37",
      "c": "Tendon: dense regular connective tissue"
     },
     {
      "f": "p4-50",
      "c": "Mucous connective tissue of the umbilical cord"
     }
    ]
   },
   {
    "h": "Tendon wrapping",
    "html": "<p><b>Endotendineum</b> binds the collagen fascicles, <b>peritendineum</b> covers larger bundles and <b>epitendineum</b> covers the whole tendon. Its cells are tenocytes.</p>"
   }
  ],
  "numbers": [
   [
    "Collagen in body protein",
    "25%"
   ],
   [
    "Type I share of collagen",
    "90%"
   ],
   [
    "Reticular fibre",
    "0.5–2 µm"
   ]
  ],
  "cards": [
   [
    "Which collagen type forms cartilage?",
    "Type II."
   ],
   [
    "Which collagen type forms the basement membrane?",
    "Type IV."
   ],
   [
    "Where is Wharton's jelly and what type of tissue is it?",
    "In the umbilical cord; mucous connective tissue."
   ],
   [
    "Which tissue forms tendons?",
    "Dense regular connective tissue."
   ],
   [
    "What links the matrix to the actin cytoskeleton?",
    "Integrins."
   ],
   [
    "Which fibres form the stroma of lymph nodes?",
    "Reticular fibres, made of type III collagen."
   ]
  ],
  "quiz": [
   {
    "q": "Parallel collagen bundles with flat nuclei between them suggest:",
    "o": [
     "Tendon",
     "Reticular dermis",
     "Lymph node",
     "Umbilical cord"
    ],
    "e": "This is dense regular connective tissue."
   },
   {
    "q": "Which fibre is invisible in HE and black with silver?",
    "o": [
     "Reticular",
     "Elastic",
     "Collagen type I",
     "Keratin"
    ],
    "e": "Silver binds the sugars on reticular fibres."
   },
   {
    "q": "Which GAG is found in mast cell granules?",
    "o": [
     "Heparin",
     "Hyaluronic acid",
     "Keratan sulphate",
     "Dermatan sulphate"
    ],
    "e": "It is highly sulphated."
   },
   {
    "q": "The deep (reticular) dermis is:",
    "o": [
     "Dense irregular",
     "Dense regular",
     "Loose",
     "Mucous"
    ],
    "e": "It resists force from all directions."
   },
   {
    "q": "Which glycoprotein fixes epithelium to the basal lamina?",
    "o": [
     "Laminin",
     "Elastin",
     "Aggrecan",
     "Osteocalcin"
    ],
    "e": "Fibronectin instead binds cells to collagen."
   }
  ],
  "checks": [
   [
    "Thickness of elastic fibres",
    "the practical gives 0.1–5 mm.",
    "the unit is micrometres."
   ]
  ]
 },
 {
  "id": "skeleton",
  "system": "ct",
  "title": "Cartilage and bone",
  "deck": "Lecture 5 and Practical 5: Cartilage and bone",
  "goal": "Compare the three cartilages and explain what each bone cell does.",
  "sections": [
   {
    "h": "Cartilage in general",
    "html": "<p>Chondrocytes sit in <b>lacunae</b> inside a firm matrix. There are no vessels, nerves or lymphatics, so food arrives by diffusion from the <b>perichondrium</b> or synovial fluid. That is why cartilage heals poorly.</p><ul><li><b>Appositional growth</b>: from the perichondrium, adds width.</li><li><b>Interstitial growth</b>: chondrocytes divide inside and form isogenous groups.</li></ul>"
   },
   {
    "h": "Three cartilages",
    "html": "<table><thead><tr><th></th><th>Hyaline</th><th>Elastic</th><th>Fibrocartilage</th></tr></thead><tbody><tr><td>Fibres</td><td>Type II</td><td>Type II and elastic</td><td>Type I and II</td></tr><tr><td>Perichondrium</td><td>Yes, except articular</td><td>Yes</td><td>No</td></tr><tr><td>Look</td><td>Glassy, basophilic</td><td>Yellow, fibres with orcein</td><td>Acidophilic, cells in rows</td></tr><tr><td>Place</td><td>Trachea, ribs, joints, fetal skeleton</td><td>Ear, epiglottis, auditory tube</td><td>Discs, menisci, pubic symphysis</td></tr></tbody></table>",
    "figs": [
     {
      "f": "l5-17",
      "c": "Hyaline cartilage"
     },
     {
      "f": "l5-24",
      "c": "Elastic cartilage"
     },
     {
      "f": "l5-27",
      "c": "Fibrocartilage"
     }
    ]
   },
   {
    "h": "Bone matrix",
    "html": "<ul><li><b>Mineral, about 70%</b>: hydroxyapatite.</li><li><b>Organic, about 30%</b>: called osteoid before it calcifies; 90% is type I collagen.</li><li>Osteocalcin binds calcium; osteonectin links collagen to mineral.</li></ul>"
   },
   {
    "h": "Bone cells",
    "html": "<table><thead><tr><th>Cell</th><th>Origin</th><th>Job</th></tr></thead><tbody><tr><td>Osteoprogenitor</td><td>Mesenchyme</td><td>Divides and becomes an osteoblast</td></tr><tr><td>Osteoblast</td><td>Osteoprogenitor</td><td>Makes osteoid and starts calcification; alkaline phosphatase</td></tr><tr><td>Osteocyte</td><td>Trapped osteoblast</td><td>Maintains matrix, senses load; gap junctions in canaliculi</td></tr><tr><td>Bone-lining cell</td><td>Osteoblast</td><td>Covers resting bone</td></tr><tr><td>Osteoclast</td><td>Fused mononuclear blood-line cells</td><td>Resorbs bone in Howship's lacunae</td></tr></tbody></table><p class=\"key\">Osteoclasts have many nuclei and a ruffled border. They do not come from osteoblasts.</p>",
    "figs": [
     {
      "f": "l5-39",
      "c": "A row of osteoblasts on bone"
     },
     {
      "f": "p5-16",
      "c": "Osteoblasts, osteocytes and an osteoclast"
     }
    ]
   },
   {
    "h": "Coverings and architecture",
    "html": "<p><b>Periosteum</b> covers the outside and is fixed by <b>Sharpey's fibres</b>. <b>Endosteum</b> lines the inner surfaces. Compact bone is about 80% of the skeleton and spongy bone 20%. In compact bone, lamellae circle a Haversian canal to form an <b>osteon</b>.</p>",
    "figs": [
     {
      "f": "l5-32",
      "c": "Structure of a long bone"
     }
    ]
   },
   {
    "h": "Bone formation",
    "html": "<ul><li><b>Intramembranous</b>: directly from mesenchyme.</li><li><b>Endochondral</b>: replaces a cartilage model.</li></ul><p>Growth plate zones: resting, proliferation, hypertrophy, calcification, ossification. Woven bone forms first and is remodelled into lamellar bone.</p>",
    "figs": [
     {
      "f": "l5-50",
      "c": "Zones of the growth plate"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Body calcium in bone",
    "99%"
   ],
   [
    "Mineral part of bone",
    "about 70%"
   ],
   [
    "Osteoblasts that become osteocytes",
    "10–20%"
   ]
  ],
  "cards": [
   [
    "Which cartilage has no perichondrium?",
    "Fibrocartilage, and also articular hyaline cartilage."
   ],
   [
    "Where is elastic cartilage found?",
    "External ear, epiglottis, auditory tube."
   ],
   [
    "What is osteoid?",
    "The organic bone matrix before it calcifies."
   ],
   [
    "Where do osteoclasts come from?",
    "Fusion of mononuclear cells of the blood line."
   ],
   [
    "How do osteocytes communicate?",
    "Through gap junctions between processes in canaliculi."
   ],
   [
    "Which zones does the growth plate have?",
    "Resting, proliferation, hypertrophy, calcification, ossification."
   ]
  ],
  "quiz": [
   {
    "q": "Which cartilage forms the intervertebral disc?",
    "o": [
     "Fibrocartilage",
     "Hyaline",
     "Elastic",
     "Articular"
    ],
    "e": "It resists compression and shear."
   },
   {
    "q": "Which cell is multinucleated and sits in Howship's lacuna?",
    "o": [
     "Osteoclast",
     "Osteoblast",
     "Osteocyte",
     "Chondrocyte"
    ],
    "e": "It resorbs bone."
   },
   {
    "q": "Why does cartilage heal slowly?",
    "o": [
     "It has no blood vessels",
     "It has no cells",
     "It has no collagen",
     "It is fully mineralised"
    ],
    "e": "Nutrients reach it only by diffusion."
   },
   {
    "q": "What fixes the periosteum to bone?",
    "o": [
     "Sharpey's fibres",
     "Reticular fibres",
     "Elastic fibres",
     "Haversian canals"
    ],
    "e": "They are type I collagen bundles."
   },
   {
    "q": "Which ossification replaces a cartilage model?",
    "o": [
     "Endochondral",
     "Intramembranous",
     "Appositional",
     "Interstitial"
    ],
    "e": "Long bones grow this way."
   }
  ],
  "checks": []
 },
 {
  "id": "blood",
  "system": "ct",
  "title": "Blood and bone marrow",
  "deck": "Lecture 6 and Practical 5: Blood",
  "goal": "Identify every blood cell on a smear and follow it back to the marrow.",
  "sections": [
   {
    "h": "Plasma and cells",
    "html": "<p>Plasma is about 54% of blood and cells about 46%. <b>Albumin</b> keeps the colloid osmotic pressure, globulins carry substances or act as antibodies, and clotting factors form clots.</p>"
   },
   {
    "h": "Red cells and platelets",
    "html": "<ul><li><b>Red cell</b>: biconcave disc, about 8 µm, no nucleus, lives 120 days. Spectrin and actin keep its shape.</li><li><b>Platelet</b>: 2–3 µm fragment of a <b>megakaryocyte</b>, lives about 10 days.</li></ul>",
    "figs": [
     {
      "f": "l6-11",
      "c": "Red cells and a platelet"
     }
    ]
   },
   {
    "h": "White cells",
    "html": "<table><thead><tr><th>Cell</th><th>Share</th><th>Nucleus</th><th>Granules</th><th>Job</th></tr></thead><tbody><tr><td>Neutrophil</td><td>60%</td><td>2–5 lobes</td><td>Fine, neutral</td><td>Kills bacteria; forms pus</td></tr><tr><td>Lymphocyte</td><td>27%</td><td>Round, dense</td><td>None specific</td><td>Adaptive immunity</td></tr><tr><td>Monocyte</td><td>8%</td><td>Kidney-shaped, pale</td><td>None specific</td><td>Becomes a macrophage</td></tr><tr><td>Eosinophil</td><td>4%</td><td>2 lobes</td><td>Red-orange</td><td>Parasites, allergy control</td></tr><tr><td>Basophil</td><td>under 1%</td><td>Hidden by granules</td><td>Dark blue-purple</td><td>Histamine, heparin; allergy</td></tr></tbody></table><p class=\"key\">Never Let Monkeys Eat Bananas: neutrophil, lymphocyte, monocyte, eosinophil, basophil, from most to least common.</p><p>The monocyte is the largest, about 16 µm. B and T lymphocytes look the same on a smear.</p>",
    "figs": [
     {
      "f": "l6-19",
      "c": "Two neutrophils"
     },
     {
      "f": "l6-24",
      "c": "Basophil and eosinophil compared"
     }
    ]
   },
   {
    "h": "Reading a smear",
    "html": "<p>May-Grünwald Giemsa uses acidic eosin, which turns haemoglobin pink, and basic methylene blue, which turns nuclei purple.</p>",
    "figs": [
     {
      "f": "p5-24",
      "c": "Granulocytes in May-Grünwald Giemsa"
     }
    ]
   },
   {
    "h": "Hematopoiesis",
    "html": "<p>All blood cells come from the hematopoietic stem cell.</p><ul><li><b>Common lymphoid progenitor</b>: lymphocytes.</li><li><b>Common myeloid progenitor</b>: red cells, platelets, granulocytes, monocytes.</li></ul><p>Sites over time: yolk sac, then liver and spleen, then bone marrow. In adults: pelvis, skull, vertebrae, sternum. Red marrow is active. Yellow marrow is fat and can turn red again after severe blood loss.</p>",
    "figs": [
     {
      "f": "l6-41",
      "c": "Tree of blood cell development"
     },
     {
      "f": "l6-46",
      "c": "Sites of blood formation over life"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Red cell life",
    "120 days"
   ],
   [
    "Platelet life",
    "about 10 days"
   ],
   [
    "Red cell diameter",
    "about 8 µm"
   ],
   [
    "Blood cells made per day",
    "5 × 10¹¹"
   ]
  ],
  "cards": [
   [
    "List white cells from most to least common.",
    "Neutrophil, lymphocyte, monocyte, eosinophil, basophil."
   ],
   [
    "Which cell do platelets come from?",
    "The megakaryocyte."
   ],
   [
    "Which is the largest white cell?",
    "The monocyte."
   ],
   [
    "What do basophil granules contain?",
    "Histamine and heparin."
   ],
   [
    "Where does blood formation begin in the embryo?",
    "In the yolk sac."
   ],
   [
    "Where is red marrow in adults?",
    "Pelvis, skull, vertebrae, sternum and ribs."
   ]
  ],
  "quiz": [
   {
    "q": "A cell with two lobes and red-orange granules is an:",
    "o": [
     "Eosinophil",
     "Neutrophil",
     "Basophil",
     "Monocyte"
    ],
    "e": "Its basic proteins bind eosin."
   },
   {
    "q": "Which cell forms most of pus?",
    "o": [
     "Neutrophil",
     "Lymphocyte",
     "Monocyte",
     "Basophil"
    ],
    "e": "Pus is mostly dead neutrophils."
   },
   {
    "q": "A monocyte that enters tissue becomes a:",
    "o": [
     "Macrophage",
     "Plasma cell",
     "Mast cell",
     "Megakaryocyte"
    ],
    "e": "It joins the mononuclear phagocyte system."
   },
   {
    "q": "Which protein maintains colloid osmotic pressure?",
    "o": [
     "Albumin",
     "Fibrinogen",
     "Haemoglobin",
     "Complement"
    ],
    "e": "It is the most abundant plasma protein."
   },
   {
    "q": "Which progenitor gives rise to lymphocytes?",
    "o": [
     "Common lymphoid progenitor",
     "Common myeloid progenitor",
     "Megakaryocyte",
     "Mesenchymal cell"
    ],
    "e": "The myeloid line gives the other blood cells."
   }
  ],
  "checks": [
   [
    "CO₂ carried on haemoglobin",
    "calls it carboxyhaemoglobin.",
    "CO₂ forms carbaminohaemoglobin. Carboxyhaemoglobin contains carbon monoxide."
   ],
   [
    "Life span of the basophil",
    "gives 1–2 years.",
    "it is usually given as a few days."
   ],
   [
    "Red cell count",
    "gives 5–10 million per µl.",
    "normal adult values are about 4–6 million per µl."
   ]
  ]
 },
 {
  "id": "muscle",
  "system": "special",
  "title": "Muscle tissue",
  "deck": "Practical 6: Muscle tissue",
  "goal": "Tell the three muscles apart in both section planes and explain the sarcomere.",
  "sections": [
   {
    "h": "Three types",
    "html": "<table><thead><tr><th></th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr></thead><tbody><tr><td>Cell</td><td>Long, cylindrical</td><td>Branched</td><td>Spindle-shaped</td></tr><tr><td>Nuclei</td><td>Many, at the edge</td><td>One, central</td><td>One, central</td></tr><tr><td>Striations</td><td>Yes</td><td>Yes</td><td>No</td></tr><tr><td>Special feature</td><td>Thick connective tissue wrapping</td><td>Intercalated discs</td><td>Layers and bundles</td></tr><tr><td>Control</td><td>Voluntary</td><td>Involuntary, rhythmic</td><td>Involuntary, slow</td></tr><tr><td>Place</td><td>Attached to bone</td><td>Heart</td><td>Gut, vessels, bronchi, uterus</td></tr></tbody></table><p class=\"key\">In cross-section, look at the nucleus. At the edge means skeletal, central means cardiac or smooth.</p>",
    "figs": [
     {
      "f": "p6-39",
      "c": "Skeletal, cardiac and smooth muscle compared"
     }
    ]
   },
   {
    "h": "Wrapping of skeletal muscle",
    "html": "<ul><li><b>Epimysium</b>: the whole muscle.</li><li><b>Perimysium</b>: each fascicle.</li><li><b>Endomysium</b>: each fibre.</li></ul><p>They continue into the tendon.</p>"
   },
   {
    "h": "The sarcomere",
    "html": "<p>It runs from <b>Z disc to Z disc</b>, about 2.5 µm at rest. Thin filaments are actin, thick filaments are myosin.</p><table><thead><tr><th>Part</th><th>Contains</th></tr></thead><tbody><tr><td>I band, light</td><td>Actin only</td></tr><tr><td>A band, dark</td><td>Full length of myosin</td></tr><tr><td>H zone</td><td>Myosin only</td></tr><tr><td>M line</td><td>Centre of the A band</td></tr></tbody></table>",
    "widget": "sarcomere"
   },
   {
    "h": "Cardiac and nodal tissue",
    "html": "<p>Intercalated discs join the cells. <b>Nodal tissue</b> is modified cardiac muscle: pale cells with few, poorly organised filaments, which start and conduct the impulse.</p>",
    "figs": [
     {
      "f": "p6-28",
      "c": "Cardiac muscle in longitudinal section"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Resting sarcomere",
    "about 2.5 µm"
   ],
   [
    "Skeletal fibre width",
    "20–100 µm"
   ],
   [
    "Smooth fibre length",
    "20–500 µm"
   ]
  ],
  "cards": [
   [
    "Where are the nuclei in skeletal muscle?",
    "At the edge, just under the sarcolemma."
   ],
   [
    "Which structure is unique to cardiac muscle?",
    "The intercalated disc."
   ],
   [
    "What limits a sarcomere?",
    "Two Z discs."
   ],
   [
    "Which band keeps its length in contraction?",
    "The A band."
   ],
   [
    "What surrounds a fascicle?",
    "The perimysium."
   ],
   [
    "Which muscle has no striations?",
    "Smooth muscle."
   ]
  ],
  "quiz": [
   {
    "q": "During contraction, what shortens?",
    "o": [
     "The I band and H zone",
     "The A band",
     "The myosin filaments",
     "The actin filaments"
    ],
    "e": "Filaments slide, so their own length does not change."
   },
   {
    "q": "Branched striated cells with one central nucleus are:",
    "o": [
     "Cardiac",
     "Skeletal",
     "Smooth",
     "Nodal"
    ],
    "e": "Add intercalated discs and the diagnosis is sure."
   },
   {
    "q": "Which layer surrounds one muscle fibre?",
    "o": [
     "Endomysium",
     "Perimysium",
     "Epimysium",
     "Epineurium"
    ],
    "e": "It is a thin net of reticular fibres."
   },
   {
    "q": "Which zone contains only myosin?",
    "o": [
     "H zone",
     "I band",
     "Z disc",
     "The overlap zone"
    ],
    "e": "It lies in the centre of the A band."
   },
   {
    "q": "Muscle in the wall of the uterus is:",
    "o": [
     "Smooth",
     "Skeletal",
     "Cardiac",
     "Nodal"
    ],
    "e": "It is involuntary and slow."
   }
  ],
  "checks": []
 },
 {
  "id": "nervous",
  "system": "special",
  "title": "Nervous tissue",
  "deck": "Practical 7: Nervous tissue",
  "goal": "Recognise neurons, glia and the organisation of the cord, cerebellum, cortex and nerves.",
  "sections": [
   {
    "h": "The neuron",
    "html": "<ul><li><b>Perikaryon</b>: large pale nucleus, <b>Nissl bodies</b> (rough ER), neurofibrils.</li><li><b>Dendrites</b>: short and branched; receive signals.</li><li><b>Axon</b>: single and long; sends signals.</li></ul><table><thead><tr><th>Type</th><th>Processes</th><th>Place</th></tr></thead><tbody><tr><td>Multipolar</td><td>One axon, many dendrites</td><td>Most neurons</td></tr><tr><td>Bipolar</td><td>One axon, one dendrite</td><td>Retina, olfactory mucosa, inner ear ganglia</td></tr><tr><td>Pseudounipolar</td><td>One process that splits</td><td>Spinal ganglia</td></tr><tr><td>Anaxonic</td><td>Dendrites, no true axon</td><td>Brain, retina</td></tr></tbody></table>",
    "figs": [
     {
      "f": "p7-8",
      "c": "Parts of a neuron"
     },
     {
      "f": "p7-9",
      "c": "Nissl bodies in motor neurons"
     }
    ]
   },
   {
    "h": "Glial cells",
    "html": "<table><thead><tr><th>Cell</th><th>Place</th><th>Job</th></tr></thead><tbody><tr><td>Astrocyte</td><td>CNS</td><td>Support, blood–brain barrier, repair</td></tr><tr><td>Oligodendrocyte</td><td>CNS</td><td>Myelin for several axons</td></tr><tr><td>Microglia</td><td>CNS</td><td>Immune defence</td></tr><tr><td>Ependymal cell</td><td>Ventricles, central canal</td><td>Moves cerebrospinal fluid</td></tr><tr><td>Schwann cell</td><td>PNS</td><td>Myelin for one segment of one axon</td></tr><tr><td>Satellite cell</td><td>Ganglia</td><td>Supports neuron bodies</td></tr></tbody></table><p>Protoplasmic astrocytes are in grey matter, fibrous astrocytes in white matter.</p><p class=\"key\">Myelin: oligodendrocytes in the centre, Schwann cells in the periphery.</p>",
    "figs": [
     {
      "f": "p7-23",
      "c": "Astrocyte"
     }
    ]
   },
   {
    "h": "Stains",
    "html": "<table><thead><tr><th>Stain</th><th>Shows</th></tr></thead><tbody><tr><td>HE</td><td>Cell body only</td></tr><tr><td>Silver</td><td>Processes</td></tr><tr><td>Nissl</td><td>Rough ER</td></tr><tr><td>Osmium tetroxide</td><td>Myelin, black</td></tr></tbody></table>"
   },
   {
    "h": "Spinal cord, cerebellum, cortex",
    "html": "<ul><li><b>Spinal cord</b>: grey matter inside, H-shaped. Anterior horns are motor, posterior horns are sensory.</li><li><b>Cerebellar cortex</b>: molecular layer, Purkinje cells, granular layer.</li><li><b>Cerebral cortex</b>: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.</li></ul>",
    "figs": [
     {
      "f": "p7-33",
      "c": "Spinal cord in cross-section"
     },
     {
      "f": "p7-36",
      "c": "Cerebellar cortex"
     }
    ]
   },
   {
    "h": "Meninges and nerves",
    "html": "<p>Dura mater, arachnoid and pia mater, from outside in. Cerebrospinal fluid lies in the <b>subarachnoid space</b>.</p><p>In a nerve, the <b>epineurium</b> wraps the nerve, the <b>perineurium</b> wraps a fascicle and the <b>endoneurium</b> wraps one fibre. <b>Nodes of Ranvier</b> are the gaps between Schwann cells.</p>",
    "figs": [
     {
      "f": "p7-40",
      "c": "Meninges"
     },
     {
      "f": "p7-42",
      "c": "Wrapping of a peripheral nerve"
     }
    ]
   },
   {
    "h": "Ganglia",
    "html": "<table><thead><tr><th></th><th>Sensory</th><th>Autonomic</th></tr></thead><tbody><tr><td>Neuron</td><td>Pseudounipolar</td><td>Multipolar</td></tr><tr><td>Satellite cells</td><td>Complete ring</td><td>Incomplete ring</td></tr><tr><td>Layout</td><td>Cell bodies outside, fibres inside</td><td>No distinct areas</td></tr></tbody></table>",
    "figs": [
     {
      "f": "p7-48",
      "c": "Sensory and autonomic ganglia"
     }
    ]
   }
  ],
  "numbers": [
   [
    "Cerebral cortex layers",
    "6"
   ],
   [
    "Cerebellar cortex layers",
    "3"
   ],
   [
    "Meninges",
    "3"
   ]
  ],
  "cards": [
   [
    "What are Nissl bodies?",
    "Rough ER and free ribosomes in a neuron."
   ],
   [
    "Which cell makes myelin in the CNS and in the PNS?",
    "Oligodendrocyte in the CNS, Schwann cell in the PNS."
   ],
   [
    "Name the layers of the cerebellar cortex.",
    "Molecular, Purkinje, granular."
   ],
   [
    "Which neurons are in spinal ganglia?",
    "Pseudounipolar neurons."
   ],
   [
    "Which space contains cerebrospinal fluid?",
    "The subarachnoid space."
   ],
   [
    "What wraps a nerve fascicle?",
    "The perineurium."
   ]
  ],
  "quiz": [
   {
    "q": "Which glial cell helps form the blood–brain barrier?",
    "o": [
     "Astrocyte",
     "Microglia",
     "Schwann cell",
     "Ependymal cell"
    ],
    "e": "Its end-feet cover capillaries."
   },
   {
    "q": "Where are the large motor neurons of the cord?",
    "o": [
     "Anterior horns",
     "Posterior horns",
     "White matter",
     "Central canal"
    ],
    "e": "Posterior horns are sensory."
   },
   {
    "q": "Which stain shows myelin in black?",
    "o": [
     "Osmium tetroxide",
     "HE",
     "Nissl",
     "Orcein"
    ],
    "e": "It reacts with lipids."
   },
   {
    "q": "Bipolar neurons are typical of the:",
    "o": [
     "Retina",
     "Spinal ganglia",
     "Anterior horn",
     "Sympathetic ganglia"
    ],
    "e": "Special senses use bipolar neurons."
   },
   {
    "q": "A complete ring of satellite cells around a round neuron suggests a:",
    "o": [
     "Sensory ganglion",
     "Autonomic ganglion",
     "Cerebellar cortex",
     "Peripheral nerve"
    ],
    "e": "In autonomic ganglia the ring is incomplete."
   }
  ],
  "checks": [
   [
    "Number of glial cells",
    "says glia are ten times more numerous than neurons.",
    "recent counts put the ratio in the human brain near one to one."
   ]
  ]
 }
);
