type Defined<T> = { [K in keyof T]?: Exclude<T[K], undefined> };

/**
 * Drops keys whose value is undefined, so the result can be spread onto props that forbid an explicit `undefined`
 * (exactOptionalPropertyTypes). Third-party components such as Radix roots treat an absent key and `undefined` alike.
 */
/** Narrows a value to its non-undefined part. */
function isDefined<V>(value: V): value is Exclude<V, undefined> {
  return value !== undefined;
}

export function defined<T extends Record<string, unknown>>(props: T): Defined<T> {
  const out: Defined<T> = {};
  for (const key in props) {
    const value = props[key];
    if (Object.hasOwn(props, key) && isDefined(value)) out[key] = value;
  }
  return out;
}
