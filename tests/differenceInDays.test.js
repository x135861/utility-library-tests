
import test from "node:test";
import assert from "node:assert/strict";
import { differenceInDays } from "../src/dates/compareDateUtils.js";

test("returns one day between consecutive dates", () => {
    const date1 = new Date("2026-01-02T00:00:00Z");
    const date2 = new Date("2026-01-01T00:00:00Z");

    assert.equal(differenceInDays(date1, date2), 1);
});

test("returns zero for identical dates", () => {
    const date = new Date("2026-01-01T00:00:00Z");

    assert.equal(differenceInDays(date, date), 0);
});

test("returns negative one for dates in reverse order", () => {
    const date1 = new Date("2026-01-01T00:00:00Z");
    const date2 = new Date("2026-01-02T00:00:00Z");

    assert.equal(differenceInDays(date1, date2), -1);
});

test("returns half a day for a twelve-hour difference", () => {
    const date1 = new Date("2026-01-01T12:00:00Z");
    const date2 = new Date("2026-01-01T00:00:00Z");

    assert.equal(differenceInDays(date1, date2), 0.5);
});

test("returns two days for a forty-eight-hour difference", () => {
    const date1 = new Date("2026-01-03T00:00:00Z");
    const date2 = new Date("2026-01-01T00:00:00Z");

    assert.equal(differenceInDays(date1, date2), 2);
});
