// Preloaded with --import by the MCP test: registers the hook that blocks the MCP SDK.
import { register } from 'node:module';

register('./no-mcp-sdk.hooks.mjs', import.meta.url);
