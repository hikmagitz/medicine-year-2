# Medicine, year 2

One study site for anatomy, behavioural science, deontology, health promotion, histology, primary health care, physiology and sleep physiology: lessons, interactive tools, quizzes, spaced flashcards, a key-word glossary and printable revision sheets. Bacteriology holds only the reader's own cards.

Open `index.html` in a browser. No installation is needed.

- Each subject has its own folder with `content.js` (lessons, quizzes, flashcards) and `widgets.js` (interactive tools). In quizzes, the first option is the correct one; the site shuffles them.
- Anatomy has one page for each of the 135 final exam topics (lists I–III). Edit `anatomy/topics/ex1.txt`–`ex3.txt`, then run `python anatomy/topics/build.py` to rebuild `anatomy/topics.js`.
- `subjects.js` holds the subject names and lesson groups.
- `widgets-2.js` holds the tools of the primary health care and behavioural science lessons.
- Search covers lessons, sections, flashcards and key words. Key words are the terms in bold in each lesson.
- `drawings.js` holds the labelled drawings and `tools.js` the interactive tools shared by the newer lessons (`content-2.js`).
- "My own cards" keeps the cards a reader writes in their own browser only; they can be moved with a backup file.
- Progress is saved in each visitor's own browser.

Most anatomy explanations come from standard anatomy rather than from lecture material. The slide pictures belong to their original authors and are not covered by any licence given here. This is a student revision aid, not medical advice.
