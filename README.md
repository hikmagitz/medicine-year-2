# Medicine, years 1 and 2

One study site for the first and second years of medicine, sorted by year and semester (Year 2 · Semester 1, Year 1 · Semester 2, Year 1 · Semester 1).

Year 2 · Semester 1 covers anatomy, bacteriology, behavioural science, deontology, health promotion, histology, primary health care, physiology, sleep physiology, and virology and mycology: lessons, interactive tools, quizzes, spaced flashcards, a key-word glossary and printable revision sheets.

Year 1 covers biochemistry, cell and molecular biology, genetics and medical statistics (semester 1), and physiology, biochemistry, biophysics, first aid, medical communication and history of medicine (semester 2).

The site is in English and French: the EN / FR switch at the top changes the whole site, and a link ending in `?lang=fr` opens it in French. All Year 2 lessons have a French version; Year 1 stays in English.

Built with [Vite](https://vite.dev). Needs Node.js 20.19+ or 22.12+.

- `npm install` (once), then `npm run dev`: opens the site and refreshes it after each change.
- `npm test`: checks the lessons, questions, pictures and drawings.
- `npm run build`: makes the finished site in `dist/`; `npm run preview` shows it.
- Each push to `main` publishes the site (`.github/workflows/deploy.yml`; Settings > Pages > Source must be "GitHub Actions").

`src/kinds.js` lists the types of content (lessons, practicals, drawing lessons, quick review, flashcards, quiz, pictures, key words) with their names and icons; their colours are at the end of `src/styles.css`. In `src/content/subjects.js`, `"kinds"` gives a lesson group a type other than "lesson".

`src/app.js` is the app, `src/content/index.js` puts the lessons together (add new content files there) and `public/` holds the pictures.

- Each subject has its own folder in `src/content/` with `content.js` (lessons, quizzes, flashcards) and `widgets.js` (interactive tools). In quizzes, the first option is the correct one; the site shuffles them.
- Anatomy has one page for each of the 135 final exam topics (lists I–III). Edit `src/content/anatomy/topics/ex1.txt`–`ex3.txt`, then run `python src/content/anatomy/topics/build.py` to rebuild `src/content/anatomy/topics.js`.
- Notes taken from medical books are in `src/content/anatomy/topics/more.txt` and `src/content/year1/anatomy/more-*.txt`: one block per topic (`@ topic id`), `^ book code page` for the source and `~ drawing id` for a drawing. The same `build.py` scripts add them to the topic pages. They are paraphrased; page numbers are those of the PDF files.
- Notes from the anatomy classes (lectures, practicals, board drawings) are in `src/content/anatomy/topics/class.txt` and `src/content/year1/anatomy/class.txt`, same format. They are shown as "From class" sections before the book notes. New cards and questions always go at the end of a topic.
- Year 1 anatomy also has `src/content/year1/anatomy/class-2.txt` (lecture and practical notes, same format) and `drawings.txt`: the class drawings of `public/anatomy1/images/`, with the topics that show them and the name of each numbered part. Sizes are in `figures.js`. The same `build.py` adds them.
- `src/content/subjects.js` holds the subject names, lesson groups and the year and semester (`term`) of each subject. The order of subjects in each semester is set in `ORDER` at the top of `src/app.js`.
- Year 1 lessons are written in `src/content/year1/src/*.txt` (one block per lesson starting with `@ id | group | Title`; the line format is described in `tools/mini.py`). Run `python src/content/year1/build.py` to rebuild `src/content/year1/*.js`.
- Year 1 anatomy has one page for each final exam topic: 180 in semester 1 (`src/content/year1/anatomy/a1.txt`–`a3.txt`) and 159 in semester 2 (`b1.txt`–`b3.txt`); official titles are in `src/content/year1/anatomy/titles.json`. Run `python src/content/year1/anatomy/build.py` to rebuild `src/content/year1/anat1.js` and `src/content/year1/anat2.js`.
- Bacteriology lessons are written in `src/content/bacteriology/src/*.txt` (same line format as year 1). Run `python src/content/bacteriology/build.py` to rebuild `src/content/bacteriology/content.js`.
- Virology and mycology lessons work the same way: `src/content/virology/src/*.txt`, then `python src/content/virology/build.py`. There, `+ picture | caption` shows a slide picture; its name is a key of `src/content/virology/figures.js`.
- French: the words of the site are written as `T('English', 'Français')` (`src/lang.js`). French lessons are written in `src/content/fr/src/<subject>.txt` (one block per lesson starting with `@ id | Titre`, where id is the English lesson id; same line format as year 1). Run `python src/content/fr/build.py` to rebuild `src/content/fr/*.js`. A French lesson must keep the same number and order of sections, cards, questions, numbers, checks and picture captions as the English one (`npm test` checks this); a lesson without a French version is shown in English. Labels inside the drawings stay in English.
- After adding lesson groups to `src/content/subjects.js`, run `python tools/colors.py` to add their colours to `src/styles.css`.
- `src/styles.css` has one accent colour for the whole site (`--accent`), for light and for dark mode; titles use the Fraunces font in `src/fonts/`; lesson groups only have a small marker colour (`--tone`).
- `src/widgets/health.js` holds the tools of the primary health care and behavioural science lessons.
- Search covers lessons, sections, flashcards and key words. Key words are the terms in bold in each lesson.
- `src/notes.js` lets a reader open their own PDF notes. The file is kept in the browser (IndexedDB) and is never uploaded. A subject with `"notes": true` in `src/content/subjects.js` (Medical microbiology) has no lessons: its page holds the reader's own PDFs.
- `src/drawings/drawings.js`, `drawings-2.js` (anatomy exam topics) and `drawings-3.js` (redrawn from the class boards) hold the labelled drawings, made for this site, and `src/widgets/shared.js` the interactive tools shared by the newer lessons (`content-2.js`).
- "My own cards" keeps the cards a reader writes in their own browser only; they can be moved with a backup file.
- Progress is saved in each visitor's own browser. Students can also sign in (see "Accounts" below) to keep it on all their devices.

## Accounts

Students can sign in to UTMS with Google, or with an email and password. Their progress (lessons read, quiz scores, flashcards, missed questions) is then saved to their account and follows them to their other devices. On first sign-in, the progress already on that device is added to the account. Each new account is asked once for the year of study and the date of birth. Signing in is optional: without an account, everything works as before. PDF notes and "My own cards" always stay on the device.

Accounts use [Firebase](https://firebase.google.com) on its free plan, which needs no credit card. They stay off until `src/firebase-config.js` is filled in. To turn them on (about 10 minutes):

1. Go to https://console.firebase.google.com, sign in with a Google account and click **Create a project**. Name it `utms`. Google Analytics is not needed.
2. **Build > Authentication > Get started**. Under **Sign-in method**, turn on **Google** (choose a support email) and **Email/Password**.
3. **Authentication > Settings > Authorised domains > Add domain**: add `hikmagitz.github.io`.
4. **Build > Firestore Database > Create database**: choose the location nearest to you and **production mode**.
5. In Firestore, open the **Rules** tab, replace everything with the contents of `firestore.rules` and click **Publish**. These rules let each student read and change only their own progress and answers.
6. **Project settings** (gear icon) **> Your apps > Web** (`</>`): register an app called `utms`. Copy `apiKey`, `authDomain`, `projectId` and `appId` into `src/firebase-config.js`. These values are not secret: they are sent to every visitor, and the rules protect the data.
7. Commit and push to `main`. The site is published and a **Sign in** button appears at the top.

Students' answers (year and date of birth) are in Firestore, in the `profiles` collection. Progress is in the `progress` collection. The free plan allows 20,000 saves a day, and the site saves each student's progress at most once a minute, and when the page is hidden or closed. A change made just before closing a tab may only reach the account the next time that device opens the site. Sign-in only works on the published site or with `npm run dev`, not when `index.html` is opened from the folder.

Most anatomy explanations come from standard anatomy rather than from lecture material; sections called “From the books” name the book and page. The year 1 physiology and biophysics lectures are scanned pages, so those lessons follow the lecture titles and past exam questions, explained with standard textbooks. The slide pictures belong to their original authors and are not covered by any licence given here. This is a student revision aid, not medical advice.
