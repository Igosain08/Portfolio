/** What sits behind each highlighted number: how it was measured, on what, and the catch. */
export interface Evidence {
  title: string;
  rows: { term: string; text: string }[];
  link?: { href: string; label: string };
}

const evidence = {
  pass: {
    title: '303 of 328 runs passed (92.4%)',
    rows: [
      {
        term: 'What counts as a pass',
        text: 'The report exists, every score matches the database, the status is right, and at least 80% of the key facts are there.',
      },
      {
        term: 'Sample',
        text: '164 questions, 2 runs each. 95% interval: 88.1% to 96.0%.',
      },
      {
        term: 'The catch',
        text: 'This includes 111 questions I developed against. On the 53 held-out questions alone it’s 90.6%. It also missed 4 of the 7 targets I set beforehand.',
      },
    ],
  },
  test: {
    title: '90.6% on held-out questions',
    rows: [
      {
        term: 'Sample',
        text: '53 questions, 2 runs each. 95% interval: 83.0% to 97.2%.',
      },
      {
        term: 'The catch',
        text: 'I planned 3 runs and stopped at 2. Some question types have only one or two examples.',
      },
    ],
  },
  cost: {
    title: '$0.065 per report',
    rows: [
      {
        term: 'Measured on',
        text: 'Average model cost over 53 held-out questions, 2 runs each, using Claude Sonnet.',
      },
      {
        term: 'The catch',
        text: 'Long scanner dumps cost about $0.20 each.',
      },
    ],
  },
  p95: {
    title: '53 seconds, 95th percentile',
    rows: [
      {
        term: 'Measured on',
        text: '53 held-out questions, 2 runs each. The median was 12.6 seconds.',
      },
      {
        term: 'Why it’s slow',
        text: 'Lists of 10 to 40 vulnerabilities mean one very long report. Extra agents would add calls on top.',
      },
    ],
  },
  run: {
    title: 'One recorded run',
    rows: [
      {
        term: 'Measured on',
        text: 'A single live run using Claude Sonnet. The replay is sped up.',
      },
      {
        term: 'The catch',
        text: 'Scores are from a frozen copy of the databases dated 15 December 2026.',
      },
    ],
  },
  obs: {
    title: '87.8% against 88.3%',
    rows: [
      {
        term: 'Task',
        text: 'Build a Python version of jq, graded on 945 hidden tests.',
      },
      {
        term: 'Rule set beforehand',
        text: 'It only helps if it reaches one agent’s final score in 70% of the time.',
      },
      {
        term: 'The catch',
        text: 'One graded run per setup, so treat each result as a single observation. An earlier small-context run failed on an Observatory bug, since fixed.',
      },
    ],
    link: {
      href: 'https://igosain08.github.io/observatory/#does-it-help',
      label: 'Read the full comparison',
    },
  },
  q72: {
    title: '72% on the private test set',
    rows: [
      {
        term: 'Sample',
        text: '943 competition questions, one answer each.',
      },
      {
        term: 'How',
        text: 'The original model, two prompts, and up to two retries when an answer was cut off.',
      },
      {
        term: 'Whose work',
        text: 'A team entry.',
      },
    ],
  },
  q51: {
    title: '51% on the private test set',
    rows: [
      {
        term: 'What we tried',
        text: 'LoRA fine-tuning on the 30,000 NuminaMath problems closest to the test questions.',
      },
      {
        term: 'Result',
        text: 'Worse than leaving the model alone.',
      },
    ],
  },
  q26: {
    title: '26% on the public set',
    rows: [
      {
        term: 'What we tried',
        text: 'GRPO, with a reward for correct answers and small bonuses for format.',
      },
      {
        term: 'The catch',
        text: 'Measured on the public questions, not the private ones, so it isn’t a like-for-like comparison with the other two.',
      },
    ],
  },
} satisfies Record<string, Evidence>;

export type EvidenceKey = keyof typeof evidence;
export default evidence as Record<EvidenceKey, Evidence>;
