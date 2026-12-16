import mongoose from 'mongoose';
import { ValidationError } from '../errors/ValidationError.js';

/** Input validation helpers. Every check throws ValidationError. */
export class Validator {
  static requireFields(body, fields) {
    const missing = fields.filter((field) => body?.[field] === undefined || body[field] === null);
    if (missing.length) {
      throw new ValidationError(`Missing required field(s): ${missing.join(', ')}`);
    }
  }

  static oneOf(value, allowed, name) {
    if (!allowed.includes(value)) {
      throw new ValidationError(`${name} must be one of: ${allowed.join(', ')}`);
    }
    return value;
  }

  static objectId(value, name = 'id') {
    if (!mongoose.isValidObjectId(value)) {
      throw new ValidationError(`${name} is not a valid id`);
    }
    return value;
  }

  static array(value, name) {
    if (!Array.isArray(value)) {
      throw new ValidationError(`${name} must be an array`);
    }
    return value;
  }

  static boundedInt(value, { min, max, fallback }) {
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  }

  static csv(value) {
    if (!value) return [];
    return String(value)
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
  }
}
