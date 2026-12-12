import test from "node:test";
import assert from "node:assert/strict";

import { average } from "../src/math/statisticsUtils.js";

test("calculates average of positive numbers", () => {
    assert.equal(average([2, 4, 6]), 4);
});

test("calculates average of negative numbers", () => {
    assert.equal(average([-2, -4, -6]), -4);
});

test("calculates average of positive and negative numbers", () => {
    assert.equal(average([-5, 10, 5]), 10 / 3);
});

test("calculates average of decimal numbers", () => {
    assert.equal(average([1.5, 2.5, 3]), 7 / 3);
});

test("calculates average of a single number", () => {
    assert.equal(average([8]), 8);
});

test("calculates average when all numbers are zero", () => {
    assert.equal(average([0, 0, 0]), 0);
});

test("calculates average of repeated numbers", () => {
    assert.equal(average([5, 5, 5, 5]), 5);
});