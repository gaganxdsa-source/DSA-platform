import { recursionChallenges } from './recursion.challenges.js';
import { backtrackingChallenges } from './backtracking.challenges.js';
import { dpChallenges } from './dp.challenges.js';
import { foundationChallenges } from './foundations.challenges.js';
import { arrayChallenges } from './arrays.challenges.js';
import { linkedListChallenges } from './linkedlist.challenges.js';
import { textSortChallenges } from './textsort.challenges.js';
import { oopGreedyChallenges } from './oopgreedy.challenges.js';
import { structureChallenges } from './structures.challenges.js';

/** Every runnable (stdin/stdout) problem, in learning order. */
export const challenges = [...recursionChallenges, ...backtrackingChallenges, ...dpChallenges];

/** Runnable problems for the DSA topic tracks (kept after the master path ones so their order never moves). */
export const dsaChallenges = [
  ...foundationChallenges,
  ...arrayChallenges,
  ...linkedListChallenges,
  ...textSortChallenges,
  ...oopGreedyChallenges,
  ...structureChallenges,
];
