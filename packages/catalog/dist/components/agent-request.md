# AgentRequest

> Let the agent ask the person to decide inline: build a proposed plan, review a batch of changes, or allow an action.

- Import: `import { AgentRequest, AgentRequestCount, AgentRequestProse, AgentRequestSummary } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add agent-request`
- Id: `agent-request`, category agent
- Roles: `agent.request`, also fits `feedback.inline`, `overlay.anchored`, `display.data`
- Placement: transcript, end, overlay
- Also known as: approval, permission prompt, confirm, proposal, review changes, human in the loop, consent

## When to use

- Your code sets the status once the person answers; the card then collapses into a one-line record.
- Once a proposal is built, replace it with the Plan or collapse it; keep the pending look for open requests.
- When "always" grants more than this one call, say the scope in the subtitle.
- Often placed with [message](message.md), [token-diff](token-diff.md), [chip](chip.md), [choice-group](choice-group.md), [composer](composer.md).

## When not to use

- Use [dialog](dialog.md) instead when the decision must block the whole app until it is answered.
- Use [choice-group](choice-group.md) instead when the agent asks a clarifying question with a few answer options.
- Use [alert](alert.md) instead when the agent reports something that needs no decision.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Status colour: the edge (proposal, review), the tile (permission, question, record) and the soft and subtle faces. Unset follows the kind: neutral (proposal, review), warning (permission), info (question), success (record), neutral (denied record). neutral is the ink default; a status tone only when the request carries that status.
- `variant`: solid*, subtle, soft, outline, ghost. Emphasis (strongest first). solid = the face: surface with the 1px hairline on resting kinds, raised surface on the floating review. subtle = the soft face plus a 1px inside tone edge (neutral: border). soft = the tone soft face, no edge. outline = no face, a 1px tone edge. ghost = no face and no edge; a review keeps its raised face without elevation.
- `radius`: none, xs, sm, md*, lg, xl. Root corner (a composite takes BlockRadius2; full is for single-piece components only). Unset keeps the kind's own: proposal md, review lg, permission and question md, record md.
- `shadow`: none*, sm, md, lg. Elevation of the root (floating only). Unset: lg for a review panel (none on ghost), none for the resting kinds, which keep their 1px hairline. A set level on a resting kind takes the hairline's place, so the card has one depth cue.
- `status`: pending*, answered, allowed, denied. pending = the question; answered, allowed and denied collapse it into the one-line record (check on success; denied: x on the neutral track).
- `kind`: proposal*, review, permission, question. proposal = the plan-mode proposal; review = the batch review panel; permission = the permission prompt; question = the agent asks the person: the permission card with an info message tile, a free body for the choices (ChoiceGroup layout answer, an Input) and the default actions Deny and Answer. Sets the lead (orb or tile), the layout, the role and the default actions.
- `size`: xs, sm, md*, lg.

## Props of `AgentRequest`

- `actions`: `AgentRequestAction[]`. { id, label, tone: primary | secondary | danger } in reading order; unset = the kind's defaults (proposal: build Build it, edit Edit plan; review: reject Reject, approve Approve all; permission: deny Deny, always Always for this project, once Allow once). [] hides the footer.
- `badge`: `ReactNode`. Header badge text (Badge tone info), e.g. "Plan mode".
- `children`: `ReactNode`. The free body: AgentRequestProse, AgentRequestSummary, a TokenDiff, a ChoiceGroup.
- `lead`: `string`. The quiet lead-in before the title, joined to it with a colon. Unset: "Proposal" for a proposal, none for the other kinds, so a translated app passes its own word. Pass "" for none.
- `subtitle`: `ReactNode`. Source line, consequence and undo hint, or the record detail.
- `title`: `ReactNode`, required. The request. For a proposal, the plan name (it follows the lead, "Proposal: name"). For a review, a count title with AgentRequestCount. On a record, the outcome.

## Events

- `onAction(string)`: an action is pressed; the payload is its id, and your code switches the status

## Parts

- `AgentRequestCount`. The number in a review title: tabular, at least two digits wide, left-aligned.
- `AgentRequestProse`. The agent's prose in the body: what it will do, in the voice serif (the proposal summary).
- `AgentRequestSummary`. The chip row in the body: the footprint of a proposal ("+ 1 component") or the toned summary of a review. Read-only chips.

## Keyboard

- `Tab`: moves through the actions in reading order
- `Enter`: activate the focused action
- `Space`: activate the focused action

## Pointer and motion

- pressing an action reports its id; your code switches the status

## Accessibility

- proposal and permission are role="group" named by the title; a pending review is role="dialog" with aria-modal false (focus is not trapped, the page is not inert; your code decides what Escape does). The record is a group.
- Provenance is stated in text ("Proposal", "Review"); the orb and the tile are decorative. The orb stands still while the request waits, so nothing moves.
- A new request is announced because the transcript is a live region; the component never moves focus on its own.
- The decision is stated in text ("Allowed once"), not by the tile colour alone. Chip tones carry text ("AA kept").
- The consequence (how many things change) and the undo path belong in the subtitle of a permission; do not leave it empty for a destructive request.

## Examples

Proposal proposal and clarification:

```tsx
const proposalBody = (
  <>
    <AgentRequestProse>
      I’ll add a list of up to three saved cards above the form, with an “Add card” row.
    </AgentRequestProse>
    <AgentRequestSummary>
      <Chip size="sm">+ 1 component</Chip>
      <Chip size="sm">4 layers</Chip>
    </AgentRequestSummary>
  </>
);

const Proposal = (props: Record<string, unknown>) => (
  <AgentRequest kind="proposal" title="Add saved cards" badge="Plan mode" {...props}>
    {proposalBody}
  </AgentRequest>
);

<div className="grid gap-16">
  <Proposal />
  <ChoiceGroup
    layout="answer"
    question="Should saved cards show the expiry date?"
    defaultValue="show"
  >
    <ChoiceGroupItem value="show" title="Show expiry" description="“Visa •••• 4242, 08/27”" />
    <ChoiceGroupItem
      value="hide"
      title="Hide expiry"
      description="Shorter rows, details on tap"
    />
  </ChoiceGroup>
</div>
```

Review request review request:

```tsx
const reviewTitle = (
  <>
    Review <AgentRequestCount>9</AgentRequestCount> changes
  </>
);

const changes: TokenDiffRow[] = [
  { name: 'radius.card', from: '12', to: '20' },
  { name: 'space.card.pad', from: '24', to: '32' },
  { name: 'radius.control', from: '8', to: '10' },
];

const reviewBody = (
  <>
    <AgentRequestSummary>
      <Chip size="sm" tone="info">
        6 tokens
      </Chip>
      <Chip size="sm">3 layers</Chip>
      <Chip size="sm" tone="success">
        AA kept
      </Chip>
    </AgentRequestSummary>
    <TokenDiff rows={changes} />
  </>
);

const Review = (props: Record<string, unknown>) => (
  <AgentRequest kind="review" title={reviewTitle} subtitle="Pricing refresh" {...props}>
    {reviewBody}
  </AgentRequest>
);

<Review />
```

More examples: Permission request permission request. Read them with `npx @caustic-ui/cli show agent-request --depth full`.

## Related

Built from [badge](badge.md), [button](button.md), [card](card.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
