import mongoose from 'mongoose';

/** A section of a course the student saved to come back to. */
const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    trackId: { type: String, required: true },
    stepSlug: { type: String, required: true },
    sectionKey: { type: String, required: true },
    title: { type: String, required: true },
    trackTitle: { type: String, default: '' },
    kind: { type: String, default: 'video' },
  },
  { timestamps: true },
);
bookmarkSchema.index({ user: 1, trackId: 1, sectionKey: 1 }, { unique: true });

export const Bookmark = mongoose.model('Bookmark', bookmarkSchema);
