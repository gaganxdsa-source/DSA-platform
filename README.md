# Learning Hub

A MERN learning platform for engineering concepts: step-by-step lessons, lecture videos, coding practice with hidden tests, revision notes, quizzes and flashcards.

## Features
- **Accounts**: sign up, sign in and log out. Every account has its own progress, quiz history, flashcard schedule, mock tests, code drafts and road position. The first account you create takes over any progress saved before accounts existed.
- **DSA Topics** (sidebar): all 18 topics in one place, grouped into 6 study phases in the order you should learn them (Foundations; Arrays, strings and sorting; Linked structures; Recursion and backtracking; Trees and heaps; Advanced problem solving). Cards are numbered and show progress, Start / Continue / Revisit. The order lives in `client/src/models/StudyOrder.js`.
- **Dashboard**: your progress, weak topics, a **Study phases** card with progress for every phase and topic, coding progress and mock history.
- **Road-trip topic pages** (`/topics/:topic`): every topic is a road. A vehicle waits at your current section and drives to the next when you finish one, then the section opens by itself. Seven themed worlds, gems, levels and weather. Scroll or drag to look around. Later sections stay locked until you finish the earlier ones.
- **Small sections**: one section is exactly one thing, a single lecture video or a single practice question.
- **Revision**: Netflix-style rows, one per topic in study order, with sliding video thumbnails and a pop-up player.
- **Search bars** on DSA Topics, Revision, Coding Practice, Revision Notes and My Course. Type several words in any order.
- **Master Path**: the original 21-step Recursion, Backtracking and DP path. Its progress is shared with the road trips.
- **Practice workspace**: statement, hints, solution and progress on the left; a fixed IDE on the right with a language picker, syntax highlighting, line numbers, timer, Run / Submit, Input and Result tabs and a drag-to-resize console. The width between the problem and the compiler can be dragged, and the compiler can go **full screen** (Esc leaves it). Python, Java and C++; input from stdin, output to stdout, like the exam.
- **Mock test with a compiler**: the 3-problem timed test now has the same compiler beside every question.
- **The app's own pop-ups**: confirm dialogs, toast messages for errors and good news, and custom drop-down lists. No browser alert, confirm or select lists. Scroll bars are hidden everywhere.
- **PDF questions as coding problems**: every Questions section of the course (Recursion, Backtracking, DP, Time Complexity, Sorting, Divide & Conquer, Strings, 2D Arrays, Bits, ArrayList, Linked List, OOPS, Stack, Queue, Greedy, Heap, Binary Tree, BST and Graph) shows the PDF and, under it, its questions as real problems with the editor, Run and Submit against hidden tests. Each matching Solutions section shows the worked solutions right in the page. Code examples and solutions open in **Java** first (with a Python switch). The Java solutions live in `server/src/seed/data/challenges/java/*.java.txt`, and the lesson examples' Java versions in `server/src/seed/data/path/javaTwins.js`. More PDFs are added in `client/src/models/PdfQuestions.js` (which problems belong to which PDF) and `server/src/seed/data/challenges/pdfquestions.challenges.js` (the problems themselves).
- **Bookmarks**: every course section has a Bookmark button. Your bookmarks are saved to your account and listed under "Bookmarks" in the left sidebar.
- **Back button** on every page except the Dashboard.
- **Icons**: Ant Design icons everywhere (`client/src/models/AppIcons.js`).
- Revision notes / cheat sheets for 22 topics, 162 coding problems, 147 MCQs, 77 spaced-repetition flashcards, and a course tracker.

## Run it on your computer
Needs Node 20+ and MongoDB running locally (`brew services start mongodb-community` if it is not).

```bash
cd infosys-prep
npm run setup                          # installs root, server and client dependencies
cp server/.env.example server/.env     # then edit server/.env (see "Settings" below)
npm run dev                            # API on :5050, web on http://localhost:5173
```

Open http://localhost:5173 and **create an account**. The study content seeds itself on first start, and again whenever new built-in problems are added (your progress is kept). On your own computer `JWT_SECRET` may stay empty (a fixed development value is used). Never do that on a public server.

Other scripts: `npm run seed` (reseed content), `npm run seed:reset` (also wipe everyone's progress), `npm run build` then `npm start` (one server on :5050 serving the built app).

## Settings (`server/.env`)
`server/.env.example` lists every setting with comments. The real `.env` is ignored by git.

| Variable | What it does |
|---|---|
| `PORT` | Port to listen on (5050 locally; Render sets its own) |
| `HOST` | `127.0.0.1` locally; `0.0.0.0` on a host |
| `NODE_ENV` | `production` on a host: secure cookies, and `JWT_SECRET` becomes mandatory |
| `MONGO_URI` | Local MongoDB or a MongoDB Atlas connection string |
| `JWT_SECRET` | Signs the login cookie. 32+ random characters, required in production |
| `ALLOW_SIGNUP` | `false` stops new accounts being created (set it after you make yours) |
| `SESSION_DAYS` | How long a login lasts (default 30) |
| `CLIENT_ORIGIN` | Allowed browser origins, only if the app is hosted apart from the API |
| `ENABLE_CODE_RUNNER` | `false` switches Run / Submit off |
| `CODE_RUNS_PER_MINUTE` | Run / Submit limit per user |
| `COURSE_DIR` | Folder with your course videos (local use only) |
| `FULL_STACK_DIR` | Folder with the Full Stack videos. Defaults to `Full Stack` next to `COURSE_DIR` (Drive > Full Stack) |
| `SYSTEM_DESIGN_DIR` | Folder with the System Design videos. Defaults to `System Design` next to `COURSE_DIR` (Drive > System Design) |

## Put it on GitHub and deploy it on Render
The repo already contains everything Render needs: `Dockerfile` (Node plus Python, g++ and a JDK for the code runner), `render.yaml` (the Render blueprint), `.dockerignore`, `.gitignore` and `server/.env.example`.

### 1. Push to GitHub
```bash
cd infosys-prep
git init
git add .
git status          # check: no .env, no node_modules, no server/.media-cache in the list
git commit -m "Learning Hub"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/infosys-prep.git
git push -u origin main
```
`.gitignore` keeps out `.env` (secrets), `node_modules`, the built `dist` and `server/.media-cache` (several GB of unpacked videos).

### 2. Create a free database (MongoDB Atlas)
1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. **Database Access**: add a database user with a password.
3. **Network Access**: allow `0.0.0.0/0` (Render's free servers have changing addresses).
4. **Connect, Drivers**: copy the connection string and put the database name in it:
   `mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/infosys_prep?retryWrites=true&w=majority`

### 3. Deploy on Render
1. In Render choose **New, Blueprint** and pick your GitHub repo. Render reads `render.yaml`.
2. When asked, paste the Atlas string as `MONGO_URI`. `JWT_SECRET` is generated for you.
3. Deploy. The first build takes several minutes. The first start loads the study content into Atlas.
4. Open the Render URL, create your account and sign in.

Prefer to click it together by hand? Create a **Web Service**, runtime **Docker**, leave the Dockerfile path as `./Dockerfile`, set the health check path to `/api/health`, and add the environment variables from the table above (`NODE_ENV=production`, `HOST=0.0.0.0`, `MONGO_URI`, `JWT_SECRET`).

### What to know about the hosted version
- **Course videos do not play on Render.** They live in a folder on your computer (Google Drive). Everything else works. Videos still work when you run the app locally.
- **Free plan**: the server sleeps after about 15 minutes without visits, so the first page load after a break takes around a minute. Progress is safe in Atlas.
- **Run / Submit executes code on the server.** The image runs as an unprivileged user, the run is limited by time, output and a per-user rate limit, and only signed-in users can use it. It is still not a full sandbox. If strangers can create accounts on your deployment, either keep the link private or set `ENABLE_CODE_RUNNER=false`.
- Sign-up is open to anyone who has the link. After creating your own account, add `ALLOW_SIGNUP=false` in Render's Environment tab to stop anyone else creating one.
- Passwords are stored as salted scrypt hashes. The login lives in an httpOnly, secure, same-site cookie. Sign-in and sign-up are rate limited.

## Architecture (OOP, single responsibility)
Server: `Model -> Repository (extends BaseRepository, or UserScopedRepository for a user's own data) -> Service -> Controller (extends BaseController) -> Route (extends BaseRoute) -> ApiRouter`, wired by `Container` (manual dependency injection). `Authenticator` checks the login cookie and `RequestContext` remembers who is asking, so a user's repositories only ever see that user's rows. Errors, config, logging and validation are their own classes.

Client: class components only (no hooks). `BasePage` handles loading/error; `NavigationService` wraps the router; `SessionService` knows who is signed in; `NotificationService` draws toasts and confirm dialogs; API classes (`HttpClient`, `BaseApi`, one per resource); domain models (`Countdown`, `Stopwatch`, `QuizSession`, `StudyOrder`, `SyntaxHighlighter`, `SearchMatcher`...).

```
server/src  config core errors middlewares models repositories services controllers routes seed utils
client/src  api models services components(base common layout roadtrip revision code problems quiz flashcards notes mock dashboard) pages styles
```

## Notes
- The pattern (about 3 coding problems in 3 hours, DP / graphs / trees / greedy) comes from third-party prep sites. Check the official notification.
- The six DP zip files in your Drive are about 4.7 GB: unzip them before you need them.
