import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(currentDir, '../../.env') });

/**
 * Single place that knows about environment variables.
 * Every other class receives plain values from here.
 */
export class AppConfig {
  constructor(env = process.env) {
    this.env = env;
  }

  get port() {
    return Number(this.env.PORT) || 5050;
  }

  get mongoUri() {
    return this.env.MONGO_URI || 'mongodb://127.0.0.1:27017/infosys_prep';
  }

  /** Local use listens on 127.0.0.1 only; a hosted server sets HOST=0.0.0.0. */
  get host() {
    return this.env.HOST || '127.0.0.1';
  }

  get isProduction() {
    return this.env.NODE_ENV === 'production';
  }

  /** Secret that signs login tokens. Required in production; a fixed dev value is used locally. */
  get jwtSecret() {
    const secret = this.env.JWT_SECRET;
    if (secret && secret.length >= 32) return secret;
    if (this.isProduction) throw new Error('JWT_SECRET must be set to a random string of at least 32 characters');
    return 'dev-only-secret-do-not-use-in-production-0123456789';
  }

  get sessionDays() {
    return Number(this.env.SESSION_DAYS) || 30;
  }

  /** Session cookies are only sent over https in production. */
  get secureCookies() {
    return this.isProduction && this.env.COOKIE_SECURE !== 'false';
  }

  /** Set ALLOW_SIGNUP=false once you have made your account, to stop strangers creating more. */
  get allowSignup() {
    return this.env.ALLOW_SIGNUP !== 'false';
  }

  get codeRunsPerMinute() {
    return Number(this.env.CODE_RUNS_PER_MINUTE) || 30;
  }

  /** Set ENABLE_CODE_RUNNER=false on a host where you do not want to run user code. */
  get codeRunnerEnabled() {
    return this.env.ENABLE_CODE_RUNNER !== 'false';
  }

  /** Folder that holds the downloaded course (Recursion, Backtracking, ...). */
  get courseDir() {
    return this.env.COURSE_DIR || path.join(this.env.HOME || '', 'DSA');
  }

  /** Where single videos pulled out of the DP zips are kept. */
  get mediaCacheDir() {
    return path.resolve(currentDir, '../../.media-cache');
  }

  /** Allowed browser origins (comma separated). Not needed when the API serves the app itself. */
  get clientOrigins() {
    return (this.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim()).filter(Boolean);
  }

  get examDate() {
    return this.env.EXAM_DATE || '2026-12-20T08:45:00+05:30';
  }

  get timezone() {
    return this.env.APP_TIMEZONE || 'Asia/Kolkata';
  }

  get clientDistPath() {
    return path.resolve(currentDir, '../../../client/dist');
  }
}

export const appConfig = new AppConfig();
