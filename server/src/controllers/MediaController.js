import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream';
import { BaseController } from '../core/BaseController.js';

/**
 * Sends a file to the response. Videos in Google Drive are downloaded lazily, so a read can
 * time out (ETIMEDOUT) or the viewer can close the tab mid-stream. pipeline() handles both
 * and destroys the response, so the error is logged instead of crashing the whole API.
 */
const sendFile = (res, file, options = {}) => {
  pipeline(createReadStream(file, options), res, (error) => {
    if (error && error.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.warn(`[media] stream stopped (${error.code || error.message}): ${file}`);
  });
};

export class MediaController extends BaseController {
  constructor(mediaService) {
    super();
    this.mediaService = mediaService;
  }

  /** Extracts from a zip if needed; the client calls this before setting the video src. */
  async prepare(req, res) {
    // Uploaded to YouTube: nothing to extract, the page plays it with the embedded player.
    const youtube = await this.mediaService.youtubeId(req.params.key);
    if (youtube) return this.ok(res, { ready: true, youtube });
    const { size, mime } = await this.mediaService.describe(req.params.key);
    return this.ok(res, { ready: true, size, mime });
  }

  /** Streams the file with HTTP Range support so the video can seek. */
  async stream(req, res) {
    const { file, size, mime } = await this.mediaService.describe(req.params.key);
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');

    if (!range) {
      res.writeHead(200, { 'Content-Type': mime, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
      sendFile(res, file);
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
    sendFile(res, file, { start, end });
  }
}
