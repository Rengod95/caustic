// Wording rules for the text authors write into entries and recipes. Everything written there reaches catalog.json and
// `caustic show`, so it has to read to a stranger who uses the library: no process notes, no internal codes, no product
// names, no non-English text. `pnpm catalog:check` fails on a match.
export const wordingRules: { pattern: RegExp; message: string }[] = [
  { pattern: /\bK\d+[a-z]?\b/, message: 'internal step code such as "K2e"' },
  { pattern: /\bD\d+\b/, message: 'internal decision number such as "D8"' },
  { pattern: /·/, message: 'middle dot (use a comma, a colon or two sentences)' },
  { pattern: /[ᄀ-ᇿ㄰-㆏가-힣]/, message: 'Korean text (write English only)' },
  { pattern: /\b(fresnel|axiom)\b/i, message: 'product name (write for any library user)' },
  { pattern: /\b(specimen|as before|no longer|today's|formerly|previously)\b/i, message: 'process or history wording (describe what the component does now, in present tense)' },
  { pattern: /\b(foundation|principles)\b|\bP\d{1,2}\b/i, message: 'internal document or rule name (state the rule, not where it was written)' },
  { pattern: /\bspecs?\b/i, message: 'the word "spec" (describe the component, not the document it came from)' },
];

/** Every string in an authored value (record keys included), with a path for the message. */
function* strings(value: unknown, path: string): Generator<[string, string]> {
  if (typeof value === 'string') yield [path, value];
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* strings(v, `${path}[${i}]`);
  else if (typeof value === 'object' && value !== null) {
    for (const [k, v] of Object.entries(value)) {
      yield [`${path}.${k}`, k];
      yield* strings(v, `${path}.${k}`);
    }
  }
}

/** One message per authored string that breaks a wording rule. */
export function wordingProblems(label: string, value: unknown): string[] {
  const out: string[] = [];
  for (const [path, text] of strings(value, '')) {
    for (const rule of wordingRules) {
      const m = rule.pattern.exec(text);
      if (m) out.push(`${label}${path}: ${rule.message}, found "${m[0]}" in "${text.length > 70 ? `${text.slice(0, 70)}...` : text}"`);
    }
  }
  return out;
}
