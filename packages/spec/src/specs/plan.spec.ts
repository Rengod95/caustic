import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'plan',
  name: 'Plan',
  category: 'agent',
  status: 'ready',
  purpose: 'The live checklist of what the agent will do: a card with progress along its top edge, a header (title and "N of M" count) and one row per step. It has its own implementation (it was Stepper\'s checklist look until 2026-11-27, review 2).',
  description: 'The card (surface, 1px inset edge, md radius, 6px padding, 1px gap, overflow hidden), the progress edge, the header (the Stepper header parts) and the step rows with their marks. Steps are data with a required id and status (done, now, todo, failed, skipped). Rows are read-only unless onRowPress is set: the agent advances the plan; people read it. A status region announces only the step that changed.',
  role: 'group',
  slots: [
    { name: 'root', el: 'div', role: 'group', description: 'The card, named by the title (aria-labelledby).' },
    { name: 'header', el: 'div', parent: 'root', description: 'StepperHeader: title row, space-between; padding 4px 6px 6px.' },
    { name: 'title', el: 'span', parent: 'header', description: 'StepperTitle: plan name, semibold.' },
    { name: 'progress', el: 'span', parent: 'root', required: false, description: 'Progress along the card\'s top, drawn as an inner border: 2px tall, fill-pressed track with a success-solid fill to done / total, inside a clip box inset 1px with the concentric corner. aria-hidden. Absent when bare.' },
    { name: 'steps', el: 'ol', parent: 'root', role: 'list', description: 'The list, 1px gap.' },
    { name: 'item', el: 'li', parent: 'steps', description: 'One row: flex, 8px gap, minimum height by size (xs 24, sm 26, md 28, lg 32), 6px inline padding, radius sm. data-status; aria-current="step" on the current row. A done row steps one type size down and is struck through; the current row sits on bg-sunken.' },
    { name: 'count', el: 'span', parent: 'header', description: 'StepperCount: "3 of 6", done steps over total, text from countLabel; text.placeholder (one step under tertiary, like the done rows and the end note; owner 2026-10-28, round 4), normal weight, tabular numerals.' },
  ],
  props: {
    onRowPress: { type: '(step: PlanStep, index: number) => void', description: 'Makes each row a button (e.g. jump to the turn that made the step); a step with clickable false stays plain. Without it rows are read-only.' },
    bare: { type: 'boolean', default: 'false', description: 'No card of its own (no fill, hairline, corner, inset or progress band) for use inside a well or panel that already draws one.' },
    title: { type: 'ReactNode', required: true, description: 'Plan name.' },
    steps: { type: "{ id: string; label: ReactNode; status: 'done' | 'now' | 'todo' | 'failed'; detail?: ReactNode; clickable?: boolean }[]", required: true, description: 'Steps in order.' },
    countLabel: { type: '(done: number, total: number) => string', required: true, description: 'Text of the count (e.g. (d, t) => `${d} of ${t}`). No built-in default.' },
    statusLabels: { type: '{ done: string; now: string; todo: string; failed?: string }', required: true, description: 'Visually hidden status word read before each step. failed falls back to "Failed".' },
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'The colour family of the live mark (neutral is ink).' },
    live: { type: '(moving: boolean) => ReactNode', description: 'The now mark in a 14px box, e.g. the app\'s own thinking orbs; called with whether it moves. Without it the default particles.' },
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'md', description: 'Card corner by radius token.' },
    shadow: { type: "'none' | 'sm' | 'md' | 'lg'", default: 'none', description: 'Card elevation (replaces the hairline).' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Row height and type.' },
  },
  styles: [
    { slot: 'header', expect: { padX: 6, text: 'small', weight: 600, fg: 'text' }, note: 'Padding is 4px 6px 6px (padY cannot express the asymmetry).' },
    { slot: 'count', expect: { fg: 'text-tertiary', weight: 400 } },
  ],
  behavior: { pointer: ['not interactive'] },
  a11y: {
    notes: [
      'No built-in English: countLabel and statusLabels are required props; the fixture and the example pass d, t => `${d} of ${t}` and { done: "Done", now: "In progress", todo: "To do", failed: "Failed" }.',
      'Status cues (check, live mark, danger glyph, dash, dashed circle), aria-current and the status region are Plan\'s own.',
    ],
  },
  policies: ['P2', 'P6', 'P8'],
  flags: { agent: true, motionLoop: true },
  composition: { uses: ['stepper'] },
  examples: [
    { id: 'plan', title: 'Plan', doc: 'plan#plan' },
    { id: 'plan-failed', title: 'Plan · failed step', doc: 'react#plan-failed' },
  ],
  usage: [
    'Use Plan in the agent transcript. Use Stepper for onboarding and setup flows that are not the agent\'s work.',
    'Example "plan": title "Build checkout flow"; steps: done "Map screens from brief", done "Pick components from library", done "Lay out Review order", now "Lay out Payment" with detail "Card form", todo "Add error and loading states", todo "Check contrast and tap targets". Count reads "3 of 6". The fixture also has "plan-failed" (Payment failed).',
  ],
});
