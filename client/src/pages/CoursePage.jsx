import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { WatchList } from '../components/path/WatchList.jsx';
import { ResumeStore } from '../models/ResumeStore.js';

const FOCUS = ['Recursion', 'Backtracking', 'Dynamic Programming'];

/** A course's lectures, grouped by topic and playable right here. `scope` is 'dsa' (default) or 'sysdesign'. */
export class CoursePage extends BasePage {
  state = { ...this.state, search: '' };

  async load() {
    this.setState({ folders: await api.lessons.list() });
  }

  toggle = async (item) => {
    await this.perform(async () => {
      await api.lessons.set(item.lessonKey, !item.done);
      const folders = this.state.folders.map((folder) => {
        const lessons = folder.lessons.map((lesson) => (lesson.key === item.lessonKey ? { ...lesson, done: !item.done } : lesson));
        return { ...folder, lessons, doneCount: lessons.filter((lesson) => lesson.done).length };
      });
      this.setState({ folders });
    });
  };

  renderFolder(folder, open) {
    const matcher = new SearchMatcher(this.state.search);
    const lessons = folder.lessons.filter((lesson) => matcher.matches(lesson.title, folder.name));
    if (!lessons.length) return null;
    if (matcher.active) open = true;
    if (ResumeStore.openAmong(lessons.map((lesson) => lesson.key))) open = true;
    const items = lessons.map((lesson) => ({ lessonKey: lesson.key, title: lesson.title, focus: '', kind: lesson.kind, done: lesson.done }));
    return (
      <Card key={folder.name} title={folder.name} subtitle={`${folder.doneCount} of ${folder.lessons.length} done`}>
        <ProgressBar value={folder.doneCount} max={folder.lessons.length} tone="success" />
        <details key={String(open)} open={open}>
          <summary>{open ? `Showing ${lessons.length} of ${folder.lessons.length}` : `Show ${folder.lessons.length} items`}</summary>
          <WatchList items={items} onToggleDone={this.toggle} />
        </details>
      </Card>
    );
  }

  renderContent() {
    const scope = this.props.scope || 'dsa';
    const ownFolder = { sysdesign: 'System Design', fullstack: 'Full Stack', linux: 'Linux', sql: 'DBMS and SQL', aiwork: 'AI at Work', aws: 'AWS', onjob: 'Ticket to Merge' }[scope];
    const isDesign = Boolean(ownFolder);
    const folders = this.state.folders.filter((folder) => (isDesign ? folder.name === ownFolder : !['System Design', 'Full Stack', 'Linux', 'DBMS and SQL', 'AI at Work', 'AWS', 'Ticket to Merge'].includes(folder.name)));
    const focus = FOCUS.map((name) => folders.find((folder) => folder.name === name)).filter(Boolean);
    const others = folders.filter((folder) => !FOCUS.includes(folder.name));

    return (
      <>
        <PageHeader title={scope === 'onjob' ? 'On the Job course' : scope === 'aws' ? 'AWS course' : scope === 'aiwork' ? 'AI at Work course' : scope === 'sql' ? 'DBMS & SQL course' : scope === 'linux' ? 'Linux course' : scope === 'fullstack' ? 'Full Stack course' : isDesign ? 'System Design course' : 'DSA course'} subtitle="All the lectures of this course in one place. Press Watch to play any video right here." />
        {this.renderNotice()}
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search every lecture by name" />

        {isDesign ? (
          <div className="stack">{folders.map((folder) => this.renderFolder(folder, true))}</div>
        ) : (
          <>
        <Card className="card-highlight">
          <div className="row-between">
            <div>
              <h2 className="card-title">New here? Don't watch randomly.</h2>
              <p className="muted">The Master Path shows exactly which video to watch, in the right order, with a short explanation and practice problems after each one.</p>
            </div>
            <Link className="btn btn-primary" to="/path">
              Open the Master Path
            </Link>
          </div>
        </Card>

        <h2 className="section-title">Your three strong topics</h2>
        <div className="stack">{focus.map((folder) => this.renderFolder(folder, false))}</div>

        <h2 className="section-title">Other topics (revise if time allows)</h2>
        <div className="stack">{others.map((folder) => this.renderFolder(folder, false))}</div>

          </>
        )}

        {!isDesign && (
        <Card className="card-note">
          <p>
            <strong>About the DP videos.</strong> They are stored inside zip files in your Drive. The app unpacks a video the first time you play it, which can take up to a
            minute. After that it plays instantly. Unpacked copies live in <code>server/.media-cache</code>, safe to delete any time.
          </p>
        </Card>
        )}
      </>
    );
  }
}
