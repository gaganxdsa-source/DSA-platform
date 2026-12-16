import { AppError } from './AppError.js';

export class UnauthorizedError extends AppError {
  constructor(message = 'Please sign in to continue') {
    super(message, 401);
  }
}
