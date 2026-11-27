import { Globe, Search } from '../../icons/index.ts';
import { CircleCheck } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { Input } from '../input/input.tsx';
import { Select, SelectOption } from '../select/select.tsx';
import { Textarea } from '../textarea/textarea.tsx';
import { Field } from './field.tsx';

// The specimen's form column: 440px wide (dialog-md minus control-xl).
const col = 'grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--cs-size-control-xl))] gap-16';

export default defineFixture({
  id: 'field',
  render: props => <Field label="Project name" hint="Shown in the share link and the browser tab." {...props}><Input defaultValue="Orbit Pay" /></Field>,
  examples: {
    anatomy: () => (
      <div className={col}>
        <Field label="Project name" required count="9 / 40" hint="Shown in the share link and the browser tab.">
          <Input defaultValue="Orbit Pay" maxLength={40} />
        </Field>
        <Field label="Website" optional optionalLabel="Optional">
          <Input prefix={<Globe className="size-icon-sm" />} placeholder="https://" />
        </Field>
        <Field label="Workspace URL" error="Use lowercase letters, numbers and dashes.">
          <Input defaultValue="orbit pay" />
        </Field>
        <Field label="Workspace URL" warning="Uppercase letters are lowered in the link.">
          <Input defaultValue="Orbit-Pay" />
        </Field>
        <Field label="Workspace URL" success="orbit-pay is available.">
          <Input defaultValue="orbit-pay" suffix={<CircleCheck className="size-icon-sm text-success-text" />} />
        </Field>
      </div>
    ),
    // The Field variant is the face of the control inside it; the hint under it stays the same.
    variants: () => (
      <div className={col}>
        {(['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map(v => (
          <Field key={v} variant={v} label={v} hint="The hint stays the same in every variant.">
            <Input defaultValue="Orbit Pay" />
          </Field>
        ))}
        <Field variant="soft" label="Description" hint="Textarea takes the Field variant too.">
          <Textarea defaultValue="A payments dashboard." rows={2} />
        </Field>
        <Field variant="soft" label="Plan" hint="So does Select.">
          <Select defaultValue="team"><SelectOption value="team">Team</SelectOption><SelectOption value="free">Free</SelectOption></Select>
        </Field>
      </div>
    ),
    sizes: () => (
      <div className={col}>
        <Field label="Small, 36"><Input size="sm" prefix={<Search className="size-icon-sm" />} placeholder="Search" aria-label="Small field" /></Field>
        <Field label="Medium, 40 (default)"><Input prefix={<Search className="size-icon-sm" />} placeholder="Search" aria-label="Medium field" /></Field>
        <Field label="Large, 44"><Input size="lg" prefix={<Search />} placeholder="Search" aria-label="Large field" /></Field>
        <div className="flex flex-wrap items-center gap-8">
          <Button variant="outline" size="sm" className="h-field-sm">36</Button>
          <Button variant="outline" className="h-field-md px-14">40</Button>
          <Button className="h-field-lg rounded-md px-16">44</Button>
        </div>
      </div>
    ),
  },
});
