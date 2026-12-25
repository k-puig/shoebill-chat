import type { AuthRepository } from "./auth-repository.ts";

export interface AuthService {}

class AuthServiceImpl implements AuthService {
  private readonly authRepository: AuthRepository;

  constructor(authRepository: AuthRepository) {
    this.authRepository = authRepository;
  }
}

export function createAuthService(authRepository: AuthRepository): AuthService {
  return new AuthServiceImpl(authRepository);
}
