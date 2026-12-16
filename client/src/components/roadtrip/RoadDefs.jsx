import { Component } from 'react';

/** Gradients shared by the vehicles and planets. Rendered once per stage. */
export class RoadDefs extends Component {
  render() {
    return (
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a7a"/><stop offset="0.5" stopColor="#e8402f"/><stop offset="1" stopColor="#b3281c"/></linearGradient>
<linearGradient id="carGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fd0ff"/><stop offset="1" stopColor="#2d4f86"/></linearGradient>
<radialGradient id="shade" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity=".35"/><stop offset="0.55" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".45"/></radialGradient>
        </defs>
      </svg>
    );
  }
}
