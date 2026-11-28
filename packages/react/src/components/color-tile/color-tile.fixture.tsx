import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ColorTile } from './color-tile.tsx';

type Rgb = readonly [number, number, number];

const linear = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]: Rgb) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
const contrast = (a: Rgb, b: Rgb) => {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
const rgb = (hex: string): Rgb => [channel(hex, 1), channel(hex, 3), channel(hex, 5)];

const tile = (name: string, hex: string) => {
  const c = rgb(hex);
  const w = contrast(c, [255, 255, 255]);
  const k = contrast(c, [0, 0, 0]);
  return (
    <ColorTile
      key={name}
      name={name}
      color={hex}
      value={hex}
      audit={[
        { against: 'White', ratio: w, pass: w >= 4.5 },
        { against: 'Black', ratio: k, pass: k >= 4.5 },
      ]}
    />
  );
};

export const fixture: Fixture = defineFixture({
  id: 'color-tile',
  render: ({ result, ...props }) => (
    <div className="w-240 max-w-full">
      <ColorTile
        name="brand/600"
        color="#B4532A"
        value="#B4532A"
        audit={
          result === 'fail'
            ? [
                { against: 'White', ratio: 4.21, pass: false },
                { against: 'Black', ratio: 4.21, pass: false },
              ]
            : [
                { against: 'White', ratio: 4.99, pass: true },
                { against: 'Black', ratio: 4.21, pass: false },
              ]
        }
        {...props}
      />
    </div>
  ),
  examples: {
    'color-tiles': () => (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*176),1fr))] justify-items-start gap-8">
        {tile('brand/600', '#B4532A')}
        {tile('brand/200', '#F7D0A1')}
        {tile('ink/900', '#191C20')}
        {tile('sky/400', '#56A6D9')}
      </div>
    ),
  },
});
