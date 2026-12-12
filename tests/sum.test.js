import test from "node:test";
import assert from "node:assert/strict";

import { sum } from "../src/math/statisticsUtils.js";

test("adds positive numbers", () => {
    assert.equal(sum([1, 2, 3]), 6);
});

test("adds negative numbers", () => {
    assert.equal(sum([-1, -2, -3]), -6);
});

test("adds positive and negative numbers", () => {
    assert.equal(sum([-5, 10, -2]), 3);
});

test("handles decimal numbers", () => {
    assert.equal(sum([1.5, 2.5, 3]), 7);
});

test("handles an array with one number", () => {
    assert.equal(sum([8]), 8);
});

test("handles zero values", () => {
    assert.equal(sum([0, 0, 0]), 0);
});

test("returns zero for an empty array", () => {
    assert.equal(sum([]), 0);
});