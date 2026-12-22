import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    points: [String],
    code: String,
    lang: String,
  },
  { _id: false },
);

const topicSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  group: { type: String, enum: ['DSA', 'Core CS', 'Skills'], required: true },
  order: { type: Number, default: 0 },
  priority: { type: Number, min: 1, max: 3, default: 2 },
  estMinutes: { type: Number, default: 30 },
  summary: { type: String, required: true },
  sections: [sectionSchema],
  pitfalls: [String],
});

export const Topic = mongoose.model('Topic', topicSchema);
