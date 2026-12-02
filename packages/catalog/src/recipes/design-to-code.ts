import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'design-to-code',
  title: 'Design to code',
  intent:
    'An agent turns a frame into code: its phases, the rendered result against the design, and the code it wrote.',
  archetype: 'contextual-product-shell',
  spatialProfile:
    'BL2 M2 three-pane shell (transcript, side-by-side stage, diff panel); SL3 productDefault (T5 gap-32/48, T4 gap-24, T3 p-card/gap-16, T0 gap-4); SZ1 field-md 36px, measure-prose 68ch.',
  regions: [
    {
      placement: 'transcript',
      purpose: 'The request and the agent’s progress, with tool calls as they run.',
      roles: ['agent.conversation', 'agent.plan', 'feedback.progress'],
      suggested: ['message', 'tool-call', 'thinking'],
    },
    {
      placement: 'stage',
      purpose: 'The design frame next to the rendered code, to judge fidelity.',
      roles: ['canvas.surface', 'display.change'],
      suggested: ['frame-label'],
    },
    {
      placement: 'end',
      purpose: 'The generated code as a diff the user accepts or rejects, and the accept action.',
      roles: ['display.code', 'display.change', 'agent.request'],
      suggested: ['side-panel', 'code-diff', 'agent-request'],
    },
  ],
  notes: [
    'Keep the accept action on the diff itself so the decision sits next to the code.',
    'Spatial profile (Product/Agent): T5 phases 32-48px, T4 panes 24px, T3 cards 24px / inner 16px, T0 lockup 4px; cap transcript prose at measure-prose (68ch).',
  ],
});
