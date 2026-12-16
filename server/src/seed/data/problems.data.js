import { arrayProblems } from './problems/arrays.problems.js';
import { recursionProblems } from './problems/recursion.problems.js';
import { graphProblems } from './problems/graphs.problems.js';
import { dpProblems } from './problems/dp.problems.js';

/** Practice order = the order a student should meet them. */
export const problems = [...arrayProblems, ...recursionProblems, ...graphProblems, ...dpProblems];
