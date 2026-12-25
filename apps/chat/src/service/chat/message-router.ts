import { Hono } from "hono";

import type { MessageService } from "./message-service.ts";
import type { SendMessageRequestDto } from "./rest-dto/request/send-message-request-dto.ts";
import type { UpdateMessageRequestDto } from "./rest-dto/request/update-message-request-dto.ts";

export function messageRouter(messageService: MessageService): Hono {
  const router = new Hono().basePath("/");

  router.get("/:id", async (c) => {
    const id = c.req.param("id");
    const message = await messageService.fetchMessage(id);
    return c.json(message);
  });

  router.post("/", async (c) => {
    const message = await c.req.json<SendMessageRequestDto>();

    const response = await messageService.sendMessage(message);
    if (response.success) c.status(200);
    return c.json(response);
  });

  router.delete("/:id", async (c) => {
    const messageId = c.req.param("id");

    const response = await messageService.deleteMessage(messageId);
    if (response.message) c.status(200);
    return c.json(response);
  });

  router.patch("/:id", async (c) => {
    const message = await c.req.json<UpdateMessageRequestDto>();

    const response = await messageService.updateMessage(message);
    if (response.success) c.status(200);
    return c.json(response);
  });

  return router;
}
