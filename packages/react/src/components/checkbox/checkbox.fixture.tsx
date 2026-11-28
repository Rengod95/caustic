import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Checkbox } from './checkbox.tsx';

const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
const variants = ['solid', 'subtle', 'soft', 'outline', 'ghost'] as const;
const sizes = ['xs', 'sm', 'md', 'lg'] as const;

export const fixture: Fixture = defineFixture({
  id: 'checkbox',
  render: (props) => <Checkbox aria-label="High contrast" {...props} />,
  examples: {
    // Every state the box has, side by side. Each box is live: press it to see the check draw in.
    states: () => (
      <div className="flex flex-wrap items-center gap-16">
        <Checkbox aria-label="Unchecked" />
        <Checkbox aria-label="Checked" defaultChecked />
        <Checkbox aria-label="Mixed" defaultChecked="indeterminate" />
        <Checkbox aria-label="Invalid" invalid />
        <Checkbox aria-label="Checked and invalid" defaultChecked invalid />
        <Checkbox aria-label="Disabled" disabled />
        <Checkbox aria-label="Checked and disabled" defaultChecked disabled />
      </div>
    ),
    // The checked face of every variant in every tone. The unchecked box is the same in all of them.
    variants: () => (
      <div className="grid w-fit grid-cols-[auto_repeat(5,auto)] items-center gap-x-24 gap-y-12">
        <span />
        {tones.map((t) => (
          <span key={t} className="text-caption text-text-tertiary">
            {t}
          </span>
        ))}
        {variants.map((v) => (
          <div key={v} className="contents">
            <span className="text-caption text-text-tertiary">{v}</span>
            {tones.map((t) => (
              <Checkbox key={t} variant={v} tone={t} defaultChecked aria-label={`${v} ${t}`} />
            ))}
          </div>
        ))}
      </div>
    ),
    sizes: () => (
      <div className="flex flex-wrap items-center gap-16">
        {sizes.map((s) => (
          <Checkbox key={s} size={s} defaultChecked aria-label={`Size ${s}`} />
        ))}
        {sizes.map((s) => (
          <Checkbox
            key={`m-${s}`}
            size={s}
            defaultChecked="indeterminate"
            aria-label={`Mixed size ${s}`}
          />
        ))}
      </div>
    ),
    // A native label around the box: pressing the text toggles it.
    labelled: () => (
      <div className="grid gap-12">
        <label className="flex w-fit cursor-pointer items-center gap-8 text-body text-text">
          <Checkbox defaultChecked /> Send me release notes
        </label>
        <label className="flex w-fit cursor-pointer items-center gap-8 text-body text-text">
          <Checkbox /> Share usage data
        </label>
      </div>
    ),
  },
});
