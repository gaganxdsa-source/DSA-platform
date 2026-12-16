import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;

/** Salted scrypt hashing (built into Node, so no native add-on to install on the server). */
export class PasswordHasher {
  async hash(password) {
    const salt = randomBytes(16).toString('hex');
    const key = await scryptAsync(password, salt, KEY_LENGTH);
    return { salt, hash: key.toString('hex') };
  }

  async verify(password, salt, expectedHash) {
    const key = await scryptAsync(password, salt, KEY_LENGTH);
    const expected = Buffer.from(expectedHash, 'hex');
    return key.length === expected.length && timingSafeEqual(key, expected);
  }
}
