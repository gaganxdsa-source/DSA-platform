import { Component } from 'react';
import { SyntaxHighlighter } from '../../models/SyntaxHighlighter.js';

const LANGUAGES = { java: 'java', python: 'python', py: 'python', cpp: 'cpp', 'c++': 'cpp' };

export class CodeBlock extends Component {
  state = { copied: false };

  copy = async () => {
    try {
      await navigator.clipboard.writeText(this.props.code);
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 1500);
    } catch {
      this.setState({ copied: false });
    }
  };

  render() {
    const { code, lang } = this.props;
    return (
      <div className="code-block">
        <div className="code-toolbar">
          <span>{lang || 'code'}</span>
          <button type="button" className="btn btn-ghost btn-small" onClick={this.copy}>
            {this.state.copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre>
          <code>
            {LANGUAGES[lang]
              ? SyntaxHighlighter.tokenize(code, LANGUAGES[lang]).map((token, index) => (token.type ? <span key={index} className={`tok-${token.type}`}>{token.text}</span> : token.text))
              : code}
          </code>
        </pre>
      </div>
    );
  }
}
