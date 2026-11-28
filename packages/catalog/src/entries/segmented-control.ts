import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'segmented-control',
  intent: 'Switch between two to five short, mutually exclusive views or modes in place.',
  roles: ['choice.single'],
  alsoFits: ['navigation.local', 'input.pick'],
  placement: ['toolbar', 'inspector', 'titlebar', 'form'],
  keywords: ['mode switch', 'view switch', 'toggle buttons', 'pill switch'],
  pairs: ['tabs', 'section-header'],
  consider: [
    { id: 'tabs', when: 'the choice swaps a whole panel of content under it' },
    { id: 'select', when: 'there are more than five options or the labels are long' },
    { id: 'toggle-group', when: 'several options can be on at once' },
  ],
  guidance: [
    'The default radius fits both a mode switch (Ask · Plan · Build) and a view switch.',
    'Icon-only segments (an icon with no label) each need an aria-label.',
  ],
  category: 'form',
  keyboard: {
    ArrowRight: 'select next (horizontal)',
    ArrowLeft: 'select previous (horizontal)',
    ArrowDown: 'select next',
    ArrowUp: 'select previous',
    Home: 'select first',
    End: 'select last',
    Tab: 'moves focus to the selected segment, then out',
  },
  pointer: [
    'click selects a segment',
    'the selected thumb slides to the clicked segment with duration-snappy and ease-snappy; a keyboard selection is instant',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Icon-only segments need aria-label.',
      'Roving tabindex: only the selected segment is in the tab order.',
      'xs segments are 22px tall; the 2px gap and 4px track inset keep the targets separated.',
      'Forced colours (Windows high contrast): the track gets a ButtonBorder edge, and the checked segment is the system Highlight with HighlightText and a CanvasText outline, since the browser drops the fills and shadows there.',
    ],
  },
  props: {
    tone: 'Colour of the checked segment: neutral (default) = ink, text on the raised thumb (solid) or fill-selected (soft, outline, ghost); a status tone = its wash and text colour (on the solid thumb only the label takes the tone text).',
    variant: 'Track and selection: solid = sunken track with a border-subtle edge and the raised thumb (default); subtle = soft plus a 1px tone edge (neutral: border) on the track only (the selection looks the same as in soft, outline and ghost); soft = sunken track without the edge, tone wash selection; outline = transparent track with a border edge and a flat selection; ghost = no track, flat selection.',
    radius: 'Track radius. md (default) is the track at every size, with sm segments inside its 4px inset. Another value sets the track; none and full also set the segments.',
    size: 'Segment height and type: xs segment-xs 22 / small, sm segment-sm 24 / body, md segment-md 26 / body (default), lg segment-lg 32 / body. The track pads segment-pad (4). Under data-density="desktop" the pad is 3 and the segments 18 / 22 / 26 / 34, so the outer heights are 24 / 28 / 32 / 40 like the other controls.',
    value: 'Controlled value.',
    defaultValue: 'Uncontrolled initial value.',
    orientation: 'Layout and arrow-key axis. Vertical stretches segments to the track width and left-aligns their content.',
    disabled: 'Disables every segment.',
    children: 'The segments (item elements with a value).',
  },
  events: {
    onValueChange: 'a segment is selected by click or arrow key',
  },
  variants: {
    tone: 'Colour of the checked segment: neutral (default) = ink, text on the raised thumb (solid) or fill-selected (soft, outline, ghost); a status tone = its wash and text colour (on the solid thumb only the label takes the tone text).',
    variant: 'Track and selection: solid = sunken track with a border-subtle edge and the raised thumb (default); subtle = soft plus a 1px tone edge (neutral: border) on the track only (the selection looks the same as in soft, outline and ghost); soft = sunken track without the edge, tone wash selection; outline = transparent track with a border edge and a flat selection; ghost = no track, flat selection.',
    radius: 'Track radius. md (default) is the track at every size, with sm segments inside its 4px inset. Another value sets the track; none and full also set the segments.',
  },
});
