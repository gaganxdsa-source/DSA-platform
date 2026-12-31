import { recursionSteps } from './recursion.path.js';
import { backtrackingSteps } from './backtracking.path.js';
import { dpSteps } from './dp.path.js';
import { dsaPathPart1 } from './dsa1.path.js';
import { dsaPathPart2 } from './dsa2.path.js';
import { dsaPathPart3 } from './dsa3.path.js';
import { dsaPathPart4 } from './dsa4.path.js';
import { systemDesignSteps } from './systemdesign.path.js';
import { fullStackSteps } from './fullstack.path.js';
import { linuxSteps } from './linux.path.js';
import { sqlSteps } from './sql.path.js';
import { dbChoiceSteps } from './dbchoice.path.js';
import { aiWorkSteps } from './aiwork.path.js';
import { awsSteps } from './aws.path.js';
import { onJobSteps } from './onjob.path.js';
import { withJavaTwins } from './javaTwins.js';

/** The guided Recursion -> Backtracking -> DP path, in learning order. */
export const pathSteps = withJavaTwins([...recursionSteps, ...backtrackingSteps, ...dpSteps]);

/** Step lists for the DSA topic tracks (see dsa.tracks.js). */
export const dsaSteps = withJavaTwins([...dsaPathPart1, ...dsaPathPart2, ...dsaPathPart3, ...dsaPathPart4, ...systemDesignSteps, ...fullStackSteps, ...linuxSteps, ...sqlSteps, ...dbChoiceSteps, ...aiWorkSteps, ...awsSteps, ...onJobSteps]);
