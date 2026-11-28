import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'color-well',
  intent: 'A swatch of the current paint: flat colour, gradient or translucent colour, with a mixed look for multi-selections.',
  roles: ['input.color'],
  alsoFits: ['display.status', 'display.data', 'action.icon'],
  placement: ['inspector', 'inline', 'card'],
  keywords: ['swatch', 'color chip', 'color sample', 'color preview', 'paint swatch'],
  pairs: ['color-picker', 'paint-well', 'stack-row'],
  consider: [
    { id: 'color-tile', when: 'showing a palette colour with its name and value' },
    { id: 'paint-well', when: 'the row also needs the hex digits and alpha' },
  ],
  guidance: [
    'The paint is data: pass any CSS colour or gradient, not a theme token, so user colours show exactly.',
  ],
  category: 'inspector',
  keyboard: {
    Enter: 'open the picker (button form)',
    Space: 'open the picker (button form)',
  },
  pointer: [
    'press opens the picker owned by the parent control',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'When interactive, give it an aria-label that names the paint ("Fill color E2763F"); a swatch that is only decoration is aria-hidden.',
      'A swatch never carries information alone: the hex or token name sits next to it.',
      'The sm swatch is 20px, below the 24px default target; inside a stack row the whole row is the larger target.',
    ],
  },
  props: {
    tone: 'Colour of the swatch edge (drawn on the paint layer): neutral = swatch.edge (outline) / neutral slots, a hue = its border 6 (outline), graphic 8 (solid) or soft 3 (soft). The paint, the selection ring and the check never change.',
    variant: 'The swatch edge. outline (default) = the 1px inset hairline; solid = a 2px edge; soft = a 3px mat around the paint; ghost = no edge. Disabled always draws the disabled.border hairline.',
    radius: 'Corner radius token. md (the default) keeps the size radius (xs xs, sm sm, md md, lg lg); any other value wins.',
    shadow: 'Elevation of the swatch. Default none; an elevation replaces the selection ring while set.',
    size: 'Swatch size: xs 16px (xs radius), sm 20px (sm radius), md 32px (md radius), lg 40px (lg radius, control-xl); the check badge steps with it.',
    color: 'CSS color or gradient to paint, e.g. "#e2763f", "linear-gradient(90deg, #e2763f, #5f4994)" or "var(--cs-color-surface-inverse)". Set as the --cs-well-color custom property.',
    mixed: 'A multi-selection with differing paints: no color, a 135° hatch of neutral.selected stripes (3px on, 3px off).',
    selected: 'This swatch is the active one: a 2px selection.fill (ink) outline set 2px off the swatch (the gap is transparent, so it reads on any surface and follows the corner). As a button it reports aria-pressed. Never the focus ring; a focused selected swatch shows the focus ring on the swatch inside the outline. The paint is the content, so the swatch never inverts.',
    asChild: 'Render the child (a popover trigger) with swatch styling.',
  },
  events: {
    onClick: 'pressed; providing the handler makes the swatch a button with a pointer cursor',
  },
  variants: {
    tone: 'Colour of the swatch edge (drawn on the paint layer): neutral = swatch.edge (outline) / neutral slots, a hue = its border 6 (outline), graphic 8 (solid) or soft 3 (soft). The paint, the selection ring and the check never change.',
    variant: 'The swatch edge. outline (default) = the 1px inset hairline; solid = a 2px edge; soft = a 3px mat around the paint; ghost = no edge. Disabled always draws the disabled.border hairline.',
    radius: 'Corner radius token. md (the default) keeps the size radius (xs xs, sm sm, md md, lg lg); any other value wins.',
    shadow: 'Elevation of the swatch. Default none; an elevation replaces the selection ring while set.',
  },
});
