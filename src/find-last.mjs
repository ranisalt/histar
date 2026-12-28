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
 * This method is like `find` except that it iterates over elements of
 * `iterable` from right to left.
 *
 * @template T The type of the elements in the iterable.
 * @template {T} S The type of the element returned by `predicate`.
 * @param {Iterable<T>} iterable The iterable to inspect.
 * @param {import("./types.mjs").UnaryPredicate<T, boolean> | import("./types.mjs").NarrowingPredicate<T, S>} predicate The function invoked per iteration.
 * @returns {S | undefined} Returns the matched element, else `undefined`.
 * @see {@link find}, {@link findIndex}, {@link findLastIndex}
 * @example
 *
 * findLast([1, 2, 3, 4], n => n % 2 == 1)
 * // => 3
 */
export function findLast(iterable, predicate) {
  /** @type {S | undefined} */
  let lastResult;

  for (const it of iterable) {
    if (predicate(it)) {
      lastResult = /** @type {S} */ (it);
    }
  }

  return lastResult;
}
