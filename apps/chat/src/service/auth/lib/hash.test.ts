import { describe, expect, test } from "bun:test";

import * as argon2 from "argon2";

import { hashPassword, verifyPassword } from "./hash";

describe("hash.ts", () => {
  test("hashing and verification use argon2id", async () => {
    const hash = await hashPassword("test");
    expect(hash).toStartWith("$argon2id$");
    expect(await argon2.verify(hash, "test")).toBeTrue();
  });

  test("hashing and verification succeed and fail properly", async () => {
    const password1 = "test1";
    const password2 = "test2";
    const hash1 = await hashPassword(password1);
    const hash2 = await hashPassword(password2);

    expect(await verifyPassword(hash1, password1)).toBeTrue();
    expect(await verifyPassword(hash2, password2)).toBeTrue();
    expect(await verifyPassword(hash1, password2)).toBeFalse();
    expect(await verifyPassword(hash2, password1)).toBeFalse();
  });
});
