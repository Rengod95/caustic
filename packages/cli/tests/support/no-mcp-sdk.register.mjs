// Preloaded with --import by the MCP test: registers the synchronous hook that blocks the MCP SDK.
import { registerHooks } from 'node:module';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      specifier === '@modelcontextprotocol/sdk' ||
      specifier.startsWith('@modelcontextprotocol/sdk/')
    ) {
      const error = new Error(`Cannot find package '${specifier}' (blocked for this test)`);
      error.code = 'ERR_MODULE_NOT_FOUND';
      throw error;
    }
    return nextResolve(specifier, context);
  },
});
