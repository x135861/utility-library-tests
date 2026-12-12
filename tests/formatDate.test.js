
import test from "node:test";
import assert from "node:assert/strict";
import { formatDate } from "../src/dates/formatDateUtils.js";

test("formats a normal date as YYYY-MM-DD", () => {
    const date = new Date(2026, 5, 15);

    assert.equal(formatDate(date), "2026-06-15");
});

test("adds a leading zero to a single-digit month", () => {
    const date = new Date(2026, 0, 15);

    assert.equal(formatDate(date), "2026-01-15");
});

test("adds a leading zero to a single-digit day", () => {
    const date = new Date(2026, 5, 5);

    assert.equal(formatDate(date), "2026-06-05");
});

test("formats the first day of the year", () => {
    const date = new Date(2026, 0, 1);

    assert.equal(formatDate(date), "2026-01-01");
});

test("formats the last day of the year", () => {
    const date = new Date(2026, 11, 31);

    assert.equal(formatDate(date), "2026-12-31");
});

test("formats a leap day correctly", () => {
    const date = new Date(2024, 1, 29);

    assert.equal(formatDate(date), "2024-02-29");
});
