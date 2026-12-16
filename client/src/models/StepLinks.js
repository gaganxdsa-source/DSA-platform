/** Where a path step lives in the URL: master path steps under /path, topic steps under their topic. */
export class StepLinks {
  static to(track, slug) {
    return track.group === 'topics' ? `/topics/${track.id}/${slug}` : `/path/${slug}`;
  }

  static back(track) {
    return track.group === 'topics' ? `/topics/${track.id}` : '/path';
  }
}
