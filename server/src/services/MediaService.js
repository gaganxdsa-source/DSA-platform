import { execFile } from 'node:child_process';
import { existsSync, promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { AppError } from '../errors/AppError.js';
import { NotFoundError } from '../errors/NotFoundError.js';
import { youtubeVideos } from '../seed/data/youtube.data.js';

const run = promisify(execFile);
const MIME = { '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.jpg': 'image/jpeg', '.png': 'image/png' };

/**
 * Finds a lesson's real file on disk (plain file in the course folder, or one
 * entry inside a DP zip) so the browser can play it.
 */
export class MediaService {
  constructor(lessonRepository, courseDir, cacheDir, folderRoots = {}) {
    this.lessonRepository = lessonRepository;
    this.courseDir = courseDir;
    // A few folders live outside the DSA course folder, e.g. 'System Design'.
    this.folderRoots = folderRoots;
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

  /** The YouTube video id for a lesson uploaded to the channel, or null when it only exists in the course folder. */
  async youtubeId(key) {
    const lesson = await this.#lesson(key);
    return youtubeVideos[`${lesson.folder}|${lesson.title}`] || null;
  }

  async #find(lesson) {
    const wanted = lesson.file ? MediaService.normalize(lesson.file) : MediaService.normalize(lesson.title, false);
    const folder = this.folderRoots[lesson.folder] || path.join(this.courseDir, lesson.folder);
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
      if (!existsSync(this.folderRoots[lesson.folder] ? path.dirname(this.folderRoots[lesson.folder]) : this.courseDir)) {
        throw new AppError("The course videos are kept on the owner's computer, so they can't be played on this website.", 404);
      }
      throw new NotFoundError('Course file');
    }
    if (found.file) return found.file;

    const target = path.join(this.cacheDir, lesson.key, path.basename(found.entry));
    try {
      await fs.access(target);
      return await this.#ensurePlayable(target);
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
    return this.#ensurePlayable(target);
  }

  /** Some zip entries are MPEG-TS data named .mp4, which browsers refuse. Re-wrap them (no re-encoding) as a real MP4. */
  async #ensurePlayable(file) {
    if (path.extname(file).toLowerCase() !== '.mp4') return file;
    const handle = await fs.open(file, 'r');
    const first = Buffer.alloc(1);
    try {
      await handle.read(first, 0, 1, 0);
    } finally {
      await handle.close();
    }
    if (first[0] !== 0x47) return file;
    const fixed = `${file}.fixed.mp4`;
    await run('ffmpeg', ['-y', '-v', 'error', '-i', file, '-c', 'copy', '-movflags', '+faststart', fixed], { maxBuffer: 1_000_000 });
    await fs.rename(fixed, file);
    return file;
  }

  async describe(key) {
    const file = await this.prepare(key);
    const { size } = await fs.stat(file);
    return { file, size, mime: MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' };
  }
}
