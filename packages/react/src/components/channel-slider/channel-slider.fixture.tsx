import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ChannelSlider } from './channel-slider.tsx';

export const fixture: Fixture = defineFixture({
  id: 'channel-slider',
  render: (props) => (
    <div className="w-384">
      <ChannelSlider note="Each track paints the real color range of its channel." {...props} />
    </div>
  ),
  examples: {
    oklch: () => (
      <ChannelSlider
        className="gap-14"
        defaultValue={{ l: 0.66, c: 0.17, h: 42 }}
        note={
          <span className="block leading-17">
            Each track paints the real color range of its channel, with the other two channels held
            fixed. Ranges outside sRGB are mapped by the browser.
          </span>
        }
      />
    ),
    // The space switch: the same colour as HSL rows, and as one hex field.
    'hsl-space': () => (
      <div className="w-384">
        <ChannelSlider defaultSpace="hsl" defaultValue={{ l: 0.66, c: 0.17, h: 42 }} />
      </div>
    ),
    'hex-space': () => (
      <div className="w-384">
        <ChannelSlider defaultSpace="hex" defaultValue={{ l: 0.66, c: 0.17, h: 42 }} />
      </div>
    ),
  },
});
