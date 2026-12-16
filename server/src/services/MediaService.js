import { execFile } from 'node:child_process';
import { existsSync, promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { NotFoundError } from '../errors/NotFoundError.js';

const run = promisify(execFile);
const MIME = { '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.jpg': 'image/jpeg', '.png': 'image/png' };

/**
 * Finds a lesson's real file on disk (plain file in the course folder, or one
 * entry inside a DP zip) so the browser can play it.
 */
export class MediaService {
  constructor(lessonRepository, courseDir, cacheDir) {
    this.lessonRepository = lessonRepository;
    this.courseDir = courseDir;
    this.cacheDir = cacheDir;
    this.zipListings = new Map();
    this.extracting = new Map();
  }

  /** "12. Print x to the power n (Optimized) .mp4" -> "printxtothepowernoptimized" */
  static normalize(name, stripNumber = true) {
    return (stripNumber ? path.basename(name).replace(/\.(mp4|pdf|png|jpg|zip)$/i, '').replace(/^\s*\d+(\.\s*|\s+)/, '') : name)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  async #lesson(key) {
    const lesson = await this.lessonRepository.findByKey(key);
    if (!lesson) throw new NotFoundError('Lesson');
    return lesson;
  }

  async #find(lesson) {
    const wanted = lesson.file ? MediaService.normalize(lesson.file) : MediaService.normalize(lesson.title, false);
    const folder = path.join(this.courseDir, lesson.folder);
    const extension = lesson.kind === 'pdf' ? '.pdf' : '.mp4';

    if (lesson.zip) {
      const zipPath = path.join(folder, lesson.zip);
      const entries = await this.#zipEntries(zipPath);
      const entry = entries.find((name) => path.extname(name).toLowerCase() === extension && MediaService.normalize(name) === wanted);
      return entry ? { zipPath, entry } : null;
    }

    let files;
    try {
      files = await fs.readdir(folder);
    } catch {
      return null;
    }
    const match = files.find((name) => path.extname(name).toLowerCase() === extension && MediaService.normalize(name) === wanted);
    return match ? { file: path.join(folder, match) } : null;
  }

  async #zipEntries(zipPath) {
    if (!this.zipListings.has(zipPath)) {
      const { stdout } = await run('unzip', ['-Z1', zipPath], { maxBuffer: 1_000_000 });
      this.zipListings.set(zipPath, stdout.split('\n').filter(Boolean));
    }
    return this.zipListings.get(zipPath);
  }

  /** Makes the file ready to stream. Returns its absolute path. */
  async prepare(key) {
    const lesson = await this.#lesson(key);
    const found = await this.#find(lesson).catch(() => null);
    if (!found) {
      throw new NotFoundError(
        existsSync(this.courseDir)
          ? 'Course file'
          : 'The course videos are stored on the owner\'s computer, so they are not available on this server',
      );
    }
    if (found.file) return found.file;

    const target = path.join(this.cacheDir, lesson.key, path.basename(found.entry));
    try {
      await fs.access(target);
      return target;
    } catch {
      // not extracted yet
    }
    if (!this.extracting.has(lesson.key)) {
      const job = fs
        .mkdir(path.dirname(target), { recursive: true })
        .then(() => run('unzip', ['-o', '-j', found.zipPath, found.entry, '-d', path.dirname(target)], { maxBuffer: 1_000_000 }))
        .finally(() => this.extracting.delete(lesson.key));
      this.extracting.set(lesson.key, job);
    }
    await this.extracting.get(lesson.key);
    return target;
  }

  async describe(key) {
    const file = await this.prepare(key);
    const { size } = await fs.stat(file);
    return { file, size, mime: MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' };
  }
}
