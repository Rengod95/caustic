#!/usr/bin/env node
import { main } from './cli.ts';

// A closed pipe (caustic list | head) is not an error.
process.stdout.on('error', (e) => {
  if ('code' in e && e.code === 'EPIPE') process.exit(0);
  throw e;
});

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (e) {
  console.error(e instanceof Error ? (e.stack ?? e.message) : e);
  process.exitCode = 2;
}
