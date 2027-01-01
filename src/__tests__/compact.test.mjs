import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { compact } from "../compact.mjs";

/** Used to provide falsey values to methods. */
// eslint-disable-next-line no-sparse-arrays
const falsey = [, null, undefined, false, 0, Number.NaN, ""];

describe("compact", () => {
  it("should filter falsey values", () => {
    const array = ["0", "1", "2"];

    assert.deepEqual([...compact([...falsey, ...array])], array);
  });

  it("should remove falsy values from the element type", () => {
    /** @type {(string | number | boolean | null | undefined)[]} */
    const array = ["a", null, 0, undefined, 1, false, "", true];

    /** @type {(string | number | true)[]} */
    const actual = [...compact(array)];

    assert.deepEqual(actual, ["a", 1, true]);
  });
});
