import mongoose from 'mongoose';

/** One row per thing the user tracks: a problem, a lesson, or a study task. */
const progressRecordSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    itemType: { type: String, enum: ['problem', 'lesson', 'task', 'step'], required: true },
    itemKey: { type: String, required: true },
    status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
    notes: { type: String, default: '' },
  },
  { timestamps: true },
);

progressRecordSchema.index({ user: 1, itemType: 1, itemKey: 1 }, { unique: true });

export const ProgressRecord = mongoose.model('ProgressRecord', progressRecordSchema);
