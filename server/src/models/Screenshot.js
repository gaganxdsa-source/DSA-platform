import mongoose from 'mongoose';

/** A frame the student captured from a lecture video, kept with the course it came from. */
const screenshotSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    course: { type: String, required: true },
    lessonKey: { type: String, required: true },
    lessonTitle: { type: String, required: true },
    seconds: { type: Number, default: 0 },
    mime: { type: String, default: 'image/jpeg' },
    image: { type: Buffer, required: true },
  },
  { timestamps: true },
);

export const Screenshot = mongoose.model('Screenshot', screenshotSchema);
