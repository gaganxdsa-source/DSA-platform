const WORDS = {
  python: {
    keyword: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield',
    builtin: 'print input len range int str float list dict set tuple bool sum min max abs sorted reversed enumerate zip map filter open map any all isinstance type super self',
  },
  java: {
    keyword: 'abstract assert break case catch class continue default do else enum extends final finally for if implements import instanceof interface new package private protected public return static super switch this throw throws try void volatile while true false null var',
    type: 'int long double float boolean char byte short String Integer Long Double Boolean Character List ArrayList LinkedList Map HashMap TreeMap Set HashSet TreeSet Queue Deque ArrayDeque PriorityQueue Stack Scanner BufferedReader InputStreamReader StringBuilder Arrays Collections Math Object System',
  },
  cpp: {
    keyword: 'auto break case catch class const constexpr continue default delete do else enum explicit for friend goto if inline namespace new operator private protected public return sizeof static struct switch template this throw try typedef typename union using virtual void while true false nullptr',
    type: 'int long double float bool char short unsigned signed string vector map set unordered_map unordered_set queue stack deque priority_queue pair array size_t cin cout endl std',
  },
};

/** Splits code into coloured pieces. Small and forgiving: it only needs to look right while you type. */
export class SyntaxHighlighter {
  static sets = null;

  static buildSets() {
    const sets = {};
    Object.entries(WORDS).forEach(([language, groups]) => {
      sets[language] = Object.fromEntries(Object.entries(groups).map(([kind, text]) => [kind, new Set(text.split(' '))]));
    });
    return sets;
  }

  static patternFor(language) {
    const comment = language === 'python' ? '#[^\\n]*' : '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$)';
    const string = language === 'python'
      ? '(?:[rbfRBF]{0,2})(?:"""[\\s\\S]*?(?:"""|$)|\'\'\'[\\s\\S]*?(?:\'\'\'|$)|"(?:\\\\.|[^"\\\\\\n])*"?|\'(?:\\\\.|[^\'\\\\\\n])*\'?)'
      : '"(?:\\\\.|[^"\\\\\\n])*"?|\'(?:\\\\.|[^\'\\\\\\n])*\'?';
    return new RegExp(`(${comment})|(${string})|(\\b0[xX][\\da-fA-F]+\\b|\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?[lLfF]?\\b)|([A-Za-z_]\\w*)|(\\s+)|(.)`, 'g');
  }

  /** Returns [{ text, type }] where type is one of comment string number keyword type builtin function meta or null. */
  static tokenize(code, language) {
    if (!SyntaxHighlighter.sets) SyntaxHighlighter.sets = SyntaxHighlighter.buildSets();
    const sets = SyntaxHighlighter.sets[language] || {};
    const pattern = SyntaxHighlighter.patternFor(language);
    const tokens = [];
    let match = pattern.exec(code);
    while (match) {
      const [text, comment, string, number, word] = match;
      let type = null;
      if (comment) type = 'comment';
      else if (string) type = 'string';
      else if (number) type = 'number';
      else if (word) {
        if (sets.keyword?.has(word)) type = 'keyword';
        else if (sets.type?.has(word)) type = 'type';
        else if (sets.builtin?.has(word)) type = 'builtin';
        else if (code[pattern.lastIndex] === '(') type = 'function';
        else if (language !== 'python' && /^[A-Z]/.test(word)) type = 'type';
      } else if (language === 'cpp' && text === '#') type = 'meta';
      tokens.push({ text, type });
      if (match[0] === '') pattern.lastIndex += 1;
      match = pattern.exec(code);
    }
    return tokens;
  }
}
