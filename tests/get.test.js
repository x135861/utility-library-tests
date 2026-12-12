
import test from "node:test";
import assert from "node:assert/strict";
import { get } from "../src/objects/pathObjectUtils.js";

test("gets a top-level property", () => {
    const user = { name: "Alice", age: 30 };

    assert.equal(get(user, "name"), "Alice");
});

test("gets a nested property", () => {
    const user = {
        account: {
            balance: 1500
        }
    };

    assert.equal(get(user, "account.balance"), 1500);
});

test("gets a deeply nested property", () => {
    const user = {
        account: {
            details: {
                currency: "EUR"
            }
        }
    };

    assert.equal(get(user, "account.details.currency"), "EUR");
});

test("gets an array element using its index", () => {
    const user = {
        transactions: [
            { amount: 25 },
            { amount: 50 }
        ]
    };

    assert.equal(get(user, "transactions.1.amount"), 50);
});

test("returns undefined for a missing final property", () => {
    const user = { account: {} };

    assert.equal(get(user, "account.balance"), undefined);
});

test("returns undefined for a missing nested property", () => {
    const user = {};

    assert.equal(get(user, "account.balance"), undefined);
});

test("gets a property whose value is null", () => {
    const user = { account: null };

    assert.equal(get(user, "account"), null);
});
