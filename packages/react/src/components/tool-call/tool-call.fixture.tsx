import { FileText, Globe, SquarePen, Terminal } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { ToolCall, ToolCallOutput } from './tool-call.tsx';

export default defineFixture({
  id: 'tool-call',
  render: props => (
    <div className="w-480 max-w-full">
      <ToolCall icon={<Terminal />} verb="Run" target="pnpm test:check" targetKind="command" meta="exit 0, 4.2s" defaultOpen {...props}>
        <ToolCallOutput>{'ok  tokens:check\nok  catalog:check\n14 passed'}</ToolCallOutput>
      </ToolCall>
    </div>
  ),
  examples: {
    states: () => (
      <div className="grid w-480 max-w-full gap-2">
        <ToolCall icon={<FileText />} verb="Read" target="packages/react/src/components/composer/composer.tsx" targetKind="path" />
        <ToolCall icon={<SquarePen />} verb="Edit" target="tokens.mjs" targetKind="path" meta="+12 -3">
          <ToolCallOutput>{'- radius: 12\n+ radius: 14'}</ToolCallOutput>
        </ToolCall>
        <ToolCall icon={<Terminal />} verb="Run" target="pnpm build" targetKind="command" status="running" statusLabel="12s" />
        <ToolCall icon={<Globe />} verb="Fetch" target="docs.example.com" status="waiting" statusLabel="Waiting" />
        <ToolCall icon={<Terminal />} verb="Run" target="rm -rf dist" targetKind="command" status="blocked" statusLabel="Denied" />
        <ToolCall icon={<Terminal />} verb="Run" target="pnpm test" targetKind="command" status="failed" statusLabel="Failed" defaultOpen>
          <ToolCallOutput failed>{'FAIL  composer.test\nExpected 84, received 96'}</ToolCallOutput>
        </ToolCall>
      </div>
    ),
  },
});
