import mongoose from 'mongoose';

const blockSchema = new mongoose.Schema({ type: String, title: String, text: String, lang: String, code: String }, { _id: false });
const watchSchema = new mongoose.Schema({ lessonKey: String, focus: String }, { _id: false });

/** One small step of the Recursion / Backtracking / DP master path. */
const learningStepSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  track: { type: String, required: true, index: true },
  order: { type: Number, required: true },
  level: { type: String, enum: ['Basic', 'Intermediate', 'Advanced'], required: true },
  title: { type: String, required: true },
  goal: { type: String, required: true },
  blocks: [blockSchema],
  mistakes: [String],
  watch: [watchSchema],
  challenges: [String],
});

export const LearningStep = mongoose.model('LearningStep', learningStepSchema);
