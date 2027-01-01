import { describe, expect, test } from "bun:test";

import { Hono } from "hono";

import { jwtMiddleware, mintJwt, verifyJwt } from "./jwt";

describe("jwt.ts", () => {
  test("jwt verification fails on expiry", async () => {
    const secret = "hi";
    const issuer = "testiss";
    const subject = "testsub";
    const audience = "testaud";
    const expiredDate = new Date(0);

    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: issuer,
      subject: subject,
      audience: audience,
      expiresIn: expiredDate,
    });

    expect(async () => {
      return await verifyJwt(jwt, secret, issuer, audience);
    }).toThrowError();
  });

  test("jwt verification passes with normal values", async () => {
    const secret = "hi";
    const issuer = "testiss";
    const subject = "testsub";
    const audience = "testaud";
    const expiresIn = "15m";

    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: issuer,
      subject: subject,
      audience: audience,
      expiresIn: expiresIn,
    });

    expect(async () => {
      return await verifyJwt(jwt, secret, issuer, audience);
    }).not.toThrowError();
  });

  test("jwt middleware passes with normal values", async () => {
    const app = new Hono();
    const secret = "hi";
    const issuer = "testiss";
    const subject = "testsub";
    const audience = "testaud";
    const expiresIn = "15m";

    app.get("/hello", jwtMiddleware(secret, issuer, audience), async (c) => {
      const jwt = c.var.verifiedJwt;
      expect(jwt.aud).toBe(audience);
      expect(jwt.sub).toBe(subject);
      expect(jwt.iss).toBe(issuer);
      return c.body("hello world", 200);
    });

    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: issuer,
      subject: subject,
      audience: audience,
      expiresIn: expiresIn,
    });

    const goodSchemas = ["Bearer ", "bearer ", "bEaReR "];
    var goodIters = 0;
    for (const s of goodSchemas) {
      const result = await app.request("/hello", {
        headers: {
          Authorization: `${s}${jwt}`,
        },
      });
      expect(result.ok, `schema = ${s}`).toBeTrue();
      expect(result.body).not.toBeNull();
      expect(await result.body!.text()).toBe("hello world");
      goodIters++;
    }
    expect(goodIters).toBe(goodSchemas.length);
  });

  test("jwt middleware produces expected errors", async () => {
    const app = new Hono();
    const secret = "hi";
    const issuer = "testiss";
    const subject = "testsub";
    const audience = "testaud";
    const expiresIn = "15m";

    app.get("/hello", jwtMiddleware(secret, issuer, audience), async (c) => {
      const jwt = c.var.verifiedJwt;
      expect(jwt.aud).toBe(audience);
      expect(jwt.sub).toBe(subject);
      expect(jwt.iss).toBe(issuer);
      return c.body("hello world", 200);
    });

    app.get("/err", jwtMiddleware(secret, issuer, audience), async (c) => {
      const jwt = c.var.verifiedJwt;
      expect(jwt.aud).toBe(audience);
      expect(jwt.sub).toBe(subject);
      expect(jwt.iss).toBe(issuer);
      throw new Error("expected error");
    });

    app.onError((err, c) => {
      if (err.message !== "expected error") {
        console.error(err);
      }
      return c.text("Internal Server Error", 500);
    });

    const jwt = await mintJwt({
      payload: {},
      secret: secret,
      issuer: issuer,
      subject: subject,
      audience: audience,
      expiresIn: expiresIn,
    });

    const noAuthRes = await app.request("/hello");
    expect(noAuthRes.status).toBe(401);
    const noAuthResBody = await noAuthRes.body?.json();
    expect(noAuthResBody.message).toBe("no auth provided");

    const badSchemas = ["bearr ", "Bearer"];
    var badIters = 0;
    for (const s of badSchemas) {
      const badBearerSchemeRes = await app.request("/hello", {
        headers: { Authorization: `${s}${jwt}` },
      });
      expect(badBearerSchemeRes.status, `schema = ${s}`).toBe(401);
      const noBearerResBody = await badBearerSchemeRes.body?.json();
      expect(noBearerResBody.message).toBe("not bearer");
      badIters++;
    }
    expect(badIters).toBe(badSchemas.length);

    const invalidJwt = await mintJwt({
      payload: {},
      secret: `${secret} plus bad data`,
      issuer: issuer,
      subject: subject,
      audience: audience,
      expiresIn: expiresIn,
    });
    const invalidAuthRes = await app.request("/hello", {
      headers: { Authorization: `Bearer ${invalidJwt}` },
    });
    expect(invalidAuthRes.status).toBe(401);
    const invalidAuthResBody = await invalidAuthRes.body?.json();
    expect(invalidAuthResBody.message).toBe("invalid jwt provided");

    const result = await app.request("/err", {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    expect(result.status).toBe(500);
  });
});
