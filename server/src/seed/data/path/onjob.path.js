/** On the Job track: how to work on a ticket in a code base that you did not write.
    Videos ("Ticket to Merge") are made for this app and live in Google Drive > Ticket to Merge.
    The tickets are made up for practice; the bugs, code and command output are real. */
export const onJobSteps = [
  {
    slug: 'onjob-fix-your-first-bug',
    track: 'onjob',
    order: 1,
    level: 'Basic',
    title: 'Fix Your First Bug',
    goal: 'Take a bug ticket in a code base you did not write and carry it to Done: eight stops, one real bug in this app, shown in VS Code.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a doctor and a patient',
        text: `The ticket is the patient saying "it hurts". You do not hand out medicine yet.
1. Read = listen to the complaint.
2. Run and Reproduce = examine, until you can make it hurt yourself.
3. Find and Explain = the diagnosis. It must explain the numbers you measured.
4. Fix = treat the cause, not the symptom.
5. Prove = check the patient again, and check nothing else got worse.
6. Ship = write it down, so the next person knows.

Golden rule: no reproduce, no fix.`,
      },
      {
        type: 'recipe',
        title: 'The eight stops',
        text: `1. Read the ticket two times. Turn it into acceptance criteria you can check.
2. Run the app: read the README, pull, install, start. Make your own branch.
3. Reproduce the bug, and turn it into a number.
4. Find the code: search for the words you see on the screen. Follow one thread.
5. Explain the cause with small experiments, one change at a time.
6. Fix the cause. Then ask: where else did we make the same mistake?
7. Prove it: your acceptance criteria, other widths and pages, and a check that failed before the fix.
8. Ship: read your diff, write a clear commit and pull request, answer the review, then test the live site.`,
      },
      {
        type: 'code',
        title: 'The commands from the lesson',
        text: `git switch main && git pull
npm run setup
npm run dev
git switch -c fix/LH-142-phone-sideways-scroll

git grep -n "Slide through the videos"     # from the screen to the code
git grep -n "rv-strip"
git blame -L 148,151 client/src/styles/base.css

git diff
git push -u origin HEAD

/* in the browser console: how many pixels is the page too wide? */
document.documentElement.scrollWidth - innerWidth`,
      },
      {
        type: 'recipe',
        title: 'The bug in one paragraph',
        text: `On screens up to 900px the page grid had one column written as 1fr. That really means minmax(auto, 1fr): the column may never be narrower than its widest content. The long video rows made it 1180px wide on a 375px screen, so the whole page slid sideways. The fix is grid-template-columns: minmax(0, 1fr), in both phone rules (sidebar shown and hidden).`,
      },
      {
        type: 'tip',
        title: 'Do it yourself',
        text: `Open a page of any project of yours at 375px and measure it with the console line above. In an interview, tell a bug story as Situation, Task, Action, Result.`,
      },
    ],
    mistakes: [
      'Changing code before you have seen the bug happen.',
      'Hiding the symptom with overflow: hidden and calling it fixed.',
      'Fixing only the page named in the ticket, without checking the others.',
      'Writing "fixed bug" as the commit message.',
    ],
    watch: [['Lesson 01 - Fix Your First Bug', 'Ticket to Merge 01 · about 13 minutes', 'Ticket to Merge']],
    challenges: [],
  },
  {
    slug: 'onjob-build-your-first-feature',
    track: 'onjob',
    order: 2,
    level: 'Basic',
    title: 'Build Your First Feature',
    goal: 'Take a story ticket to Done: ask, study, plan in slices, build, prove and ship. The feature is real: the separate video rows on the System Design revision page.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: adding a room to a house',
        text: `A bug is a leak. A feature is a new room.
1. Read and Ask = what does the family need the room for?
2. Study = walk through the house as it is today.
3. Find = where does the room go, and how was the rest of the house built?
4. Plan and Build = one wall at a time, and show them early.
5. Prove = the new room works, and no old door is stuck.
6. Ship = hand over the key, with a short note.

Golden rule: build small, show early. And copy the style of the house.`,
      },
      {
        type: 'recipe',
        title: 'The eight stops for a feature',
        text: `1. Read the story: who, what, and why.
2. Ask about the edges before you code, then write acceptance criteria.
3. Study how it works today, and list what must keep working.
4. Find the place and the pattern: what does the code base already have?
5. Plan thin slices. Each one runs, and each one is a commit.
6. Build slice by slice. Show the first one early. Write the check before the next slice.
7. Prove it: your criteria, the old features, and the pages you did not mean to change.
8. Ship: small commits, a pull request that says why, review, deploy, tell the person who asked.`,
      },
      {
        type: 'code',
        title: 'The heart of the feature (client/src/models/RevisionRows.js)',
        text: `const SECTIONS = [
  { id: 'casefiles', track: 'sysdesign', named: /^Case File \\d/, title: 'Case Files: design real systems' },
  { id: 'lld', track: 'sysdesign', named: /^LLD \\d/, title: 'LLD: Low-Level Design' },
  { id: 'ailab', track: 'sysdesign', named: /^AI \\d/, title: 'AI Lab: how AI works' },
];

export class RevisionRows {
  static of(track) {
    const videos = track.sections.filter((s) => s.type === 'video' && s.kind !== 'pdf');
    const own = SECTIONS.filter((section) => section.track === track.id);
    const sectionOf = (video) => own.find((section) => section.named.test(video.title));
    return [
      { id: track.id, title: track.title, videos: videos.filter((v) => !sectionOf(v)) },
      ...own.map((s) => ({ id: s.id, title: s.title, videos: videos.filter((v) => sectionOf(v) === s) })),
    ].filter((row) => row.videos.length);
  }
}`,
      },
      {
        type: 'recipe',
        title: 'The bug you would have shipped',
        text: `After the rows were split, the Next button after the last video of the first row still offered "Case File 01", from another row. Searching a row name found nothing. The new code was fine: old code still believed one track means one row. When you change the shape of something, find everyone who relies on the old shape.`,
      },
      {
        type: 'tip',
        title: 'Do it yourself',
        text: `Pick a tiny feature in any project and write five questions about it before any code. Then cut it into slices that each run.`,
      },
    ],
    mistakes: [
      'Coding before asking about the edges.',
      'Building everything in one go and showing it at the end.',
      'Writing new screen code when a component already does the job.',
      'Testing only your new lines, not the old features around them.',
    ],
    watch: [['Lesson 02 - Build Your First Feature', 'Ticket to Merge 02 · about 12 minutes', 'Ticket to Merge']],
    challenges: [],
  },
];
