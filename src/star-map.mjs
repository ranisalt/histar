import { map } from "./map.mjs";

/**
 * Creates an iterable that computes the function using arguments obtained from
 * the iterable. Used instead of `map` when argument parameters are already
 * grouped in tuples from a single iterable (when the data has been
 * "pre-zipped").
 *
 * @template {unknown[]} T - The type of the argument tuples in the iterable.
 * @template U - The type of the elements returned by the predicate.
 * @param {Iterable<T>} iterable - The iterable to iterate over.
 * @param {(...args: T) => U} predicate - The function invoked per iteration.
 * @yields {U} Returns the new mapped iterable.
 * @see {@link map} {@link zip}
 * @example
 */
export function starMap(iterable, predicate) {
  return map(iterable, (args) => predicate(...args));
}
