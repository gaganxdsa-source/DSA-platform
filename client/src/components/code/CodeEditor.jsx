import { Component, createRef } from 'react';
import { SyntaxHighlighter } from '../../models/SyntaxHighlighter.js';

/**
 * A code box with a line-number gutter. Tab inserts spaces, Enter keeps the indentation
 * (and adds one level after a line ending in : { or ( ), and Ctrl/Cmd+Enter runs the code.
 */
export class CodeEditor extends Component {
  box = createRef();

  gutter = createRef();

  layer = createRef();

  state = { line: 1, column: 1 };

  edit(box, from, to, text, caret) {
    const { value } = box;
    this.props.onChange(value.slice(0, from) + text + value.slice(to));
    requestAnimationFrame(() => {
      box.selectionStart = caret;
      box.selectionEnd = caret;
      this.track();
    });
  }

  onKeyDown = (event) => {
    const box = event.target;
    const { selectionStart: start, selectionEnd: end, value } = box;
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      this.props.onRun?.();
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      this.edit(box, start, end, '    ', start + 4);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const current = value.slice(lineStart, start);
      const indent = current.match(/^\s*/)[0];
      const opens = /[:{(\[]\s*$/.test(current);
      const text = `\n${indent}${opens ? '    ' : ''}`;
      this.edit(box, start, end, text, start + text.length);
    }
  };

  /** Keeps the numbers lined up with the code while scrolling. */
  onScroll = (event) => {
    const { scrollTop, scrollLeft } = event.target;
    if (this.gutter.current) this.gutter.current.scrollTop = scrollTop;
    if (this.layer.current) {
      this.layer.current.scrollTop = scrollTop;
      this.layer.current.scrollLeft = scrollLeft;
    }
  };

  track = () => {
    const box = this.box.current;
    if (!box) return;
    const before = box.value.slice(0, box.selectionStart);
    const line = before.split('\n').length;
    this.setState({ line, column: before.length - before.lastIndexOf('\n') });
  };

  render() {
    const { value, onChange, language } = this.props;
    const count = value.split('\n').length;
    const numbers = Array.from({ length: count }, (_, index) => index + 1).join('\n');
    return (
      <div className="ce">
        <div className="ce-body">
          <pre className="ce-gutter" ref={this.gutter} aria-hidden="true">{numbers}</pre>
          <div className="ce-stack">
            <pre className="ce-hl" ref={this.layer} aria-hidden="true">
              {SyntaxHighlighter.tokenize(value, language).map((token, index) => (token.type ? <span key={index} className={`tok-${token.type}`}>{token.text}</span> : token.text))}
              {'\n'}
            </pre>
            <textarea
              ref={this.box}
              className="ce-input"
              aria-label="Code editor"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              onKeyDown={this.onKeyDown}
              onKeyUp={this.track}
              onClick={this.track}
              onScroll={this.onScroll}
            />
          </div>
        </div>
        <div className="ce-status">
          <span>Ln {this.state.line}, Col {this.state.column}</span>
          <span>Tab = 4 spaces  |  Ctrl/Cmd + Enter to run</span>
        </div>
      </div>
    );
  }
}
