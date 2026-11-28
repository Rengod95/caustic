import { ArrowUp, Command } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Kbd } from './kbd.tsx';

const sizes = ['xs', 'sm', 'md', 'lg'] as const;

export const fixture: Fixture = defineFixture({
  id: 'kbd',
  render: (props) => <Kbd {...props}>⌘K</Kbd>,
  examples: {
    // Icon beside text, and symbol keys: the icon box is one text line high, so both share one centre line at every size.
    'icon-and-text': () => (
      <div className="grid gap-12">
        {sizes.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-8">
            <Kbd size={size}>
              <Command />K
            </Kbd>
            <Kbd size={size}>
              <ArrowUp />
              Shift
            </Kbd>
            <Kbd size={size}>⌘K</Kbd>
            <Kbd size={size}>⇧⌥P</Kbd>
            <Kbd size={size}>Esc</Kbd>
          </div>
        ))}
      </div>
    ),
  },
});
