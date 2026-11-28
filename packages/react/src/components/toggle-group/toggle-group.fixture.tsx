import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Strikethrough,
  Underline,
} from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from './toggle-group.tsx';

export const fixture: Fixture = defineFixture({
  id: 'toggle-group',
  render: (p: Partial<ToggleGroupProps>) => {
    if (p.type === 'single') {
      return (
        <ToggleGroup aria-label="Alignment" {...p}>
          <ToggleGroupItem value="left" aria-label="Left" icon={<AlignLeft />} />
          <ToggleGroupItem value="center" aria-label="Center" icon={<AlignCenter />} />
          <ToggleGroupItem value="right" aria-label="Right" icon={<AlignRight />} />
        </ToggleGroup>
      );
    }
    return (
      <ToggleGroup aria-label="Text style" {...p}>
        <ToggleGroupItem value="bold" aria-label="Bold" icon={<Bold />} />
        <ToggleGroupItem value="italic" aria-label="Italic" icon={<Italic />} />
        <ToggleGroupItem value="underline" aria-label="Underline" icon={<Underline />} />
        <ToggleGroupItem
          value="strikethrough"
          aria-label="Strikethrough"
          icon={<Strikethrough />}
        />
      </ToggleGroup>
    );
  },
  examples: {
    'toggle-group': () => (
      <div className="flex flex-wrap items-center gap-12">
        <ToggleGroup aria-label="Text style" defaultValue={['bold', 'underline']}>
          <ToggleGroupItem value="bold" aria-label="Bold" icon={<Bold />} />
          <ToggleGroupItem value="italic" aria-label="Italic" icon={<Italic />} />
          <ToggleGroupItem value="underline" aria-label="Underline" icon={<Underline />} />
          <ToggleGroupItem
            value="strikethrough"
            aria-label="Strikethrough"
            icon={<Strikethrough />}
          />
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline" aria-label="Alignment" defaultValue="left">
          <ToggleGroupItem value="left" aria-label="Left" icon={<AlignLeft />} />
          <ToggleGroupItem value="center" aria-label="Center" icon={<AlignCenter />} />
          <ToggleGroupItem value="right" aria-label="Right" icon={<AlignRight />} />
        </ToggleGroup>
      </div>
    ),
  },
});
