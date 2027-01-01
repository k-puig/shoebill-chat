import z from "zod";

import type { AuthRepository } from "./auth-repository.ts";
import { verifyPassword } from "./lib/hash.ts";
import { mintJwt } from "./lib/jwt.ts";
import { generateSecureRandomToken } from "./lib/refresh.ts";

const loginTokensSchema = z.object({
  jwt: z.jwt(),
  refreshToken: z.base64(),
});
type LoginTokens = z.infer<typeof loginTokensSchema>;

type LoginError =
  | "user_not_found"
  | "ambiguous_credentials"
  | "invalid_password"
  | "error_making_tokens";

type LoginResult =
  { success: true; token: LoginTokens } | { success: false; error: LoginError };

export interface AuthService {
  login(username: string, password: string): Promise<LoginResult>;
  refresh(rtoken: string): Promise<void>;
}

class AuthServiceImpl implements AuthService {
  private readonly authRepository: AuthRepository;
  private readonly domain: string;
  private readonly shoebillInitCode: string;
  private readonly jwtSecret: string;

  constructor(
    authRepository: AuthRepository,
    domain: string,
    shoebillInitCode: string,
    jwtSecret: string,
  ) {
    this.authRepository = authRepository;
    this.domain = domain;
    this.shoebillInitCode = shoebillInitCode;
    this.jwtSecret = jwtSecret;
  }

  public async login(username: string, password: string): Promise<LoginResult> {
    // Get user's credentials by username
    const credentials =
      await this.authRepository.getUserCredentialsFromUsername(username);

    if (credentials.length === 0) {
      return { success: false, error: "user_not_found" };
    } else if (credentials.length >= 2) {
      return { success: false, error: "ambiguous_credentials" };
    }
    const credential = credentials[0]!;

    // Check password
    const authenticated = await verifyPassword(
      credential.passwordHash,
      password,
    );

    if (!authenticated) {
      return { success: false, error: "invalid_password" };
    }

    // Mint jwt and create refresh token
    const result = {
      jwt: await mintJwt({
        payload: {},
        secret: this.jwtSecret,
        issuer: this.domain,
        subject: credential.userId.toString(),
        audience: this.domain,
      }),
      refreshToken: await generateSecureRandomToken(),
    };

    const parsed = await loginTokensSchema.safeParseAsync(result);
    if (!parsed.success) {
      console.error("failed to parse login tokens");
      return { success: false, error: "error_making_tokens" };
    }

    // Default: refresh in 30 days
    // TODO: Make this configurable
    const refreshExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const refreshResult = await this.authRepository.createRefreshToken(
      credential.userId,
      result.refreshToken,
      refreshExpiresAt,
    );

    // Sanity check returned data is expected
    if (refreshResult.length !== 1) {
      console.error(
        `returned entries on db update is not 1: ${refreshResult.length}`,
      );
      return { success: false, error: "error_making_tokens" };
    }
    const refreshEntry = refreshResult[0]!;
    if (
      refreshEntry.expires.valueOf() !== refreshExpiresAt.valueOf() ||
      refreshEntry.userId !== credential.userId ||
      refreshEntry.rtoken !== result.refreshToken
    ) {
      console.error("returned entry does not match expected data");
      return { success: false, error: "error_making_tokens" };
    }

    return { success: true, token: parsed.data };
  }

  async refresh(rtoken: string): Promise<void> {
    const token = await this.authRepository.getRefreshTokenDataByToken(rtoken);
  }
}

export function createAuthService(deps: {
  authRepository: AuthRepository;
  domain: string;
  shoebillInitCode: string;
  jwtSecret: string;
}): AuthService {
  return new AuthServiceImpl(
    deps.authRepository,
    deps.domain,
    deps.shoebillInitCode,
    deps.jwtSecret,
  );
}
