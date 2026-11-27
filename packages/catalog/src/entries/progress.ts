import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'progress',
  intent: 'Show how far a known amount has gone: work that is running, or a measurement against a limit such as a budget or a quota.',
  roles: ['feedback.progress', 'display.metric'],
  placement: ['inline', 'toolbar', 'card', 'page', 'transcript'],
  keywords: ['progress bar', 'gauge', 'meter', 'budget bar', 'quota', 'usage meter', 'limit', 'ring progress'],
  pairs: ['button', 'file-upload', 'alert', 'card-stat'],
  consider: [
    { id: 'loading-indicator', when: 'the amount is unknown' },
    { id: 'stepper', when: 'the progress is a sequence of named steps' },
  ],
  guidance: [
    'Use kind="meter" for a measurement against a limit; pass high as 50% of max for a budget so half spent reads warning and the full budget reads danger.',
    'For work with no known amount use LoadingIndicator; never invent a number.',
    'The tone colours the bar only; keep the label and value as neutral text.',
  ],
});
