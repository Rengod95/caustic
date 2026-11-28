import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { hexToHsv } from '../../lib/color-math.ts';
import { specimenSwatches } from '../../lib/color-specimen.ts';
import { ColorPicker, type ColorPickerLabels } from './color-picker.tsx';

// #E2763F as hsva: the specimen state (h 22, s .72, v .89) with the digits kept exact.
const orange = { ...(hexToHsv('E2763F') ?? { h: 22, s: 0.72, v: 0.89 }), a: 1 };

const labels: ColorPickerLabels = {
  dialog: 'Color picker',
  tabsGroup: 'Color source',
  tabs: { custom: 'Custom', tokens: 'Tokens' },
  close: 'Close',
  typesGroup: 'Paint type',
  types: {
    solid: 'Solid',
    linear: 'Linear',
    radial: 'Radial',
    angular: 'Angular',
    diamond: 'Diamond',
    image: 'Image',
  },
  plane: 'Saturation and brightness',
  planeValueText: (saturation, brightness) =>
    `Saturation ${saturation} %, brightness ${brightness} %`,
  eyedropper: 'Eyedropper',
  hue: 'Hue',
  alpha: 'Alpha',
  format: 'Color format',
  hex: 'Hex',
  alphaField: 'Alpha',
  swatchesTitle: 'On this page',
  addSwatch: 'Add swatch',
  mixed: 'Mixed',
};

export const fixture: Fixture = defineFixture({
  id: 'color-picker',
  render: (props) => (
    <ColorPicker value={orange} swatches={specimenSwatches} labels={labels} {...props} />
  ),
  examples: {
    'picker-popover': () => (
      <div className="canvas-grid grid place-items-center rounded-md px-14 py-20 [background-size:var(--cs-space-16)_var(--cs-space-16)]">
        <ColorPicker
          defaultValue={orange}
          paintType="solid"
          swatches={specimenSwatches}
          labels={labels}
        />
      </div>
    ),
    // The removed ColorPlane and SwatchStrip, now parts used on their own (their old fixture renders).
    'color-plane-part': () => (
      <div className="w-248">
        <ColorPicker.Plane
          label={labels.plane}
          valueText={labels.planeValueText}
          hue={22}
          pickedColor="#E2763F"
          defaultValue={{ s: 0.72, v: 0.89 }}
        />
      </div>
    ),
    'swatch-strip-part': () => (
      <div className="w-248">
        <ColorPicker.Swatches
          items={specimenSwatches}
          defaultValue="orange"
          aria-label={labels.swatchesTitle}
        />
      </div>
    ),
  },
});
