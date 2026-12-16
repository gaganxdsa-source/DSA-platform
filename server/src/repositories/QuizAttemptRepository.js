import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { QuizAttempt } from '../models/QuizAttempt.js';

export class QuizAttemptRepository extends UserScopedRepository {
  constructor() {
    super(QuizAttempt);
  }

  findRecent(limit) {
    return this.findAll({}, { sort: { createdAt: -1 }, limit, select: '-answers' });
  }

  topicAccuracy() {
    return this.aggregate([
      { $unwind: '$answers' },
      {
        $group: {
          _id: '$answers.topic',
          answered: { $sum: 1 },
          correct: { $sum: { $cond: ['$answers.isCorrect', 1, 0] } },
        },
      },
    ]);
  }
}
