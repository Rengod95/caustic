import { cva, type VariantProps } from 'class-variance-authority';

export const suggestionsVariants = cva('grid grid-cols-[repeat(auto-fit,minmax(var(--cs-size-suggestion-min),1fr))] gap-8');

// The five common props are set on Suggestions and reach every card (a card may override them).
// variant: glass = thin floating glass (the specimen); solid = tone.solid card with tone.on text; soft = tone.soft card;
// outline = transparent card with a tone.border hairline; ghost = no fill until hover. tone colours the icon on glass, soft
// and outline, and the whole card on solid. shadow drives the glass elevation (glass-shadow) and the plain shadow alike.
// Cards rise in as a group (Suggestions sets --cs-stagger-index). Hover does not move a card (owner 2026-11-11); the press
// settles scale on the spring, so the colour changes snap.
export const suggestionVariants = cva(
  [
    'animate-rise stagger grid min-w-0 cursor-pointer gap-4 rounded-toolbar px-12 py-10 text-left text-body text-text',
    'outline-none transition-[scale] ease-spring duration-spring press focus-visible:shadow-focus',
  ],
  {
    variants: {
      variant: {
        glass: 'glass glass-thin',
        solid: 'bg-(--tone-solid) text-(--tone-on) hover:bg-(--tone-solid-hover) [&_[data-slot=suggestions-icon]]:text-(--tone-on) [&_[data-slot=suggestions-hint]]:text-(--tone-on)',
        soft: 'bg-(--tone-soft) [&_[data-slot=suggestions-icon]]:text-(--tone-text)',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--tone-border)] [&_[data-slot=suggestions-icon]]:text-(--tone-text)',
        ghost: 'bg-transparent hover:bg-fill-hover',
      },
      tone: {
      neutral: '[--tone-solid:var(--cs-color-text-secondary)] [--tone-solid-hover:var(--cs-color-text-secondary)] [--tone-on:var(--cs-color-text-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-border:var(--cs-color-border)] [--tone-text:var(--cs-color-text)]',
      accent: '[--tone-solid:var(--cs-color-surface-inverse)] [--tone-solid-hover:var(--cs-color-surface-inverse)] [--tone-on:var(--cs-color-text-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-border:var(--cs-color-border)] [--tone-text:var(--cs-color-text)]',
      success: '[--tone-solid:var(--cs-color-success-solid)] [--tone-solid-hover:var(--cs-color-success-solid)] [--tone-on:var(--cs-color-success-on)] [--tone-soft:var(--cs-color-success-wash)] [--tone-border:var(--cs-color-success-edge)] [--tone-text:var(--cs-color-success-text)]',
      warning: '[--tone-solid:var(--cs-color-warning-solid)] [--tone-solid-hover:var(--cs-color-warning-solid)] [--tone-on:var(--cs-color-warning-on)] [--tone-soft:var(--cs-color-warning-wash)] [--tone-border:var(--cs-color-warning-edge)] [--tone-text:var(--cs-color-warning-text)]',
      danger: '[--tone-solid:var(--cs-color-danger-solid)] [--tone-solid-hover:var(--cs-color-danger-solid)] [--tone-on:var(--cs-color-danger-on)] [--tone-soft:var(--cs-color-danger-wash)] [--tone-border:var(--cs-color-danger-edge)] [--tone-text:var(--cs-color-danger-text)]',
      info: '[--tone-solid:var(--cs-color-info-solid)] [--tone-solid-hover:var(--cs-color-info-solid)] [--tone-on:var(--cs-color-info-on)] [--tone-soft:var(--cs-color-info-wash)] [--tone-border:var(--cs-color-info-edge)] [--tone-text:var(--cs-color-info-text)]',
      agent: '[--tone-solid:var(--cs-color-surface-inverse)] [--tone-solid-hover:var(--cs-color-surface-inverse)] [--tone-on:var(--cs-color-text-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-border:var(--cs-color-border)] [--tone-text:var(--cs-color-text-secondary)]',
      },
      size: {
        xs: 'gap-2 px-8 py-6 text-small font-medium',
        sm: 'px-10 py-8 text-small font-medium',
        md: '',
        lg: 'gap-6 px-16 py-12 text-body',
      },
      // The card keeps its own toolbar corner (14px) at the default key; every other key sets that radius token.
      radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: '', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
      // Glass reads its elevation from --cs-shadow (glass-shadow-N); the plain variants from shadow-N.
      shadow: {
        none: 'shadow-none [--cs-shadow:none]', '1': 'glass-shadow-1', '2': 'glass-shadow-2 shadow-2', '3': 'glass-shadow-3 shadow-3', '4': 'glass-shadow-4 shadow-4', '5': 'glass-shadow-5 shadow-5',
      },
    },
    compoundVariants: [
      { variant: 'glass', tone: ['accent', 'success', 'warning', 'danger', 'info', 'agent'], className: '[&_[data-slot=suggestions-icon]]:text-(--tone-text)' },
    ],
    defaultVariants: { variant: 'glass', tone: 'neutral', size: 'md', radius: 'xl', shadow: '1' },
  },
);

export type SuggestionVariantProps = VariantProps<typeof suggestionVariants>;
