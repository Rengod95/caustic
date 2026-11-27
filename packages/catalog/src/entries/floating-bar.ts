import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'floating-bar',
  intent: 'A capsule toolbar floating over the canvas: tools and toggles, grouped with separators.',
  roles: ['canvas.control', 'action.group'],
  alsoFits: ['choice.single', 'action.icon'],
  placement: ['canvas', 'overlay', 'stage'],
  keywords: ['tool dock', 'toolbox', 'tool palette', 'contextual toolbar', 'action bar', 'bottom bar', 'hud'],
  pairs: ['number-stepper', 'button', 'tooltip', 'canvas-selection'],
  consider: [
    { id: 'foundation-toolbar', when: 'the toolbar sits in a panel or header on a solid surface' },
    { id: 'button-group', when: 'a few attached buttons belong inline with other content' },
  ],
  guidance: [
    'lg suits the main tool capsule, md the canvas option toggles, sm a contextual bar above a selection.',
    'Use orientation="vertical" for a dock along the canvas edge; keep the zoom NumberStepper in horizontal bars.',
  ],
});
