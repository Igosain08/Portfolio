/** Pick a failed question on the skyline, or step through them. */
const city = document.querySelector<HTMLElement>('#city')!;
const floors = [...city.querySelectorAll<HTMLButtonElement>('button')];
const question = document.querySelector('#failure-question')!;
const reason = document.querySelector('#failure-reason')!;
let current = floors.findIndex((f) => f.getAttribute('aria-pressed') === 'true');

function pick(index: number) {
  current = index;
  floors.forEach((f, i) => f.setAttribute('aria-pressed', String(i === index)));
  question.textContent = floors[index].dataset.question!;
  reason.textContent = floors[index].dataset.reason!;
}

const isTouch = (e: MouseEvent) => (e as PointerEvent).pointerType === 'touch';

floors.forEach((floor, i) =>
  floor.addEventListener('click', (e) => {
    if (!isTouch(e)) pick(i);
  }),
);

// Windows are small on a phone, so a tap anywhere on the skyline picks the nearest failure.
city.addEventListener('click', (e) => {
  if (!isTouch(e)) return;
  const distances = floors.map((f) => {
    const r = f.getBoundingClientRect();
    return Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY);
  });
  pick(distances.indexOf(Math.min(...distances)));
});

document.querySelector('#next-failure')!.addEventListener('click', () => pick((current + 1) % floors.length));

// The nav bar is clear over the sky and fills in once the headline has scrolled away.
const nav = document.querySelector('nav')!;
new IntersectionObserver(([entry]) => nav.classList.toggle('on', !entry.isIntersecting)).observe(
  document.querySelector('h1')!,
);
