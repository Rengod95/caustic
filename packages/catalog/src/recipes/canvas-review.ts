import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'canvas-review',
  title: 'Canvas review',
  intent:
    'Review a design change on the canvas: before and after, comments, where the agent worked, and the findings.',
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
  ],
});
