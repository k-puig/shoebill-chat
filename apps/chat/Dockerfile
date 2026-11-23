FROM nixos/nix:latest AS builder

ENV DENO_DIR=/root/.cache/deno

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
RUN nix develop .#prod -c true

COPY . .

WORKDIR /shoebill/apps/chat
RUN --mount=type=cache,id=shoebill-chat-deno,target=/root/.cache/deno \
    nix develop .#prod -c deno compile \
    --allow-net \
    --allow-env \
    --allow-read \
    --output shoebill-chat \
    src/main.ts

FROM debian:trixie-slim

COPY --from=builder /shoebill/apps/chat/shoebill-chat /usr/local/bin/shoebill-chat
COPY --from=builder /shoebill/packages/schema/drizzle/ ./drizzle

CMD ["/usr/local/bin/shoebill-chat"]
