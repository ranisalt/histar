import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { find } from "../find.mjs";
import { range } from "../range.mjs";

/**
 * @param {string | number} x
 * @returns {x is string}
 */
const isString = (x) => typeof x === "string";

describe("find", () => {
  it("should find values in an iterable", () => {
    assert.equal(
      find(range(10, 20), (x) => x % 3 === 0),
      12,
    );
  });

  it("should return undefined if not found", () => {
    assert.equal(
      find(range(10, 20), (x) => x < 3),
      undefined,
    );
  });

  it("should narrow the result type with a type predicate", () => {
    /** @type {(string | number)[]} */
    const array = [1, "a", 2, "b", 3];

    /** @type {string | undefined} */
    const actual = find(array, isString);

    assert.equal(actual, "a");
  });
});
