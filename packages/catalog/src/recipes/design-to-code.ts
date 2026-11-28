import { defineRecipe, type RecipeInput } from '../schema.ts';

const recipe: RecipeInput = defineRecipe({
  id: 'design-to-code',
  title: 'Design to code',
  intent: 'An agent turns a frame into code: its phases, the rendered result against the design, and the code it wrote.',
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
  ],
});
export default recipe;
