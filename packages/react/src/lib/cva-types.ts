// The class-variance-authority types that variant files name. The component gate only lets a component import local lib
// files, so the variant files take ClassProp from here instead of the package's /types subpath.
import type { ClassProp } from 'class-variance-authority/types';

export type { ClassProp };

/**
 * The call signature of a cva function whose variant axes are `P`. Every axis is optional and may be null or undefined,
 * and the class and className escape hatches are always accepted.
 */
export type VariantFn<P> = (props?: ({ [K in keyof P]?: P[K] | null | undefined } & ClassProp) | undefined) => string;

/** The call signature of a cva function with no variant axes. */
export type StaticVariantFn = (props?: ClassProp | undefined) => string;
