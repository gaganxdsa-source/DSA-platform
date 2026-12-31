/**
 * A section inside a track that has its own row of videos on the Revision page. Its lessons are the ones whose key
 * starts with `prefix` (a section with its own numbering in the server's lessons.data.js), or whose title matches
 * `named` (System Design numbers all its lessons in one list, so only the title says which kind a lesson is).
 */
const SECTIONS = [
  { id: 'casefiles', track: 'sysdesign', named: /^Case File \d/, title: 'Case Files: design real systems' },
  { id: 'lld', track: 'sysdesign', named: /^LLD \d/, title: 'LLD: Low-Level Design' },
  { id: 'ailab', track: 'sysdesign', named: /^AI \d/, title: 'AI Lab: how AI works' },
  { id: 'dbchoice', track: 'sql', prefix: 'db-choice-', title: 'DB Choice: pick the right database' },
];

const belongs = (video, { prefix, named }) => (named ? named.test(video.title) : video.key.startsWith(prefix));

/** Splits a track's videos into the rows of the Revision page: the track itself, then one row for each of its sections. */
export class RevisionRows {
  static of(track) {
    const videos = track.sections.filter((section) => section.type === 'video' && section.kind !== 'pdf');
    const own = SECTIONS.filter((section) => section.track === track.id);
    const sectionOf = (video) => own.find((section) => belongs(video, section));
    return [
      { id: track.id, title: track.title, colour: track.colour, videos: videos.filter((video) => !sectionOf(video)) },
      ...own.map((section) => ({ id: section.id, title: section.title, colour: track.colour, videos: videos.filter((video) => sectionOf(video) === section) })),
    ].filter((row) => row.videos.length);
  }
}
