// Puts all the content of the site together. To add a file: import it here and add it to the right list.
// The order of the lessons is the order in which the site shows them.
import SUBJECTS from './subjects.js';
import physiology from './physiology/content.js';
import physiologyFigures from './physiology/figures.js';
import physiology2 from './physiology/content-2.js';
import physiologyFigures2 from './physiology/figures-2.js';
import physiologyWidgets from './physiology/widgets.js';
import histology from './histology/content.js';
import histologyFigures from './histology/figures.js';
import histology2 from './histology/content-2.js';
import histologyFigures2 from './histology/figures-2.js';
import histologyWidgets from './histology/widgets.js';
import anatomy from './anatomy/content.js';
import anatomy2 from './anatomy/content-2.js';
import anatomyTopics from './anatomy/topics.js';
import anatomyWidgets from './anatomy/widgets.js';
import sleep from './sleep/content.js';
import behaviour from './behaviour/content.js';
import deontology from './deontology/content.js';
import health from './health/content.js';
import phc from './phc/content.js';
import bacteriology from './bacteriology/content.js';
import virology from './virology/content.js';
import virologyFigures from './virology/figures.js';
import physio1 from './year1/physio1.js';
import biochem2 from './year1/biochem2.js';
import biophys from './year1/biophys.js';
import firstaid from './year1/firstaid.js';
import medcomm from './year1/medcomm.js';
import history from './year1/history.js';
import anat1 from './year1/anat1.js';
import anat2 from './year1/anat2.js';
import anatomy1Figures from './year1/anatomy/figures.js';
import biochem1 from './year1/biochem1.js';
import cellbio from './year1/cellbio.js';
import genetics from './year1/genetics.js';
import stats from './year1/stats.js';
import healthWidgets from '../widgets/health.js';
import sharedWidgets from '../widgets/shared.js';
import { DRAWINGS } from '../drawings/drawings.js';
import '../drawings/drawings-2.js';
import '../drawings/drawings-3.js';

const LESSONS = [
  ...physiology,
  ...physiology2,
  ...histology,
  ...histology2,
  ...anatomy,
  ...anatomy2,
  ...anatomyTopics,
  ...sleep,
  ...behaviour,
  ...deontology,
  ...health,
  ...phc,
  ...bacteriology,
  ...virology,
  ...physio1,
  ...biochem2,
  ...biophys,
  ...firstaid,
  ...medcomm,
  ...history,
  ...anat1,
  ...anat2,
  ...biochem1,
  ...cellbio,
  ...genetics,
  ...stats,
];
const FIGS = { ...physiologyFigures, ...physiologyFigures2, ...histologyFigures, ...histologyFigures2, ...virologyFigures, ...anatomy1Figures };
const WIDGETS = { ...physiologyWidgets, ...histologyWidgets, ...anatomyWidgets, ...healthWidgets, ...sharedWidgets };

export { DRAWINGS, FIGS, LESSONS, SUBJECTS, WIDGETS };
