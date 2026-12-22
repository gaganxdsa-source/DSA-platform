import { Component } from 'react';
import { RichText } from '../common/RichText.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';
import { CodeTabs } from '../common/CodeTabs.jsx';
import { AppIcon } from '../common/AppIcon.jsx';


const ICON_TYPES = { idea: 1, analogy: 1, recipe: 1, tip: 1, trace: 1, code: 1 };

/** Renders the teaching blocks of one step (explanation, recipe, code, trace, tips). */
export class StepBlocks extends Component {
  /** A Python block and a Java block side by side are one example in two languages: show them as one with a Java/Python switch. */
  group(blocks) {
    const out = [];
    for (let i = 0; i < blocks.length; i += 1) {
      const block = blocks[i];
      const next = blocks[i + 1];
      const pair = block.type === 'code' && next && next.type === 'code' && block.lang !== next.lang && ['java', 'python'].includes(block.lang) && ['java', 'python'].includes(next.lang);
      if (pair) {
        const title = /python/i.test(block.title) ? next.title : block.title;
        out.push({ type: 'code', title, versions: { [block.lang]: block.code, [next.lang]: next.code } });
        i += 1;
      } else {
        out.push(block);
      }
    }
    return out;
  }

  renderBlock(block, index) {
    const icon = block.type in ICON_TYPES ? <AppIcon name={block.type} /> : null;
    if (block.type === 'code') {
      return (
        <section key={index} className="lesson-block">
          <h3>
            {icon} {block.title}
          </h3>
          {block.versions ? <CodeTabs versions={block.versions} /> : <CodeBlock code={block.code} lang={block.lang} />}
        </section>
      );
    }
    if (block.type === 'trace') {
      return (
        <section key={index} className="lesson-block">
          <h3>
            {icon} {block.title}
          </h3>
          <pre className="trace">{block.text}</pre>
        </section>
      );
    }
    return (
      <section key={index} className={`lesson-block block-${block.type}`}>
        <h3>
          {icon} {block.title}
        </h3>
        <RichText text={block.text} />
      </section>
    );
  }

  render() {
    return <div className="lesson-blocks">{this.group(this.props.blocks).map((block, index) => this.renderBlock(block, index))}</div>;
  }
}
