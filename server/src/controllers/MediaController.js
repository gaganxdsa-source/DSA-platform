import { createReadStream } from 'node:fs';
import { BaseController } from '../core/BaseController.js';

export class MediaController extends BaseController {
  constructor(mediaService) {
    super();
    this.mediaService = mediaService;
  }

  /** Extracts from a zip if needed; the client calls this before setting the video src. */
  async prepare(req, res) {
    const { size, mime } = await this.mediaService.describe(req.params.key);
    this.ok(res, { ready: true, size, mime });
  }

  /** Streams the file with HTTP Range support so the video can seek. */
  async stream(req, res) {
    const { file, size, mime } = await this.mediaService.describe(req.params.key);
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');

    if (!range) {
      res.writeHead(200, { 'Content-Type': mime, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
      createReadStream(file).pipe(res);
      return;
    }

    let start = range[1] === '' ? Math.max(0, size - Number(range[2])) : Number(range[1]);
    let end = range[1] === '' || range[2] === '' ? size - 1 : Math.min(Number(range[2]), size - 1);
    if (start > end || start >= size) {
      res.writeHead(416, { 'Content-Range': `bytes */${size}` });
      res.end();
      return;
    }
    res.writeHead(206, {
      'Content-Type': mime,
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
    });
    createReadStream(file, { start, end }).pipe(res);
  }
}
