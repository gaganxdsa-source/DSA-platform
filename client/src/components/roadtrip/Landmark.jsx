import { Component } from 'react';

/** The landmark drawn at each stop. Each world has its own. */
const ART = {
  forest: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="86" rx="42" ry="8" fill="#000" opacity=".25"/><polygon points="34,28 62,80 6,80" fill="#ff9a3c" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/><polygon points="34,28 62,80 34,80" fill="#000" opacity=".16"/><polygon points="34,52 43,80 25,80" fill="#3a2a1b"/><line x1="34" y1="28" x2="34" y2="19" stroke="#231a3d" strokeWidth="3" strokeLinecap="round"/><rect x="64" y="78" width="24" height="5" rx="2" fill="#6b4423" transform="rotate(-10 76 80)"/><rect x="64" y="78" width="24" height="5" rx="2" fill="#7a4f2a" transform="rotate(10 76 80)"/><g className="rt-flame"><path d="M76 76Q66 62 76 44Q80 56 87 54Q92 68 76 76z" fill="#ff6b2b"/><path d="M76 76Q71 67 76 58Q82 67 76 76z" fill="#ffd45b"/></g></svg>
  ),
  jungle: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="88" rx="44" ry="7" fill="#000" opacity=".28"/><rect x="6" y="66" width="88" height="20" rx="2" fill="#bdb59c" stroke="#231a3d" strokeWidth="2.5"/><rect x="18" y="46" width="64" height="20" rx="2" fill="#cfc7ad" stroke="#231a3d" strokeWidth="2.5"/><rect x="30" y="28" width="40" height="18" rx="2" fill="#ddd5bb" stroke="#231a3d" strokeWidth="2.5"/><rect x="40" y="12" width="20" height="16" rx="2" fill="#b3ab92" stroke="#231a3d" strokeWidth="2.5"/><rect x="44" y="68" width="12" height="18" rx="6" fill="#2b1d10"/><rect x="6" y="66" width="88" height="6" fill="#000" opacity=".1"/><path d="M12 66q4 8 2 16M84 66q-4 8-2 18M24 46q2 6 0 12" fill="none" stroke="#1f8a4c" strokeWidth="4" strokeLinecap="round"/><g className="rt-flame"><path d="M14 64Q9 56 14 48Q18 55 19 58Q20 62 14 64z" fill="#ff6b2b"/></g><g className="rt-flame"><path d="M86 64Q81 56 86 48Q90 55 91 58Q92 62 86 64z" fill="#ff6b2b"/></g></svg>
  ),
  ocean: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="84" rx="46" ry="13" fill="#e9c97e" stroke="#231a3d" strokeWidth="2.5"/><ellipse cx="50" cy="84" rx="38" ry="9" fill="#f6df9f"/><g className="rt-beam"><polygon points="50,27 118,6 118,48" fill="#fff6c8" opacity=".55"/></g><polygon points="39,82 44,32 56,32 61,82" fill="#fff" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/><polygon points="41.5,62 58.5,62 59.5,72 40.5,72" fill="#e8402f"/><polygon points="43,44 57,44 58,53 42,53" fill="#e8402f"/><rect x="42" y="23" width="16" height="10" rx="2" fill="#ffc933" stroke="#231a3d" strokeWidth="2.5"/><polygon points="39,23 50,11 61,23" fill="#e8402f" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/><path d="M76 84Q78 70 74 62" fill="none" stroke="#7a4f2a" strokeWidth="3.5" strokeLinecap="round"/><path d="M74 62Q66 58 62 64M74 62Q82 56 88 62M74 62Q74 54 76 52" fill="none" stroke="#1f9a50" strokeWidth="3.5" strokeLinecap="round"/></svg>
  ),
  space: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="30" fill="#ff8f5b"/><circle cx="50" cy="52" r="30" fill="url(#shade)"/><circle cx="40" cy="62" r="6" fill="#000" opacity=".14"/><circle cx="62" cy="64" r="4" fill="#000" opacity=".14"/><path d="M6 60Q50 30 94 44" fill="none" stroke="#ffe9b0" strokeWidth="5" strokeLinecap="round" opacity=".85"/><path d="M38 22a14 14 0 0128 0z" fill="#8fe4ff" stroke="#fff" strokeWidth="2.5" opacity=".95"/><rect x="48" y="12" width="2.5" height="10" fill="#fff"/><circle cx="49" cy="11" r="3" className="rt-blink" fill="#ff4d6d"/></svg>
  ),
  desert: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="86" rx="44" ry="7" fill="#000" opacity=".25"/><polygon points="50,14 92,80 8,80" fill="#e9c97e" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/><polygon points="50,14 92,80 50,80" fill="#000" opacity=".14"/><path d="M26 56H74M36 40H64M18 68H82" stroke="#231a3d" strokeWidth="2" opacity=".35"/><rect x="42" y="62" width="16" height="18" rx="8" fill="#2b1d10"/><circle cx="50" cy="8" r="4" className="rt-blink" fill="#ffc933"/><path d="M78 86Q80 74 76 66M76 66Q68 62 64 68M76 66Q84 60 90 66" fill="none" stroke="#1f9a50" strokeWidth="3.5" strokeLinecap="round"/></svg>
  ),
  snow: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="86" rx="44" ry="8" fill="#3a5a8a" opacity=".3"/><path d="M8 82Q8 30 50 26Q92 30 92 82Z" fill="#f4fbff" stroke="#231a3d" strokeWidth="2.5"/><path d="M20 64H80M16 48H84M30 36H70" stroke="#9ec3e6" strokeWidth="2.5"/><path d="M36 82V68Q36 56 50 56Q64 56 64 68V82Z" fill="#2b3a5c" stroke="#231a3d" strokeWidth="2.5"/><g className="rt-flame"><path d="M82 80Q76 70 82 60Q86 68 90 70Q92 78 82 80z" fill="#ff8f3d"/></g></svg>
  ),
  volcano: (
    <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="88" rx="46" ry="7" fill="#000" opacity=".3"/><polygon points="6,84 38,30 62,30 94,84" fill="#5a4448" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/><polygon points="62,30 94,84 60,84" fill="#000" opacity=".2"/><path d="M38 30Q50 38 62 30Q50 24 38 30Z" fill="#ff6b2b" stroke="#231a3d" strokeWidth="2"/><path d="M50 36Q46 54 38 74M52 38Q56 56 62 78" fill="none" stroke="#ff8f3d" strokeWidth="4" strokeLinecap="round"/><g className="rt-flame"><path d="M50 30Q42 18 50 6Q54 14 60 16Q62 26 50 30z" fill="#ff6b2b"/><path d="M50 30Q46 22 50 16Q55 22 50 30z" fill="#ffd45b"/></g></svg>
  ),
};

const FLAG = (
  <svg width="44" height="50" viewBox="0 0 44 50" aria-hidden="true"><rect x="6" y="4" width="4" height="44" rx="2" fill="#231a3d"/><g className="rt-wave"><path d="M10 6h28l-7 9 7 9H10z" fill="#2fc08a" stroke="#231a3d" strokeWidth="2.5" strokeLinejoin="round"/></g></svg>
);

export class Landmark extends Component {
  render() {
    const { world, style, locked } = this.props;
    return (
      <div className="rt-lm rt-bob" style={{ ...style, filter: locked ? 'grayscale(1) brightness(.95)' : undefined }}>
        {ART[world]}
      </div>
    );
  }
}

/** The green flag planted on a finished stop. */
export class StopFlag extends Component {
  render() {
    return (
      <div className="rt-flag rt-pop" style={this.props.style}>
        {FLAG}
      </div>
    );
  }
}
