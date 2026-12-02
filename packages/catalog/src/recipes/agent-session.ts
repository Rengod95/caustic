import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'agent-session',
  title: 'Agent session',
  intent:
    'A coding or design session with an agent: past sessions, the live transcript and a review pane for what changed.',
  archetype: 'centered-reading-rail',
  spatialProfile:
    'BL2 M1/M2 centered rail (max-w-measure-prose 68ch); SL3 productDefault (T5 gap-32/48, T4 gap-24, T3 p-card/gap-16, T0 gap-4); SZ1 field-md 36px, row-md 36px.',
  regions: [
    {
      placement: 'start',
      purpose: 'Sessions grouped by day, with run status, plus the checkpoints of the session.',
      roles: ['navigation.local', 'display.change', 'action.icon'],
      suggested: ['side-panel', 'nav-list', 'timeline', 'icon-button'],
    },
    {
      placement: 'stage',
      purpose:
        'A slim header over the transcript: session title, where it runs, its live status and options.',
      roles: ['layout.structure', 'display.status', 'action.icon'],
      suggested: ['chip', 'icon-button', 'menu'],
    },
    {
      placement: 'transcript',
      purpose:
        'The exchange itself: messages, reasoning, tool calls, the plan, diffs and requests for approval.',
      roles: ['agent.conversation', 'agent.plan', 'agent.request', 'display.code'],
      suggested: [
        'scroll-area',
        'message',
        'thinking',
        'tool-call',
        'activity-tree',
        'agent-request',
        'choice-group',
        'code-diff',
      ],
    },
    {
      placement: 'transcript',
      purpose: 'The prompt area pinned under the transcript: the composer with context chips.',
      roles: ['agent.conversation'],
      suggested: ['composer', 'chip'],
    },
    {
      placement: 'end',
      purpose:
        'Review of the agent work: preview, revisions, structural changes, policy findings, context use and model.',
      roles: ['display.change', 'feedback.findings', 'agent.plan', 'input.pick'],
      suggested: [
        'side-panel',
        'timeline',
        'change-detail',
        'policy-findings',
        'context-analytics',
        'combobox',
        'button',
      ],
    },
  ],
  notes: [
    'Keep the transcript in one centred column (about 42rem) so prose, tool calls and diffs share one reading line.',
    'Questions the agent asks inline use ChoiceGroup layout="answer"; approvals use AgentRequest, not a dialog.',
    'Hide the side panels at narrow widths before shrinking the transcript.',
    'Spatial profile (Product/Agent): T5 turns 32-48px, T4 panes 24px, T3 message padding 24px / inner 16px, T0 lockup 4px; cap prose at measure-prose (68ch).',
  ],
});
