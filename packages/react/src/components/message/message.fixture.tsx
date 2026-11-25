import { defineFixture } from '../../lib/fixture.ts';
import { Thinking } from '../thinking/thinking.tsx';
import { Message, MessageCode } from './message.tsx';

export default defineFixture({
  id: 'message',
  render: props => {
    if (props.author === 'user') {
      return <div className="w-400 grid"><Message {...props}>Generate a dark variant of the theme. Keep the buttons recognizable.</Message></div>;
    }
    return (
      <div className="w-400 grid">
        <Message meta="Caustic · 3 tool calls · 12s" onCopy={() => {}} onRetry={() => {}} copyLabel="Copy" retryLabel="Retry" {...props}>
          <p>I derived 14 tokens for dark. The fill moves from <MessageCode>surface-inverse</MessageCode> to <MessageCode>text-inverse</MessageCode>.</p>
          <p>Buttons stay recognizable and pass AA on every surface.</p>
        </Message>
      </div>
    );
  },
  examples: {
    'messages-and-thinking': () => (
      <div className="grid gap-12">
        <Message author="user">Generate a dark variant of the theme. Keep the buttons recognizable.</Message>
        <Thinking defaultOpen>Dark surfaces need the text colour to flip. Moving the fill from surface-inverse to text-inverse keeps the contrast on the surface.</Thinking>
        <Message meta="Caustic · 3 tool calls · 12s" onCopy={() => {}} onRetry={() => {}} copyLabel="Copy" retryLabel="Retry">
          <p>I derived 14 tokens for dark. The fill moves from <MessageCode>surface-inverse</MessageCode> to <MessageCode>text-inverse</MessageCode>, so buttons stay recognizable and pass AA on every surface.</p>
        </Message>
      </div>
    ),
  },
});
