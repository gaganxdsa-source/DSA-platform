import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { PlanDay } from '../components/plan/PlanDay.jsx';
import { Card } from '../components/common/Card.jsx';

export class PlanPage extends BasePage {
  async load() {
    this.setState({ days: await api.plan.get() });
  }

  toggleTask = async (task) => {
    await this.perform(async () => {
      await api.plan.setTask(task.key, !task.done);
      const days = this.state.days.map((day) => {
        const tasks = day.tasks.map((candidate) => (candidate.key === task.key ? { ...candidate, done: !task.done } : candidate));
        return { ...day, tasks, doneCount: tasks.filter((item) => item.done).length };
      });
      this.setState({ days });
    });
  };

  renderContent() {
    const { days } = this.state;
    return (
      <>
        <PageHeader
          title="5-day sprint plan"
          subtitle="Wednesday to Sunday (exam day: light revision only). Tick tasks off as you go."
        />
        {this.renderNotice()}
        <Card className="card-note">
          <p>
            <strong>How to use this plan.</strong> Do the tasks in order. If you fall behind, drop the optional items
            and never skip the mock. A correct brute force on every problem beats a perfect solution on one.
          </p>
        </Card>
        <div className="stack">
          {days.map((day) => (
            <PlanDay key={day.date} day={day} onToggle={this.toggleTask} />
          ))}
        </div>
      </>
    );
  }
}
