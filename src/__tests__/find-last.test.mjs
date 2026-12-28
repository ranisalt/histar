import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { findLast } from "../find-last.mjs";
import { range } from "../range.mjs";

/**
 * @param {string | number} x
 * @returns {x is string}
 */
const isString = (x) => typeof x === "string";

describe("findLast", () => {
  it("should find values in an iterable", () => {
    assert.equal(
      findLast(range(10, 20), (x) => x % 3 === 0),
      18,
    );
  });

  it("should return undefined if not found", () => {
    assert(findLast(range(10, 20), (x) => x < 3) === undefined);
  });

  it("should narrow the result type with a type predicate", () => {
    /** @type {(string | number)[]} */
    const array = [1, "a", 2, "b", 3];

    /** @type {string | undefined} */
    const actual = findLast(array, isString);

    assert.equal(actual, "b");
  });
});
