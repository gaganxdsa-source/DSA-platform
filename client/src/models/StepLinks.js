/** Where a path step lives in the URL: master path steps under /path, topic steps under their topic. */
export class StepLinks {
  static to(track, slug) {
    return track.group === 'topics' ? `/topics/${track.id}/${slug}` : `/path/${slug}`;
  }

  static back(track) {
    return track.group === 'topics' ? `/topics/${track.id}` : '/path';
  }

  /** The course road of a track (Recursion, Backtracking and DP have one too, even though their steps sit under /path). */
  static road(track) {
    return `/topics/${track.id}`;
  }
}
