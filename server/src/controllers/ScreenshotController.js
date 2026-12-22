import { BaseController } from '../core/BaseController.js';

export class ScreenshotController extends BaseController {
  constructor(screenshotService) {
    super();
    this.screenshotService = screenshotService;
  }

  async list(req, res) {
    this.ok(res, await this.screenshotService.list());
  }

  async add(req, res) {
    this.ok(res, await this.screenshotService.add(req.body || {}), 201);
  }

  async image(req, res) {
    const { mime, bytes } = await this.screenshotService.image(req.params.id);
    res.set({ 'Content-Type': mime, 'Content-Length': bytes.length, 'Cache-Control': 'private, max-age=86400' }).end(bytes);
  }

  async remove(req, res) {
    await this.screenshotService.remove(req.params.id);
    this.ok(res, { removed: true });
  }
}
