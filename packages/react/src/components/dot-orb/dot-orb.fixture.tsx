import type { OrbState } from 'thinking-orbs';
import { defineFixture } from '../../lib/fixture.ts';
import { DotOrb, type AttentionLiveKind, type DotOrbSize, type DotOrbTone } from './index.ts';

// The Playground passes every spec axis as a string. Values outside the list fall back to the spec default.
const TONES: readonly DotOrbTone[] = ['ink', 'success', 'warning', 'danger', 'info', 'current'];
const STATES: readonly OrbState[] = ['working', 'searching', 'solving', 'listening', 'connecting', 'weaving', 'composing', 'breathing', 'shaping'];
const KINDS: readonly AttentionLiveKind[] = ['mark', 'progress'];

function pick<T extends string>(list: readonly T[], value: unknown, fallback: T): T {
  return list.find(item => item === value) ?? fallback;
}

/** The size is a string in the Playground and a number in code. Anything else is the 14 px icon slot. */
function sizeOf(value: unknown): DotOrbSize {
  if (value === '12' || value === 12) return 12;
  if (value === '20' || value === 20) return 20;
  return 14;
}

/** Status tones take their hue from the text colour around the orb. ink and current need no class. */
function toneClass(tone: DotOrbTone): string | undefined {
  switch (tone) {
    case 'success': return 'text-success';
    case 'warning': return 'text-warning';
    case 'danger': return 'text-danger';
    case 'info': return 'text-info';
    default: return undefined;
  }
}

export default defineFixture({
  id: 'dot-orb',
  render: props => {
    const tone = pick(TONES, props.tone, 'ink');
    return (
      <div className="p-16">
        <span className={toneClass(tone)}>
          <DotOrb
            state={pick(STATES, props.state, 'working')}
            tone={tone}
            size={sizeOf(props.size)}
            kind={pick(KINDS, props.kind, 'mark')}
            live={props.live !== false && props.live !== 'false'}
            className={typeof props.className === 'string' ? props.className : undefined}
          />
        </span>
      </div>
    );
  },
  examples: {},
});
