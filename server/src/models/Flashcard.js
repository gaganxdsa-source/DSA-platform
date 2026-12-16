import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  topic: { type: String, required: true, index: true },
  front: { type: String, required: true },
  back: { type: String, required: true },
  box: { type: Number, min: 1, max: 5, default: 1 },
  nextReviewAt: { type: Date, default: () => new Date(0) },
  reviews: { type: Number, default: 0 },
  lapses: { type: Number, default: 0 },
});

export const Flashcard = mongoose.model('Flashcard', flashcardSchema);
