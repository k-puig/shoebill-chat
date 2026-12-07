import type { NodePgDatabase } from "drizzle-orm/node-postgres";

import type { FetchUserResponse } from "./rest-dto/responses/fetch-user-response.ts";
import { UserRepository } from "./user-repository";

export class UserService {
  private userRepository: UserRepository;

  constructor(db: NodePgDatabase) {
    this.userRepository = new UserRepository(db);
  }

  async fetchUser(userId: string): Promise<FetchUserResponse> {
    //TODO: needs more business logic like DB and shit
    console.log(`TODO: NEEDS TO USE THE GIVEN USERID ${userId}`);
    const templateUser: FetchUserResponse = {
      userId: "a57821b0-0ff4-40a9-997e-4a9cbd5a9373",
      username: "tung-tung-tung-sahur",
      nickname: "tungx3",
      profilePicture:
        "https://upload.wikimedia.org/wikipedia/commons/1/12/Full_image_of_Tung_Tung_Tung_Sahur.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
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
