# Composer

> The box where a person writes to the agent: attachments inside the box above the text, attach, footer chips (model, effort) and send or stop.

- Import: `import { Composer, ComposerChip, ComposerImage } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add composer`
- Id: `composer`, category agent
- Roles: `agent.conversation`, `input.text`, also fits `action.primary`
- Placement: end, transcript, overlay, stage
- Also known as: prompt box, chat input, ask bar, message input, prompt field, omnibox, chat box

## When to use

- The footer chips are ComposerChip; wrap each with your own Menu or Popover for the model, effort or permission choice.
- Put ComposerImage thumbnails and Chip size sm file chips in context; they render inside the box above the text.
- A controlled composer is not cleared on submit; clear the value yourself in onSubmit.
- Often placed with [message](message.md), [menu](menu.md), [popover](popover.md), [context-analytics](context-analytics.md), [chip](chip.md).

## When not to use

- Use [textarea](textarea.md) instead when the text is a plain multi-line form field with no agent around it.
- Use [input](input.md) instead when a single-line question or search is enough.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

On `ComposerChip`:
- `radius`: none, xs, sm, md, lg, xl, full*.

## Props of `Composer`

- `actions`: `ReactNode`. Footer chips at the start, after the attach button.
- `attachLabel`: `string`, default ``. aria-label of the attach button; required with onAttach.
- `context`: `ReactNode`. Image thumbnails (ComposerImage) and file chips (Chip size sm) inside the box, above the text.
- `controls`: `ReactNode`. Footer chips at the end (group A), before the stop and send group.
- `defaultValue`: `string`, default ``. Uncontrolled initial text.
- `disabled`: `boolean`, default `false`. Turns the box off: disabled fill and edge, elevation kept, controls off.
- `inputLabel`: `string`, required. aria-label of the textarea. No built-in default.
- `inputRef`: `Ref<HTMLTextAreaElement>`. Ref to the native textarea.
- `notice`: `ReactNode`. A band above the box with the reason the box is closed.
- `placeholder`: `string`. Shown while empty. Use it only to say why typing is off.
- `running`: `boolean`, default `false`. The agent is working: the stop control shows left of send. Send stays usable.
- `sendDisabled`: `boolean`, default `false`. Disables send and Enter only.
- `sendLabel`: `string`, required. aria-label of the send control. No built-in default.
- `stopLabel`: `string`, default ``. aria-label of the stop control; required with running.
- `stopping`: `boolean`, default `false`. The stop was pressed and the agent has not stopped: the stop control is a spinner and off.
- `value`: `string`. Controlled text.

## Events

- `onSubmit(string)`: Enter (without Shift, not while composing an IME) or send is pressed with non-blank text; the text is passed trimmed
- `onAttach()`: the attach button is pressed
- `onStop()`: the stop control is pressed
- `onValueChange(string)`: the text changes

On `ComposerImage`:
- `onRemove(MouseEvent<HTMLButtonElement, MouseEvent>)`: 

## Parts

- `ComposerChip`. A control in the composer footer (permission mode, model, effort): a quiet 28px text button. Props: `asChild`, `children`, `fieldHeight`, `iconEnd`, `iconStart`, `loading`, `radius`.
- `ComposerImage`. An image attachment of the composer: a rounded thumbnail with the remove button, in the context row inside the box. Other files stay a Chip. Props: `alt`, `onRemove`, `removeLabel`, `src`.

## Keyboard

- `Enter`: submit when the text is not blank; never inserts a line break
- `Shift+Enter`: insert a line break
- `Tab`: moves focus through the controls in the footer

## Pointer and motion

- pressing empty space in the box focuses the text with the caret at the end

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Every accessible name is a prop (inputLabel, sendLabel, stopLabel, attachLabel); there is no English default.
- The placeholder is not a label.
- The stop control is aria-busy while stopping.
- A disabled composer disables the textarea and every footer control and makes the context row inert.

## Examples

States:

```tsx
const noop = () => {};

const labels = {
  inputLabel: 'Message',
  sendLabel: 'Send',
  stopLabel: 'Stop',
  attachLabel: 'Add context',
};

const text = 'Add a saved-cards list above the form, max 3, with an "Add card" row';

const actions = <ComposerChip iconStart={<ShieldCheck />}>Ask</ComposerChip>;

const controls = (
  <>
    <ComposerChip>Model A</ComposerChip>
    <ComposerChip>High</ComposerChip>
  </>
);

<div className="grid w-600 max-w-full gap-16">
  <Composer {...labels} onAttach={noop} actions={actions} controls={controls} />
  <Composer
    {...labels}
    onAttach={noop}
    actions={actions}
    controls={controls}
    defaultValue={text}
    running
  />
  <Composer
    {...labels}
    onAttach={noop}
    actions={actions}
    controls={controls}
    defaultValue={text}
    running
    stopping
  />
  <Composer
    {...labels}
    onAttach={noop}
    disabled
    placeholder="Connecting to the engine"
    notice="This conversation ended."
  />
</div>
```

Attachments:

```tsx
const noop = () => {};

const labels = {
  inputLabel: 'Message',
  sendLabel: 'Send',
  stopLabel: 'Stop',
  attachLabel: 'Add context',
};

const text = 'Add a saved-cards list above the form, max 3, with an "Add card" row';

const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7aa2f7"/><stop offset="1" stop-color="#bb9af7"/></linearGradient></defs><rect width="160" height="160" fill="url(#g)"/><circle cx="56" cy="62" r="18" fill="#fff" fill-opacity=".8"/><path d="M0 130 50 90l40 34 30-24 40 36v30H0z" fill="#1a1b26" fill-opacity=".45"/></svg>')}`;

const context = (
  <>
    <ComposerImage src={photo} alt="ref-pricing.png" onRemove={noop} />
    <ComposerImage src={photo} alt="checkout-mobile.png" onRemove={noop} />
    <Chip size="sm" variant="outline" radius="lg" icon={<Frame />} onRemove={noop}>
      Checkout / Mobile
    </Chip>
    <Chip size="sm" variant="outline" radius="lg" icon={<FileText />} onRemove={noop}>
      requirements.pdf
    </Chip>
  </>
);

const actions = <ComposerChip iconStart={<ShieldCheck />}>Ask</ComposerChip>;

const controls = (
  <>
    <ComposerChip>Model A</ComposerChip>
    <ComposerChip>High</ComposerChip>
  </>
);

<div className="w-600 max-w-full">
  <Composer
    {...labels}
    context={context}
    actions={actions}
    controls={controls}
    defaultValue={text}
    running
    onAttach={noop}
  />
</div>
```

## Related

Built from [button](button.md), [icon-button](icon-button.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
