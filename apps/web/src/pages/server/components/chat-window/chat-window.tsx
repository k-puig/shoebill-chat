import { Message } from "./components/message";
import type { FetchMessagesResponse } from "./rest-dto/responses/fetch-messages-response";

export function ChatWindow() {

  const testArray: FetchMessagesResponse[] = []

  for (let i: number = 0; i < 50; i++){
    if (i % 4 == 0) {
      testArray.push(msgFour);
      continue;
    }
    if (i % 3 == 0) {
      testArray.push(msgThree);
      continue;
    }
    if (i % 2 == 0) {
      testArray.push(msgTwo);
      continue;
    }

    testArray.push(msgOne);
  }
  return (
    <>
      <div className="bg-[#282c34] flex-direction-row w-.66">chungus
        {testArray.map((message, index) => (
          <Message key={`${message.messageId}-${index}`} {...message} />
        ))}
      </div>
    </>
  );
}


//
const imageUrl =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Balaeniceps_rex_-Ueno_Zoo%2C_Tokyo%2C_Japan-8a.jpg/960px-Balaeniceps_rex_-Ueno_Zoo%2C_Tokyo%2C_Japan-8a.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail";
const videoUrl =
  "https://videos.pond5.com/shoebill-balaeniceps-rex-flapping-its-footage-116294531_main_xxl.mp4";

const msgOne: FetchMessagesResponse = {
  messageId: "message-1",
  senderId: "user-1",
  channelId: "channel-1",
  message: "Just a shoebill passing through.",
  sentAt: new Date(),
};

const msgTwo: FetchMessagesResponse = {
  messageId: "message-2",
  senderId: "user-1",
  channelId: "channel-1",
  message: "Five pictures of a shoebill.",
  media: Array<string>(5).fill(imageUrl),
  sentAt: new Date(),
};

const msgThree: FetchMessagesResponse = {
  messageId: "message-3",
  senderId: "user-2",
  channelId: "channel-1",
  message: "Five videos of a shoebill.",
  media: Array<string>(5).fill(videoUrl),
  sentAt: new Date(),
};

const mediaArrayMix: string[] = [
  videoUrl,
  imageUrl,
  videoUrl,
  imageUrl,
  videoUrl
]
const msgFour: FetchMessagesResponse = {
  messageId: "message-4",
  senderId: "user-2",
  channelId: "channel-1",
  message: "mix.",
  media: mediaArrayMix,
  sentAt: new Date(),
};