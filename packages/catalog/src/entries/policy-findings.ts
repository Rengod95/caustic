import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'policy-findings',
  intent: 'The result of a policy or lint check: counts of errors, warnings and passes, then one row per finding with its action.',
  roles: ['feedback.findings'],
  alsoFits: ['agent.suggestion', 'collection.list', 'feedback.inline'],
  placement: ['end', 'page', 'card', 'transcript'],
  keywords: ['lint', 'audit', 'design linter', 'violations', 'rule check', 'issues', 'problems', 'validation report'],
  pairs: ['alert', 'chip'],
  consider: [
    { id: 'alert', when: 'there is a single message rather than a list of findings' },
  ],
  guidance: [
    'Give the Fix action only to findings an agent can repair; the rest get a quiet Show or Migrate.',
    'List violations first and passes last.',
    'PolicyFindingsSummary and PolicyFindingsList are separate parts: render only the counts, only the list, or both inside PolicyFindings.',
  ],
});
