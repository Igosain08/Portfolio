import { expect, test } from '@playwright/test';
import { buildings } from '../src/data/skyline';

test('the skyline data matches the published result', () => {
  const failed = buildings
    .flatMap((b) => b.failures)
    .reduce((n, f) => n + (f.result === 'failed-both' ? 2 : 1), 0);
  const questions = buildings.reduce((n, b) => n + b.floors, 0);
  expect(questions).toBe(164);
  expect(questions * 2 - failed).toBe(303);
});

test('failures can be stepped through and picked', async ({ page }) => {
  await page.goto('');
  const question = page.locator('#failure-question');
  await expect(question).toContainText('Nexus');
  await page.getByRole('button', { name: 'Next failure' }).click();
  await expect(question).not.toContainText('Nexus');

  const floor = page.locator('#city button').first();
  if (test.info().project.use.hasTouch) await floor.tap();
  else await floor.click();
  await expect(floor).toHaveAttribute('aria-pressed', 'true');
  await expect(question).toHaveText((await floor.getAttribute('data-question'))!);
});

test('a highlighted number opens and closes its evidence', async ({ page }) => {
  await page.goto('');
  const number = page.getByRole('button', { name: '303 of 328' });
  const panel = page.locator('#evidence');
  await number.click();
  await expect(panel).toBeVisible();
  await expect(panel).toContainText('92.4%');
  await expect(number).toHaveAttribute('aria-expanded', 'true');
  await number.click();
  await expect(panel).toBeHidden();
  await number.click();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(number).toHaveAttribute('aria-expanded', 'false');
});

test('the experience demos respond', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Parallel writers' }).click();
  await expect(page.locator('.ver .panel:visible')).toHaveAttribute('data-parallel', 'true');
  await page.getByRole('button', { name: 'Use raw output' }).click();
  await expect(page.locator('#context-status')).toContainText('model_context_window_exceeded');
  await page.getByRole('button', { name: 'Take Claude offline' }).click();
  await expect(page.locator('#call-status')).toContainText('OpenAI has taken over');
});

test('the recorded run replays to its answer', async ({ page }) => {
  await page.goto('projects/exposure-analyst/');
  const replay = page.locator('#replay');
  await page.locator('#play').click();
  await expect(replay).toHaveAttribute('data-s', '0');
  await expect(page.locator('#rows .r').first()).toContainText('4966');
  await expect(replay).toHaveAttribute('data-s', '3', { timeout: 9000 });
  await expect(page.locator('#rows .r').first()).toContainText('3519');
});
