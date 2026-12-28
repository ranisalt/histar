import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { filter } from "../filter.mjs";

const array = [1, 2, 3, 4, 5];

/**
 * @param {string | number} x
 * @returns {x is string}
 */
const isString = (x) => typeof x === "string";

describe("filter", () => {
  it("should return elements `predicate` returns truthy for", () => {
    assert.deepEqual([...filter(array, (n) => n % 2 === 0)], [2, 4]);
  });

  it("should return an empty array when predicate always returns false", () => {
    assert.deepEqual([...filter(array, () => false)], []);
  });

  it("should return all elements when predicate always returns true", () => {
    assert.deepEqual([...filter(array, () => true)], [1, 2, 3, 4, 5]);
  });

  it("should narrow the element type with a type predicate", () => {
    /** @type {string[]} */
    const actual = [...filter([1, "a", 2, "b"], isString)];

    assert.deepEqual(actual, ["a", "b"]);
  });
});
