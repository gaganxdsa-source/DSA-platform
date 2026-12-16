import mongoose from 'mongoose';

const mockProblemSchema = new mongoose.Schema(
  {
    slug: String,
    title: String,
    difficulty: String,
    maxMarks: Number,
    solved: { type: Boolean, default: false },
    minutesTaken: { type: Number, default: 0 },
  },
  { _id: false },
);

const mockSessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    durationMin: { type: Number, required: true },
    status: { type: String, enum: ['running', 'finished'], default: 'running' },
    problems: [mockProblemSchema],
    score: { type: Number, default: 0 },
    maxScore: { type: Number, default: 0 },
    finishedAt: Date,
  },
  { timestamps: true },
);

export const MockSession = mongoose.model('MockSession', mockSessionSchema);
