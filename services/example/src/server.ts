import { GreeterService, type SayHelloRequest } from "@shoebill/protos";
import { type ConnectRouter, type HandlerContext } from "@connectrpc/connect";
import * as http2 from "http2";
import { connectNodeAdapter } from "@connectrpc/connect-node";
import { createValidateInterceptor } from "@connectrpc/validate";

const greeter = (router: ConnectRouter) =>
  router.service(GreeterService, {
    async sayHello(req: SayHelloRequest, context: HandlerContext) {
      return {
        message: `Hello ${req.name}!`,
      };
    },
  });

export const server = http2.createServer(
  connectNodeAdapter({
    interceptors: [createValidateInterceptor()],
    routes: greeter,
  }),
);

export type Server = typeof server;
