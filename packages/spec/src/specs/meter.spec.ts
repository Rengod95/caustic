import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'meter',
  name: 'Meter',
  category: 'data',
  status: 'ready',
  purpose: 'A gauge for a bounded measurement that is not task progress: a budget spent, a quota left, a time used against a limit. The bar tone follows thresholds (neutral, warning, danger); the label and value stay neutral text.',
  role: 'meter',
  slots: [
    { name: 'root', el: 'div', role: 'meter', description: 'The track (role="meter" with aria-valuenow, min 0, max). Needs an accessible name (aria-label).' },
    { name: 'indicator', el: 'span', parent: 'root', description: 'The filled part, width from the value over max (clamped 0 to max). Its colour is the tone: neutral ink, warning or danger.' },
  ],
  variants: {
    tone: { values: ['neutral', 'warning', 'danger'], default: 'neutral', description: 'Status tone of the bar (common axis; replaces level). Resolved from value and thresholds unless the tone prop forces it: value at or over max is danger; at or over high, or at or under low, is warning; otherwise neutral (ink). Colours the bar only.' },
  },
  sizes: { values: ['sm', 'md'], default: 'md' },
  states: {},
  props: {
    value: { type: 'number', description: 'Current measurement, 0 to max.' },
    max: { type: 'number', default: '100', description: 'Upper bound. A value at or over max reads danger.' },
    low: { type: 'number', description: 'A value at or under this reads warning (a quota that is running out).' },
    high: { type: 'number', description: 'A value at or over this reads warning (a budget that is half spent: pass 50% of max).' },
    tone: { type: "'neutral' | 'warning' | 'danger'", description: 'Force the bar tone; unset resolves it from value, low, high and max (common axis).' },
    level: { type: "'neutral' | 'warning' | 'danger'", description: 'Deprecated alias of tone; removed in phase 5. The legacy value normal maps to neutral.' },
    size: { type: "'sm' | 'md'", default: 'md', description: 'Bar height: sm 4px, md size-progress-h (6px).' },
    label: { type: 'string', description: 'Accessible name (aria-label).' },
    valueText: { type: 'string', description: 'Human text for the value (aria-valuetext), e.g. "6.2 of 10 hours".' },
  },
  styles: [
    { slot: 'root', expect: { bg: 'surface-muted', radius: 'full', height: 'size-progress-h' } },
    { slot: 'indicator', expect: { bg: 'surface-inverse' } },
    { slot: 'indicator', when: { tone: 'warning' }, expect: { bg: 'warning-solid' } },
    { slot: 'indicator', when: { tone: 'danger' }, expect: { bg: 'danger-solid' } },
    { slot: 'root', when: { size: 'sm' }, expect: { height: 4 } },
  ],
  behavior: {
    scenarios: [
      { name: 'reports value and max', props: { value: 40, max: 80 }, steps: [], expect: [{ attr: { 'aria-valuenow': '40', 'aria-valuemax': '80', 'aria-valuemin': '0' } }] },
      { name: 'clamps to max', props: { value: 150, max: 100 }, steps: [], expect: [{ attr: { 'aria-valuenow': '100' } }] },
      { name: 'forced tone shows on the root', props: { value: 10, tone: 'danger' }, steps: [], expect: [{ attr: { 'data-tone': 'danger' } }] },
    ],
  },
  a11y: { labelRequired: true, notes: ['Colour alone never carries the tone: pass valueText that states the state in words when it matters (for example "9 of 10 hours, near limit").'] },
  policies: ['P2', 'P6', 'P8'],
  flags: {},
  examples: [],
  usage: [
    'Use Meter for a measurement against a limit (a budget spent, a quota left); use Progress for work that is running.',
    'Pass high as 50% of max for a budget, so half spent reads warning and the full budget reads danger.',
    'Pass low for a quota that is running out, so a value at or under low reads warning.',
    'tone is set from the thresholds. Pass tone only to force a colour, and use neutral, warning or danger.',
    'Put the value and unit in text beside the bar; the tone colours only the bar.',
    'Give every Meter a label and, when the state matters, a valueText that states it in words.',
    'Use size sm (4px) in a dense row and md (6px), the default, elsewhere.',
  ],
});
