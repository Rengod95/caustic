import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'tool-call',
  intent: 'One tool the agent ran, shown in the transcript as a single quiet line: running, waiting, done, failed or blocked, opening to its result.',
  roles: ['agent.conversation', 'feedback.progress'],
  alsoFits: ['display.code', 'display.status'],
  placement: ['transcript', 'end'],
  keywords: ['function call', 'tool use', 'action', 'step', 'command run', 'api call'],
  pairs: ['message', 'thinking', 'code-diff', 'activity-tree'],
  consider: [
    { id: 'activity-tree', when: 'many calls are grouped under the plan steps that made them' },
    { id: 'progress', when: 'the work is not an agent tool, just a running task' },
  ],
  guidance: [
    'Put the elapsed time in statusLabel while running. Each status has its own bare icon (spinner, clock, check, stop bars), no chip.',
    'Put the result (a diff, ToolCallOutput, the failure detail) in children to make the row open.',
  ],
});
