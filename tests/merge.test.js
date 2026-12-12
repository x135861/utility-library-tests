
import test from "node:test";
import assert from "node:assert/strict";
import { merge } from "../src/objects/mergeObjectUtils.js";

test("merges properties from two objects", () => {
    const result = merge(
        { name: "Alice" },
        { balance: 1500 }
    );

    assert.deepEqual(result, {
        name: "Alice",
        balance: 1500
    });
});

test("second object overwrites duplicate keys", () => {
    const result = merge(
        { balance: 100 },
        { balance: 200 }
    );

    assert.equal(result.balance, 200);
});

test("merges an empty second object", () => {
    const result = merge({ balance: 500 }, {});

    assert.deepEqual(result, { balance: 500 });
});

test("merges into an empty first object", () => {
    const result = merge({}, { balance: 500 });

    assert.deepEqual(result, { balance: 500 });
});

test("does not modify the first original object", () => {
    const first = { name: "Alice" };
    const second = { balance: 1500 };

    merge(first, second);

    assert.deepEqual(first, { name: "Alice" });
});

test("does not modify the second original object", () => {
    const first = { name: "Alice" };
    const second = { balance: 1500 };

    merge(first, second);

    assert.deepEqual(second, { balance: 1500 });
});
