// The stepper measures its row (compact levels, groove count). Changing the props a playground changes, at any width,
// must settle: React reports an update loop as "Maximum update depth exceeded".
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { renderFixture, startHarness, type Harness } from './support/browser.ts';
import { mapInSequence } from './support/values.ts';

const sizes = ['xs', 'sm', 'md', 'lg'] as const;
const gaps = ['auto', 'none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const orientations = ['horizontal', 'vertical'] as const;
const widths = [320, 480, 700, 1440] as const;
// Every combination of the playground props, in the order the playground visits them.
const playgroundProps = orientations.flatMap((orientation) =>
  sizes.flatMap((size) => gaps.map((stepGap) => ({ orientation, size, stepGap, title: 'Setup' }))),
);

void describe('stepper update loop', () => {
  let harness: Harness | undefined;

  before(async () => {
    harness = await startHarness();
  });

  after(async () => {
    await harness?.close();
  });

  for (const width of widths) {
    void test(`playground props settle at width ${width}`, async () => {
      if (!harness) throw new Error('harness is not started');
      const page = await harness.newPage({ theme: 'light', width });
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text().split('\n')[0] ?? '');
      });
      page.on('pageerror', (error) => errors.push(error.message));
      try {
        await mapInSequence(playgroundProps, async (props) => {
          await renderFixture(page, 'stepper', { props });
          await page.waitForTimeout(20);
        });
        assert.deepEqual(
          errors.filter((text) => text.includes('Maximum update depth')),
          [],
        );
      } finally {
        await page.close();
      }
    });
  }
});
