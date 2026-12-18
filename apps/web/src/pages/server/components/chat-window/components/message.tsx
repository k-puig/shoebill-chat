import { MessageAttachments } from "@pages/server/components/chat-window/components/message-attachments/message-media";
import type { FetchMessagesResponse } from "@pages/server/components/chat-window/rest-dto/responses/fetch-messages-response";

export function Message(messageProps: FetchMessagesResponse) {
  return (
    <div
      //TODO: Use jwt to determine and keep track of current
      //      user here.
      className={`flex w-full min-w-0 flex-col gap-2 ${
        messageProps.senderId === "user-1" ? "items-end" : "items-start"
      }`}
    >
      <div
        className={`flex w-full max-w-md min-w-0 flex-col gap-2 ${
          messageProps.senderId === "user-1" ? "items-end" : "items-start"
        }`}
      >
        {messageProps.media && messageProps.media.length > 0 ? (
          <div
            className={`w-64 min-w-0 ${
              messageProps.senderId === "user-1" ? "ml-auto" : "mr-auto"
            }`}
          >
            <MessageAttachments attachments={messageProps.media} />
          </div>
        ) : null}
      <div
        className={`max-w-[80%] rounded-lg p-3  ${
          //TODO: Use jwt to determine and keep track of current
          //      user here.
          messageProps.senderId === "user-1"
            ? "bg-[#adebb3] text-black"
            : "bg-[#31363f] text-white"
        }`}
      >
        {messageProps.message}
      </div>
      </div>
    </div>
  );
}
