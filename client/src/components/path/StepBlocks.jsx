import { Component } from 'react';
import { RichText } from '../common/RichText.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';
import { AppIcon } from '../common/AppIcon.jsx';


const ICON_TYPES = { idea: 1, analogy: 1, recipe: 1, tip: 1, trace: 1, code: 1 };

/** Renders the teaching blocks of one step (explanation, recipe, code, trace, tips). */
export class StepBlocks extends Component {
  renderBlock(block, index) {
    const icon = block.type in ICON_TYPES ? <AppIcon name={block.type} /> : null;
    if (block.type === 'code') {
      return (
        <section key={index} className="lesson-block">
          <h3>
            {icon} {block.title}
          </h3>
          <CodeBlock code={block.code} lang={block.lang} />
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
    return <div className="lesson-blocks">{this.props.blocks.map((block, index) => this.renderBlock(block, index))}</div>;
  }
}
