import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    topic: String,
    selectedIndex: { type: Number, default: null },
    correctIndex: Number,
    isCorrect: Boolean,
    timeMs: { type: Number, default: 0 },
  },
  { _id: false },
);

const quizAttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    mode: { type: String, enum: ['practice', 'timed'], default: 'practice' },
    topics: [String],
    total: Number,
    correct: Number,
    durationSec: Number,
    answers: [answerSchema],
  },
  { timestamps: true },
);

export const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);
