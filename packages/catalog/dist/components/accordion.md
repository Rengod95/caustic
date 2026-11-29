# Accordion

> Fold a long page, FAQ or settings group into titled sections that open in place.

- Import: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent, Disclosure } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add accordion`
- Id: `accordion`, category structure
- Roles: `layout.container`, also fits `property.panel`, `navigation.local`
- Placement: page, form, inspector, end
- Also known as: collapse, collapsible, expander, disclosure, faq, details

## When to use

- type="single" suits FAQ-style reading; type="multiple" suits settings groups people compare.
- Often placed with [badge](badge.md), [section-header](section-header.md).

## When not to use

- Use [tabs](tabs.md) instead when the sections are peers and people look at one view at a time.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: flush*, separated, solid, subtle, soft, outline, ghost. flush = hairline rows; separated = one card per item on the surface with a hairline edge. solid, subtle, soft, outline and ghost (the common emphasis values, strongest first) = cards with the separated geometry: solid = the tone solid face with its on text (neutral is ink); subtle = the soft face plus a 1px inside tone edge; soft = the tone wash; outline = no face, a 1px tone edge; ghost = no face or edge, tone text only.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between items. auto gives 8 between cards and none between flush rows. A token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `radius`: none, xs, sm, md, lg, xl. Item corner radius (BlockRadius2: items are containers, so no full). Cards default to md; flush rows are none unless set.
- `shadow`: none*, sm, md, lg. Item elevation (2.0 height shadows). Default none: the hairline is the only depth cue. An elevation replaces the separated hairline (both are box-shadow).
- `size`: xs, sm, md*, lg.

## Props of `Accordion`

- `children`: `ReactNode`. Items (item value, trigger, content).
- `collapsible`: `boolean`, default `true`. In single mode, lets the open item be closed again.
- `defaultValue`: `string | string[]`. Uncontrolled initially open item value(s).
- `disabled`: `boolean`, default `false`. Disables every item.
- `title`: `string`. Disclosure prop. The header text. Disclosure is one bare folding section: a ghost Accordion with a single item, the chevron before the title and a count after it.
- `type`: `'single' | 'multiple'`, default `single`. single keeps at most one item open; multiple allows any number.
- `value`: `string | string[]`. Controlled open item value(s): string for single, string[] for multiple.

## Events

- `onValueChange(string | string[])`: an item is opened or closed

On `Disclosure`:
- `onOpenChange(boolean)`: 

## Parts

- `AccordionItem` (inside `Accordion`). One section: wraps a trigger and its content, keyed by the item value. Props: `asChild`, `disabled`, `value`.
- `AccordionTrigger` (inside `AccordionItem`). Header button with a trailing chevron; toggles the section and its aria-expanded state. Props: `accessory`, `asChild`, `chevron`, `icon`.
- `AccordionContent` (inside `AccordionItem`). The body. Radix keeps the region mounted (forceMount) so the close can run; the Collapse preset animates its height from the motion presets (open: layout duration, panel ease; close: exit-layout duration, standard ease) and unmounts the body once closed. Reduced motion switches at once. Props: `asChild`, `forceMount`.
- `Disclosure`. One bare folding section: a ghost Accordion with a single item, the chevron before the title and a count after it. Use it for "advanced" fields, a group of rows or a thinking block that the person can fold. Props: `children`, `className`, `count`, `defaultOpen`, `disabled`, `icon`, `onOpenChange`, `open`, `radius`, `size`, `title`.

## Keyboard

- `Enter`: toggle the focused item
- `Space`: toggle the focused item
- `ArrowDown`: focus next trigger
- `ArrowUp`: focus previous trigger
- `Home`: focus first trigger
- `End`: focus last trigger

## Pointer and motion

- click anywhere on the header row toggles the item
- chevron rotates with duration-base ease-out
- the body opens and closes by height (motion Collapse preset); reduced motion switches at once

## Accessibility

- Each trigger sits in a heading (h3) so the sections are navigable; give the heading level that fits the page.
- Content is a region labelled by its trigger.

## Examples

Disclosure:

```tsx
<div className="w-384">
  <Disclosure title="Advanced fields" count={3} defaultOpen>
    Timeout, retries and the proxy address.
  </Disclosure>
  <Disclosure title="Hidden checks" count={12}>
    Twelve checks run after every save.
  </Disclosure>
</div>
```

Flush:

```tsx
<Accordion type="single" defaultValue="agent">
  <AccordionItem value="agent">
    <AccordionTrigger>What can the agent change on its own?</AccordionTrigger>
    <AccordionContent>
      Layers inside the frame you are working on. Shared components, tokens and publishing
      always ask first.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="themes">
    <AccordionTrigger>How are themes kept accessible?</AccordionTrigger>
    <AccordionContent>
      Every color pairing is checked at build time in light and dark, across 24 accent hues. A
      failing pair stops the build.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="export">
    <AccordionTrigger>Can I export to code?</AccordionTrigger>
    <AccordionContent>
      Yes. Code exports go through a review step before you download them.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

More examples: Separated. Read them with `npx @caustic-ui/cli show accordion --depth full`.

## What to check

- Place each part inside its parent: `AccordionItem` in `Accordion`, `AccordionTrigger` in `AccordionItem`, `AccordionContent` in `AccordionItem`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
