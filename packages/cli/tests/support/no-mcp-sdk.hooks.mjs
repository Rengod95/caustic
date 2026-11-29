// Makes the MCP SDK unresolvable, as when @caustic-ui/cli runs without its optional peer installed.
export async function resolve(specifier, context, nextResolve) {
  if (
    specifier === '@modelcontextprotocol/sdk' ||
    specifier.startsWith('@modelcontextprotocol/sdk/')
  ) {
    const error = new Error(`Cannot find package '${specifier}' (blocked for this test)`);
    error.code = 'ERR_MODULE_NOT_FOUND';
    throw error;
  }
  return nextResolve(specifier, context);
}
