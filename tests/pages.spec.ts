import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['', 'projects/exposure-analyst/', 'projects/observatory/', 'projects/qwen-math/', '404.html'];

for (const path of pages) {
  test(`/${path} is accessible, fits the screen and has no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));

    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    // Let the opening animation finish, since half-faded text fails contrast checks.
    await page.evaluate(() => Promise.allSettled(document.getAnimations().map((a) => a.finished)));

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      0,
    );
    expect(errors).toEqual([]);
  });
}

test('every internal link and anchor works', async ({ page, request }) => {
  test.skip(test.info().project.name !== 'laptop', 'Links do not depend on the screen');
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const found = await page
      .locator('a[href]')
      .evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    found.filter((href) => href.startsWith(new URL(page.url()).origin)).forEach((href) => links.add(href));
  }
  expect(links.size).toBeGreaterThan(8);
  for (const href of links) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    const { hash } = new URL(href);
    if (hash) expect(await response.text(), href).toContain(`id="${hash.slice(1)}"`);
  }
});

test('addresses from the old site redirect', async ({ page }) => {
  await page.goto('projects/');
  await expect(page).toHaveURL(/\/Portfolio\/#work$/);
  await page.goto('contact/');
  await expect(page).toHaveURL(/\/Portfolio\/#contact$/);
});
