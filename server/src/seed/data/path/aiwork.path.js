/** AI at Work track: what every working engineer should know about AI today, to ship faster, stay valuable and keep learning.
    Videos are made for this app and live in Google Drive > AI at Work. Facts are checked against their sources; where a number is
    contested, the lesson says so. */
export const aiWorkSteps = [
  {
    slug: 'aiwork-the-ai-shift',
    track: 'aiwork',
    order: 1,
    level: 'Basic',
    title: 'The AI Shift',
    goal: 'See what AI really changes in an engineer\'s work today, using five pictures: power saw, pilot, stopwatch, ladder and compass.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a workshop',
        text: `The whole lesson is one workshop.
1. The power saw = AI tools. They multiply the skill you already have, and your mistakes too.
2. The pilot = you. The autopilot flies, but you own everything you merge.
3. The stopwatch = measure your own work. Feeling fast is not being fast.
4. The ladder = your career. The first rungs (small, clear tasks) are the ones AI does best, so practise the upper rungs early.
5. The compass = what lasts: fundamentals, judgement, people skills and learning speed.

Say them in order: power saw, pilot, stopwatch, ladder, compass.`,
      },
      {
        type: 'recipe',
        title: 'What the evidence says (and does not say)',
        text: `- Use is widespread. Large developer surveys (Stack Overflow, JetBrains) report that most developers now use AI assistants or agents, many of them daily.
- Speed is not obvious. In a 2025 randomized trial by METR, 16 experienced open-source developers took 19% longer with AI tools on their own projects, while believing they had been about 20% faster. A 2026 follow-up could not give a clean answer, because many developers refused to work without AI. Tools change quickly, so treat any single number with care.
- Entry level work is under pressure. The Stanford Digital Economy Lab paper "Canaries in the Coal Mine?" (Brynjolfsson, Chandar, Chen) found that employment of workers aged 22 to 25 in the most AI-exposed jobs, software developers among them, is clearly below trend, while experienced workers stayed steady. The authors call these early, descriptive signals, not proof of cause, and they see no economy-wide collapse of jobs.
- So: AI changes tasks first, and it changes the way up the ladder.`,
      },
      {
        type: 'recipe',
        title: 'Three experiments for this week',
        text: `1. Pick one small task you do every day and try an AI tool on it.
2. Time three tasks of your own: once with the tool, once without. Write the times down.
3. Read every single line before you commit it.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: Will AI replace software engineers?
A: Not as a whole. It changes tasks, and entry level work is under pressure. Engineers who direct AI and verify its work become more valuable.

Q: How do you use AI tools responsibly at work?
A: Follow the company rules, never paste secrets or private data, review and test everything, and keep notes on what you accepted.

Q: AI wrote a function and it passes your three tests. What now?
A: Read it and try the edge cases. Passing three tests proves very little.`,
      },
      {
        type: 'tip',
        title: 'Keep the compass sharp',
        text: `Tools change every month, so keep studying what does not: data structures and algorithms, system design, Linux, databases and networking. They are on this platform too. AI is the engine; these are the compass.`,
      },
    ],
    mistakes: [
      'Merging code you have not read because the tests are green.',
      'Trusting how fast it feels instead of timing it.',
      'Treating one survey number or one headline as the whole story.',
      'Skipping fundamentals because "the AI can do it".',
    ],
    watch: [['Lesson 01 - The AI Shift', 'AI at Work 01 · about 6 minutes', 'AI at Work']],
    challenges: [],
  },
];
