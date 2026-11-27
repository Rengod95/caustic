import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'loading-indicator',
  intent: 'Show that work is running when the amount is unknown: a bar with a sliding fill, or a small ring.',
  roles: ['feedback.progress'],
  placement: ['inline', 'toolbar', 'card', 'page', 'transcript'],
  keywords: ['spinner', 'loader', 'loading bar', 'busy indicator', 'activity indicator', 'indeterminate'],
  pairs: ['button', 'file-upload', 'alert', 'skeleton'],
  consider: [
    { id: 'progress', when: 'you know how far the work has gone' },
    { id: 'skeleton', when: 'a region is loading and its layout is already known' },
  ],
  guidance: [
    'The ring fits inline, in toolbars or while a region loads; the bar fits long tasks with no known length.',
    'Inside a control, mark it decorative and let the control carry aria-busy.',
  ],
});
