/**
 * The order to study the DSA topics in. Each phase builds on the one before it,
 * for example Recursion comes before Backtracking and Dynamic Programming.
 */
const PHASES = [
  { name: 'Phase 1: Foundations', hint: 'Judge code speed, think in bits, and know the language.', topics: ['time', 'bits', 'oops'] },
  { name: 'Phase 2: Arrays, strings and sorting', hint: 'The data in almost every coding question.', topics: ['arrays2d', 'arraylist', 'strings', 'sorting'] },
  { name: 'Phase 3: Linked structures', hint: 'Pointers, then the structures built on them.', topics: ['linkedlist', 'stack', 'queue'] },
  { name: 'Phase 4: Recursion and backtracking', hint: 'Learn to trust the call stack, then try every choice.', topics: ['recursion', 'backtracking'] },
  { name: 'Phase 5: Trees and heaps', hint: 'Recursion applied to hierarchies.', topics: ['trees', 'heap'] },
  { name: 'Phase 6: Advanced problem solving', hint: 'The hardest topics, once everything above feels easy.', topics: ['greedy', 'dp', 'graphs', 'advanced'] },
  { name: 'Phase 7: System design', hint: 'How real apps are built and scaled. Video lessons made for this app.', topics: ['sysdesign'] },
  { name: 'Phase 8: Full stack', hint: 'Browser, APIs, data, auth, testing, deployment and AI. Video lessons made for this app.', topics: ['fullstack'] },
  { name: 'Phase 9: Linux', hint: 'The command line, files, users, scripts, networking and servers. Video lessons made for this app.', topics: ['linux'] },
  { name: 'Phase 10: DBMS and SQL', hint: 'Tables, SQL queries, table design, indexes and transactions. Video lessons made for this app.', topics: ['sql'] },
  { name: 'Phase 11: AI at Work', hint: 'What every engineer should know about AI today: tools, agents, safety, cost and the skills that last. Video lessons made for this app.', topics: ['aiwork'] },
  { name: 'Phase 12: AWS', hint: 'Amazon Web Services from basic to advanced: services, scaling and what it costs. Video lessons made for this app.', topics: ['aws'] },
  { name: 'Phase 13: On the Job', hint: 'Work on tickets in a real code base: fix, build, review and ship. Video lessons made for this app.', topics: ['onjob'] },
];

/** The courses in the app. System Design and Full Stack have their own sections; every other track belongs to the DSA course. */
export class Courses {
  static SYSTEM_DESIGN = 'sysdesign';
  static FULL_STACK = 'fullstack';
  static LINUX = 'linux';
  static SQL = 'sql';
  static AI_WORK = 'aiwork';
  static AWS = 'aws';
  static ON_THE_JOB = 'onjob';

  static dsa(tracks) {
    return tracks.filter((track) => track.id !== Courses.SYSTEM_DESIGN && track.id !== Courses.FULL_STACK && track.id !== Courses.LINUX && track.id !== Courses.SQL && track.id !== Courses.AI_WORK && track.id !== Courses.AWS && track.id !== Courses.ON_THE_JOB);
  }

  static fullStack(tracks) {
    return tracks.filter((track) => track.id === Courses.FULL_STACK);
  }

  static linux(tracks) {
    return tracks.filter((track) => track.id === Courses.LINUX);
  }

  static sql(tracks) {
    return tracks.filter((track) => track.id === Courses.SQL);
  }

  static aiWork(tracks) {
    return tracks.filter((track) => track.id === Courses.AI_WORK);
  }

  static aws(tracks) {
    return tracks.filter((track) => track.id === Courses.AWS);
  }

  static onTheJob(tracks) {
    return tracks.filter((track) => track.id === Courses.ON_THE_JOB);
  }

  static systemDesign(tracks) {
    return tracks.filter((track) => track.id === Courses.SYSTEM_DESIGN);
  }

  /** scope is 'dsa', 'sysdesign', 'fullstack', 'linux', 'sql', 'aiwork', 'aws' or 'onjob'. */
  static of(scope, tracks) {
    if (scope === 'fullstack') return Courses.fullStack(tracks);
    if (scope === 'linux') return Courses.linux(tracks);
    if (scope === 'sql') return Courses.sql(tracks);
    if (scope === 'aiwork') return Courses.aiWork(tracks);
    if (scope === 'aws') return Courses.aws(tracks);
    if (scope === 'onjob') return Courses.onTheJob(tracks);
    return scope === 'sysdesign' ? Courses.systemDesign(tracks) : Courses.dsa(tracks);
  }
}

export class StudyOrder {
  /** Splits tracks into phases (in study order), numbering each track 1, 2, 3... Tracks not listed go in a last phase. */
  static phases(tracks) {
    let number = 0;
    const used = new Set();
    const result = PHASES.map((phase) => {
      const inPhase = phase.topics.map((id) => tracks.find((track) => track.id === id)).filter(Boolean);
      inPhase.forEach((track) => used.add(track.id));
      return { ...phase, tracks: inPhase.map((track) => ({ track, number: ++number })) };
    });
    const rest = tracks.filter((track) => !used.has(track.id));
    if (rest.length) result.push({ name: 'More topics', hint: '', tracks: rest.map((track) => ({ track, number: ++number })) });
    return result.filter((phase) => phase.tracks.length);
  }

  /** Where a topic sits in the order, or 0 if unknown. */
  static numberOf(trackId) {
    const flat = PHASES.flatMap((phase) => phase.topics);
    return flat.indexOf(trackId) + 1;
  }
}
