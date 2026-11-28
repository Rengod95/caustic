// The one mapping from status words to a tone. Apps import this instead of keeping their own copies
// (apps tend to keep several parallel dot and tone-class tables). A word is a state name an app already uses;
// the tone is one of the five status tones.

/** The five status tones. neutral is the quiet ink orb. */
export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/** A status word the map knows. */
export type StatusWord =
  | 'success'
  | 'ready'
  | 'connected'
  | 'confirmed'
  | 'valid'
  | 'on'
  | 'ok'
  | 'done'
  | 'passed'
  | 'warning'
  | 'expiring'
  | 'needs-key'
  | 'noKey'
  | 'noModels'
  | 'pending'
  | 'degraded'
  | 'danger'
  | 'error'
  | 'failed'
  | 'rejected'
  | 'expired'
  | 'missing'
  | 'missingKey'
  | 'unavailable'
  | 'info'
  | 'running'
  | 'syncing'
  | 'checking'
  | 'neutral'
  | 'unchecked'
  | 'off'
  | 'orphaned'
  | 'idle'
  | 'unknown';

/** The tone of each known status word. */
export const toneMap: Readonly<Record<StatusWord, StatusTone>> = {
  // success
  success: 'success',
  ready: 'success',
  connected: 'success',
  confirmed: 'success',
  valid: 'success',
  on: 'success',
  ok: 'success',
  done: 'success',
  passed: 'success',
  // warning
  warning: 'warning',
  expiring: 'warning',
  'needs-key': 'warning',
  noKey: 'warning',
  noModels: 'warning',
  pending: 'warning',
  degraded: 'warning',
  // danger
  danger: 'danger',
  error: 'danger',
  failed: 'danger',
  rejected: 'danger',
  expired: 'danger',
  missing: 'danger',
  missingKey: 'danger',
  unavailable: 'danger',
  // info
  info: 'info',
  running: 'info',
  syncing: 'info',
  checking: 'info',
  // neutral
  neutral: 'neutral',
  unchecked: 'neutral',
  off: 'neutral',
  orphaned: 'neutral',
  idle: 'neutral',
  unknown: 'neutral',
};

/** Narrows any string to a known status word. */
export function isStatusWord(word: string): word is StatusWord {
  return Object.hasOwn(toneMap, word);
}

/** The tone of a status word. An unknown word is neutral. */
export function statusToneOf(word: string): StatusTone {
  return isStatusWord(word) ? toneMap[word] : 'neutral';
}
