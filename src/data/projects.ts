export interface SmallProject {
  title: string;
  text: string;
  year: string;
  href?: string;
}
export const moreProjects: SmallProject[] = [
  {
    title: 'Stale or correct?',
    text: 'Team capstone with Intuit. A benchmark for whether a credit-review agent changes its decision only when the facts really change.',
    year: '2026',
    href: 'https://github.com/UCSD-Intuit-Data-Science-Initiative/Intuit-capstone-research-project',
  },
  {
    title: 'Poker agents that won hands and lost money',
    text: 'Team project. We compared three reinforcement learning methods on Limit Hold’em. Agents won 78% of hands yet lost overall, because they ignored the pot size.',
    year: '2025',
    href: 'https://github.com/Igosain08/RL-Poker-Bot',
  },
  {
    title: 'Ask a database in plain English',
    text: 'A LangGraph agent that queries Couchbase through MCP, with caching, tracing and Grafana dashboards.',
    year: '2025',
    href: 'https://github.com/Igosain08/Agentic-AI-Platform',
  },
  {
    title: 'ML Under the Hood',
    text: 'Team project. Step through K-means, PCA and EM as they run. Third place at the DS3 summer showcase.',
    year: '2025',
    href: 'https://ml-under-the-hood-site.vercel.app/',
  },
  {
    title: 'The GLP-1 effect on food sales',
    text: 'A causal study of 889,000 USDA sales records, with pre-trend and placebo checks.',
    year: '2026',
  },
];

export interface Timing {
  task: string;
  one: { minutes: number; score: string };
  three: { minutes: number; score: string };
}
export const observatoryTimings: Timing[] = [
  {
    task: 'Small task',
    one: {
      minutes: 1.5,
      score: '99.4%',
    },
    three: {
      minutes: 0.7,
      score: '99.4%',
    },
  },
  {
    task: 'Big task',
    one: {
      minutes: 20.3,
      score: '88.3%',
    },
    three: {
      minutes: 14.3,
      score: '87.8%',
    },
  },
  {
    task: 'Big task, smaller context',
    one: {
      minutes: 18.6,
      score: '87.5%',
    },
    three: {
      minutes: 17.1,
      score: '86.2%',
    },
  },
];
