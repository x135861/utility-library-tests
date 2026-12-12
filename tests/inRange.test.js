
import test from "node:test";
import assert from "node:assert/strict";

import { inRange } from "../src/validation/numberValidationUtils.js";

test("returns true for a value inside the range", () => {
    assert.equal(inRange(5, 1, 10), true);
});

test("returns true when value equals minimum", () => {
    assert.equal(inRange(1, 1, 10), true);
});

test("returns true when value equals maximum", () => {
    assert.equal(inRange(10, 1, 10), true);
});

test("returns false for a value below minimum", () => {
    assert.equal(inRange(0, 1, 10), false);
});

test("returns false for a value above maximum", () => {
    assert.equal(inRange(11, 1, 10), false);
});

test("works with negative numbers", () => {
    assert.equal(inRange(-5, -10, 0), true);
});

test("works with decimal numbers", () => {
    assert.equal(inRange(2.5, 1.5, 3.5), true);
});

test("returns false for NaN", () => {
    assert.equal(inRange(NaN, 1, 10), false);
});

test("returns false when value is undefined", () => {
    assert.equal(inRange(undefined, 1, 10), false);
});

