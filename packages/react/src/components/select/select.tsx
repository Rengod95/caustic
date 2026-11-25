'use client';
import * as RS from '@radix-ui/react-select';
import { Check } from '../../icons/index.ts';
import { Children, createContext, isValidElement, useContext, useId, useRef, useState, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { defined } from '../../lib/defined.ts';
import type { Radius, Shadow, Size2, Tone2 } from '../../lib/common-props.ts';
import { AnimatePresence, motion, useIsPresent } from '../../lib/motion.ts';
import { surfaceItemVariantsOf, surfaceVariantsOf, useMotionReduced } from '../../lib/motion-presets.tsx';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { useRovingItems } from '../../hooks/use-roving-items.ts';
import { menuHeadingVariants, menuItemVariants, menuSeparatorVariants, menuSurfaceVariants } from '../menu/menu.variants.ts';
import { PickerTrigger } from '../picker-trigger/picker-trigger.tsx';
import { selectCheckVariants, selectOptionVariants, selectTriggerVariants } from './select.variants.ts';

/** The field-family sizes: trigger heights xs 32 · sm 36 · md 40 · lg 44 (the control xl is not a field size). */
type SelectSize = Exclude<Size2, 'xl'>;
type SelectVariant = 'outline' | 'subtle' | 'soft';
/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 colour and read as neutral. */
type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. solid reads as outline, ghost as soft. */
type LegacyVariant = 'solid' | 'ghost';

function selectTone(tone: Tone2 | LegacyTone | undefined): Tone2 {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : (tone ?? 'neutral');
}

function selectVariant(variant: SelectVariant | LegacyVariant | undefined): SelectVariant {
  if (variant === 'ghost') return 'soft';
  return variant === 'soft' || variant === 'subtle' ? variant : 'outline';
}

interface SelectContextValue { inline: boolean; value: string; choose: (value: string) => void; size: SelectSize | undefined; reduced: boolean }
const SelectContext = createContext<SelectContextValue>({ inline: false, value: '', choose: () => {}, size: undefined, reduced: false });
const GroupContext = createContext<string | undefined>(undefined);

export interface SelectOptionProps extends Omit<ComponentProps<'div'>, 'children' | 'onSelect'> {
  value: string;
  /** Marks the option as chosen regardless of the Select value (fixtures use it on the first option). */
  selected?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

/** tone and variant style the trigger as a field; size steps its height. The listbox is the Menu surface in every case. */
export interface SelectProps extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'name' | 'children'> {
  /** Status colour: the edge on outline, the wash on soft. */
  tone?: Tone2 | LegacyTone | undefined;
  /** Field emphasis: outline (default), subtle or soft. */
  variant?: SelectVariant | LegacyVariant | undefined;
  /** Trigger height: xs 32 · sm 36 · md 40 (default) · lg 44. */
  size?: SelectSize | undefined;
  /** @deprecated 1.0 prop, removed in phase 5. Corner of the listbox, as before; not in the spec. */
  radius?: Radius | undefined;
  /** @deprecated 1.0 prop, removed in phase 5. Elevation of the listbox, as before; not in the spec. */
  shadow?: Shadow | undefined;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shown in the trigger while there is no value (e.g. Select a country). */
  placeholder?: ReactNode;
  disabled?: boolean;
  /** Danger trigger edge. */
  invalid?: boolean;
  /** Form field name for the hidden native select. */
  name?: string;
  /** Render the listbox in place, directly after the trigger, without portal or positioning. */
  inline?: boolean;
  /** SelectOption prop used by fixtures; ignored on Select itself. */
  selected?: boolean;
  /** Class names for the listbox surface (props and className otherwise go to the trigger). */
  listboxClassName?: string;
  children?: ReactNode;
}

const OPTIONS = '[role="option"]:not([aria-disabled="true"])';

/** Text of the option whose value is `value`, found in the static children tree (inline mode only). */
function labelOf(children: ReactNode, value: string): ReactNode {
  let found: ReactNode = null;
  const walk = (nodes: ReactNode) => Children.forEach(nodes, node => {
    if (found != null || !isValidElement(node)) return;
    const el = node as ReactElement<{ value?: string; children?: ReactNode }>;
    if (typeof el.props.value === 'string' && el.props.value === value) found = el.props.children;
    else walk(el.props.children);
  });
  walk(children);
  return found;
}

/**
 * The inline listbox. It reads its exit state from the AnimatePresence above it: while it fades out it is inert and
 * hidden from assistive tech. Motion's own drag handlers are left out, since they would replace the DOM ones.
 */
function InlineListbox({ children, ...props }: Omit<ComponentProps<'div'>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'>) {
  const present = useIsPresent();
  const reduced = useMotionReduced();
  return (
    <motion.div variants={surfaceVariantsOf(reduced)} initial="hidden" animate="shown" exit="gone" {...props} data-state={present ? 'open' : 'closed'} inert={!present || undefined} aria-hidden={!present || undefined}>
      {children}
    </motion.div>
  );
}

/** Chooses one value from a short list. The listbox is the Menu surface with role="option" items. */
export function Select({ value, defaultValue, onValueChange, open, defaultOpen, onOpenChange, placeholder, disabled, invalid, name, inline = false, selected: _selected, listboxClassName, tone, variant, radius, shadow, size, className, children, ...props }: SelectProps) {
  const [val, setVal] = useControllableState<string>({ value, defaultValue: defaultValue ?? '', onChange: onValueChange });
  const [isOpen, setOpen] = useControllableState<boolean>({ value: open, defaultValue: defaultOpen ?? false, onChange: onOpenChange });
  const reduced = useMotionReduced();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  // motion/react animates the listbox, so its CSS enter and exit are off.
  const surface = menuSurfaceVariants({ radius, shadow, enter: 'none' });
  const trigger = selectTriggerVariants({ tone: selectTone(tone), variant: selectVariant(variant), size });
  const onKeyDown = useRovingItems({ selector: OPTIONS, onEscape: () => { setOpen(false); triggerRef.current?.focus(); }, onTab: () => setOpen(false) });

  if (!inline) {
    return (
      <SelectContext.Provider value={{ inline: false, value: val, choose: () => {}, size, reduced }}>
        <RS.Root {...defined({ value, defaultValue, onValueChange, disabled, name })} open={isOpen} onOpenChange={setOpen}>
          <RS.Trigger asChild>
            <PickerTrigger
              data-slot="select-trigger" indicator="select" invalid={invalid} disabled={disabled}
              className={cn(trigger, '[&[data-placeholder]_[data-slot=picker-trigger-value]]:text-text-tertiary', className)}
              {...props}
            >
              <RS.Value placeholder={placeholder} />
            </PickerTrigger>
          </RS.Trigger>
          <RS.Portal>
            {/* forceMount keeps the content mounted while the exit plays. AnimatePresence removes it when the exit ends. */}
            <AnimatePresence>
              {isOpen && (
                <RS.Content key="select" forceMount asChild position="popper" sideOffset={6}>
                  <motion.div data-slot="select" variants={surfaceVariantsOf(reduced)} initial="hidden" animate="shown" exit="gone" className={cn(surface, 'z-60 min-w-[var(--radix-select-trigger-width)] max-w-modal-sm max-h-(--radix-select-content-available-height) origin-(--radix-select-content-transform-origin) overflow-y-auto', listboxClassName)}>
                    <RS.Viewport className="flex flex-col gap-4">{children}</RS.Viewport>
                  </motion.div>
                </RS.Content>
              )}
            </AnimatePresence>
          </RS.Portal>
        </RS.Root>
      </SelectContext.Provider>
    );
  }

  const label = val ? labelOf(children, val) : null;
  const choose = (next: string) => { setVal(next); setOpen(false); triggerRef.current?.focus(); };
  return (
    <SelectContext.Provider value={{ inline: true, value: val, choose, size, reduced }}>
      <PickerTrigger
        ref={triggerRef} data-slot="select-trigger" role="combobox" indicator="select" open={isOpen} invalid={invalid} disabled={disabled}
        aria-haspopup="listbox" aria-controls={isOpen ? listId : undefined} placeholder={placeholder}
        onClick={() => setOpen(!isOpen)}
        className={cn(trigger, className)}
        {...props}
      >
        {label}
      </PickerTrigger>
      <AnimatePresence>
        {isOpen && (
          <InlineListbox
            key="select" id={listId} role="listbox" tabIndex={-1} data-slot="select" data-inline=""
            aria-label={typeof props['aria-label'] === 'string' ? props['aria-label'] : undefined}
            className={cn(surface, 'flex flex-col gap-4 data-[state=closed]:pointer-events-none', listboxClassName)}
            onKeyDown={onKeyDown}
          >
            {children}
          </InlineListbox>
        )}
      </AnimatePresence>
    </SelectContext.Provider>
  );
}

/** One choice (menu item anatomy, role option). */
export function SelectOption({ value, selected, disabled = false, className, children, onFocus, onBlur, onPointerMove, onClick, onKeyDown, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, onAnimationStart: _onAnimationStart, ...props }: SelectOptionProps) {
  const ctx = useContext(SelectContext);
  const [highlighted, setHighlighted] = useState(false);
  const chosen = selected ?? (ctx.value !== '' && ctx.value === value);
  // Option rows share the trigger's size name: field and option row heights match (32 / 36 / 40 / 44).
  const classes = cn(menuItemVariants({ size: ctx.size ?? 'md' }), selectOptionVariants(), className);
  // An option has no initial or animate of its own: it follows the listbox above it and rises in the listbox's stagger.
  const itemMotion = surfaceItemVariantsOf(ctx.reduced);
  if (!ctx.inline) {
    return (
      <RS.Item asChild data-slot="select-option" value={value} disabled={disabled} onClick={onClick} onKeyDown={onKeyDown} onFocus={onFocus} onBlur={onBlur} onPointerMove={onPointerMove} data-selected={chosen ? '' : undefined} title={typeof children === 'string' ? children : undefined} {...props}>
        <motion.div variants={itemMotion} className={cn(classes, 'group')}>
          <RS.ItemText><span data-slot="select-option-label" className="block min-w-0 truncate">{children}</span></RS.ItemText>
          {selected
            ? <span data-slot="select-check" aria-hidden="true" className={selectCheckVariants()}><Check /></span>
            : <RS.ItemIndicator data-slot="select-check" aria-hidden="true" className={selectCheckVariants()}><Check /></RS.ItemIndicator>}
        </motion.div>
      </RS.Item>
    );
  }
  const choose = () => { if (!disabled) ctx.choose(value); };
  return (
    <motion.div
      role="option" tabIndex={-1} aria-selected={chosen} aria-disabled={disabled || undefined}
      data-slot="select-option" data-selected={chosen ? '' : undefined} data-disabled={disabled ? '' : undefined}
      data-highlighted={highlighted ? '' : undefined}
      variants={itemMotion}
      className={cn(classes, 'group')}
      onFocus={e => { setHighlighted(true); onFocus?.(e); }}
      onBlur={e => { setHighlighted(false); onBlur?.(e); }}
      onPointerMove={e => { if (!disabled && document.activeElement !== e.currentTarget) e.currentTarget.focus(); onPointerMove?.(e); }}
      onClick={e => { onClick?.(e); if (!e.defaultPrevented) choose(); }}
      onKeyDown={e => { onKeyDown?.(e); if (!e.defaultPrevented && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(); } }}
      {...props}
    >
      <span data-slot="select-option-label" className="min-w-0 truncate" title={typeof children === 'string' ? children : undefined}>{children}</span>
      {chosen && <span data-slot="select-check" aria-hidden="true" className={selectCheckVariants()}><Check /></span>}
    </motion.div>
  );
}

export function SelectGroup({ children, ...props }: ComponentProps<'div'>) {
  const id = useId();
  const ctx = useContext(SelectContext);
  return (
    <GroupContext.Provider value={id}>
      {ctx.inline
        ? <div role="group" aria-labelledby={id} data-slot="select-group" {...props}>{children}</div>
        : <RS.Group data-slot="select-group" aria-labelledby={id} {...props}>{children}</RS.Group>}
    </GroupContext.Provider>
  );
}

export function SelectHeading({ className, id, ...props }: ComponentProps<'div'>) {
  const group = useContext(GroupContext);
  const ctx = useContext(SelectContext);
  return <div data-slot="select-heading" id={id ?? group} className={cn(menuHeadingVariants({ size: ctx.size ?? 'md' }), className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: ComponentProps<'div'>) {
  return <div aria-hidden="true" data-slot="select-separator" className={cn(menuSeparatorVariants(), className)} {...props} />;
}
