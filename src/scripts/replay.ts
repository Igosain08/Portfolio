/** Step through a recorded agent run, or play it from the start. */
const root = document.querySelector<HTMLElement>('#replay')!;
const play = root.querySelector<HTMLButtonElement>('#play')!;
const said = root.querySelector('#said')!;
const box = root.querySelector('#rows')!;
const rows = [...box.children] as HTMLElement[];
const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];

const captions = [
  'The agent reads the question and finds three IDs.',
  'It looks up all three at once, through read-only tools.',
  'Each lookup returns a severity score, the odds of an exploit in the next 30 days, and any confirmed attacks.',
  'Confirmed attacks come first, then severity. The top two swap places.',
];
const last = captions.length - 1;
let timers: number[] = [];

function show(step: number) {
  const before = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
  const key = step === last ? 'order' : 'asked';
  const sorted = [...rows].sort((a, b) => Number(a.dataset[key]) - Number(b.dataset[key]));
  const moved = sorted.some((r, i) => r !== box.children[i]);
  box.append(...sorted);

  if (moved && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const row of rows) {
      const shift = before.get(row)! - row.getBoundingClientRect().top;
      if (!shift) continue;
      row.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], {
        duration: 480,
        easing: 'cubic-bezier(.77,0,.175,1)',
      });
    }
  }
  root.dataset.s = String(step);
  said.textContent = captions[step];
  steps.forEach((b, i) => b.setAttribute('aria-pressed', String(i === step)));
}

function stop() {
  timers.forEach(clearTimeout);
  timers = [];
  play.textContent = 'Replay run';
}

steps.forEach((button, i) =>
  button.addEventListener('click', () => {
    stop();
    show(i);
  }),
);

play.addEventListener('click', () => {
  if (timers.length) return stop();
  show(0);
  play.textContent = 'Stop';
  timers = [1600, 3400, 6400].map((at, i) =>
    window.setTimeout(() => {
      show(i + 1);
      if (i + 1 === last) stop();
    }, at),
  );
});
