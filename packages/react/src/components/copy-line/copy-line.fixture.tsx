import { defined } from '../../lib/defined.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { CodeBlock, type CodeBlockProps, CopyLine } from './copy-line.tsx';

const COMMAND = 'npm run dev -- --host 192.168.0.12';

const CONFIG = `{
  "host": "192.168.0.12",
  "port": 7878,
  "providers": ["local"],
  "theme": "system"
}`;

const fixture: Fixture = defineFixture({
  id: 'copy-line',
  render: props => {
    const { wrap, maxHeight, ...shared } = props as Partial<CodeBlockProps>;
    return (
      <div className="grid w-full gap-12">
        <CopyLine {...shared} text={COMMAND} />
        <CodeBlock {...shared} text={CONFIG} {...defined({ wrap, maxHeight })} />
      </div>
    );
  },
  examples: {},
});
export default fixture;
