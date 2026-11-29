/** How a printed hint names a command. The bin may not be on PATH, and a bare `npx caustic` would fetch another package, so the package is named. */
export const run = (command: string): string => `npx @caustic-ui/cli ${command}`;
