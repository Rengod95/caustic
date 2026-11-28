// The one mapping from status words to a tone. Apps import this instead of keeping their own copies
// (apps tend to keep several parallel dot and tone-class tables). A word is a state name an app already uses;
// the tone is one of the five status tones.

/** The five status tones. neutral is the quiet ink orb. */
export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export const toneMap: { readonly success: "success"; readonly ready: "success"; readonly connected: "success"; readonly confirmed: "success"; readonly valid: "success"; readonly on: "success"; readonly ok: "success"; readonly done: "success"; readonly passed: "success"; readonly warning: "warning"; readonly expiring: "warning"; readonly 'needs-key': "warning"; readonly noKey: "warning"; readonly noModels: "warning"; readonly pending: "warning"; readonly degraded: "warning"; readonly danger: "danger"; readonly error: "danger"; readonly failed: "danger"; readonly rejected: "danger"; readonly expired: "danger"; readonly missing: "danger"; readonly missingKey: "danger"; readonly unavailable: "danger"; readonly info: "info"; readonly running: "info"; readonly syncing: "info"; readonly checking: "info"; readonly neutral: "neutral"; readonly unchecked: "neutral"; readonly off: "neutral"; readonly orphaned: "neutral"; readonly idle: "neutral"; readonly unknown: "neutral" } = {
  // success
  success: 'success', ready: 'success', connected: 'success', confirmed: 'success', valid: 'success', on: 'success', ok: 'success', done: 'success', passed: 'success',
  // warning
  warning: 'warning', expiring: 'warning', 'needs-key': 'warning', noKey: 'warning', noModels: 'warning', pending: 'warning', degraded: 'warning',
  // danger
  danger: 'danger', error: 'danger', failed: 'danger', rejected: 'danger', expired: 'danger', missing: 'danger', missingKey: 'danger', unavailable: 'danger',
  // info
  info: 'info', running: 'info', syncing: 'info', checking: 'info',
  // neutral
  neutral: 'neutral', unchecked: 'neutral', off: 'neutral', orphaned: 'neutral', idle: 'neutral', unknown: 'neutral',
} as const satisfies Record<string, StatusTone>;

/** A status word the map knows. */
export type StatusWord = keyof typeof toneMap;

/** Narrows any string to a known status word. */
export function isStatusWord(word: string): word is StatusWord {
  return Object.hasOwn(toneMap, word);
}

/** The tone of a status word. An unknown word is neutral. */
export function statusToneOf(word: string): StatusTone {
  return isStatusWord(word) ? toneMap[word] : 'neutral';
}
