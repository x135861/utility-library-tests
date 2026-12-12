
import test from "node:test";
import assert from "node:assert/strict";

import { isFiniteNumber } from "../src/validation/numberValidationUtils.js";

test("returns true for a positive number", () => {
    assert.equal(isFiniteNumber(10), true);
});

test("returns true for zero", () => {
    assert.equal(isFiniteNumber(0), true);
});

test("returns true for a negative number", () => {
    assert.equal(isFiniteNumber(-5), true);
});

test("returns true for a decimal number", () => {
    assert.equal(isFiniteNumber(3.14), true);
});

test("returns false for NaN", () => {
    assert.equal(isFiniteNumber(NaN), false);
});

test("returns false for positive Infinity", () => {
    assert.equal(isFiniteNumber(Infinity), false);
});

test("returns false for negative Infinity", () => {
    assert.equal(isFiniteNumber(-Infinity), false);
});

test("returns false for a numeric string", () => {
    assert.equal(isFiniteNumber("10"), false);
});

test("returns false for null", () => {
    assert.equal(isFiniteNumber(null), false);
});

test("returns false for undefined", () => {
    assert.equal(isFiniteNumber(undefined), false);
});
