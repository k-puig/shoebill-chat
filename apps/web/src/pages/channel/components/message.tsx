import { MessageAttachments } from "@pages/channel/components/message-attachments/message-media";
import type { FetchMessagesResponse } from "@pages/channel/rest-dto/responses/fetch-messages-response";

export function Message(messageProps: FetchMessagesResponse) {

  return (
    <div
      //TODO: Use jwt to determine and keep track of current
      //      user here.
      className={`flex ${messageProps.senderId === "1" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-lg p-3 ${
          //TODO: Use jwt to determine and keep track of current
          //      user here.
          messageProps.senderId === "1"
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        {messageProps.media && messageProps.media.length > 0 ? (
          <MessageAttachments attachments={messageProps.media} />
        ) : null}
        {messageProps.message}
      </div>
    </div>
  );
}
