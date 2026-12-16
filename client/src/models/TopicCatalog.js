import { api } from '../api/index.js';

/** Cached lookup of topics so every page can show friendly titles. */
export class TopicCatalog {
  constructor(topics) {
    this.topics = topics;
    this.bySlug = new Map(topics.map((topic) => [topic.slug, topic]));
  }

  static #pending = null;

  static load() {
    if (!TopicCatalog.#pending) {
      TopicCatalog.#pending = api.topics.list().then((topics) => new TopicCatalog(topics));
      TopicCatalog.#pending.catch(() => {
        TopicCatalog.#pending = null;
      });
    }
    return TopicCatalog.#pending;
  }

  titleOf(slug) {
    return this.bySlug.get(slug)?.title ?? slug;
  }

  groups() {
    const groups = new Map();
    this.topics.forEach((topic) => {
      if (!groups.has(topic.group)) groups.set(topic.group, []);
      groups.get(topic.group).push(topic);
    });
    return [...groups.entries()].map(([name, topics]) => ({ name, topics }));
  }
}
