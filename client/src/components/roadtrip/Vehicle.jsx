import { Component } from 'react';

const ART = {
  car: ({ moving }) => (
    <svg width="66" height="36" viewBox="0 0 72 40" aria-hidden="true"><rect x="6" y="8" width="64" height="30" rx="13" fill="#000" opacity=".28"/>{moving && (<><polygon points="66,10 118,-6 118,46 66,30" fill="#fff6c8" opacity=".28"/></>)}<rect x="9" y="2" width="14" height="7" rx="3" fill="#15121f"/><rect x="48" y="2" width="14" height="7" rx="3" fill="#15121f"/><rect x="9" y="31" width="14" height="7" rx="3" fill="#15121f"/><rect x="48" y="31" width="14" height="7" rx="3" fill="#15121f"/><rect x="3" y="5" width="66" height="30" rx="13" fill="url(#carBody)" stroke="#6e1610" strokeWidth="1.5"/><path d="M24 9h20q5 0 7 4v14q-2 4-7 4H24q-4 0-5-4V13q1-4 5-4z" fill="url(#carGlass)" stroke="#15121f" strokeWidth="1.5"/><rect x="28" y="12" width="14" height="16" rx="4" fill="#ff8a7a"/><rect x="61" y="9" width="6" height="6" rx="2" fill="#fff6c8"/><rect x="61" y="25" width="6" height="6" rx="2" fill="#fff6c8"/><rect x="4" y="9" width="4" height="6" rx="1.5" fill="#b3122a"/><rect x="4" y="25" width="4" height="6" rx="1.5" fill="#b3122a"/><rect x="40" y="2" width="6" height="4" rx="2" fill="#ff6b5b"/><rect x="40" y="34" width="6" height="4" rx="2" fill="#ff6b5b"/></svg>
  ),
  jeep: ({ moving }) => (
    <svg width="66" height="36" viewBox="0 0 72 40" aria-hidden="true"><rect x="6" y="8" width="64" height="30" rx="8" fill="#000" opacity=".28"/>{moving && (<><polygon points="66,10 118,-6 118,46 66,30" fill="#fff6c8" opacity=".28"/></>)}<rect x="8" y="1" width="16" height="9" rx="3" fill="#15121f"/><rect x="48" y="1" width="16" height="9" rx="3" fill="#15121f"/><rect x="8" y="30" width="16" height="9" rx="3" fill="#15121f"/><rect x="48" y="30" width="16" height="9" rx="3" fill="#15121f"/><rect x="3" y="5" width="66" height="30" rx="8" fill="#d9a441" stroke="#6b4a12" strokeWidth="1.8"/><rect x="10" y="9" width="26" height="22" rx="4" fill="#2f7d4a" stroke="#15121f" strokeWidth="1.8"/><path d="M10 14h26M10 26h26" stroke="#1d5a34" strokeWidth="2"/><rect x="40" y="9" width="12" height="22" rx="2" fill="#9ed6ff" stroke="#15121f" strokeWidth="1.8"/><rect x="56" y="12" width="9" height="16" rx="3" fill="#8a5a1c"/><rect x="61" y="8" width="6" height="6" rx="2" fill="#fff6c8"/><rect x="61" y="26" width="6" height="6" rx="2" fill="#fff6c8"/></svg>
  ),
  boat: ({ moving }) => (
    <svg width="66" height="36" viewBox="0 0 72 40" aria-hidden="true">{moving && (<><g className="rt-wake"><polygon points="8,20 -46,2 -46,38" fill="#fff" opacity=".6"/></g></>)}<path d="M4 22Q4 8 26 7H54Q70 12 70 22Q70 32 54 37H26Q4 36 4 22Z" fill="#000" opacity=".25" transform="translate(3 4)"/><path d="M4 20Q4 6 26 5H54Q70 10 70 20Q70 30 54 35H26Q4 34 4 20Z" fill="#fff" stroke="#231a3d" strokeWidth="2.5"/><path d="M8 20Q8 10 26 9H52Q64 12 65 20Q64 28 52 31H26Q8 30 8 20Z" fill="#e8402f"/><rect x="20" y="12" width="22" height="16" rx="4" fill="#ffc933" stroke="#231a3d" strokeWidth="2"/><rect x="24" y="15" width="14" height="6" rx="2" fill="#9ed6ff"/><circle cx="54" cy="20" r="3" fill="#fff"/></svg>
  ),
  rocket: ({ moving }) => (
    <svg width="66" height="36" viewBox="0 0 72 40" aria-hidden="true"><g className="rt-flame"><path d="M16 20Q-4 12 -26 20Q-4 28 16 20z" fill="#ff6b2b"/><path d="M16 20Q4 16 -10 20Q4 24 16 20z" fill="#ffd45b"/></g>{moving && (<><g className="rt-flame"><path d="M12 20Q-20 8 -58 20Q-20 32 12 20z" fill="#ff8f5b" opacity=".6"/></g></>)}<polygon points="14,8 28,12 28,28 14,32 6,36 6,26 12,20 6,14 6,4" fill="#d6275a" stroke="#231a3d" strokeWidth="2"/><path d="M18 11H44Q70 11 70 20Q70 29 44 29H18Z" fill="#f4f1ff" stroke="#231a3d" strokeWidth="2.5"/><path d="M52 12.5Q70 12 70 20Q70 28 52 27.5Q58 20 52 12.5Z" fill="#d6275a" stroke="#231a3d" strokeWidth="2"/><circle cx="38" cy="20" r="5.5" fill="#9ed6ff" stroke="#231a3d" strokeWidth="2"/><circle cx="36.5" cy="18.5" r="1.8" fill="#fff"/></svg>
  ),
};

/** The vehicle that travels the road. It faces right at 0 degrees; the stage rotates it to follow the road. */
export class Vehicle extends Component {
  render() {
    const { kind, moving, style } = this.props;
    return (
      <div className="rt-vehicle" style={style}>
        {ART[kind]({ moving })}
      </div>
    );
  }
}
