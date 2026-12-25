import type { FetchUserResponse } from "./rest-dto/responses/fetch-user-response.ts";
import type { UserRepository } from "./user-repository.ts";

export interface UserService {
  fetchUser(userId: string): Promise<FetchUserResponse>;
  fetchUsers(serverId: string): Promise<FetchUserResponse[]>;
}

class UserServiceImpl implements UserService {
  private readonly userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async fetchUser(userId: string): Promise<FetchUserResponse> {
    //TODO: needs more business logic like DB and shit
    console.log(`TODO: NEEDS TO USE THE GIVEN USERID ${userId}`);
    const templateUser: FetchUserResponse = {
      userId: "a57821b0-0ff4-40a9-997e-4a9cbd5a9373",
      username: "tung-tung-tung-sahur",
      nickname: "tungx3",
      profilePicture:
        "https://www.redbubble.com/i/sticker/Tung-Tung-Tung-Sahur-Italian-Brainrot-by-LookinFreshh/170050153/7sgk",
    };
    return templateUser;
  }

  async fetchUsers(serverId: string): Promise<FetchUserResponse[]> {
    //TODO: needs more business logic like DB and shit
    console.log(`TODO: NEEDS TO USE THE GIVEN USERID ${serverId}`);
    const templateUser: FetchUserResponse = {
      userId: "a57821b0-0ff4-40a9-997e-4a9cbd5a9373",
      username: "tung-tung-tung-sahur",
      nickname: "tungx3",
      profilePicture:
        "https://www.redbubble.com/i/sticker/Tung-Tung-Tung-Sahur-Italian-Brainrot-by-LookinFreshh/170050153/7sgk",
    };
    const result: FetchUserResponse[] = [];
    result.push(templateUser);
    return result;
  }
}

export function createUserService(userRepository: UserRepository): UserService {
  return new UserServiceImpl(userRepository);
}
