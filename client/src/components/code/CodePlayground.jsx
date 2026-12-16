import { Component } from 'react';
import { api } from '../../api/index.js';
import { Dropdown } from '../common/Dropdown.jsx';
import { notifications } from '../../services/NotificationService.js';
import { AppIcon } from '../common/AppIcon.jsx';
import { CodeEditor } from './CodeEditor.jsx';
import { JudgeResult } from './JudgeResult.jsx';
import { CodeDraftStore } from '../../models/CodeDraftStore.js';

const LANGUAGES = [
  { id: 'python', label: 'Python 3' },
  { id: 'java', label: 'Java (class Main)' },
  { id: 'cpp', label: 'C++17' },
];

const RUN_LABEL = {
  ok: 'Finished',
  runtime_error: 'Runtime error',
  timeout: 'Time limit exceeded (5 seconds)',
  compile_error: 'Compilation failed',
  output_limit: 'Too much output',
};

/** Editor, custom-input runner and the judge ("Submit") for one problem. */
export class CodePlayground extends Component {
  static starters = null;

  constructor(props) {
    super(props);
    const language = CodeDraftStore.preferredLanguage;
    this.state = { language, code: '', stdin: this.sampleInput(props.problem), running: false, submitting: false, runResult: null, judge: null, error: null, ready: false, tab: 'input', consoleHeight: 270 };
  }

  async componentDidMount() {
    if (!CodePlayground.starters) CodePlayground.starters = await api.code.starters();
    this.loadDraft(this.state.language);
  }

  componentDidUpdate(previous) {
    if (previous.problem.slug !== this.props.problem.slug) {
      this.setState({ stdin: this.sampleInput(this.props.problem), runResult: null, judge: null, error: null, tab: 'input' });
      this.loadDraft(this.state.language);
    }
  }

  sampleInput(problem) {
    return problem.samples?.[0]?.input ?? '';
  }

  loadDraft(language) {
    const { slug } = this.props.problem;
    const code = CodeDraftStore.load(slug, language) ?? CodePlayground.starters[language];
    this.setState({ language, code, ready: true });
  }

  changeLanguage = (language) => {
    CodeDraftStore.preferredLanguage = language;
    this.setState({ runResult: null, judge: null });
    this.loadDraft(language);
  };

  changeCode = (code) => {
    CodeDraftStore.save(this.props.problem.slug, this.state.language, code);
    this.setState({ code });
  };

  resetCode = () => {
    const { language } = this.state;
    CodeDraftStore.clear(this.props.problem.slug, language);
    this.setState({ code: CodePlayground.starters[language] });
  };

  run = async () => {
    this.setState({ running: true, error: null, judge: null, tab: 'result' });
    try {
      const runResult = await api.code.run(this.state.language, this.state.code, this.state.stdin);
      this.setState({ runResult });
    } catch (error) {
      notifications.error(error.message);
      this.setState({ error: error.message });
    }
    this.setState({ running: false });
  };

  submit = async () => {
    this.setState({ submitting: true, error: null, runResult: null, tab: 'result' });
    try {
      const judge = await api.code.submit(this.props.problem.slug, this.state.language, this.state.code);
      this.setState({ judge });
      if (judge.verdict === 'accepted') this.props.onSolved?.();
      else this.props.onAttempted?.();
    } catch (error) {
      notifications.error(error.message);
      this.setState({ error: error.message });
    }
    this.setState({ submitting: false });
  };

  renderRunResult() {
    const { runResult } = this.state;
    if (!runResult) return null;
    const failed = runResult.status !== 'ok';
    return (
      <div className={`run-result ${failed ? 'run-bad' : ''}`}>
        <div className="row-between">
          <strong>{RUN_LABEL[runResult.status] || runResult.status}</strong>
          <span className="muted">{runResult.timeMs} ms</span>
        </div>
        <span className="io-label">Output</span>
        <pre>{runResult.stdout || '(nothing printed)'}</pre>
        {runResult.stderr && (
          <>
            <span className="io-label">Errors</span>
            <pre className="stderr">{runResult.stderr}</pre>
          </>
        )}
      </div>
    );
  }

  /** Drag the bar between the editor and the console to give either more room. */
  startResize = (event) => {
    event.preventDefault();
    const startY = event.clientY;
    const startHeight = this.state.consoleHeight;
    const move = (moveEvent) => this.setState({ consoleHeight: Math.max(110, Math.min(window.innerHeight - 260, startHeight + startY - moveEvent.clientY)) });
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
  };

  /** One-line verdict shown on the Result tab. */
  statusLine() {
    const { runResult, judge, running, submitting } = this.state;
    if (running) return { tone: 'busy', text: 'Running...' };
    if (submitting) return { tone: 'busy', text: 'Judging every test...' };
    if (judge) return { tone: judge.verdict === 'accepted' ? 'ok' : 'bad', text: judge.verdict === 'accepted' ? 'Accepted' : 'Not accepted' };
    if (runResult) return { tone: runResult.status === 'ok' ? 'ok' : 'bad', text: RUN_LABEL[runResult.status] || runResult.status };
    return null;
  }

  renderConsole() {
    const { stdin, tab, error, judge } = this.state;
    const status = this.statusLine();
    return (
      <div className="ide-console" style={{ height: this.state.consoleHeight }}>
        <div className="ide-tabs">
          <button type="button" className={`ide-tab ${tab === 'input' ? 'ide-tab-on' : ''}`} onClick={() => this.setState({ tab: 'input' })}>
            <AppIcon name="notesEdit" /> Input
          </button>
          <button type="button" className={`ide-tab ${tab === 'result' ? 'ide-tab-on' : ''}`} onClick={() => this.setState({ tab: 'result' })}>
            <AppIcon name="practice" /> Result
            {status && <span className={`ide-dot ide-dot-${status.tone}`} />}
          </button>
          {status && <span className={`ide-status ide-status-${status.tone}`}>{status.text}</span>}
        </div>
        <div className="ide-console-body">
          {tab === 'input' ? (
            <textarea
              className="ide-stdin"
              aria-label="Custom input"
              placeholder="Type what your program should read from the keyboard..."
              value={stdin}
              onChange={(event) => this.setState({ stdin: event.target.value })}
            />
          ) : (
            <div className="ide-result">
              {error && <div className="banner banner-error" role="alert">{error}</div>}
              {this.renderRunResult()}
              {judge && <JudgeResult result={judge} />}
              {!error && !this.state.runResult && !judge && <p className="muted">Press Run to try your own input, or Submit to test against every case.</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  render() {
    const { problem, timer, fullscreen } = this.props;
    const { language, code, running, submitting, ready } = this.state;
    if (!ready) return null;
    const busy = running || submitting;

    return (
      <section className="ide" aria-label="Code editor and console">
        <div className="ide-bar">
          <Dropdown
            ariaLabel="Language"
            className="lang-select"
            value={language}
            onChange={this.changeLanguage}
            options={LANGUAGES.map((item) => ({ value: item.id, label: item.label }))}
          />
          <button type="button" className="btn btn-small" onClick={this.resetCode} title="Go back to the starter code">
            <AppIcon name="reset" /> Reset
          </button>
          <span className="ide-spacer" />
          {timer}
          <button type="button" className="btn btn-small" onClick={this.run} disabled={busy} title="Ctrl/Cmd + Enter">
            <AppIcon name="play" /> {running ? 'Running...' : 'Run'}
          </button>
          <button type="button" className="btn btn-small" onClick={this.props.onToggleFullscreen} title={fullscreen ? 'Exit full screen (Esc)' : 'Open the compiler full screen'} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}>
            <AppIcon name={fullscreen ? 'exitFullscreen' : 'fullscreen'} />
          </button>
          {problem.judgeable && (
            <button type="button" className="btn btn-small btn-primary" onClick={this.submit} disabled={busy}>
              <AppIcon name="done" /> {submitting ? 'Judging...' : 'Submit'}
            </button>
          )}
        </div>
        <div className="ide-editor">
          <CodeEditor value={code} language={language} onChange={this.changeCode} onRun={this.run} />
        </div>
        <div className="ide-resize" onPointerDown={this.startResize} role="separator" aria-orientation="horizontal" title="Drag to resize" />
        {this.renderConsole()}
      </section>
    );
  }
}
