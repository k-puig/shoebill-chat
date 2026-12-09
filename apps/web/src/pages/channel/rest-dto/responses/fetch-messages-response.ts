export interface FetchMessagesResponse {
  messageId: string;
  senderId: string;
  channelId: string;
  message: string;
  media?: string[];
  sentAt: Date;
  modifiedAt?: Date;
}
