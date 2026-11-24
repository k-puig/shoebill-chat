import type { SuccessFailureMessageDto } from "../../lib/generic-dto/response/success-message-response.ts";
import type { SendMessageRequestDto } from "./rest-dto/request/send-message-request-dto.ts";
import type { UpdateMessageRequestDto } from "./rest-dto/request/update-message-request-dto.ts";
import type { FetchMessageResponseDto } from "./rest-dto/response/message-response.ts";

//TODO: for now this mono service will be fine, but eventually i'd like to
//      split this into it's own separate classes. Maybe flatten it one more
//      makes maintainance way better
export class MessageService {
  async sendMessage(
    message: SendMessageRequestDto,
  ): Promise<SuccessFailureMessageDto> {
    const { senderId, text } = message;

    console.log(
      `TODO: add more logic for sending message like db shit: ${senderId}, ${text}`,
    );

    const response: SuccessFailureMessageDto = {
      success: true,
      message: "Sent Message successfully",
    };
    return response;
  }

  async fetchMessage(messageId: string): Promise<FetchMessageResponseDto> {
    console.log(
      `TODO: add more logic for sending messages like db shit: ${messageId}`,
    );

    const response: FetchMessageResponseDto = {
      senderId: "TUNG TUNG TUNG",
      text: "OOOGA BOOGA",
      sentAt: new Date(),
      updatedAt: null,
    };
    return response;
  }

  async deleteMessage(messageId: string): Promise<SuccessFailureMessageDto> {
    console.log(
      `TODO: add more logic for deleting message like db shit: ${messageId}`,
    );

    const response: SuccessFailureMessageDto = {
      success: true,
      message: "Deleted Message successfully",
    };
    return response;
  }

  async updateMessage(
    message: UpdateMessageRequestDto,
  ): Promise<SuccessFailureMessageDto> {
    const { messageId, senderId, text } = message;

    console.log(
      `TODO: add more logic for updating message like db shit: ${senderId}, ${messageId}, ${text}`,
    );

    const response: SuccessFailureMessageDto = {
      success: true,
      message: "Updated Message successfully",
    };
    return response;
  }
}
