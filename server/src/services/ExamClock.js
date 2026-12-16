/** Answers "what day is it?" and "how long until the exam?" in the student's timezone. */
export class ExamClock {
  constructor(examDateIso, timezone) {
    this.examDate = new Date(examDateIso);
    this.timezone = timezone;
    this.dateFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: timezone });
  }

  todayKey(now = new Date()) {
    return this.dateFormatter.format(now);
  }

  examDayKey() {
    return this.dateFormatter.format(this.examDate);
  }

  describe(now = new Date()) {
    const msRemaining = Math.max(0, this.examDate.getTime() - now.getTime());
    return {
      examDate: this.examDate.toISOString(),
      examDayKey: this.examDayKey(),
      today: this.todayKey(now),
      msRemaining,
      daysRemaining: Math.floor(msRemaining / 86_400_000),
      timezone: this.timezone,
    };
  }
}
