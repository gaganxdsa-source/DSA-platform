import mongoose from 'mongoose';

const linkSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['note', 'problems', 'problem', 'quiz', 'flashcards', 'mock', 'course', 'none'], default: 'none' },
    ref: String,
  },
  { _id: false },
);

const studyTaskSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  date: { type: String, required: true, index: true },
  dayLabel: { type: String, required: true },
  dayTheme: { type: String, required: true },
  order: { type: Number, default: 0 },
  title: { type: String, required: true },
  detail: String,
  minutes: { type: Number, default: 30 },
  link: linkSchema,
});

export const StudyTask = mongoose.model('StudyTask', studyTaskSchema);
