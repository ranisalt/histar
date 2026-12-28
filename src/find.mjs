/**
 * @template T The type of the elements in the iterable.
 * @template {T} S The type of the element returned by `predicate`.
 * @overload
 * @param {Iterable<T>} iterable
 * @param {import("./types.mjs").NarrowingPredicate<T, S>} predicate
 * @returns {S | undefined} Returns the matched element, else `undefined`.
 */

/**
 * @template T The type of the elements in the iterable.
 * @overload
 * @param {Iterable<T>} iterable
 * @param {import("./types.mjs").UnaryPredicate<T, boolean>} predicate
 * @returns {T | undefined} Returns the matched element, else `undefined`.
 */

/**
 * Iterates over elements of `iterable`, returning the first element `predicate`
 * returns truthy for. The predicate is invoked with one argument: (value).
 *
 * @template T The type of the elements in the iterable.
 * @template {T} S The type of the element returned by `predicate`.
 * @param {Iterable<T>} iterable The iterable to query.
 * @param {import("./types.mjs").UnaryPredicate<T, boolean> | import("./types.mjs").NarrowingPredicate<T, S>} predicate The function invoked per iteration.
 * @returns {S | undefined} Returns the matched element, else `undefined`.
 * @see {@link findIndex}, {@link findLast}, {@link findLastIndex}
 * @example
 *
 * find([1, 2, 3, 4], n => n % 2 == 0)
 * // => 2
 */
export function find(iterable, predicate) {
  for (const it of iterable) {
    if (predicate(it)) {
      return /** @type {S} */ (it);
    }
  }

  return undefined;
}
