import mongoose from 'mongoose';

const exampleSchema = new mongoose.Schema(
  { input: String, output: String, explanation: String },
  { _id: false },
);

const caseSchema = new mongoose.Schema({ input: String, output: String, explanation: String }, { _id: false });

const codingProblemSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  topic: { type: String, required: true, index: true },
  statement: { type: String, required: true },
  examples: [exampleSchema],
  /** Plain-English retelling of the problem, shown first. */
  simple: String,
  /** Infosys-style stdin/stdout contract. Present only on runnable problems. */
  inputFormat: String,
  outputFormat: String,
  samples: [caseSchema],
  /** Hidden judge cases. Never sent to the browser. */
  tests: [caseSchema],
  constraints: [String],
  hints: [String],
  approach: { type: String, required: true },
  timeComplexity: String,
  spaceComplexity: String,
  solutions: {
    java: String,
    python: String,
  },
  order: { type: Number, default: 0 },
});

export const CodingProblem = mongoose.model('CodingProblem', codingProblemSchema);
