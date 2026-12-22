import { recursionSteps } from './recursion.path.js';
import { backtrackingSteps } from './backtracking.path.js';
import { dpSteps } from './dp.path.js';
import { dsaPathPart1 } from './dsa1.path.js';
import { dsaPathPart2 } from './dsa2.path.js';
import { dsaPathPart3 } from './dsa3.path.js';
import { dsaPathPart4 } from './dsa4.path.js';
import { withJavaTwins } from './javaTwins.js';

/** The guided Recursion -> Backtracking -> DP path, in learning order. */
export const pathSteps = withJavaTwins([...recursionSteps, ...backtrackingSteps, ...dpSteps]);

/** Step lists for the DSA topic tracks (see dsa.tracks.js). */
export const dsaSteps = withJavaTwins([...dsaPathPart1, ...dsaPathPart2, ...dsaPathPart3, ...dsaPathPart4]);
