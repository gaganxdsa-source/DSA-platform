import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';

export class NoteSection extends Component {
  render() {
    const { section } = this.props;
    return (
      <Card title={section.title}>
        {section.points?.length > 0 && (
          <ul className="bullets">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {section.code && <CodeBlock code={section.code} lang={section.lang} />}
      </Card>
    );
  }
}
