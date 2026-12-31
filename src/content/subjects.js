// The subjects of this site: names, lesson groups and wording. "kinds" gives a group another type than "lesson" (see src/kinds.js). Lessons belong to the subject whose groups contain their "system".
export default {
 "physiology": {
  "name": "Physiology",
  "groups": {
   "heart": "Heart",
   "circulation": "Blood vessels and pressure",
   "lungs": "Lungs"
  },
  "source": "From the presentation",
  "said": "The slide",
  "about": "Heart, circulation and lungs. Slide numbers are shown under each picture.",
  "term": "y2s1"
 },
 "microbio": {
  "name": "Medical microbiology",
  "term": "y2s1",
  "notes": true,
  "groups": {},
  "about": "Your own course notes. Add your PDF below and read it here, next to your lessons."
 },
 "bacteriology": {
  "name": "Bacteriology",
  "groups": {
   "bacgen": "General bacteriology and immunity",
   "bacpath": "Pathogenic bacteria",
   "baclab": "Laboratory practicals",
   "bacrev": "Quick review"
  },
  "kinds": { "baclab": "lab", "bacrev": "review" },
  "source": "From",
  "said": "The lecture",
  "about": "Lectures 1 to 7, Enterobacteriaceae and Neisseria, and the practical sessions: structure, growth, genetics, sterilization, antibiotics, flora, immunity, the main pathogens and how the laboratory identifies them.",
  "term": "y2s1"
 },
 "virology": {
  "name": "Virology and mycology",
  "groups": {
   "virgen": "General virology",
   "virdis": "Viral diseases",
   "myc": "Medical mycology: yeasts and molds",
   "virrev": "Quick review"
  },
  "kinds": { "virrev": "review" },
  "source": "From",
  "said": "The lecture",
  "about": "The two virology lectures, viral hepatitis, HIV and HPV, and the medically important yeasts and molds. Slide numbers are shown under each picture.",
  "term": "y2s1"
 },
 "histology": {
  "name": "Histology",
  "groups": {
   "basics": "Cell and methods",
   "epi": "Epithelium",
   "ct": "Connective tissue, cartilage, bone, blood",
   "special": "Muscle and nerve"
  },
  "source": "From",
  "said": "The slide",
  "about": "Based on lectures 1–8 and practicals 1–7. Slide numbers are shown under each picture.",
  "term": "y2s1"
 },
 "anatomy": {
  "name": "Anatomy",
  "groups": {
   "ex1": "Exam topics I: development, microstructure, vessels and nerves",
   "ex2": "Exam topics II: walls, peritoneum and digestive organs",
   "ex3": "Exam topics III: urinary and genital organs, pelvis",
   "walls": "Drawings: Walls and peritoneum",
   "upper": "Drawings: Upper abdomen",
   "lower": "Drawings: Intestine and vessels",
   "urinary": "Drawings: Kidney and urinary tract",
   "genital": "Drawings: Pelvis and genital organs",
   "embryo": "Drawings: Development"
  },
  "kinds": { "walls": "drawn", "upper": "drawn", "lower": "drawn", "urinary": "drawn", "genital": "drawn", "embryo": "drawn" },
  "source": "Covers",
  "said": "Class notes",
  "about": "All 135 final exam topics of the first semester, one page each (lists I, II and III), followed by the overview lessons with labelled drawings. Most explanations come from standard anatomy; the sections called “From the books” come from medical books, with the page to read. Check details with your own course.",
  "term": "y2s1"
 },
 "sleepcourse": {
  "name": "Sleep physiology",
  "groups": {
   "rest": "Sleep",
   "senses": "Eye, ear and balance"
  },
  "source": "From the presentation",
  "said": "The slide",
  "about": "Sleep, its disorders and the senses, from the sleep physiology course.",
  "term": "y2s1"
 },
 "behaviour": {
  "name": "Behavioural science",
  "groups": {
   "bsbase": "Behaviour and genes",
   "bsbrain": "Brain, chemistry and hormones",
   "bssocial": "Stress, illness and addiction"
  },
  "source": "From",
  "said": "The course",
  "about": "Courses 1 to 8: how genes, brain, hormones, stress and illness shape behaviour.",
  "term": "y2s1"
 },
 "deontology": {
  "name": "Deontology",
  "groups": {
   "research": "Research ethics",
   "life": "Beginning and end of life",
   "rights": "Patients and doctors"
  },
  "source": "From",
  "said": "The lecture",
  "about": "Medical ethics and law. The exam is an essay on one topic: give your own reasoned position, with arguments for and against.",
  "term": "y2s1"
 },
 "health": {
  "name": "Health promotion",
  "groups": {
   "charter": "Origins and the Ottawa Charter",
   "models": "Views and determinants of health"
  },
  "source": "From",
  "said": "The course",
  "about": "Courses 1 to 3: history, definitions, the Ottawa Charter and the determinants of health.",
  "term": "y2s1"
 },
 "phc": {
  "name": "Primary health care",
  "groups": {
   "phcsys": "Health systems and the practice",
   "phccom": "Community and vulnerable groups",
   "phcmethods": "Epidemiology and screening"
  },
  "source": "From",
  "said": "The lecture",
  "about": "Lectures 1 to 8 and the practical case studies.",
  "term": "y2s1"
 },
 "anat2": {
  "name": "Anatomy",
  "term": "y1s2",
  "groups": {
   "yb1": "Exam topics I: skull development, face, mouth, larynx and heart development",
   "yb2": "Exam topics II: skull, cavities, neck muscles, vessels, cranial nerves and glands",
   "yb3": "Exam topics III: lungs, pleura, mediastinum, heart and thoracic vessels and nerves"
  },
  "source": "Covers",
  "said": "The topic list",
  "about": "All 159 final exam topics of the second semester (academic year 2025–2026 list), one page each: head and neck development, the skull and its cavities, neck muscles, vessels, cranial nerves and glands, then the lungs, pleura, mediastinum and heart. The sections called “From class” come from the lectures and practicals. The explanations come from standard anatomy; the sections called “From the books” come from medical books, with the page to read. Check details with your own course."
 },
 "anat1": {
  "name": "Anatomy",
  "term": "y1s1",
  "groups": {
   "ya1": "Exam topics I: embryology and joints",
   "ya2": "Exam topics II: back, thoracic wall and upper limb",
   "ya3": "Exam topics III: abdominal wall and lower limb"
  },
  "source": "Covers",
  "said": "The topic list",
  "about": "All 180 final exam topics of the first semester (academic year 2026–2027 list), one page each: embryology and joints, the back, thoracic wall and upper limb, the abdominal wall and lower limb. The sections called “From class” have class drawings with numbered parts to name, and class notes. The explanations come from standard anatomy; the sections called “From the books” come from medical books, with the page to read. Check details with your own course."
 },
 "biochem1": {
  "name": "Biochemistry",
  "term": "y1s1",
  "groups": {
   "b1mol": "Biomolecules, water and amino acids",
   "b1prot": "Proteins",
   "b1enz": "Enzymes",
   "b1vit": "Vitamins",
   "b1na": "Nucleic acids"
  },
  "source": "From",
  "said": "The course",
  "about": "Structural biochemistry, courses 1 to 12: amino acids, proteins, enzymes, vitamins and nucleic acids."
 },
 "cellbio": {
  "name": "Cell and molecular biology",
  "term": "y1s1",
  "groups": {
   "cbcell": "The cell, cytoskeleton, signalling and nucleus",
   "cbmem": "Membrane, transport and junctions",
   "cblab": "Practical labs"
  },
  "kinds": { "cblab": "lab" },
  "source": "From",
  "said": "The course",
  "about": "Lectures on the cell, membrane, transport, junctions, cytoskeleton, signalling and nucleus, plus the microscopy, staining and cell culture labs."
 },
 "genetics": {
  "name": "Genetics",
  "term": "y1s1",
  "groups": {
   "gnmendel": "Pedigree and Mendel",
   "gnchrom": "Chromosomes and syndromes",
   "gnmol": "Molecular genetics"
  },
  "source": "From",
  "said": "The course",
  "about": "Pedigrees, Mendel's laws, cytogenetics, chromosomal abnormalities and syndromes, FISH, arrays and mutations."
 },
 "stats": {
  "name": "Medical informatics and statistics",
  "term": "y1s1",
  "groups": {
   "stbase": "Statistics with Excel"
  },
  "source": "From",
  "said": "The course",
  "about": "Variables and graphs, frequency tables, descriptive statistics and the confidence interval, as practised in Excel."
 },
 "physio1": {
  "name": "Physiology",
  "term": "y1s2",
  "groups": {
   "p1blood": "Body fluids and blood",
   "p1resp": "Respiration",
   "p1heart": "Heart"
  },
  "source": "From",
  "said": "The lecture",
  "about": "Lectures 1 to 11 and the ECG lecture: body fluids, blood cells, haemostasis, blood groups, respiration and the heart. The slides are scanned pages, so explanations follow standard physiology: check numbers with your course."
 },
 "biochem2": {
  "name": "Biochemistry",
  "term": "y1s2",
  "groups": {
   "b2horm": "Hormones",
   "b2met": "Bioenergetics",
   "b2carb": "Carbohydrate metabolism",
   "b2lip": "Lipid metabolism",
   "b2prot": "Protein and haem metabolism"
  },
  "source": "From",
  "said": "The course",
  "about": "Metabolic biochemistry, courses 1 to 13: hormones, energy, carbohydrates, lipids, proteins, urea and haem."
 },
 "biophys": {
  "name": "Biophysics",
  "term": "y1s2",
  "groups": {
   "bpmech": "Mechanics and blood flow",
   "bpmol": "Water and membranes",
   "bpelec": "Bioelectricity",
   "bpsense": "Vision and hearing"
  },
  "source": "From",
  "said": "The exam paper",
  "about": "The lecture scans have no searchable text, so these pages follow the lecture titles and past exam questions, explained with standard biophysics."
 },
 "firstaid": {
  "name": "First aid",
  "term": "y1s2",
  "groups": {
   "faall": "First aid"
  },
  "source": "From",
  "said": "The course",
  "about": "Resuscitation, special situations, bleeding and fractures. Follow current resuscitation guidelines in practice."
 },
 "medcomm": {
  "name": "Medical communication",
  "term": "y1s2",
  "groups": {
   "mcall": "Medical communication"
  },
  "source": "From",
  "said": "The course",
  "about": "Communication, the doctor–patient relationship, the medical interview and end-of-life care."
 },
 "history": {
  "name": "History of medicine",
  "term": "y1s2",
  "groups": {
   "hmall": "History of medicine"
  },
  "source": "From",
  "said": "The course",
  "about": "The discovery of penicillin."
 }
};
