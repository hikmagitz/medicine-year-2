# Medicine, years 1 and 2

One study site for the first and second years of medicine, sorted by year and semester (Year 2 · Semester 1, Year 1 · Semester 2, Year 1 · Semester 1).

Year 2 · Semester 1 covers anatomy, behavioural science, deontology, health promotion, histology, primary health care, physiology and sleep physiology: lessons, interactive tools, quizzes, spaced flashcards, a key-word glossary and printable revision sheets.

Year 1 covers biochemistry, cell and molecular biology, genetics and medical statistics (semester 1), and physiology, biochemistry, biophysics, first aid, medical communication and history of medicine (semester 2).

Open `index.html` in a browser. No installation is needed.

- Each subject has its own folder with `content.js` (lessons, quizzes, flashcards) and `widgets.js` (interactive tools). In quizzes, the first option is the correct one; the site shuffles them.
- Anatomy has one page for each of the 135 final exam topics (lists I–III). Edit `anatomy/topics/ex1.txt`–`ex3.txt`, then run `python anatomy/topics/build.py` to rebuild `anatomy/topics.js`.
- Notes taken from medical books are in `anatomy/topics/more.txt` and `year1/anatomy/more-*.txt`: one block per topic (`@ topic id`), `^ book code page` for the source and `~ drawing id` for a drawing. The same `build.py` scripts add them to the topic pages. They are paraphrased; page numbers are those of the PDF files.
- Notes from the anatomy classes (lectures, practicals, board drawings) are in `anatomy/topics/class.txt` and `year1/anatomy/class.txt`, same format. They are shown as "From class" sections before the book notes. New cards and questions always go at the end of a topic.
- `subjects.js` holds the subject names, lesson groups and the year and semester (`term`) of each subject. The order of subjects in each semester is set in `ORDER` at the top of `app.js`.
- Year 1 lessons are written in `year1/src/*.txt` (one block per lesson starting with `@ id | group | Title`; the line format is described in `tools/mini.py`). Run `python year1/build.py` to rebuild `year1/*.js`.
- Year 1 anatomy has one page for each final exam topic: 180 in semester 1 (`year1/anatomy/a1.txt`–`a3.txt`) and 159 in semester 2 (`b1.txt`–`b3.txt`); official titles are in `year1/anatomy/titles.json`. Run `python year1/anatomy/build.py` to rebuild `year1/anat1.js` and `year1/anat2.js`.
- After adding lesson groups to `subjects.js`, run `python tools/colors.py` to add their colours to `styles.css`.
- `styles.css` has one accent colour for the whole site (`--accent`); lesson groups only have a small marker colour (`--tone`).
- `widgets-2.js` holds the tools of the primary health care and behavioural science lessons.
- Search covers lessons, sections, flashcards and key words. Key words are the terms in bold in each lesson.
- `notes.js` lets a reader open their own PDF notes. The file is kept in the browser (IndexedDB) and is never uploaded.
- `drawings.js`, `drawings-2.js` (anatomy exam topics) and `drawings-3.js` (redrawn from the class boards) hold the labelled drawings, made for this site, and `tools.js` the interactive tools shared by the newer lessons (`content-2.js`).
- "My own cards" keeps the cards a reader writes in their own browser only; they can be moved with a backup file.
- Progress is saved in each visitor's own browser.

Most anatomy explanations come from standard anatomy rather than from lecture material; sections called “From the books” name the book and page. The year 1 physiology and biophysics lectures are scanned pages, so those lessons follow the lecture titles and past exam questions, explained with standard textbooks. The slide pictures belong to their original authors and are not covered by any licence given here. This is a student revision aid, not medical advice.
