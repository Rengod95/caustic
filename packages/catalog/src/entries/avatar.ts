import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'avatar',
  intent: 'Show who someone is with an identity colour and initials, or mark the agent with its spectrum core.',
  roles: ['display.identity'],
  alsoFits: ['agent.presence', 'display.status'],
  placement: ['card', 'transcript', 'titlebar', 'inline', 'canvas'],
  keywords: ['profile picture', 'user icon', 'initials', 'persona', 'avatar stack', 'collaborators', 'facepile'],
  pairs: ['message', 'list', 'badge', 'canvas-comment', 'tooltip'],
  consider: [
  ],
  guidance: [
    'People get identity colours; the spectrum core is for the agent.',
    'Overlapping stacks touch without a ring; give the stack its own gap when it needs separation.',
  ],
  category: 'primitive',
  a11y: {
    labelRequired: false,
  },
  props: {
    name: 'Accessible name; initials derive from it.',
    presence: 'Presence dot.',
    kind: 'Agent shows the spectrum core.',
    color: 'Identity color.',
    size: '16 · 26 · 32 · 36.',
    variant: 'Emphasis; solid neutral is the identity colour.',
    tone: 'Tone family replacing the identity colour (neutral keeps it).',
    radius: 'Corner shape. Unset keeps full.',
    shadow: 'Elevation. Unset keeps it flat.',
  },
  variants: {
    color: 'Identity color for people.',
    variant: 'solid with tone neutral = the identity colour (own). soft = tone soft fill with tone text; outline = a 1px tone border, no fill; ghost = the initials alone in the tone text. These replace the identity fill.',
    tone: 'neutral keeps the identity colour in the solid variant; any other tone replaces it with the tone family (solid = tone solid with on initials).',
    radius: 'Corner shape: full (circle, default), md (rounded square) or none (square). The agent core follows it.',
    shadow: 'Elevation; default none (flat, no ring).',
  },
});
