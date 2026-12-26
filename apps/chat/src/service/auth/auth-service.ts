import type { AuthRepository } from "./auth-repository.ts";
import { hashPassword, verifyPassword } from "./lib/hash.ts";

export type CreateTokenError =
  "user_not_found" | "ambiguous_credentials" | "invalid_password";

export type CreateTokenResult =
  | { success: true; token: string }
  | { success: false; error: CreateTokenError };

export interface AuthService {
  createToken(username: string, password: string): Promise<CreateTokenResult>;
}

class AuthServiceImpl implements AuthService {
  private readonly authRepository: AuthRepository;
  private readonly jwtSecret: string;

  constructor(authRepository: AuthRepository, jwtSecret: string) {
    this.authRepository = authRepository;
    this.jwtSecret = jwtSecret;
  }

  public async createToken(
    username: string,
    password: string,
  ): Promise<CreateTokenResult> {
    const credentials =
      await this.authRepository.getUserCredentialsFromUsername(username);

    if (credentials.length === 0) {
      return { success: false, error: "user_not_found" };
    } else if (credentials.length >= 2) {
      return { success: false, error: "ambiguous_credentials" };
    }

    const credential = credentials[0]!;
    const authenticated = await verifyPassword(
      credential.passwordHash,
      password,
    );

    if (!authenticated) {
      return { success: false, error: "invalid_password" };
    }
    return { success: true, token: "you got token" };
  }
}

export function createAuthService(
  authRepository: AuthRepository,
  jwtSecret: string,
): AuthService {
  return new AuthServiceImpl(authRepository, jwtSecret);
}
