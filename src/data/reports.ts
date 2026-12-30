/** The three designs of the Censys report writer. Page layouts are illustrations; times are real. */
export type BlockKind = 'heading' | 'text' | 'chart' | 'accent' | 'alert';
export interface Block {
  kind: BlockKind;
  column: string;
  row: string;
}
export interface Version {
  label: string;
  time: string;
  text: string;
  parallel: boolean;
  playMs: number;
  pages: (keyof typeof pages)[];
}

export const pages = {
  incident: [
    {
      kind: 'heading',
      column: '1/4',
      row: '1/2',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '2/3',
    },
    {
      kind: 'alert',
      column: '1/3',
      row: '3/6',
    },
    {
      kind: 'chart',
      column: '3/5',
      row: '3/6',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '6/7',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '7/8',
    },
    {
      kind: 'text',
      column: '1/4',
      row: '8/9',
    },
  ],
  overview: [
    {
      kind: 'heading',
      column: '1/3',
      row: '1/2',
    },
    {
      kind: 'chart',
      column: '1/5',
      row: '2/5',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '5/6',
    },
    {
      kind: 'text',
      column: '1/4',
      row: '6/7',
    },
    {
      kind: 'accent',
      column: '1/2',
      row: '7/9',
    },
    {
      kind: 'accent',
      column: '2/3',
      row: '7/9',
    },
    {
      kind: 'alert',
      column: '3/5',
      row: '7/9',
    },
  ],
  dashboard: [
    {
      kind: 'heading',
      column: '1/5',
      row: '1/2',
    },
    {
      kind: 'accent',
      column: '1/2',
      row: '2/4',
    },
    {
      kind: 'accent',
      column: '2/3',
      row: '2/4',
    },
    {
      kind: 'accent',
      column: '3/4',
      row: '2/4',
    },
    {
      kind: 'accent',
      column: '4/5',
      row: '2/4',
    },
    {
      kind: 'text',
      column: '1/3',
      row: '4/9',
    },
    {
      kind: 'text',
      column: '3/5',
      row: '4/5',
    },
    {
      kind: 'text',
      column: '3/5',
      row: '5/6',
    },
    {
      kind: 'chart',
      column: '3/5',
      row: '6/9',
    },
  ],
  template: [
    {
      kind: 'heading',
      column: '1/4',
      row: '1/2',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '2/3',
    },
    {
      kind: 'text',
      column: '1/4',
      row: '3/4',
    },
    {
      kind: 'chart',
      column: '1/5',
      row: '4/6',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '6/7',
    },
    {
      kind: 'text',
      column: '1/5',
      row: '7/8',
    },
    {
      kind: 'text',
      column: '1/3',
      row: '8/9',
    },
  ],
} satisfies Record<string, Block[]>;

export const versions: Version[] = [
  {
    label: 'One call, HTML',
    time: '120–150 s',
    text: 'Each report fits its question, but the wait is too long.',
    parallel: false,
    playMs: 2700,
    pages: ['incident', 'overview', 'dashboard'],
  },
  {
    label: 'Parallel writers',
    time: 'Faster',
    text: 'Sections are written at the same time, but every report has the same shape.',
    parallel: true,
    playMs: 1100,
    pages: ['template', 'template', 'template'],
  },
  {
    label: 'One call, JSON',
    time: '40–50 s',
    text: 'Each report fits its question again. Quick ones take 10 to 20 seconds.',
    parallel: false,
    playMs: 900,
    pages: ['incident', 'overview', 'dashboard'],
  },
];
