import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { TopicCard } from '../components/notes/TopicCard.jsx';
import { TopicCatalog } from '../models/TopicCatalog.js';

export class NotesPage extends BasePage {
  state = { ...this.state, search: '' };

  async load() {
    this.setState({ catalog: await TopicCatalog.load() });
  }

  renderContent() {
    const matcher = new SearchMatcher(this.state.search);
    const groups = this.state.catalog
      .groups()
      .map((group) => ({ ...group, topics: group.topics.filter((topic) => matcher.matches(topic.title, topic.summary, group.name)) }))
      .filter((group) => group.topics.length);
    return (
      <>
        <PageHeader title="Revision notes" subtitle="Cheat sheets for every topic. Stars show how important the topic is (3 = highest)." />
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search notes by topic" />
        {groups.length === 0 && <p className="muted no-match">No notes match "{this.state.search}".</p>}
        {groups.map((group) => (
          <section key={group.name} className="section">
            <h2 className="section-title">{group.name}</h2>
            <div className="topic-grid">
              {group.topics.map((topic) => (
                <TopicCard key={topic.slug} topic={topic} />
              ))}
            </div>
          </section>
        ))}
      </>
    );
  }
}
