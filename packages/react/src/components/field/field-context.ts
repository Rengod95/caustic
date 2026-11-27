import { createContext, useContext } from 'react';
import type { Variant2 } from '../../lib/common-props.ts';

/**
 * Lets a control inside <Field> pick up its id, description ids and invalid state.
 * `variant` is the Field's face for the control inside it (an explicit control variant wins).
 * In group mode there is no single control: `id` is undefined and controls only read invalid, disabled and required.
 */
export interface FieldContextValue { id?: string | undefined; describedBy?: string | undefined; invalid: boolean; disabled: boolean; required: boolean; variant?: Variant2 | undefined }
export const FieldContext = createContext<FieldContextValue | null>(null);
export const useFieldContext = () => useContext(FieldContext);
