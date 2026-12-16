/** One look for a topic page: colours, scenery, vehicle, landmark and weather. */
export class WorldTheme {
  constructor(config) {
    Object.assign(this, config);
  }
}

const WORLDS = {
  forest: new WorldTheme({
    id: 'forest', name: 'Forest', bg: '#8ec75b', ground: ['#7cb84a', '#a4d673'], fog: 'rgba(255,255,255,.9)',
    road: { edge: '#2b2b33', line: '#f4f1e6', top: '#585865', mark: '#f4f1e6' }, plank: 0,
    vehicle: 'car', honk: 'Beep beep!', landmark: 'forest',
    mix: [['pine', 4], ['oak', 3], ['bush', 3], ['rock', 1], ['pond', 1]],
    ambient: { kind: 'spark', colour: '#fff3a0' }, clouds: true, birds: true, timeOfDay: true,
    weather: { label: 'rain', kind: 'rain', storm: true, shade: 0.3 },
  }),
  jungle: new WorldTheme({
    id: 'jungle', name: 'Jungle', bg: '#2e7d4f', ground: ['#236b43', '#3f9a63'], fog: 'rgba(220,255,230,.9)',
    road: { edge: '#3a2a1b', line: '#c9ab78', top: '#8a6a45', mark: '#c9ab78' }, plank: 0.4,
    vehicle: 'jeep', honk: 'Honk honk!', landmark: 'jungle',
    mix: [['palm', 4], ['fern', 4], ['oak', 3], ['rock', 1], ['pond', 1]],
    ambient: { kind: 'spark', colour: '#b8ff8a' }, clouds: true, timeOfDay: true,
    weather: { label: 'rain', kind: 'rain', storm: true, shade: 0.3 },
  }),
  ocean: new WorldTheme({
    id: 'ocean', name: 'Ocean', bg: '#2f8fcf', ground: ['#2682c2', '#4aa8e6'], fog: 'rgba(235,250,255,.92)',
    road: { edge: '#ffffff', line: '#bfeaff', top: '#6cc4f2', mark: '#ffffff' }, plank: 0,
    vehicle: 'boat', honk: 'Toot toot!', landmark: 'ocean',
    mix: [['coral', 4], ['weed', 3], ['fish', 3], ['bubble', 4]],
    ambient: { kind: 'bub' }, rays: true, timeOfDay: true,
    weather: { label: 'storm', kind: 'rain', storm: true, shade: 0.3 },
  }),
  space: new WorldTheme({
    id: 'space', name: 'Space', bg: '#130e30', ground: ['#6c4cff', '#d6275a'], fog: 'rgba(140,110,255,.75)',
    road: { edge: '#241580', line: '#b9a8ff', top: '#6c4cff', mark: '#ffffff' }, plank: 0, glow: true,
    vehicle: 'rocket', honk: 'Whoosh!', landmark: 'space',
    mix: [['star', 8], ['dot', 8], ['planet', 2], ['ring', 1]],
    ambient: { kind: 'none' }, shooting: true, starCount: 26,
    weather: { label: 'meteor shower', kind: 'meteor', shade: 0 },
  }),
  desert: new WorldTheme({
    id: 'desert', name: 'Desert', bg: '#e9c27a', ground: ['#d9ae62', '#f6dca0'], fog: 'rgba(255,240,200,.92)',
    road: { edge: '#6b4a24', line: '#f4e3b8', top: '#b8864a', mark: '#f4e3b8' }, plank: 0,
    vehicle: 'jeep', honk: 'Honk honk!', landmark: 'desert',
    mix: [['cactus', 5], ['rock', 3], ['palm', 1]],
    ambient: { kind: 'spark', colour: '#fff1c4' }, clouds: true, timeOfDay: true,
    look: { rock: { a: ['#b59a74'], b: '#e3cfa8' } },
    weather: { label: 'sandstorm', kind: 'sand', shade: 0.28 },
  }),
  snow: new WorldTheme({
    id: 'snow', name: 'Snow', bg: '#d3e6f4', ground: ['#bcd6ea', '#f5fbff'], fog: 'rgba(255,255,255,.92)',
    road: { edge: '#2e3a56', line: '#ffffff', top: '#5c6a8a', mark: '#ffffff' }, plank: 0,
    vehicle: 'car', honk: 'Beep beep!', landmark: 'snow',
    mix: [['snowpine', 5], ['snowman', 1], ['rock', 2], ['pond', 1]],
    ambient: { kind: 'snow' }, clouds: true, timeOfDay: true,
    look: { pond: { a: ['#bfe6ff'], b: '#ffffff' }, rock: { a: ['#9aa6b8'], b: '#d6deea' }, snowpine: { a: ['#2f6b5a', '#3a7d6a'], b: '#fff' }, snowman: { a: ['#e8402f', '#3a7de8'], b: '#fff' } },
    weather: { label: 'blizzard', kind: 'flake', shade: 0.18 },
  }),
  volcano: new WorldTheme({
    id: 'volcano', name: 'Volcano', bg: '#3b2326', ground: ['#2e1b1d', '#6a3530'], fog: 'rgba(255,150,90,.6)',
    road: { edge: '#1a0f10', line: '#ffb36b', top: '#4a3236', mark: '#ffb36b' }, plank: 0, glow: true,
    vehicle: 'jeep', honk: 'Honk honk!', landmark: 'volcano',
    mix: [['rock', 6], ['pond', 2], ['dot', 5]],
    ambient: { kind: 'spark', colour: '#ff8f3d' },
    look: { rock: { a: ['#5a4448'], b: '#8a6a66' }, pond: { a: ['#ff6b2b'], b: '#ffd45b' } },
    weather: { label: 'ash fall', kind: 'flake', colour: '#c9c0c0', shade: 0.2 },
  }),
};

/** Which world each DSA topic lives in. */
const TRACK_WORLDS = {
  recursion: 'forest', backtracking: 'jungle', dp: 'space',
  time: 'space', bits: 'volcano', arrays2d: 'desert', arraylist: 'forest', linkedlist: 'forest',
  strings: 'ocean', sorting: 'space', oops: 'snow', stack: 'snow', queue: 'ocean',
  trees: 'jungle', heap: 'volcano', graphs: 'jungle', advanced: 'volcano', greedy: 'desert',
};

export class WorldCatalog {
  static forTrack(trackId) {
    return WORLDS[TRACK_WORLDS[trackId]] || WORLDS.forest;
  }
}
