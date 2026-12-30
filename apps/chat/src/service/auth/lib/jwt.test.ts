import { describe, expect, test } from "bun:test";

import { mintJwt, verifyJwt } from "./jwt";

describe("jwt.ts", () => {
  test("jwt verification fails on expiry", async () => {
    const secret = "hi";
    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: "test",
      subject: "test",
      audience: "test",
      expiresIn: new Date(0),
    });

    expect(async () => {
      return await verifyJwt(jwt, secret, "test", "test");
    }).toThrowError();
  });

  test("jwt verification passes with normal values", async () => {
    const secret = "hi";
    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: "test",
      subject: "test",
      audience: "test",
      expiresIn: "15m",
    });

    expect(async () => {
      return await verifyJwt(jwt, secret, "test", "test");
    }).not.toThrowError();
  });
});
