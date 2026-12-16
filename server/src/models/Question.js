import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  topic: { type: String, required: true, index: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  text: { type: String, required: true },
  code: String,
  options: {
    type: [String],
    validate: (value) => value.length >= 2 && value.length <= 6,
  },
  answerIndex: { type: Number, required: true },
  explanation: { type: String, default: '' },
});

export const Question = mongoose.model('Question', questionSchema);
