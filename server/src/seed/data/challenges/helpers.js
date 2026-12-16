/** Tiny seeded random generator so generated test inputs are the same every seed. */
export class Rng {
  constructor(seed) {
    this.state = seed >>> 0 || 1;
  }

  next() {
    this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0;
    return this.state / 4294967296;
  }

  int(low, high) {
    return low + Math.floor(this.next() * (high - low + 1));
  }

  ints(count, low, high) {
    return Array.from({ length: count }, () => this.int(low, high));
  }

  word(length, alphabet = 'abc') {
    return Array.from({ length }, () => alphabet[this.int(0, alphabet.length - 1)]).join('');
  }
}

/** "n" on the first line, the numbers on the second. */
export const arrayInput = (numbers) => `${numbers.length}\n${numbers.join(' ')}\n`;

/** Rows of a grid, each row a line. */
export const gridInput = (rows) => `${rows.length} ${rows[0].length}\n${rows.map((row) => row.join(' ')).join('\n')}\n`;
