import { Component } from 'react';
import { CodeBlock } from './CodeBlock.jsx';

const NAMES = { java: 'Java', python: 'Python' };

/** The same example in more than one language. Java is shown first, because it is the most common language in coursework and interviews. */
export class CodeTabs extends Component {
  state = { lang: 'java' };

  render() {
    const { versions } = this.props;
    const order = ['java', 'python'].filter((lang) => versions[lang]);
    const lang = versions[this.state.lang] ? this.state.lang : order[0];
    return (
      <div className="code-tabs">
        <div className="code-tab-row" role="tablist">
          {order.map((option) => (
            <button key={option} type="button" role="tab" aria-selected={option === lang} className={`code-tab${option === lang ? ' is-on' : ''}`} onClick={() => this.setState({ lang: option })}>
              {NAMES[option]}
            </button>
          ))}
        </div>
        <CodeBlock code={versions[lang]} lang={lang} />
      </div>
    );
  }
}
