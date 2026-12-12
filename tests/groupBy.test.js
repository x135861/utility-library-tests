
import test from "node:test";
import assert from "node:assert/strict";

import { groupBy } from "../src/collections/groupCollectionUtils.js";

test("groups objects with the same category together", () => {
    const data = [
        { name: "Apple", category: "fruit" },
        { name: "Carrot", category: "vegetable" },
        { name: "Banana", category: "fruit" }
    ];

    assert.deepEqual(groupBy(data, "category"), {
        fruit: [
            { name: "Apple", category: "fruit" },
            { name: "Banana", category: "fruit" }
        ],
        vegetable: [
            { name: "Carrot", category: "vegetable" }
        ]
    });
});

test("handles an empty array", () => {
    assert.deepEqual(groupBy([], "category"), {});
});

test("handles a single object", () => {
    const data = [{ name: "Apple", category: "fruit" }];

    assert.deepEqual(groupBy(data, "category"), {
        fruit: [{ name: "Apple", category: "fruit" }]
    });
});

test("groups multiple objects with the same key", () => {
    const data = [
        { id: 1, status: "active" },
        { id: 2, status: "active" },
        { id: 3, status: "active" }
    ];

    assert.deepEqual(groupBy(data, "status"), {
        active: data
    });
});

test("does not modify the original array", () => {
    const data = [
        { name: "Apple", category: "fruit" },
        { name: "Banana", category: "fruit" }
    ];

    const original = structuredClone(data);
    groupBy(data, "category");

    assert.deepEqual(data, original);
});
