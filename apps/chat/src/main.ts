import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { MainServiceAdapter } from './main-service-adapter.ts'
import { SendMessageRequestDto } from "@service/chat/rest-dto/request/send-message-request-dto.ts";
import { UpdateMessageRequestDto } from "@service/chat/rest-dto/request/update-message-request-dto.ts";

export function add(a: number, b: number): number {
  return a + b;
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
  console.log("Add 2 + 3 =", add(2, 3));
}

const app = new Hono()
const serviceAdapter = new MainServiceAdapter()
app.use(logger())

app.get('/', (c) => c.text('Hello world'))
app.get('/:id', async (c) => {
  const id = c.req.param('id')
  const user = await serviceAdapter.fetchUser(id)
  return c.json(user)
})
app.get('/message/:id', async (c) => {
  const id = c.req.param('id')
  const message = await serviceAdapter.fetchMessage(id)
  return c.json(message);
})
app.post('/message', async (c) => {
  const message = await c.req.json<SendMessageRequestDto>()

  const response = await serviceAdapter.sendMessage(message)
  if(response.success) c.status(200)
  return c.json(response)
})
app.delete('/message/:id', async (c) => {
  const messageId = c.req.param('id')

  const response = await serviceAdapter.deleteMessage(messageId)
  if(response.message) c.status(200)
  return c.json(response);
})
app.patch('/message/:id', async (c) => {
  const message = await c.req.json<UpdateMessageRequestDto>()

  const response = await serviceAdapter.updateMessage(message)
  if(response.success) c.status(200)
  return c.json(response)
})

export default app