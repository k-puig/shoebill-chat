import { describe, expect, mock, test } from "bun:test";

import { isValidBase64 } from "zod/v4/core";

import type { AuthRepository } from "./auth-repository";
import { createAuthService } from "./auth-service";
import { hashPassword } from "./lib/hash";
import { verifyJwt } from "./lib/jwt";

const jwtSecret = "real-secret";
const fakeJwtSecret = "fake-secret";

describe("AuthService", () => {
  test("valid login produces jwt and new refresh token", async () => {
    const authRepo: AuthRepository = {
      getUserCredentialsFromUsername: mock(async () => [
        {
          userId: "01a2c39f-8bc1-725e-af6b-f1d9673ebbe2", // uuidv7
          passwordHash: await hashPassword("hi"), // hi
        },
      ]),
      createRefreshToken: mock(
        async (userId: string, rtoken: string, expires: Date) => [
          {
            userId: userId,
            rtoken: rtoken,
            expires: expires,
          },
        ],
      ),
      getRefreshTokenDataByToken: function (
        rtoken: string,
      ): Promise<{ userId: string; rtoken: string; expires: Date }[]> {
        throw new Error("Function not implemented.");
      },
    };

    const authService = createAuthService({
      authRepository: authRepo,
      domain: "hi.com",
      shoebillInitCode: "init-code",
      jwtSecret,
    });
    const tokens = await authService.login("kevin", "hi"); // hi
    expect(tokens.success).toBeTrue();
    expect(tokens).toHaveProperty("token");
    if (tokens.success) {
      const jwt = tokens.token.jwt;
      const refresh = tokens.token.refreshToken;

      const validJwt = await verifyJwt(jwt, jwtSecret, "hi.com", "hi.com");
      expect(validJwt.sub).toBe("01a2c39f-8bc1-725e-af6b-f1d9673ebbe2");

      expect(
        async () => await verifyJwt(jwt, fakeJwtSecret, "hi.com", "hi.com"),
      ).toThrowError();

      expect(isValidBase64(refresh)).toBeTrue();
    } else {
      throw new Error("assertion succeeded but actual value was unexpected");
    }
  });
});
