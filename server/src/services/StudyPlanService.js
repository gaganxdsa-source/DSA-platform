import { NotFoundError } from '../errors/NotFoundError.js';

/** The day-by-day sprint plan, merged with what the student has ticked off. */
export class StudyPlanService {
  constructor(taskRepository, progressService, clock) {
    this.taskRepository = taskRepository;
    this.progressService = progressService;
    this.clock = clock;
  }

  async getPlan() {
    const [tasks, progress] = await Promise.all([
      this.taskRepository.findAllOrdered(),
      this.progressService.mapFor('task'),
    ]);

    const today = this.clock.todayKey();
    const days = [];
    for (const task of tasks) {
      let day = days.find((candidate) => candidate.date === task.date);
      if (!day) {
        day = { date: task.date, label: task.dayLabel, theme: task.dayTheme, isToday: task.date === today, tasks: [] };
        days.push(day);
      }
      day.tasks.push({ ...task, done: progress.get(task.key)?.status === 'done' });
    }

    for (const day of days) {
      day.totalMinutes = day.tasks.reduce((sum, task) => sum + task.minutes, 0);
      day.doneCount = day.tasks.filter((task) => task.done).length;
    }
    return days;
  }

  async setTaskDone(key, done) {
    const task = await this.taskRepository.findByKey(key);
    if (!task) throw new NotFoundError('Study task');
    await this.progressService.record('task', key, { status: done ? 'done' : 'todo' });
    return { key, done: Boolean(done) };
  }

  async todaySummary() {
    const plan = await this.getPlan();
    const today = plan.find((day) => day.isToday) || plan[0] || null;
    const total = plan.reduce((sum, day) => sum + day.tasks.length, 0);
    const done = plan.reduce((sum, day) => sum + day.doneCount, 0);
    return { today, total, done };
  }
}
