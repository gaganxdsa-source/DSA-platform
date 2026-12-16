import { NotFoundError } from '../errors/NotFoundError.js';

/** The student's own course material (videos and PDFs saved in Google Drive > DSA). */
export class LessonService {
  constructor(lessonRepository, progressService) {
    this.lessonRepository = lessonRepository;
    this.progressService = progressService;
  }

  async listGrouped() {
    const [lessons, progress] = await Promise.all([
      this.lessonRepository.findAllOrdered(),
      this.progressService.mapFor('lesson'),
    ]);

    const folders = [];
    for (const lesson of lessons) {
      let folder = folders.find((candidate) => candidate.name === lesson.folder);
      if (!folder) {
        folder = { name: lesson.folder, lessons: [] };
        folders.push(folder);
      }
      folder.lessons.push({ ...lesson, done: progress.get(lesson.key)?.status === 'done' });
    }
    for (const folder of folders) {
      folder.doneCount = folder.lessons.filter((lesson) => lesson.done).length;
    }
    return folders;
  }

  async setDone(key, done) {
    const lesson = await this.lessonRepository.findByKey(key);
    if (!lesson) throw new NotFoundError('Lesson');
    await this.progressService.record('lesson', key, { status: done ? 'done' : 'todo' });
    return { key, done: Boolean(done) };
  }

  async summary() {
    const [total, done] = await Promise.all([this.lessonRepository.count(), this.progressService.countDone('lesson')]);
    return { total, done };
  }
}
