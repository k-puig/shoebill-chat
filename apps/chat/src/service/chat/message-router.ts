import { Hono } from "hono";
import { MessageService } from "./message-service";
import type { SendMessageRequestDto } from "./rest-dto/request/send-message-request-dto";
import type { UpdateMessageRequestDto } from "./rest-dto/request/update-message-request-dto";

const messageRouter = new Hono().basePath("/");
const messageService = new MessageService();

messageRouter.get("/message/:id", async (c) => {
  const id = c.req.param("id");
  const message = await messageService.fetchMessage(id);
  return c.json(message);
});

messageRouter.post("/message", async (c) => {
  const message = await c.req.json<SendMessageRequestDto>();

  const response = await messageService.sendMessage(message);
  if (response.success) c.status(200);
  return c.json(response);
});

messageRouter.delete("/message/:id", async (c) => {
  const messageId = c.req.param("id");

  const response = await messageService.deleteMessage(messageId);
  if (response.message) c.status(200);
  return c.json(response);
});

messageRouter.patch("/message/:id", async (c) => {
  const message = await c.req.json<UpdateMessageRequestDto>();

  const response = await messageService.updateMessage(message);
  if (response.success) c.status(200);
  return c.json(response);
});

export { messageRouter }
