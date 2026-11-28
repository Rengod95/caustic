import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'canvas-comment',
  intent: 'A comment pinned to a spot on the canvas, by a person or the agent, that opens into a speech bubble.',
  roles: ['canvas.annotation'],
  alsoFits: ['agent.conversation', 'display.identity', 'feedback.inline'],
  placement: ['canvas', 'overlay'],
  keywords: ['comment pin', 'annotation', 'sticky note', 'review note', 'feedback pin', 'thread', 'callout'],
  pairs: ['frame-label', 'avatar', 'message'],
  consider: [
    { id: 'message', when: 'the remark belongs to the conversation, not to a place on the design' },
    { id: 'tooltip', when: 'the text is a short hint on a control rather than an authored note' },
  ],
  guidance: [
    'Set author="agent" for agent comments so the two authors read apart on the canvas.',
  ],
  category: 'canvas',
  keyboard: {
    Enter: 'toggle the thread',
    Space: 'toggle the thread',
  },
  pointer: [
    'click on the pin toggles the thread',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The author is carried by the label text and by color: an agent pin is named "Comment by Caustic" (not just the orb).',
      'The initials and orb are decorative.',
      'P7: the coral pin and the ink-with-orb pin distinguish human from agent without reading the label.',
      'In the product the bubble is the visible part of the thread dialog opened from the pin; this spec is the visual only. Author and message are text; no color alone.',
    ],
  },
  props: {
    tone: 'Colour of the 2px ring around the pin: neutral = canvas.handle, a hue = its graphic 8. The fill keeps the author identity. On CanvasCommentBubble: the author name colour.',
    variant: 'Fill of a human pin (see variants). On CanvasCommentBubble: the bubble surface.',
    radius: 'Corner radius token; 2xl keeps the 14px (toolbar) radius; the tail corner stays xs on the pin, square on the bubble.',
    shadow: 'Elevation under the pin ring. On CanvasCommentBubble: the bubble elevation.',
    size: 'Pin size: xs 20px, sm 24px, md 28px (control-md), lg 32px; initials micro (lg: ui-sm). The agent orb stays 10px. It also steps the default bubble: padding and type xs 6 × 4 / micro, sm 8 × 6 / caption, md 10 × 8 / footnote, lg 12 × 10 / ui; the author line is micro (lg ui-sm) with 2px (xs, sm) or 4px (md, lg) below it.',
    author: 'Who wrote the thread.',
    initials: 'Initials for the human pin (two letters).',
    label: 'Accessible name of the pin, rendered as aria-label ("Comment by Mina Kim"). Defaults to "Comment by {authorName}" ("Comment by Caustic" for an agent pin).',
    rect: 'Position in px from the canvas host origin ({ left, top }). The specimen places pins by percent of the frame width; the host converts. Applied as CSS custom properties. On CanvasCommentBubble: a place relative to the root instead of beside the pin.',
    open: 'The thread is open: the bubble shows beside the pin. Controlled with onOpenChange; clicking the pin toggles it.',
    defaultOpen: 'Uncontrolled initial open state.',
    authorName: 'Author name, on its own line in the bubble.',
    body: 'The message in the bubble. Without body or children the pin has no bubble.',
    children: 'A custom bubble part (CanvasCommentBubble with its own variant, tone or rect), shown in place of the default bubble when open. On CanvasCommentBubble: the message.',
  },
  events: {
    onClick: 'the pin is activated; then the thread toggles unless the handler calls preventDefault',
    onOpenChange: 'the pin toggles the thread',
  },
  variants: {
    tone: 'Colour of the 2px ring around the pin: neutral = canvas.handle (the ring that lifts the pin off any artwork), a hue = its graphic 8. The fill keeps the author identity. On CanvasCommentBubble: the author name colour (neutral = text.primary, a hue = its text 11).',
    variant: 'Fill of a human pin. solid (default) = the author identity colour (identity.coral with identity.on-coral); soft = neutral.track with text.primary; outline = surface.base with text.primary (the ring is the edge); ghost = no fill, only the ring. The agent pin stays ink with the orb in every variant. On CanvasCommentBubble: the surface (solid = thick floating material; outline = surface.base with a border.default inset hairline, flat; soft = neutral.track, flat; ghost = none).',
    radius: 'Corner radius token. 2xl (the default) keeps the pin\'s own 14px (toolbar) radius, which has no step on the radius scale; any other value replaces the three round corners while the tail corner stays xs (none flattens it too). On CanvasCommentBubble the same, with the tail corner square.',
    shadow: 'Elevation under the ring. Default 3; none leaves only the ring. On CanvasCommentBubble: the material shadow on solid (default 3), added elevation on the other surfaces.',
    author: 'human = coral pin with initials; agent = ink pin with the orb.',
  },
});
