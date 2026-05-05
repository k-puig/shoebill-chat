import { server } from "./server";

const port = process.env.EXAMPLE_RPC_PORT || 3500;

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
