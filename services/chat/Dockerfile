FROM nixos/nix:latest AS builder

RUN echo "experimental-features = nix-command flakes" >> /etc/nix/nix.conf

WORKDIR /shoebill
COPY flake.nix flake.lock ./
COPY services/chat ./services/chat

WORKDIR /shoebill/services/chat
RUN nix develop .#prod -c deno compile \
    --allow-net \
    --allow-env \
    --output shoebill-chat \
    src/main.ts

FROM debian:trixie-slim

COPY --from=builder /shoebill/services/chat/shoebill-chat /usr/local/bin/shoebill-chat

CMD ["/usr/local/bin/shoebill-chat"]
