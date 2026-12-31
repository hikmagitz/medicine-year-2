// The types of content. Each one has a name, an icon and a colour (--k-… in styles.css), and looks the same everywhere on the site.
// A lesson group is a "lesson" unless "kinds" in subjects.js gives it another type (lab, drawn or review).
import { T } from './lang.js';

const svg = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const KINDS = {
  lesson: { name: T('Lessons', 'Leçons'), one: T('Lesson', 'Leçon'), about: T('Read these first. Each lesson ends with its own quiz.', 'À lire en premier. Chaque leçon se termine par son quiz.'), icon: svg('<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>') },
  lab: { name: T('Practicals', 'Travaux pratiques'), one: T('Practical', 'TP'), about: T('What you do and see in the laboratory sessions.', 'Ce que vous faites et voyez pendant les séances de laboratoire.'), icon: svg('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>') },
  drawn: { name: T('Drawing lessons', 'Leçons en dessins'), one: T('Drawing lesson', 'Leçon en dessins'), about: T('Overview lessons built around labelled drawings.', 'Leçons de synthèse construites autour de dessins légendés.'), icon: svg('<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8.5 19zM14.5 6l3.5 3.5"/>') },
  review: { name: T('Quick review', 'Révision rapide'), one: T('Quick review', 'Révision rapide'), about: T('The essentials only, for the days before the exam.', 'L’essentiel seulement, pour les jours avant l’examen.'), icon: svg('<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>') },
  cards: { name: T('Flashcards', 'Cartes mémoire'), one: T('Flashcard', 'Carte'), icon: svg('<path d="M3 8h13v12H3zM8 8V4h13v12h-5"/>') },
  quiz: { name: 'Quiz', one: 'Quiz', icon: svg('<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4 2.7c-.9.4-1.3 1-1.3 2M12 17.2v.1"/>') },
  pictures: { name: T('Pictures', 'Images'), one: 'Image', icon: svg('<path d="M3 5h18v14H3zM3 16l6-5 4 3 3-2 5 4"/>') },
  words: { name: T('Key words', 'Mots clés'), one: T('Key word', 'Mot clé'), icon: svg('<path d="M4 18L8.5 6h1L14 18M5.5 14h7M16 18h5M16 12h5l-5 6"/>') },
  own: { name: T('My own cards', 'Mes propres cartes'), one: T('My card', 'Ma carte'), icon: svg('<path d="M4 4h16v16H4zM12 8v8M8 12h8"/>') },
  notes: { name: T('My notes', 'Mes notes'), one: T('My note', 'Ma note'), icon: svg('<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>') },
  checks: { name: T('Ask your lecturer', 'À demander au professeur'), one: T('To ask', 'À demander'), icon: svg('<path d="M4 4h16v12h-9l-5 4v-4H4z"/>') },
};
export const LESSON_KINDS = ['lesson', 'lab', 'drawn', 'review'];

// The parts inside a lesson. Each one is shown in its own box, with a label and a colour.
export const BLOCKS = {
  key: { name: T('Key point', 'Point clé'), icon: svg('<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>') },
  formula: { name: T('Formula', 'Formule'), icon: svg('<path d="M18 5H7l6 7-6 7h11"/>') },
  table: { name: T('Table', 'Tableau'), icon: svg('<path d="M3 5h18v14H3zM3 10h18M9 10v9"/>') },
  tool: { name: T('Try it yourself', 'À vous d’essayer'), icon: svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>') },
  drawing: { name: T('Labelled drawing', 'Dessin légendé'), icon: KINDS.drawn.icon },
  slides: { name: T('Pictures from the course', 'Images du cours'), icon: KINDS.pictures.icon },
  numbers: { name: T('Numbers', 'Chiffres'), icon: svg('<path d="M9 4L7 20M17 4l-2 16M4 9h16M4 15h16"/>') },
  ask: { name: T('To check with your lecturer', 'À vérifier avec le professeur'), icon: KINDS.checks.icon },
};
export const block = (b, html) => html ? `<div class="block" data-block="${b}"><p class="blockname">${BLOCKS[b].icon}${BLOCKS[b].name}</p>${html}</div>` : '';
