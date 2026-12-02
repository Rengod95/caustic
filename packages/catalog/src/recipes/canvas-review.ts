import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'canvas-review',
  title: 'Canvas review',
  intent:
    'Review a design change on the canvas: before and after, comments, where the agent worked, and the findings.',
  archetype: 'contextual-product-shell',
  spatialProfile:
    'BL2 M2 stage + floating overlay (GL3 shadow-md); SL3 compact chrome (T5 gap-24, T4 gap-12/16, T3 p-card-sm 16px, T0 gap-2); SZ1 compact controls via data-density="compact".',
  regions: [
    {
      placement: 'canvas',
      purpose: 'The frames under review, with comment pins and the selection over what changed.',
      roles: ['canvas.surface', 'canvas.annotation'],
      suggested: ['frame-label', 'canvas-comment', 'canvas-selection'],
    },
    {
      placement: 'stage',
      purpose: 'A before and after comparison of one frame, side by side or with a split divider.',
      roles: ['canvas.surface', 'display.change'],
      suggested: ['segmented-control'],
    },
    {
      placement: 'overlay',
      purpose: 'Floating review tools: comment, compare, zoom.',
      roles: ['canvas.control'],
      suggested: ['floating-bar', 'number-stepper', 'tooltip'],
    },
    {
      placement: 'end',
      purpose:
        'What changed and what to decide: structural and token changes, policy and contrast findings, the approval.',
      roles: ['display.change', 'display.token', 'feedback.findings', 'agent.request'],
      suggested: [
        'side-panel',
        'change-detail',
        'token-diff',
        'policy-findings',
        'reading-order',
        'agent-request',
      ],
    },
  ],
  notes: [
    'Token changes read best in TokenDiff; line-level code changes belong in CodeDiff.',
    'Approve or reject through AgentRequest in the panel, close to the findings it depends on.',
    'Spatial profile (Compact/Inspector): T5 panel bands 24-32px, T4 groups 16px, T3 cards 12-16px, T0 lockup 2px; use data-density="compact" for tool chrome.',
  ],
});
