import { Component } from 'react';

/** Renders plain text with blank-line paragraphs and "- " bullet lists. */
export class RichText extends Component {
  static parse(text) {
    return String(text || '')
      .split(/\n\s*\n/)
      .map((chunk) => chunk.split('\n').filter((line) => line.trim() !== ''))
      .filter((lines) => lines.length)
      .map((lines) => {
        const bullets = lines.filter((line) => line.startsWith('- '));
        if (bullets.length === lines.length) return { kind: 'list', items: lines.map((line) => line.slice(2)) };
        // A paragraph followed by bullets: split into both.
        const firstBullet = lines.findIndex((line) => line.startsWith('- '));
        if (firstBullet > 0) {
          return {
            kind: 'mixed',
            text: lines.slice(0, firstBullet).join(' '),
            items: lines.slice(firstBullet).map((line) => (line.startsWith('- ') ? line.slice(2) : line)),
          };
        }
        return { kind: 'text', text: lines.join(' ') };
      });
  }

  render() {
    const blocks = RichText.parse(this.props.text);
    return (
      <div className="rich">
        {blocks.map((block, index) => {
          const key = `${block.kind}-${index}`;
          if (block.kind === 'list') {
            return (
              <ul key={key} className="bullets">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          if (block.kind === 'mixed') {
            return (
              <div key={key}>
                <p>{block.text}</p>
                <ul className="bullets">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          }
          return <p key={key}>{block.text}</p>;
        })}
      </div>
    );
  }
}
