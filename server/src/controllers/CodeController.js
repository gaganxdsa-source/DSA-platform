import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';
import { StarterTemplates } from '../services/StarterTemplates.js';

export class CodeController extends BaseController {
  constructor(codeRunner, judgeService) {
    super();
    this.codeRunner = codeRunner;
    this.judgeService = judgeService;
  }

  async starters(req, res) {
    this.ok(res, StarterTemplates.all());
  }

  async run(req, res) {
    const { language, code, stdin } = req.body || {};
    Validator.requireFields(req.body, ['language', 'code']);
    this.ok(res, await this.codeRunner.run(language, code, stdin));
  }

  async submit(req, res) {
    const { slug, language, code } = req.body || {};
    Validator.requireFields(req.body, ['slug', 'language', 'code']);
    this.ok(res, await this.judgeService.submit(slug, language, code));
  }
}
