/** Pure grading logic: no database, no HTTP. Easy to reason about and test. */
export class QuizGrader {
  grade(questions, submittedAnswers) {
    const submittedById = new Map(submittedAnswers.map((answer) => [String(answer.questionId), answer]));

    const details = questions.map((question) => {
      const submitted = submittedById.get(String(question._id));
      const selectedIndex = Number.isInteger(submitted?.selectedIndex) ? submitted.selectedIndex : null;
      return {
        question: question._id,
        topic: question.topic,
        text: question.text,
        code: question.code,
        options: question.options,
        explanation: question.explanation,
        selectedIndex,
        correctIndex: question.answerIndex,
        isCorrect: selectedIndex === question.answerIndex,
        timeMs: Math.max(0, Number(submitted?.timeMs) || 0),
      };
    });

    const correct = details.filter((detail) => detail.isCorrect).length;
    return {
      details,
      total: details.length,
      correct,
      skipped: details.filter((detail) => detail.selectedIndex === null).length,
      byTopic: this.#groupByTopic(details),
    };
  }

  #groupByTopic(details) {
    const groups = {};
    for (const detail of details) {
      const group = (groups[detail.topic] ||= { total: 0, correct: 0 });
      group.total += 1;
      if (detail.isCorrect) group.correct += 1;
    }
    return groups;
  }
}
