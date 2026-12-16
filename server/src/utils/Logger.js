/** Tiny console logger with levels and timestamps. */
export class Logger {
  constructor(scope = 'app') {
    this.scope = scope;
  }

  child(scope) {
    return new Logger(scope);
  }

  #write(level, message) {
    const time = new Date().toLocaleTimeString('en-GB');
    const line = `${time} [${level}] (${this.scope}) ${message}`;
    if (level === 'ERROR') console.error(line);
    else console.log(line);
  }

  info(message) {
    this.#write('INFO', message);
  }

  warn(message) {
    this.#write('WARN', message);
  }

  error(message) {
    this.#write('ERROR', message);
  }
}
