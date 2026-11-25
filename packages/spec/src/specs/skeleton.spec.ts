import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'skeleton',
  name: 'Skeleton',
  category: 'primitive',
  status: 'ready',
  purpose: 'Placeholder block for content that is loading: a quiet fill with a slow horizontal shimmer. Used for text lines and avatar or thumbnail tiles.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'One block. Size comes from width and height (or the size step); defaults to a 10px high full-width line.' },
  ],
  variants: {
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'], default: 'full', description: 'Corner token: full (text lines, so the placeholder reads as text) by default, md for tiles.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  props: {
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'", default: 'full', description: 'Corner token: full (text lines, so the placeholder reads as text) by default, md for tiles.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Line height when no height is given: xs 6, sm 8, md 10 (default), lg 14.' },
    width: { type: 'number | string', default: '100%', description: 'Pixels or any CSS length such as "70%"; applied through a CSS variable.' },
    height: { type: 'number | string', description: 'Pixels or any CSS length. Without it the size sets the line height (md 10px).' },
  },
  styles: [
    { slot: 'root', expect: { radius: 'full', height: 10, opacity: 1 }, note: 'Text lines are radius full so they read as text, not boxes. Background is a 90deg gradient fill-pressed 25%, fill-hover 50%, fill-pressed 75% at 300% size (rest layers, not interaction states), shimmering with a linear infinite slide; computed background-color is therefore not asserted. Speed: duration-shimmer (2200ms).' },
    { slot: 'root', when: { radius: 'md' }, expect: { radius: 'md' } },
    { slot: 'root', when: { radius: 'full' }, expect: { radius: 'full' } },
    { slot: 'root', when: { radius: 'none' }, expect: { radius: 'none' } },
    { slot: 'root', when: { size: 'xs' }, expect: { height: 6 } },
    { slot: 'root', when: { size: 'sm' }, expect: { height: 8 } },
    { slot: 'root', when: { size: 'lg' }, expect: { height: 14 } },
  ],
  a11y: {
    notes: [
      'Decorative: aria-hidden="true". The loading region around skeletons carries aria-busy="true" or a visible status; skeletons never announce.',
      'Under prefers-reduced-motion the shimmer stops and the block stays at fill-pressed.',
    ],
  },
  policies: ['P8'],
  flags: { motionLoop: true },
  composition: { uses: [] },
  usage: [
    'Loading placeholder for content that has a known shape: text lines (default radius full), tiles and avatars (radius md or full with equal width and height).',
    'Match the size and layout of the content it replaces: pass width and height, or size for a text line (xs 6, sm 8, md 10, lg 14).',
    'Stack several lines with different widths (70%, 45%) for a paragraph; never mix skeletons with a spinner in one region.',
    'Set aria-busy on the surrounding region; the skeleton itself is hidden from assistive tech.',
    'For a bar that shows task progress use Progress; for a notice use Alert.',
  ],
});
