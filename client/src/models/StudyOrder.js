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
];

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
