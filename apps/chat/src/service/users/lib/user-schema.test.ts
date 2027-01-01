import { describe, expect, test } from "bun:test";

import { passwordSchema, usernameSchema } from "./user-schema";

const usernameParseSuccess = (x: unknown) =>
  usernameSchema.safeParse(x).success;
const passwordParseSuccess = (x: unknown) =>
  passwordSchema.safeParse(x).success;

describe("user-schema.ts", () => {
  test("username schema forbids expected bad strings", async () => {
    const failType = { example: "data" };
    expect(usernameParseSuccess(failType)).toBeFalse();

    const failNull = null;
    expect(usernameParseSuccess(failNull)).toBeFalse();

    const failBlank = ""; // 0 < 1
    expect(usernameParseSuccess(failBlank)).toBeFalse();

    const failTooLong = "this_string_will_end_up_being_exactly_51_characters"; // 51 > 50
    expect(usernameParseSuccess(failTooLong)).toBeFalse();

    const failBadChars = [
      "```",
      "hi!",
      "bad string",
      "pleasedon'tfailonme",
      "こんにちは、世界！",
    ];

    var count = 0;
    for (const s of failBadChars) {
      expect(usernameParseSuccess(s), `bad characters in ${s}`).toBeFalse();
      count++;
    }
    expect(count).toBe(failBadChars.length);
  });

  test("username schema accepts weird but valid strings", async () => {
    const goodNames = [
      "_______",
      "-----",
      ".......",
      "3",
      "_",
      ".",
      "-",
      "this_string_will_end_up_being_exactly_50characters",
      "this_string_somehow_is_precisely_50-characters_.-9",
      "abcdefghijklmnopqrstuvwxyz",
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      "0123456789",
    ];

    var count = 0;
    for (const s of goodNames) {
      expect(usernameParseSuccess(s), `${s}`).toBeTrue();
      count++;
    }
    expect(count).toBe(goodNames.length);
  });

  test("password schema rejects bad passwords", async () => {
    const failType = { example: "data" };
    expect(passwordParseSuccess(failType)).toBeFalse();

    const failNull = null;
    expect(passwordParseSuccess(failNull)).toBeFalse();

    const failBlank = ""; // 0 < 1
    expect(passwordParseSuccess(failBlank)).toBeFalse();

    const failTooShort = "123456789AB"; // <12
    expect(passwordParseSuccess(failTooShort)).toBeFalse();

    const failTooLong = // 256>255
      "8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__8bytes__";
    expect(passwordParseSuccess(failTooLong)).toBeFalse();
  });
});
