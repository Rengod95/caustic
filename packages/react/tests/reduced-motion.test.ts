// Reduced motion (policy P8): with prefers-reduced-motion set and the freeze switch off, a default render must not keep
// any animation running 100 ms after it is painted.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { renderFixture, startHarness, type Harness } from './support/browser.ts';
import { fixtureIds } from './support/ids.ts';

void describe('reduced motion', () => {
  let harness: Harness | undefined;

  before(async () => {
    harness = await startHarness();
  });

  after(async () => {
    await harness?.close();
  });

  for (const id of fixtureIds()) {
    void test(`${id}: no animation keeps running under reduced motion`, async () => {
      if (!harness) throw new Error('harness is not started');
      // A fresh page per component: animations left by one render must not count against the next.
      const page = await harness.newPage({ theme: 'light', freeze: false, reducedMotion: true });
      try {
        await renderFixture(page, id);
        await page.waitForTimeout(100);
        const running = await page.evaluate(() =>
          document
            .getAnimations()
            .filter((animation) => animation.playState === 'running')
            .map((animation) =>
              animation instanceof CSSAnimation
                ? animation.animationName
                : animation instanceof CSSTransition
                  ? animation.transitionProperty
                  : animation.constructor.name,
            ),
        );
        assert.equal(running.length, 0, `still running: ${running.join(', ')}`);
      } finally {
        await page.close();
      }
    });
  }
});
