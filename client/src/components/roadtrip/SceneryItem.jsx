import { Component } from 'react';

/** The drawings that scenery is made of. Colours come from the --a and --b CSS variables set by the world. */
const ART = {
  pine: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="17" ry="4" fill="#000" opacity=".22"/><rect x="27" y="46" width="6" height="10" fill="#6b4423"/><polygon points="30,24 47,50 13,50" fill="var(--a)"/><polygon points="30,24 47,50 30,50" fill="#000" opacity=".16"/><polygon points="30,12 44,36 16,36" fill="var(--a)"/><polygon points="30,12 44,36 30,36" fill="#000" opacity=".16"/><polygon points="30,2 41,22 19,22" fill="var(--a)"/><polygon points="30,2 41,22 30,22" fill="#000" opacity=".16"/><polygon points="30,4 22,20 27,20" fill="var(--b)" opacity=".5"/></svg>
  ),
  oak: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="17" ry="4" fill="#000" opacity=".22"/><rect x="27" y="36" width="7" height="20" fill="#6b4423"/><circle cx="19" cy="30" r="13" fill="var(--a)"/><circle cx="41" cy="30" r="13" fill="var(--a)"/><circle cx="30" cy="19" r="15" fill="var(--a)"/><circle cx="26" cy="15" r="8" fill="var(--b)" opacity=".55"/><circle cx="14" cy="27" r="5" fill="var(--b)" opacity=".4"/><circle cx="44" cy="36" r="9" fill="#000" opacity=".12"/></svg>
  ),
  bush: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="48" rx="24" ry="5" fill="#000" opacity=".2"/><circle cx="18" cy="38" r="12" fill="var(--a)"/><circle cx="42" cy="38" r="12" fill="var(--a)"/><circle cx="30" cy="30" r="14" fill="var(--a)"/><circle cx="26" cy="26" r="6" fill="var(--b)" opacity=".6"/></svg>
  ),
  rock: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="50" rx="24" ry="5" fill="#000" opacity=".22"/><polygon points="6,48 14,24 32,14 50,26 54,48" fill="var(--a)"/><polygon points="14,24 32,14 36,30 22,48 6,48" fill="var(--b)" opacity=".55"/><polygon points="36,30 50,26 54,48 22,48" fill="#000" opacity=".14"/></svg>
  ),
  pond: (
    <svg width="100%" height="100%" viewBox="0 0 100 60" aria-hidden="true"><ellipse cx="50" cy="32" rx="46" ry="24" fill="#b79c68"/><ellipse cx="50" cy="31" rx="42" ry="21" fill="var(--a)"/><ellipse cx="50" cy="34" rx="34" ry="14" fill="#2c7fa8" opacity=".35"/><path d="M26 24c8-6 18-7 28-4" fill="none" stroke="var(--b)" strokeWidth="3" strokeLinecap="round" opacity=".7"/><path d="M60 38c6-1 10-3 14-6" fill="none" stroke="var(--b)" strokeWidth="2.5" strokeLinecap="round" opacity=".5"/></svg>
  ),
  palm: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="17" ry="4" fill="#000" opacity=".22"/><path d="M30 56 Q34 36 28 20" fill="none" stroke="#5a3a1c" strokeWidth="5" strokeLinecap="round"/><path d="M28 20 Q10 14 4 26" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><path d="M28 20 Q46 12 56 24" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><path d="M28 20 Q14 4 6 8" fill="none" stroke="var(--b)" strokeWidth="5" strokeLinecap="round"/><path d="M28 20 Q42 2 54 8" fill="none" stroke="var(--b)" strokeWidth="5" strokeLinecap="round"/><path d="M28 20 Q28 8 30 2" fill="none" stroke="var(--a)" strokeWidth="6" strokeLinecap="round"/><circle cx="26" cy="23" r="3" fill="#7a4a1c"/><circle cx="32" cy="24" r="3" fill="#7a4a1c"/></svg>
  ),
  fern: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="54" rx="18" ry="3.5" fill="#000" opacity=".2"/><path d="M30 54 Q10 40 6 18" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><path d="M30 54 Q50 40 54 18" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><path d="M30 54 Q22 32 24 6" fill="none" stroke="var(--b)" strokeWidth="6" strokeLinecap="round"/><path d="M30 54 Q40 32 38 8" fill="none" stroke="var(--b)" strokeWidth="6" strokeLinecap="round"/><path d="M30 54 L30 14" stroke="var(--a)" strokeWidth="6" strokeLinecap="round"/></svg>
  ),
  coral: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="55" rx="20" ry="4" fill="#000" opacity=".15"/><path d="M30 56V30M30 40L14 24M30 34L46 16M14 24V10M46 16V6" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><circle cx="14" cy="9" r="4.5" fill="var(--b)" opacity=".7"/><circle cx="46" cy="5" r="4.5" fill="var(--b)" opacity=".7"/><circle cx="30" cy="28" r="4.5" fill="var(--b)" opacity=".7"/></svg>
  ),
  weed: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><path d="M16 58Q4 44 16 32Q28 20 16 6" fill="none" stroke="var(--a)" strokeWidth="7" strokeLinecap="round"/><path d="M34 58Q22 46 34 34Q46 22 34 10" fill="none" stroke="var(--b)" strokeWidth="6" strokeLinecap="round" opacity=".85"/><path d="M48 58Q40 48 48 40" fill="none" stroke="var(--a)" strokeWidth="5" strokeLinecap="round"/></svg>
  ),
  fish: (
    <svg width="100%" height="100%" viewBox="0 0 60 40" aria-hidden="true"><polygon points="4,6 20,20 4,34" fill="var(--a)"/><ellipse cx="34" cy="20" rx="22" ry="13" fill="var(--a)"/><ellipse cx="34" cy="26" rx="18" ry="6" fill="#fff" opacity=".35"/><path d="M32 8Q40 2 46 8" fill="none" stroke="#000" strokeOpacity=".18" strokeWidth="3"/><circle cx="46" cy="16" r="3.4" fill="#fff"/><circle cx="47" cy="16" r="1.7" fill="#231a3d"/></svg>
  ),
  bubble: (
    <svg width="100%" height="100%" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#fff" opacity=".25" stroke="#fff" strokeWidth="1.5"/><circle cx="7" cy="7" r="2.2" fill="#fff" opacity=".8"/></svg>
  ),
  star: (
    <svg width="100%" height="100%" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="var(--a)" opacity=".18"/><polygon points="20,4 23,17 36,20 23,23 20,36 17,23 4,20 17,17" fill="var(--a)"/></svg>
  ),
  dot: (
    <svg width="100%" height="100%" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4" fill="#fff" opacity=".8"/></svg>
  ),
  planet: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="var(--a)"/><circle cx="30" cy="30" r="26" fill="url(#shade)"/><circle cx="20" cy="22" r="5" fill="#000" opacity=".14"/><circle cx="38" cy="38" r="7" fill="#000" opacity=".12"/><circle cx="40" cy="20" r="3" fill="#000" opacity=".12"/></svg>
  ),
  ring: (
    <svg width="100%" height="100%" viewBox="0 0 80 60" aria-hidden="true"><ellipse cx="40" cy="32" rx="38" ry="9" fill="none" stroke="var(--b)" strokeWidth="4" opacity=".6" transform="rotate(-14 40 32)"/><circle cx="40" cy="30" r="20" fill="var(--a)"/><circle cx="40" cy="30" r="20" fill="url(#shade)"/><path d="M4 38Q40 22 76 26" fill="none" stroke="var(--b)" strokeWidth="4" opacity=".75" transform="rotate(-14 40 32)"/></svg>
  ),
  patch: (
    <svg width="100%" height="100%" viewBox="0 0 100 60" aria-hidden="true" preserveAspectRatio="none"><ellipse cx="50" cy="30" rx="50" ry="30" fill="var(--a)" opacity=".42"/></svg>
  ),
  cactus: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="17" ry="4" fill="#000" opacity=".22"/><rect x="24" y="12" width="12" height="44" rx="6" fill="var(--a)" stroke="#231a3d" strokeWidth="2"/><path d="M24 36H16Q12 36 12 32V24" fill="none" stroke="#231a3d" strokeWidth="12" strokeLinecap="round"/><path d="M24 36H16Q12 36 12 32V24" fill="none" stroke="var(--a)" strokeWidth="8" strokeLinecap="round"/><path d="M36 30H44Q48 30 48 26V18" fill="none" stroke="#231a3d" strokeWidth="12" strokeLinecap="round"/><path d="M36 30H44Q48 30 48 26V18" fill="none" stroke="var(--a)" strokeWidth="8" strokeLinecap="round"/><path d="M30 14V52" stroke="var(--b)" strokeWidth="2" opacity=".6"/><circle cx="30" cy="10" r="3" fill="#ff7aa8"/></svg>
  ),
  snowpine: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="17" ry="4" fill="#3a5a8a" opacity=".25"/><rect x="27" y="46" width="6" height="10" fill="#6b4423"/><polygon points="30,24 47,50 13,50" fill="var(--a)"/><polygon points="30,12 44,36 16,36" fill="var(--a)"/><polygon points="30,2 41,22 19,22" fill="var(--a)"/><path d="M30 24L36 32L30 30L24 34Z" fill="#fff"/><path d="M30 4L37 16L30 14L23 17Z" fill="#fff"/><path d="M30 36L42 48L30 46L18 50Z" fill="#fff"/></svg>
  ),
  snowman: (
    <svg width="100%" height="100%" viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="56" rx="16" ry="4" fill="#3a5a8a" opacity=".25"/><circle cx="30" cy="42" r="14" fill="#fff" stroke="#231a3d" strokeWidth="2"/><circle cx="30" cy="22" r="10" fill="#fff" stroke="#231a3d" strokeWidth="2"/><polygon points="30,22 40,24 30,26" fill="#ff8a3d"/><circle cx="26" cy="19" r="1.6" fill="#231a3d"/><circle cx="34" cy="19" r="1.6" fill="#231a3d"/><rect x="21" y="10" width="18" height="4" fill="#231a3d"/><rect x="24" y="2" width="12" height="9" fill="#231a3d"/><rect x="20" y="30" width="20" height="4" fill="var(--a)"/></svg>
  ),
};

/** One piece of scenery: a tree, rock, fish, star and so on. Clicking it wiggles it (CSS :active). */
export class SceneryItem extends Component {
  render() {
    const { kind, className = '', style } = this.props;
    return (
      <div className={`rt-deco ${className}`} style={style}>
        {ART[kind]}
      </div>
    );
  }
}
