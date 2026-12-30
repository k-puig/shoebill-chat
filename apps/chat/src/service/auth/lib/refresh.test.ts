import { describe, expect, test } from "bun:test";

import z from "zod";

import { generateSecureRandomToken } from "./refresh";

describe("refresh.ts", () => {
  test("generateSecureRandomToken() produces valid 512-bit base64 value", async () => {
    const b64 = await generateSecureRandomToken();
    expect((await z.base64().safeParseAsync(b64)).success).toBeTrue();

    const bytes = Uint8Array.fromBase64(b64);
    expect(bytes).toHaveLength(64); // 64 bytes == 512 bites
  });
});
