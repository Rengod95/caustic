'use client';
import { cn } from '../../lib/cn.ts';
import { cssVars } from '../../lib/css-vars.ts';
import type { JSX } from 'react';

// The default live mark of the steps: six 2px particles on two counter-turning orbits inside a 14px drawing,
// breathing out of phase; still unless moving. The drawing scales to --stepper-live / 14 (the stepper sizes).
const PARTICLES: { x: number; y: number; ring: 0 | 1; delay: number }[] = [
  { x: 6, y: 0.5, ring: 0, delay: 0 },
  { x: 11.2, y: 9, ring: 0, delay: -0.53 },
  { x: 0.8, y: 9, ring: 0, delay: -1.06 },
  { x: 6, y: 3.5, ring: 1, delay: -0.27 },
  { x: 8.6, y: 7.5, ring: 1, delay: -0.8 },
  { x: 3.4, y: 7.5, ring: 1, delay: -1.33 },
];

const particlesClass = 'relative block size-14 scale-(--stepper-live-scale,1)';
const orbitClass = 'absolute inset-0 block';
const orbitReverseClass = '[animation-direction:reverse]';
const orbitBusyClass = 'animate-orbit';
const particleClass =
  'absolute start-(--x) top-(--y) block size-2 rounded-full bg-(--stepper-solid) [animation-delay:var(--delay)]';
const particleBusyClass = 'animate-breathe';

export function Particles({ moving }: { moving: boolean }): JSX.Element {
  return (
    <span data-slot="stepper-particles" aria-hidden className={particlesClass}>
      {[0, 1].map((ring) => (
        <span
          key={ring}
          className={cn(orbitClass, moving && orbitBusyClass, ring === 1 && orbitReverseClass)}
        >
          {PARTICLES.filter((p) => p.ring === ring).map((p) => (
            <span
              key={`${p.x},${p.y}`}
              className={cn(particleClass, moving && particleBusyClass)}
              style={cssVars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${p.delay}s` })}
            />
          ))}
        </span>
      ))}
    </span>
  );
}
