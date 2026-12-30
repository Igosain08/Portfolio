import evidence, { type EvidenceKey } from '../data/evidence';

/** Clicking a highlighted number opens a panel that says how it was measured. */
const panel = document.querySelector<HTMLElement>('#evidence')!;
const triggers = [...document.querySelectorAll<HTMLButtonElement>('[data-ev]')];
let current: HTMLButtonElement | null = null;
let wasOpen = false;

const element = (tag: string, text = '') => Object.assign(document.createElement(tag), { textContent: text });

function open(trigger: HTMLButtonElement) {
  const { title, rows, link } = evidence[trigger.dataset.ev as EvidenceKey];
  const list = element('dl');
  rows.forEach(({ term, text }) => list.append(element('dt', term), element('dd', text)));
  panel.replaceChildren(element('b', title), list);
  if (link) panel.append(Object.assign(element('a', link.label), { href: link.href }));

  if (panel.matches(':popover-open')) panel.hidePopover();
  // Naming the source keeps the panel next in the keyboard order.
  panel.showPopover({ source: trigger });
  current = trigger;
  trigger.setAttribute('aria-expanded', 'true');

  const box = trigger.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = panel;
  const left = Math.max(16, Math.min(box.left - 20, document.documentElement.clientWidth - width - 16));
  const above = box.bottom + height + 12 > innerHeight && box.top - height - 10 > 0;
  panel.style.left = `${left + scrollX}px`;
  panel.style.top = `${(above ? box.top - height - 10 : box.bottom + 10) + scrollY}px`;
  panel.style.setProperty('--ox', `${box.left + box.width / 2 - left}px`);
}

for (const trigger of triggers) {
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-haspopup', 'dialog');
  // The browser closes an open panel on pointerdown, so remember its state for the click that follows.
  trigger.addEventListener('pointerdown', () => {
    wasOpen = trigger === current && panel.matches(':popover-open');
  });
  trigger.addEventListener('click', () => {
    if (!wasOpen) open(trigger);
    wasOpen = false;
  });
}

panel.addEventListener('toggle', () => {
  const isOpen = panel.matches(':popover-open');
  triggers.forEach((t) => t.setAttribute('aria-expanded', String(isOpen && t === current)));
});
