
import test from "node:test";
import assert from "node:assert/strict";

import { isEmail } from "../src/validation/emailValidationUtils.js";

test("returns true for a normal email address", () => {
    assert.equal(isEmail("alex@example.com"), true);
});

test("returns true for an email with a subdomain", () => {
    assert.equal(isEmail("alex@mail.example.com"), true);
});

test("returns false when the @ symbol is missing", () => {
    assert.equal(isEmail("alexexample.com"), false);
});

test("returns false for an empty string", () => {
    assert.equal(isEmail(""), false);
});

test("returns false when the domain is missing", () => {
    assert.equal(isEmail("alex@"), false);
});

test("returns false when the email has no local part", () => {
    assert.equal(isEmail("@example.com"), false);
});
