import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ProblemFilters } from '../components/problems/ProblemFilters.jsx';
import { StatusBadge } from '../components/problems/StatusBadge.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { navigationService } from '../services/NavigationService.js';

export class ProblemsPage extends BasePage {
  async load() {
    const [problems, catalog] = await Promise.all([api.problems.list(), TopicCatalog.load()]);
    const query = navigationService.search;
    this.setState({
      problems,
      catalog,
      filters: {
        topic: query.get('topic') || '',
        difficulty: query.get('difficulty') || '',
        status: query.get('status') || '',
      },
      search: query.get('q') || '',
    });
  }

  setFilters = (filters) => this.setState({ filters });

  filtered() {
    const { problems, filters, catalog, search } = this.state;
    const matcher = new SearchMatcher(search);
    return problems.filter(
      (problem) =>
        matcher.matches(problem.title, catalog.titleOf(problem.topic), problem.difficulty) &&
        (!filters.topic || problem.topic === filters.topic) &&
        (!filters.difficulty || problem.difficulty === filters.difficulty) &&
        (!filters.status || problem.status === filters.status),
    );
  }

  renderContent() {
    const { problems, catalog, filters } = this.state;
    const visible = this.filtered();
    const solved = problems.filter((problem) => problem.status === 'done').length;
    const topicsWithProblems = catalog.topics.filter((topic) => topic.problemCount > 0);

    return (
      <>
        <PageHeader
          title="Coding practice"
          subtitle={`${solved} of ${problems.length} solved. Aim for a correct brute force first, then optimise.`}
        />
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search problems by name, topic or difficulty" />
        <Card>
          <ProblemFilters filters={filters} topics={topicsWithProblems} onChange={this.setFilters} />
        </Card>
        <Card title={`${visible.length} problem${visible.length === 1 ? '' : 's'}`}>
          {visible.length === 0 ? (
            <EmptyState title="No problems match these filters" />
          ) : (
            <ul className="problem-list">
              {visible.map((problem) => (
                <li key={problem.slug}>
                  <Link to={`/problems/${problem.slug}`} className="problem-row">
                    <span className="problem-title">{problem.title}</span>
                    <span className="problem-meta">
                      <Badge tone="info">{catalog.titleOf(problem.topic)}</Badge>
                      <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
                      <StatusBadge status={problem.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </>
    );
  }
}
