import { MessageService } from "./service/chat/message-service.ts";
import { UserService as UserService } from "./service/users/user-service.ts";
import type { FetchUserResponse } from "./service/users/rest-dto/responses/fetch-user-response.ts";
import type { SuccessFailureMessageDto } from "./lib/generic-dto/response/success-message-response.ts";
import type { FetchMessageResponseDto } from "./service/chat/rest-dto/response/message-response.ts";
import type { SendMessageRequestDto } from "./service/chat/rest-dto/request/send-message-request-dto.ts";
import type { UpdateMessageRequestDto } from "./service/chat/rest-dto/request/update-message-request-dto.ts";

//encapulsation layer
export class MainServiceAdapter {
  private readonly userService = new UserService();
  private readonly messageService = new MessageService();

  async fetchUser(userId: string): Promise<FetchUserResponse> {
    return await this.userService.fetchUser(userId);
  }

  async fetchUsers(serverId: string): Promise<FetchUserResponse[]> {
    return await this.userService.fetchUsers(serverId);
  }

  async sendMessage(
    message: SendMessageRequestDto,
  ): Promise<SuccessFailureMessageDto> {
    return await this.messageService.sendMessage(message);
  }

  async fetchMessage(messageId: string): Promise<FetchMessageResponseDto> {
    return await this.messageService.fetchMessage(messageId);
  }

  async deleteMessage(messageId: string): Promise<SuccessFailureMessageDto> {
    return await this.messageService.deleteMessage(messageId);
  }

  async updateMessage(
    message: UpdateMessageRequestDto,
  ): Promise<SuccessFailureMessageDto> {
    return await this.messageService.updateMessage(message);
  }
}

export const mainServiceAdapter = new MainServiceAdapter();
