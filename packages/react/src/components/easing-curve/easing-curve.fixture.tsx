import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { EasingCurve, type EasingCurveLabels, type EasingCurveProps } from './easing-curve.tsx';

const labels: EasingCurveLabels = {
  graph: 'Easing curve',
  handle1: 'Easing handle 1',
  handle2: 'Easing handle 2',
  handleValueText: (x, y) => `x ${x}, y ${y}`,
  bezierFields: ['Control point 1 x', 'Control point 1 y', 'Control point 2 x', 'Control point 2 y'],
  duration: 'Duration',
  mixed: 'Mixed',
};

const fixture: Fixture = defineFixture({
  id: 'easing-curve',
  render: props => <EasingCurve labels={labels} {...(props as Partial<EasingCurveProps>)} />,
  examples: {
    'easing-curve': () => <EasingCurve defaultBezier={[0.2, 0.8, 0.2, 1]} labels={labels} />,
  },
});
export default fixture;
