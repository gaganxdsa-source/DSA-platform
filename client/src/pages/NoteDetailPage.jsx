import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { NoteSection } from '../components/notes/NoteSection.jsx';
import { navigationService } from '../services/NavigationService.js';

export class NoteDetailPage extends BasePage {
  routePattern = '/notes/:slug';

  async load() {
    const { slug } = navigationService.params(this.routePattern);
    this.setState({ topic: await api.topics.get(slug) });
  }

  renderContent() {
    const { topic } = this.state;
    return (
      <>
        <PageHeader
          title={topic.title}
          subtitle={topic.summary}
          actions={
            <>
              <Link className="btn" to={`/problems?topic=${topic.slug}`}>
                Practice problems
              </Link>
              <Link className="btn" to={`/quiz?topics=${topic.slug}`}>
                Quiz this topic
              </Link>
              <Link className="btn" to={`/flashcards?topics=${topic.slug}`}>
                Flashcards
              </Link>
            </>
          }
        />
        <div className="stack">
          {topic.sections.map((section) => (
            <NoteSection key={section.title} section={section} />
          ))}
          {topic.pitfalls?.length > 0 && (
            <Card title="Common pitfalls" className="card-warning">
              <ul className="bullets">
                {topic.pitfalls.map((pitfall) => (
                  <li key={pitfall}>{pitfall}</li>
                ))}
              </ul>
            </Card>
          )}
          {topic.problems?.length > 0 && (
            <Card title="Problems for this topic">
              <ul className="plain-list">
                {topic.problems.map((problem) => (
                  <li key={problem.slug} className="row-between">
                    <Link to={`/problems/${problem.slug}`}>{problem.title}</Link>
                    <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </>
    );
  }
}
