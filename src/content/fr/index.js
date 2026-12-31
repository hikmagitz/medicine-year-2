// French version of the site's content, loaded only when the reader chooses French (see src/lang.js).
// Lessons are written in fr/src/*.txt and built with fr/build.py. A lesson without a French version stays in English.
import anatomy from './anatomy.js';
import bacteriology from './bacteriology.js';
import behaviour from './behaviour.js';
import deontology from './deontology.js';
import health from './health.js';
import histology from './histology.js';
import phc from './phc.js';
import physiology from './physiology.js';
import sleepcourse from './sleepcourse.js';
import virology from './virology.js';

export const LESSONS_FR = { ...anatomy, ...bacteriology, ...behaviour, ...deontology, ...health, ...histology, ...phc, ...physiology, ...sleepcourse, ...virology };

export const SUBJECTS_FR = {
  physiology: { name: 'Physiologie', source: 'Tiré de la présentation', said: 'La diapositive', about: 'Cœur, circulation et poumons. Le numéro de la diapositive figure sous chaque image.',
    groups: { heart: 'Cœur', circulation: 'Vaisseaux et pression artérielle', lungs: 'Poumons' } },
  microbio: { name: 'Microbiologie médicale', about: 'Vos propres notes de cours. Ajoutez votre PDF ci-dessous et lisez-le ici, à côté de vos leçons.' },
  bacteriology: { name: 'Bactériologie', source: 'Tiré de', said: 'Le cours',
    about: 'Cours 1 à 7, Enterobacteriaceae et Neisseria, et les travaux pratiques : structure, croissance, génétique, stérilisation, antibiotiques, flore, immunité, les principaux pathogènes et leur identification au laboratoire.',
    groups: { bacgen: 'Bactériologie générale et immunité', bacpath: 'Bactéries pathogènes', baclab: 'Travaux pratiques de laboratoire', bacrev: 'Révision rapide' } },
  virology: { name: 'Virologie et mycologie', source: 'Tiré de', said: 'Le cours',
    about: 'Les deux cours de virologie, les hépatites virales, le VIH et le HPV, et les levures et moisissures d’importance médicale. Le numéro de la diapositive figure sous chaque image.',
    groups: { virgen: 'Virologie générale', virdis: 'Maladies virales', myc: 'Mycologie médicale : levures et moisissures', virrev: 'Révision rapide' } },
  histology: { name: 'Histologie', source: 'Tiré de', said: 'La diapositive', about: 'D’après les cours 1 à 8 et les travaux pratiques 1 à 7. Le numéro de la diapositive figure sous chaque image.',
    groups: { basics: 'Cellule et méthodes', epi: 'Épithéliums', ct: 'Tissu conjonctif, cartilage, os, sang', special: 'Muscle et nerf' } },
  anatomy: { name: 'Anatomie', source: 'Couvre', said: 'Notes de cours',
    about: 'Les 135 sujets de l’examen final du premier semestre, une page chacun (listes I, II et III), suivis des leçons de synthèse avec dessins légendés. La plupart des explications viennent de l’anatomie classique ; les sections « Dans les livres » viennent d’ouvrages médicaux, avec la page à lire. Vérifiez les détails avec votre propre cours.',
    groups: { ex1: 'Sujets d’examen I : développement, microstructure, vaisseaux et nerfs', ex2: 'Sujets d’examen II : parois, péritoine et organes digestifs', ex3: 'Sujets d’examen III : organes urinaires et génitaux, bassin',
      walls: 'Dessins : parois et péritoine', upper: 'Dessins : étage sus-mésocolique', lower: 'Dessins : intestin et vaisseaux', urinary: 'Dessins : rein et voies urinaires', genital: 'Dessins : bassin et organes génitaux', embryo: 'Dessins : développement' } },
  sleepcourse: { name: 'Physiologie du sommeil', source: 'Tiré de la présentation', said: 'La diapositive', about: 'Le sommeil, ses troubles et les sens, d’après le cours de physiologie du sommeil.',
    groups: { rest: 'Sommeil', senses: 'Œil, oreille et équilibre' } },
  behaviour: { name: 'Sciences du comportement', source: 'Tiré de', said: 'Le cours', about: 'Cours 1 à 8 : comment les gènes, le cerveau, les hormones, le stress et la maladie façonnent le comportement.',
    groups: { bsbase: 'Comportement et gènes', bsbrain: 'Cerveau, chimie et hormones', bssocial: 'Stress, maladie et addiction' } },
  deontology: { name: 'Déontologie', source: 'Tiré de', said: 'Le cours', about: 'Éthique et droit médical. L’examen est une dissertation sur un sujet : donnez votre propre position argumentée, avec les arguments pour et contre.',
    groups: { research: 'Éthique de la recherche', life: 'Début et fin de vie', rights: 'Patients et médecins' } },
  health: { name: 'Promotion de la santé', source: 'Tiré de', said: 'Le cours', about: 'Cours 1 à 3 : histoire, définitions, la Charte d’Ottawa et les déterminants de la santé.',
    groups: { charter: 'Origines et Charte d’Ottawa', models: 'Conceptions et déterminants de la santé' } },
  phc: { name: 'Soins de santé primaires', source: 'Tiré de', said: 'Le cours', about: 'Cours 1 à 8 et les études de cas des travaux pratiques.',
    groups: { phcsys: 'Systèmes de santé et cabinet', phccom: 'Communauté et groupes vulnérables', phcmethods: 'Épidémiologie et dépistage' } },
};

// Drawing titles. The labels inside the drawings stay in English, the language of the lectures.
export const DRAWINGS_FR = {
  pressures: 'Pression, section et vitesse le long de la circulation', baro: 'Le baroréflexe quand la pression baisse', raas: 'Rénine–angiotensine–aldostérone, et son opposé l’ANP',
  valsalva: 'Pression artérielle et fréquence cardiaque pendant la manœuvre de Valsalva', twoproc: 'Deux processus décident du moment du sommeil', switch: 'L’interrupteur veille–sommeil',
  hypno: 'Une nuit normale', smoke: 'Quatre façons dont le tabac perturbe le sommeil', eyeball: 'Coupe horizontale de l’œil', retinalayers: 'Les cellules de la rétine', eardraw: 'L’oreille',
  cochlea: 'Coupe de la cochlée', haircell: 'Une cellule ciliée, deux directions', wrap: 'Les enveloppes du muscle squelettique', disc: 'Un disque intercalaire', neuron: 'Un motoneurone',
  synapsed: 'Une synapse chimique', gliad: 'Les cellules gliales du système nerveux central', uterusd: 'Utérus, trompes et ovaires, vus de dos', diaphragm: 'Les orifices du diaphragme, vus d’en bas',
  duodpanc: 'Duodénum et pancréas', midrot: 'Rotation de l’anse intestinale primitive : 270° dans le sens antihoraire', portal: 'Formation de la veine porte',
  rectalvessels: 'Vaisseaux du rectum : artères à gauche, veines à droite', liverlobule: 'Une tranche de lobule hépatique', nephronmap: 'Néphrons longs et courts et leurs vaisseaux',
  quadrants: 'Les neuf régions de l’abdomen', refpain: 'Douleur projetée : où les organes se font sentir', abdaorta: 'L’aorte abdominale et ses branches', perineum: 'Le périnée : deux triangles',
  rectussheath: 'La gaine des droits, en coupe : au-dessus et au-dessous de la ligne arquée', periton: 'Le péritoine de profil (femme)',
  peritcross: 'Le péritoine en coupe : au-dessus et au-dessous du mésocôlon transverse', stomachd: 'Estomac et duodénum', gastriclig: 'Les ligaments de l’estomac',
  jejil: 'Jéjunum et iléon : paroi et artères', caecumart: 'Cæcum et appendice : artères (vue antérieure)', appendpoints: 'Les points douloureux de l’appendice', colon: 'Le cadre colique',
  colonsurface: 'Côlon : surface et les trois bandelettes', kidneyfront: 'Ce qui touche la face antérieure de chaque rein', analcanal: 'Rectum et canal anal, en coupe frontale',
  liversegments: 'Les segments du foie, vue antérieure', biliary: 'Voies biliaires et pancréas', pancarteries: 'Tronc cœliaque et artères du pancréas', spleenface: 'Face viscérale de la rate',
  coeltrunk: 'Le tronc cœliaque : trois branches', kidneyd: 'Coupe d’un rein', renalfascia: 'Fascia et graisse du rein, en coupe (côté gauche, vu d’en bas)',
  kidneysegments: 'Les cinq segments du rein (rein droit)', ureterd: 'Où un calcul s’arrête : les trois rétrécissements de l’uretère', ureterpoints: 'Les points douloureux urétéraux',
  malepelvis: 'Bassin masculin, coupe médiane', bladderback: 'Vessie masculine vue de dos, avec le trigone vésical', spermpath: 'Le trajet des spermatozoïdes', cordsection: 'Le cordon spermatique en coupe',
  adnexa: 'Utérus, trompe et ovaire avec leurs ligaments (vue postérieure)', fundalheight: 'Hauteur de l’utérus pendant la grossesse',
  inguinal: 'Le canal inguinal et les deux hernies (côté droit, vue antérieure)', inguinalback: 'Paroi postérieure du canal inguinal et ses ligaments (côté droit, vue antérieure)',
  umbilicalfolds: 'La paroi antérieure vue de dos : plis, fossettes et hernies', heartcond: 'Le système de conduction du cœur', volumes: 'Volumes et capacités pulmonaires',
  cellorg: 'Une cellule et ses organites', osteon: 'Un ostéon de l’os compact', whitecells: 'Les cinq globules blancs',
};

// Puts the French texts in place. Sections, cards and questions are only replaced when their number matches the English lesson,
// so pictures, drawings and saved progress always stay with the right item.
export function apply(L, S, D) {
  for (const l of L) {
    const f = LESSONS_FR[l.id]; if (!f) continue;
    for (const k of ['title', 'goal', 'deck', 'numHead']) if (f[k]) l[k] = f[k];
    if (f.sections?.length === l.sections.length) f.sections.forEach((s, i) => {
      const e = l.sections[i]; e.h = s.h; e.html = s.html;
      if (s.caps && e.figs) e.figs = e.figs.map((g, j) => ({ ...g, c: s.caps[j] ?? g.c }));
    });
    for (const k of ['cards', 'quiz', 'numbers', 'checks']) if (f[k]?.length === l[k].length) l[k] = f[k];
  }
  for (const [k, v] of Object.entries(SUBJECTS_FR)) if (S[k]) Object.assign(S[k], v, { groups: { ...S[k].groups, ...v.groups } });
  for (const [k, t] of Object.entries(DRAWINGS_FR)) if (D[k]) D[k].t = t;
}
