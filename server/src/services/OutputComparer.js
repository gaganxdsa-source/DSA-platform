/** Decides whether program output matches the expected output (ignores trailing spaces and blank lines). */
export class OutputComparer {
  static normalize(text) {
    return String(text ?? '')
      .replace(/\r/g, '')
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n')
      .replace(/\n+$/, '');
  }

  static matches(actual, expected) {
    return OutputComparer.normalize(actual) === OutputComparer.normalize(expected);
  }
}
