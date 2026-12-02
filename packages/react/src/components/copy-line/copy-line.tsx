'use client';
import { useEffect, useState, type ComponentProps, type JSX } from 'react';
import { Check, Copy } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius, Radius } from '../../lib/common-props.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import {
  codeBlockFrameVariants,
  codeBlockTextVariants,
  copyLineText,
  copyLineVariants,
  type CopyLineVariant,
} from './copy-line.variants.ts';
import { cssVars } from '../../lib/css-vars.ts';

export type { CopyLineVariant } from './copy-line.variants.ts';

/** Field heights 32, 36, 40 and 44 for CopyLine; padding 8, 10, 12 and 16 for CodeBlock. */
export type CopyLineSize = 'xs' | 'sm' | 'md' | 'lg';

/** How long the copied state (Check and the copied label) lasts, in ms. */
const COPIED_MS = 1500;

/**
 * Copied state for a copy button. Each copy bumps a counter, which re-arms the timer; the cleanup clears a pending timer
 * on unmount. The text is also written to the clipboard when the API is available.
 */
function useCopied(text: string, onCopy: ((text: string) => void) | undefined) {
  const [copies, setCopies] = useState(0);
  useEffect(() => {
    if (copies === 0) return undefined;
    const timer = window.setTimeout(() => {
      setCopies(0);
    }, COPIED_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copies]);
  const copy = () => {
    onCopy?.(text);
    try {
      void globalThis.navigator?.clipboard?.writeText(text)?.catch(() => {});
    } catch {
      /* clipboard unavailable */
    }
    setCopies((n) => n + 1);
  };
  return { copied: copies > 0, copy };
}

export interface CopyLineProps extends Omit<ComponentProps<'div'>, 'children' | 'onCopy'> {
  /** The text shown and copied: one command, URL or key name. It never wraps; it scrolls sideways. */
  text: string;
  /** Called with the text when the copy button is activated. The text is also written to the clipboard when available. */
  onCopy?: (text: string) => void;
  /** Accessible name of the copy button before a copy. */
  copyLabel?: string;
  /** Accessible name of the copy button after a copy, and the text the live region announces. */
  copiedLabel?: string;
  /** Field height: xs 32, sm 36, md 40 (default), lg 44. */
  size?: CopyLineSize;
  /** Well emphasis: soft (default, matte surface strip with subtle edge) or ghost (bare inline). */
  variant?: CopyLineVariant;
  /** Corner radius of the well. A single piece, so full (a pill) is allowed. */
  radius?: Radius;
}

/** One line of copyable text: a sunken well with mono text and a copy button at the end. */
export function CopyLine({
  text,
  onCopy,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  size = 'md',
  variant = 'soft',
  radius = 'md',
  className,
  ...props
}: CopyLineProps): JSX.Element {
  const { copied, copy } = useCopied(text, onCopy);
  return (
    <div
      data-slot="copy-line"
      data-size={size}
      data-variant={variant}
      className={cn(copyLineVariants({ size, variant, radius }), className)}
      {...props}
    >
      <code data-slot="copy-line-text" tabIndex={0} className={copyLineText({ size })}>
        {text}
      </code>
      <IconButton
        data-slot="copy-line-button"
        size="xs"
        variant="ghost"
        label={copied ? copiedLabel : copyLabel}
        onClick={copy}
      >
        {copied ? <Check /> : <Copy />}
      </IconButton>
      <span data-slot="copy-line-status" role="status" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </div>
  );
}

export interface CodeBlockProps extends Omit<ComponentProps<'div'>, 'children' | 'onCopy'> {
  /** The code, one or more lines. */
  text: string;
  /** Called with the text when the copy button is activated. The text is also written to the clipboard when available. */
  onCopy?: (text: string) => void;
  /** Accessible name of the copy button before a copy. */
  copyLabel?: string;
  /** Accessible name of the copy button after a copy, and the text the live region announces. */
  copiedLabel?: string;
  /** Padding 8, 10, 12 or 16 (xs, sm, md default, lg) and the matching code step. */
  size?: CopyLineSize;
  /** Well emphasis: soft (default, matte surface strip with subtle edge) or ghost (bare inline). */
  variant?: CopyLineVariant;
  /** Corner radius of the well. A block, so no full corner. */
  radius?: BlockRadius;
  /** false (default) keeps each line whole and scrolls sideways; true wraps the lines. */
  wrap?: boolean;
  /** Maximum height in px. Taller code scrolls vertically. Default 240. */
  maxHeight?: number;
  /** Accessible name of the scroll region that holds the code. Default Code. */
  'aria-label'?: string;
}

/** Several lines of copyable code in the same well, with a maximum height and the copy button floating at the top right. */
export function CodeBlock({
  text,
  onCopy,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  size = 'md',
  variant = 'soft',
  radius = 'md',
  wrap = false,
  maxHeight = 240,
  'aria-label': ariaLabel = 'Code',
  className,
  ...props
}: CodeBlockProps): JSX.Element {
  const { copied, copy } = useCopied(text, onCopy);
  return (
    <div
      data-slot="copy-line-code-block"
      data-size={size}
      data-variant={variant}
      className={cn(codeBlockFrameVariants({ variant, radius }), className)}
      {...props}
    >
      <pre
        data-slot="copy-line-code-block-text"
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        style={cssVars({ '--copy-line-max-h': `${maxHeight}px` })}
        className={codeBlockTextVariants({ size, wrap })}
      >
        <code>{text}</code>
      </pre>
      <IconButton
        data-slot="copy-line-code-block-button"
        size="xs"
        variant="ghost"
        label={copied ? copiedLabel : copyLabel}
        onClick={copy}
        className="absolute end-8 top-8"
      >
        {copied ? <Check /> : <Copy />}
      </IconButton>
      <span data-slot="copy-line-status" role="status" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </div>
  );
}
