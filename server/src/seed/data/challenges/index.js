import { recursionChallenges } from './recursion.challenges.js';
import { backtrackingChallenges } from './backtracking.challenges.js';
import { dpChallenges } from './dp.challenges.js';
import { foundationChallenges } from './foundations.challenges.js';
import { arrayChallenges } from './arrays.challenges.js';
import { linkedListChallenges } from './linkedlist.challenges.js';
import { textSortChallenges } from './textsort.challenges.js';
import { oopGreedyChallenges } from './oopgreedy.challenges.js';
import { structureChallenges } from './structures.challenges.js';
import { pdfQuestionChallenges } from './pdfquestions.challenges.js';
import { pdfBacktrackingChallenges, pdfDpChallenges } from './pdfquestions2.challenges.js';
import { pdfBasicsChallenges } from './pdfquestions3.challenges.js';
import { pdfStructureChallenges } from './pdfquestions4.challenges.js';
import { pdfTreeGraphChallenges } from './pdfquestions5.challenges.js';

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
  ...pdfQuestionChallenges,
  ...pdfBacktrackingChallenges,
  ...pdfDpChallenges,
  ...pdfBasicsChallenges,
  ...pdfStructureChallenges,
  ...pdfTreeGraphChallenges,
];
