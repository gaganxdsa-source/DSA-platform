import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  folder: { type: String, required: true, index: true },
  title: { type: String, required: true },
  kind: { type: String, enum: ['video', 'pdf', 'zip'], default: 'video' },
  zip: String,
  file: String,
  order: { type: Number, default: 0 },
});

export const Lesson = mongoose.model('Lesson', lessonSchema);
