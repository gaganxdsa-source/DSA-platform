import mongoose from 'mongoose';
import { NotFoundError } from '../errors/NotFoundError.js';
import { ValidationError } from '../errors/ValidationError.js';

const MAX_SCREENSHOTS = 300;
const MAX_BYTES = 700 * 1024;
const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;

/** Frames a student saved from lecture videos, grouped by course. */
export class ScreenshotService {
  constructor(screenshotRepository, lessonRepository) {
    this.screenshotRepository = screenshotRepository;
    this.lessonRepository = lessonRepository;
  }

  async list() {
    const items = await this.screenshotRepository.findNewestFirst();
    return items.map((item) => this.#summary(item));
  }

  #summary({ _id, course, lessonKey, lessonTitle, seconds, createdAt }) {
    return { id: String(_id), course, lessonKey, lessonTitle, seconds, createdAt };
  }

  async add({ lessonKey, seconds, dataUrl }) {
    if (typeof lessonKey !== 'string' || !lessonKey) throw new ValidationError('lessonKey is not valid');
    const match = DATA_URL.exec(String(dataUrl || ''));
    if (!match) throw new ValidationError('The screenshot is not a valid image');
    const image = Buffer.from(match[2], 'base64');
    if (!image.length || image.length > MAX_BYTES) throw new ValidationError('The screenshot is too large');
    if ((await this.screenshotRepository.count()) >= MAX_SCREENSHOTS) throw new ValidationError('You have saved the most screenshots allowed. Delete some first.');
    const lesson = await this.lessonRepository.findByKey(lessonKey);
    if (!lesson) throw new NotFoundError('Lesson');
    const created = await this.screenshotRepository.create({
      course: lesson.folder,
      lessonKey,
      lessonTitle: lesson.title,
      seconds: Math.max(0, Math.floor(Number(seconds) || 0)),
      mime: match[1],
      image,
    });
    return this.#summary(created);
  }

  async image(id) {
    if (!mongoose.isValidObjectId(id)) throw new NotFoundError('Screenshot');
    const found = await this.screenshotRepository.findById(id);
    if (!found) throw new NotFoundError('Screenshot');
    return { mime: found.mime, bytes: Buffer.from(found.image.buffer ?? found.image) };
  }

  async remove(id) {
    if (!mongoose.isValidObjectId(id)) throw new NotFoundError('Screenshot');
    await this.screenshotRepository.remove(id);
  }
}
