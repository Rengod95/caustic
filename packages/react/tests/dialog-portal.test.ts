// A portal-mode Dialog renders its title, description and close control as role alertdialog and as role dialog, with no
// error on the way (for example "DialogTitle must be used within Dialog"). Portal content sits outside the case, so the
// checks read the whole document.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import type { Page } from 'playwright';
import { renderFixture, startHarness, type Harness } from './support/browser.ts';

void describe('dialog portal', () => {
  let harness: Harness | undefined;
  let page: Page | undefined;
  const errors: string[] = [];

  before(async () => {
    harness = await startHarness();
    page = await harness.newPage({ theme: 'light' });
    page.on('pageerror', (error) => errors.push(error.message));
  });

  after(async () => {
    await page?.close();
    await harness?.close();
  });

  for (const kind of ['alertdialog', 'dialog'] as const) {
    void test(`dialog (${kind}) renders title, description and close label without errors`, async () => {
      if (!page) throw new Error('page is not open');
      errors.length = 0;
      await renderFixture(page, 'dialog', {
        props: {
          ...(kind === 'alertdialog' ? { role: 'alertdialog' } : {}),
          inline: false,
          defaultOpen: true,
          showClose: true,
          closeLabel: 'Close',
          title: 'Delete theme',
          description: 'This removes 14 tokens.',
        },
      });
      const found = await page.evaluate(() => ({
        title: document.querySelector('[data-slot="dialog-title"]')?.textContent ?? null,
        description:
          document.querySelector('[data-slot="dialog-description"]')?.textContent ?? null,
        close:
          document.querySelector('[data-slot="dialog-close"]')?.getAttribute('aria-label') ?? null,
        role: document.querySelector('[data-slot="dialog"]')?.getAttribute('role') ?? null,
      }));
      assert.deepEqual(errors, []);
      assert.deepEqual(found, {
        title: 'Delete theme',
        description: 'This removes 14 tokens.',
        close: 'Close',
        role: kind,
      });
    });
  }
});
