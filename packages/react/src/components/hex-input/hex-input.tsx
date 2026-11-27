'use client';
import { Link2 } from '../../icons/index.ts';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { CommonProps, Tone2 } from '../../lib/common-props.ts';
import { useCommittedValue } from '../number-field/use-committed-value.ts';
import { hexInputControlVariants, hexInputIconVariants, hexInputTokenVariants, hexInputVariants } from './hex-input.variants.ts';

export interface HexInputProps extends Omit<ComponentProps<'label'>, 'defaultValue' | 'onChange'>, Omit<CommonProps, 'tone' | 'radius' | 'shadow'> {
  /** Status colour of the field edge or wash. neutral (default) is the field border. */
  tone?: Tone2 | undefined;
  /** Hex digits without #, uppercase ("E2763F"). */
  value?: string | undefined;
  defaultValue?: string;
  /** Committed with Enter or blur when the value is 3, 4, 6 or 8 hex digits (uppercase). */
  onValueChange?: (value: string) => void;
  /** Token path the paint is bound to; replaces the input by the bound chip. */
  token?: string | undefined;
  /** Differing values in a multi-selection. */
  mixed?: boolean | undefined;
  /** Placeholder while mixed. Required whenever mixed can be true; no built-in default. */
  mixedLabel?: string | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
  /** live (default): an invalid value is reverted on Enter or blur. release: an invalid draft stays, is marked invalid and reported. */
  commitMode?: 'live' | 'release' | undefined;
  /** A write is in flight or another window holds the paint: read-only, focusable, aria-busy. */
  reserved?: boolean | undefined;
  /** The text changed (typing, paste, Escape) or a commit cleared it. */
  onDraftChange?: ((draft: HexInputDraft) => void) | undefined;
  /** Names the input ("Hex", "Stroke color"). */
  'aria-label'?: string;
  /** Ids describing the input, e.g. an error message. */
  'aria-describedby'?: string | undefined;
}

export interface HexInputDraft {
  text: string;
  /** Normalized uppercase digits, or null when the text is not valid. */
  value: string | null;
  /** empty: blank on a field that is not mixed; syntax: not 3, 4, 6 or 8 hex digits. */
  error: 'empty' | 'syntax' | null;
  dirty: boolean;
}

const parseHex = (text: string) => (/^[0-9a-fA-F]+$/.test(text) && [3, 4, 6, 8].includes(text.length) ? text.toUpperCase() : null);
const sanitizeHex = (text: string) => text.replace(/^#/, '').replace(/[^0-9a-fA-F]/g, '').slice(0, 8);

/**
 * Hex digits editor: an uppercase mono field on the field family (bound token chip, mixed, reserved and invalid states). It
 * shares the draft and commit model (useCommittedValue) with the numeric fields but is its own component: the value is a
 * string of digits, so arrows and scrubbing do not apply. className goes to the root; the remaining label props (data-*,
 * focus and blur) go to the root too.
 */
export function HexInput({ tone, variant, size, value, defaultValue = '', onValueChange, token, mixed = false, mixedLabel, invalid, disabled = false, commitMode, reserved = false, onDraftChange, className, 'aria-label': ariaLabel, 'aria-describedby': describedBy, ...props }: HexInputProps) {
  const cv = useCommittedValue<string>({
    value, defaultValue, onValueChange, onDraftChange: onDraftChange && (d => onDraftChange({ ...d, error: d.error === 'range' ? null : d.error })), parse: parseHex, format: String, sanitize: sanitizeHex,
    commitMode, mixed, reserved, disabled, invalid: invalid ?? false,
  });
  const bound = token != null;
  return (
    <label
      data-slot="hex-input"
      aria-busy={reserved || undefined} aria-disabled={disabled || undefined}
      data-invalid={cv.invalid || undefined} data-mixed={mixed || undefined} data-reserved={reserved || undefined} data-disabled={disabled || undefined}
      data-dirty={cv.dirty || undefined} data-bound={bound || undefined}
      className={cn(hexInputVariants({ tone, variant, size }), className)}
      {...props}
    >
      {bound ? (
        <>
          <span data-slot="hex-input-icon" aria-hidden className={hexInputIconVariants()}><Link2 /></span>
          <span data-slot="hex-input-token" className={hexInputTokenVariants()}>{token}</span>
        </>
      ) : (
        <input
          data-slot="hex-input-control" type="text" spellCheck={false} autoComplete="off" disabled={disabled}
          className={hexInputControlVariants({ size })}
          aria-label={ariaLabel} aria-describedby={describedBy}
          aria-invalid={cv.invalid ? 'true' : 'false'} readOnly={reserved} aria-readonly={reserved || undefined}
          placeholder={mixed ? mixedLabel : undefined}
          value={cv.text} onChange={e => cv.change(e.target.value)} onKeyDown={cv.keyDown} onBlur={cv.blur}
        />
      )}
    </label>
  );
}
