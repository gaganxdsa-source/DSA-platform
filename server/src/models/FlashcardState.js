import mongoose from 'mongoose';

/** One user's spaced-repetition state for one flashcard. */
const flashcardStateSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    cardKey: { type: String, required: true },
    box: { type: Number, min: 1, max: 5, default: 1 },
    nextReviewAt: { type: Date, default: () => new Date(0) },
    reviews: { type: Number, default: 0 },
    lapses: { type: Number, default: 0 },
  },
  { timestamps: true },
);

flashcardStateSchema.index({ user: 1, cardKey: 1 }, { unique: true });

export const FlashcardState = mongoose.model('FlashcardState', flashcardStateSchema);
